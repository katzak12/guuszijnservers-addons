#!/usr/bin/env python3
"""Every minute (cron): ask each local Minecraft Java server how many players are online
(the same "server list ping" the game uses) and write only the counts to players.json,
which the panel script shows on the server tiles."""
import glob, json, os, socket, struct, time

OUT = '/home/ubuntu/npm/data/gg/players.json'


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
    return {'online': p.get('online', 0), 'max': p.get('max', 0)}


out = {}
for f in glob.glob('/var/lib/pufferpanel/servers/*.json'):
    try:
        d = json.load(open(f))
        if 'minecraft' not in (d.get('type') or ''):
            continue
        port = int((d.get('data', {}).get('port') or {}).get('value') or 0)
        if port:
            out[os.path.basename(f)[:-5]] = ping(port)
    except Exception:
        pass  # offline or not answering: no entry, the tile shows nothing

tmp = OUT + '.tmp'
with open(tmp, 'w') as fh:
    json.dump({'t': int(time.time()), 'servers': out}, fh)
os.chmod(tmp, 0o644)
os.replace(tmp, OUT)
