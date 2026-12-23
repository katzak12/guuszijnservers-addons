#!/usr/bin/env python3
"""Cron, every minute: small per-server stats for the panel tiles, written to stats.json.
- RAM / CPU / uptime of each running server (processes whose working dir is the server dir)
- Minecraft: players online / max and up to 12 names (server list ping)
- last time a server ran / had players (kept in a state file)
- disk use per server (every 30 minutes) and free disk space
stats.json sits behind the panel login (NPM auth_request), because it holds player names."""
import glob, json, os, re, shutil, socket, struct, subprocess, time

DONE = re.compile(rb'(?:Server thread/INFO\]|DedicatedServer\]): Done \(')  # Paper and Forge/Fabric startup finished

SRV = '/var/lib/pufferpanel/servers'
OUT = '/home/ubuntu/npm/data/gg/stats/stats.json'
STATE = '/var/tmp/gg-stats-state.json'
TICK = os.sysconf('SC_CLK_TCK')
now = time.time()


def varint(n):
    b = b''
    while True:
        x = n & 0x7F
        n >>= 7
        b += bytes([x | (0x80 if n else 0)])
        if not n:
            return b


def read_varint(s):
    n = shift = 0
    while True:
        c = s.recv(1)
        if not c:
            raise IOError('closed')
        n |= (c[0] & 0x7F) << shift
        if not c[0] & 0x80:
            return n
        shift += 7


def ping(port):
    with socket.create_connection(('127.0.0.1', port), timeout=1.5) as s:
        host = b'127.0.0.1'
        hs = varint(0) + varint(763) + varint(len(host)) + host + struct.pack('>H', port) + varint(1)
        s.sendall(varint(len(hs)) + hs + b'\x01\x00')
        read_varint(s), read_varint(s)
        size = read_varint(s)
        data = b''
        while len(data) < size:
            chunk = s.recv(size - len(data))
            if not chunk:
                break
            data += chunk
    p = json.loads(data).get('players', {})
    names = [x.get('name', '') for x in (p.get('sample') or [])][:12]
    return {'online': p.get('online', 0), 'max': p.get('max', 0), 'names': names}


def boot_time():
    for line in open('/proc/stat'):
        if line.startswith('btime'):
            return int(line.split()[1])
    return 0


def processes():
    """server id -> {rss, ticks, start} summed over all its processes."""
    out, bt, page = {}, boot_time(), os.sysconf('SC_PAGE_SIZE')
    for pid in os.listdir('/proc'):
        if not pid.isdigit():
            continue
        try:
            cwd = os.readlink('/proc/%s/cwd' % pid)
            if not cwd.startswith(SRV + '/'):
                continue
            sid = cwd[len(SRV) + 1:].split('/')[0]
            st = open('/proc/%s/stat' % pid).read().rsplit(')', 1)[1].split()
            rss = int(open('/proc/%s/statm' % pid).read().split()[1]) * page
            ticks = int(st[11]) + int(st[12])  # utime + stime
            start = bt + int(st[19]) / TICK
            o = out.setdefault(sid, {'rss': 0, 'ticks': 0, 'start': start})
            o['rss'] += rss
            o['ticks'] += ticks
            o['start'] = min(o['start'], start)
        except Exception:
            pass  # process ended while reading, or not ours
    return out


def backups():
    """server id -> newest nightly world backup {t, size}; the id/name pairs come from world-backup.sh itself."""
    out, names = {}, {}
    try:
        for line in open('/usr/local/bin/world-backup.sh'):
            w = line.split()
            if len(w) >= 3 and w[0] == 'b':
                names[w[2].split('/')[0]] = w[1]
    except Exception:
        return out
    for sid, name in names.items():
        files = glob.glob('/home/ubuntu/backups/worlds/%s-*.tgz' % name)
        if files:
            f = max(files, key=os.path.getmtime)
            out[sid] = {'t': int(os.path.getmtime(f)), 'size': os.path.getsize(f)}
        else:
            out[sid] = {}
    return out


def run():
  global now
  now = time.time()
  try:
      state = json.load(open(STATE))
  except Exception:
      state = {}
  prev = state.get('cpu', {})
  procs = processes()
  bk = backups()
  du_due = now - state.get('du_at', 0) > 1800
  servers, cpu = {}, {}

  for f in glob.glob(SRV + '/*.json'):
      sid = os.path.basename(f)[:-5]
      try:
          d = json.load(open(f))
      except Exception:
          continue
      data = d.get('data', {})
      s = {'type': d.get('type') or ''}
      mem = (data.get('memory') or {}).get('value')
      if mem:
          s['memMax'] = int(mem) * 1048576
      st = state.setdefault('srv', {}).setdefault(sid, {})
      p = procs.get(sid)
      if p:
          s['ram'] = p['rss']
          s['up'] = int(now - p['start'])
          pv = prev.get(sid)
          if pv and pv['start'] == p['start'] and now > pv['t']:
              s['cpu'] = round(max(0, p['ticks'] - pv['ticks']) / TICK / (now - pv['t']) * 100)
          cpu[sid] = {'ticks': p['ticks'], 't': now, 'start': p['start']}
          st['lastRun'] = int(now)
          port = int((data.get('port') or {}).get('value') or 0)
          if 'minecraft' in (d.get('type') or '') and port:
              # the game answers pings while it is still loading the world, so "Done (" in this start's log decides
              if st.get('doneStart') != p['start']:
                  try:
                      log = os.path.join(SRV, sid, 'logs', 'latest.log')
                      with open(log, 'rb') as fh:
                          head = fh.read(1 << 20)
                      if os.path.getmtime(log) >= p['start'] - 5 and DONE.search(head):
                          st['doneStart'] = p['start']
                  except Exception:
                      pass
              if st.get('doneStart') != p['start']:
                  s['starting'] = True
              try:
                  s['players'] = ping(port)
                  if s['players']['online']:
                      st['lastPlayed'] = int(now)
              except Exception:
                  pass
      if st.get('lastRun'):
          s['lastRun'] = st['lastRun']
      if st.get('lastPlayed'):
          s['lastPlayed'] = st['lastPlayed']
      if du_due:
          try:
              st['disk'] = int(subprocess.run(['du', '-sb', os.path.join(SRV, sid)], capture_output=True, text=True, timeout=120).stdout.split()[0])
          except Exception:
              pass
      if st.get('disk'):
          s['disk'] = st['disk']
      if sid in bk:
          s['backup'] = bk[sid]  # present = part of the nightly backup; empty = no file yet
      servers[sid] = s

  if du_due:
      state['du_at'] = now
  state['cpu'] = cpu
  du = shutil.disk_usage('/')
  mi = dict((l.split(':')[0], int(l.split()[1]) * 1024) for l in open('/proc/meminfo'))
  os.makedirs(os.path.dirname(OUT), exist_ok=True)
  for path, obj in ((OUT, {'t': int(now), 'disk': {'free': du.free, 'total': du.total}, 'mem': {'used': mi['MemTotal'] - mi['MemAvailable'], 'total': mi['MemTotal']}, 'servers': servers}), (STATE, state)):
      tmp = path + '.tmp'
      with open(tmp, 'w') as fh:
          json.dump(obj, fh)
      os.chmod(tmp, 0o644)
      os.replace(tmp, path)


for i in range(12):  # every 5 s, so a starting server shows yellow for its whole start
    run()
    if i < 11:
        time.sleep(5 - (time.time() - now) % 5)
