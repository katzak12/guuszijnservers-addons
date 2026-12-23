/* GuusGrafie panel extensions. Loaded on every panel page via Nginx Proxy Manager (sub_filter). */
(function () {
  'use strict';

  /* ================= styles ================= */
  var css = document.createElement('style');
  css.textContent = [
    '.tab-buttons .gg-verborgen{display:none!important}',
    'main.main:has(> .serverview){width:100%!important;max-width:1400px!important}',
    'main.main > .serverview{width:100%!important}',
    '.gg-meer-icon::before{content:"\\F01D8";font-family:"Material Design Icons"}',
    '.gg-addons-icon::before{content:"\\F0431";font-family:"Material Design Icons"}',
    // PufferPanel puts the file menu at the click position AND margin-left:100%, which pushes it off screen
    '@media (min-width:768px){.file-manager .file-list .file .context-menu.source-activator{left:auto!important;right:.5rem;top:calc(100% - .25rem)!important;margin:0!important}}' +
    '.server-header .gg-ip{font-size:.55em;font-weight:400;color:#b8b2a8;margin:0 12px 0 6px;position:relative;top:.26em;cursor:pointer;align-self:center;line-height:1;letter-spacing:.02em;white-space:nowrap}.server-header .gg-ip:hover{color:#c9a46a}' +
    '.gg-hide{display:none!important}' +
    '.server[data-online]::before,.server-header .status::before{width:12px!important;height:12px!important;min-width:12px;padding:0!important;aspect-ratio:1;border-radius:50%!important;flex:none}' +
    '.server .subline::after{color:rgba(236,231,222,.66)!important;font-size:12px!important}.server{position:relative}.gg-stat{display:flex;flex-wrap:wrap;gap:.3rem .85rem;margin-top:.4rem;padding-right:3.6rem;font-size:.8rem;color:#d6d0c6;line-height:1.3}.gg-chip{display:inline-flex;align-items:center;gap:.3rem;white-space:nowrap}.gg-chip::before{content:attr(data-i);font:16px/1 "Material Design Icons";color:#c9a46a}.gg-chip.c-muted{color:#aaa49b}.gg-chip.c-muted::before{color:#8f897f}.gg-chip.c-warn,.gg-chip.c-warn::before{color:#e0b84a}.gg-chip.c-bad,.gg-chip.c-bad::before{color:#e0604f}.gg-chip.c-start,.gg-chip.c-start::before{color:#e0b84a}.gg-of{color:#8f897f}.gg-bar{display:inline-block;width:38px;height:4px;border-radius:2px;background:rgba(236,231,222,.12);margin-left:.35rem;overflow:hidden}.gg-bar b{display:block;height:100%;border-radius:2px;background:#3fb950}.gg-bar.warn b{background:#e0b84a}.gg-bar.bad b{background:#e0604f}.gg-free.warn{color:#d9a440}.gg-free.bad{color:#e0604f}.gg-pwr{position:absolute;top:.3rem;right:2rem;opacity:0;width:28px;height:28px;border:0;border-radius:50%;background:transparent;color:#ece7de;font-size:18px;line-height:1;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:opacity .15s,color .15s}.gg-pwr:hover{color:#c9a46a}.gg-pwr:disabled{opacity:.5!important;cursor:wait}.server.gg-starting::before,.server-header .status.gg-starting::before{background-color:#e0b84a!important;border-color:#e0b84a!important;box-shadow:0 0 6px rgba(224,184,74,.6)!important}.server.gg-s-on::before{background-color:#3fb950!important;border-color:#3fb950!important;box-shadow:0 0 6px rgba(63,185,80,.6)!important}.server.gg-s-off::before{background-color:transparent!important;border-color:#6b6862!important;box-shadow:none!important}.server:hover .gg-pwr,.gg-pwr:focus-visible,.gg-pwr.sure,.gg-pwr:disabled{opacity:1}.gg-pwr.sure{color:#e0604f}.gg-online{display:flex;flex-wrap:wrap;gap:.4rem .9rem;align-items:center;margin:.1rem 0 .6rem;font-size:.9rem;color:#c2bcb2}.gg-online-n{font-weight:600}.gg-online-b{color:#aaa49b}.gg-online-b.warn{color:#d9a440}.gg-online-n{color:#c9a46a}.gg-online-p{display:inline-flex;align-items:center;gap:.35rem}.gg-online-p img{width:20px;height:20px;border-radius:4px;image-rendering:pixelated}.gg-free{font-size:.95rem;font-weight:500;color:#aaa49b;margin-left:.8em}.gg-players{position:absolute;right:.8rem;bottom:.6rem;font-size:.8rem;font-weight:500;color:#aaa49b;font-variant-numeric:tabular-nums}.gg-players::before{content:"";display:inline-block;width:.5em;height:.5em;border-radius:50%;background:currentColor;margin-right:.35em;vertical-align:.05em}.gg-players.on{color:#c9a46a}' +
    '.gg-meer-menu{position:fixed;z-index:60;min-width:210px;padding:6px;background:#161618;border:1px solid rgba(184,147,90,.35);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.5)}',
    '.gg-meer-item{display:flex;align-items:center;gap:.75rem;padding:.6rem .9rem;border-radius:8px;cursor:pointer;color:#ece7de;font-size:.95rem}',
    '.gg-meer-item:hover{background:rgba(184,147,90,.12)}',
    '.gg-meer-item.actief{color:#c9a46a}',
    '.gg-meer-item .icon{font-size:1.3rem}',
    '.tabs > .gg-tab{display:none}',
    '.tabs.gg-open > .tab{display:none!important}',
    '.tabs.gg-open > .gg-tab{display:block}',
    '.tabs.gg-open > .tab-buttons > .tab-button.active:not(.gg-addons){background:transparent!important;color:#ece7de!important;border-bottom-color:#c9a874!important}',
    '.tabs.gg-open > .tab-buttons > .tab-button.active:not(.gg-addons) *{color:#ece7de!important}',
    '.gg-m{padding:1rem 0;color:#ece7de}',
    '.gg-m-head{display:flex;justify-content:space-between;align-items:flex-end;gap:1rem;flex-wrap:wrap;margin-bottom:1rem}',
    '.gg-m-title{font-size:1.25rem;font-weight:500}',
    '.gg-m-sub{color:#8f8a82;font-size:.85rem}',
    '.gg-m-note{padding:.8rem 1rem;border-radius:10px;background:rgba(184,147,90,.08);border:1px solid rgba(184,147,90,.25);margin-bottom:1rem;font-size:.9rem}',
    '.gg-m-banner{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding:.7rem 1rem;border-radius:10px;background:rgba(184,147,90,.15);border:1px solid rgba(184,147,90,.5);margin-bottom:1rem}',
    '.gg-m-msg div{padding:.5rem .8rem;border-radius:8px;margin-bottom:.5rem;font-size:.9rem;background:#1c1c1f}',
    '.gg-m-msg .err{color:#ff8a80}',
    '.gg-m-msg .ok{color:#a5d6a7}',
    '.gg-m-views{display:flex;gap:.5rem;margin-bottom:.8rem}',
    '.gg-m-views button{background:none;border:1px solid rgba(255,255,255,.12);color:#ece7de;border-radius:999px;padding:.4rem 1rem;cursor:pointer;font:inherit}',
    '.gg-m-views button.on{border-color:#b8935a;color:#c9a46a}',
    '.gg-m-modewrap{position:relative;display:inline-flex;margin-left:-.4rem}.gg-m-views .gg-m-mode{padding:.4rem .6rem}',
    '.gg-m-modes{position:absolute;top:calc(100% + 4px);left:0;z-index:20;display:flex;flex-direction:column;min-width:150px;padding:4px;background:#161618;border:1px solid rgba(184,147,90,.35);border-radius:10px}',
    '.gg-m-modes[hidden]{display:none}.gg-m-views .gg-m-modes button{border:0;border-radius:6px;text-align:left;padding:.45rem .7rem}.gg-m-views .gg-m-modes button:hover{background:rgba(184,147,90,.12)}',
    '.gg-m-bar{display:flex;gap:.5rem;margin-bottom:1rem;flex-wrap:wrap}',
    '.gg-m-bar input,.gg-m-bar select{background:#0f0f10;border:1px solid rgba(255,255,255,.15);color:#ece7de;border-radius:10px;padding:.6rem .8rem;font:inherit}',
    '.gg-m-bar input{flex:1;min-width:180px}',
    '.gg-m-bar select{-webkit-appearance:none;appearance:none;padding-right:2.6rem;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%278%27 viewBox=%270 0 12 8%27%3E%3Cpath d=%27M1 1.5l5 5 5-5%27 fill=%27none%27 stroke=%27%23b8935a%27 stroke-width=%271.6%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 1rem center}',
    '.gg-m-row{display:flex;align-items:center;gap:.9rem;padding:.7rem;border-radius:12px;background:#161618;margin-bottom:.5rem}',
    '.gg-m-row img,.gg-m-ph{width:42px;height:42px;border-radius:8px;flex:0 0 auto;object-fit:cover;background:#222}',
    '.gg-m-info{flex:1;min-width:0}',
    '.gg-m-name{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.gg-m-name a{color:inherit;text-decoration:none}',
    '.gg-m-meta{color:#8f8a82;font-size:.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.gg-m-desc{color:#b5afa6;font-size:.85rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.gg-m-badge{display:inline-block;font-size:.7rem;padding:.05rem .45rem;border-radius:999px;border:1px solid rgba(255,255,255,.2);margin-left:.4rem;vertical-align:middle}',
    '.gg-m-badge.upd{border-color:#b8935a;color:#c9a46a}',
    '.gg-m-badge.off{color:#8f8a82}',
    '.gg-m-act{display:flex;gap:.4rem;flex-wrap:wrap;justify-content:flex-end}',
    '.gg-m-btn{background:none;border:1px solid rgba(255,255,255,.18);color:#ece7de;border-radius:8px;padding:.4rem .8rem;cursor:pointer;font:inherit;font-size:.85rem;white-space:nowrap}',
    '.gg-m-btn:hover{border-color:#b8935a}',
    '.gg-m-btn.gold{background:#b8935a;border-color:#b8935a;color:#111}',
    '.gg-m-btn.red:hover{border-color:#ff8a80;color:#ff8a80}',
    '.gg-m-btn[disabled]{opacity:.5;cursor:default}',
    '.gg-m-empty{color:#8f8a82;padding:1rem 0}',
    '.gg-m-more{display:flex;justify-content:center;padding:.5rem 0 1rem}',
    '.gg-modal{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.6);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:4vh 1rem}',
    '.gg-modal-card{width:min(1000px,100%);background:#141416;border:1px solid rgba(184,147,90,.35);border-radius:16px;padding:1.2rem 1.4rem}',
    '.gg-form{display:grid;gap:.7rem;margin-top:.8rem;max-width:520px}',
    '.gg-form label{display:grid;gap:.25rem;color:#b5afa6;font-size:.88rem}',
    '.gg-form input,.gg-form select{background:#0f0f10;border:1px solid rgba(255,255,255,.15);color:#ece7de;border-radius:10px;padding:.55rem .7rem;font:inherit}',
    '.gg-form .gg-check{display:flex;align-items:center;gap:.5rem}.gg-form .gg-check a{color:#c9a46a}',
    '.gg-m-jar{margin:-.4rem 0 1rem}',
    '.gg-m-jarline{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;color:#b5afa6;font-size:.92rem}',
    '.gg-m-jarline b{color:#ece7de;font-weight:600}',
    '.gg-m-jarbox{padding:.8rem 1rem;border-radius:12px;background:#1d1d21;border:1px solid rgba(184,147,90,.45)}',
    '.gg-m-jarbox details{margin-top:.5rem;color:#b5afa6;font-size:.88rem}',
    '.gg-m-jarbox summary{cursor:pointer;color:#c9a46a}',
    '.gg-m-row{padding:.85rem 1rem}',
    '.gg-m-row img,.gg-m-ph{width:52px;height:52px;border-radius:10px}',
    '.gg-m-name{font-size:1.02rem}',
    '.gg-m-row{background:#1d1d21;border:1px solid rgba(255,255,255,.07);transition:border-color .15s}',
    '.gg-m-row:hover{border-color:rgba(184,147,90,.45)}',
    '.gg-click{cursor:pointer}',
    '.gg-m-row.gg-c{margin-bottom:.8rem}',
    '.gg-c-tag{border:1px solid rgba(255,255,255,.06)}',
    '.gg-c-tag.src{background:rgba(184,147,90,.12);border-color:rgba(184,147,90,.3)}',
    '.gg-c-tag.ld-fabric{color:#e0c08a}.gg-c-tag.ld-forge{color:#8fa8e8}.gg-c-tag.ld-neoforge{color:#f0a36b}.gg-c-tag.ld-quilt{color:#c49be8}',
    '.gg-m-row.gg-c{align-items:flex-start;gap:1rem;padding:1rem 1.1rem;border-radius:14px;margin-bottom:.7rem}',
    '.gg-m-row.gg-c > img,.gg-m-row.gg-c > .gg-m-ph{width:76px;height:76px;border-radius:14px}',
    '.gg-c-main{flex:1;min-width:0}',
    '.gg-m-row .gg-c-title{font-size:1.15rem;font-weight:600;white-space:normal}',
    '.gg-c-by{color:#8f8a82;font-size:.88rem;font-weight:400;margin-left:.5rem}',
    '.gg-c-desc{color:#b5afa6;margin:.3rem 0 .6rem;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.gg-c-tags{display:flex;flex-wrap:wrap;gap:.35rem}',
    '.gg-c-tag{font-size:.78rem;color:#c9c3b9;background:#202024;border-radius:999px;padding:.18rem .6rem}',
    '.gg-c-tag.src{color:#c9a46a}',
    '.gg-c-side{display:flex;flex-direction:column;align-items:flex-end;gap:.3rem;flex:0 0 auto;color:#8f8a82;font-size:.88rem;text-align:right}',
    '.gg-c-stat b{color:#ece7de;font-weight:600}',
    '.gg-c-side .gg-m-btn{margin-top:.35rem;padding:.5rem 1.1rem;font-size:.92rem}',
    '@media (max-width:600px){.gg-c{flex-wrap:wrap}.gg-m-row.gg-c > img,.gg-m-row.gg-c > .gg-m-ph{width:56px;height:56px}.gg-c-side{width:100%;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:flex-start;gap:.8rem}}',
    '.gg-m-dhead{display:flex;gap:1rem;align-items:center;margin:1rem 0 1.2rem}',
    '.gg-m-dhead img,.gg-m-dhead .gg-m-ph{width:64px;height:64px;border-radius:12px;object-fit:cover}',
    '.gg-m-sub a,.gg-m-body a{color:#c9a46a}',
    '.gg-m-body{line-height:1.6;color:#d8d3ca;overflow-wrap:anywhere;max-width:900px}',
    '.gg-m-body img{max-width:100%;height:auto;border-radius:8px}',
    '.gg-m-body pre{background:#0f0f10;padding:.8rem;border-radius:8px;overflow:auto}',
    '.gg-m-body code{background:#0f0f10;padding:.1rem .3rem;border-radius:4px}',
    '.gg-m-body h3,.gg-m-body h4,.gg-m-body h5{margin:1.4rem 0 .5rem;color:#ece7de}',
    '.gg-m-body table{border-collapse:collapse}.gg-m-body td,.gg-m-body th{border:1px solid rgba(255,255,255,.1);padding:.3rem .5rem}',
    '@media (max-width:600px){.gg-m-row{flex-wrap:wrap}.gg-m-act{width:100%;justify-content:flex-start}}'
  ].join('');
  document.head.appendChild(css);

  /* ================= helpers ================= */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function num(n) { n = +n || 0; return n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'k' : String(n); }
  function api(path, opt) { opt = opt || {}; opt.credentials = 'include'; return fetch('/api' + path, opt); }
  async function getJson(url) { var r = await fetch(url); if (!r.ok) throw new Error(url.split('?')[0].replace(/^https?:\/\//, '') + ' answered ' + r.status); return r.json(); }
  // PufferPanel URL-decodes file paths twice, so names with % or + only work when encoded twice
  function fpath(id, p) { return '/servers/' + id + '/file/' + p.split('/').map(function (x) { return encodeURIComponent(encodeURIComponent(x)); }).join('/'); }
  async function listDir(id, p) { var r = await api(fpath(id, p) + (p ? '/' : '')); if (!r.ok) return null; var j = await r.json(); return Array.isArray(j) ? j.filter(function (f) { return f.name !== '..'; }) : []; }
  async function putFile(id, p, body) { var r = await api(fpath(id, p), { method: 'PUT', body: body }); if (!r.ok) throw new Error('Could not write ' + p + ' (' + r.status + ')'); }
  async function getBlob(id, p) { var r = await api(fpath(id, p)); if (!r.ok) throw new Error('Could not read ' + p + ' (' + r.status + ')'); return r.blob(); }
  async function delFile(id, p) { var r = await api(fpath(id, p), { method: 'DELETE' }); if (!r.ok) throw new Error('Could not remove ' + p + ' (' + r.status + ')'); }
  async function mkdir(id, p) { await api(fpath(id, p) + '?folder=true', { method: 'PUT' }); }
  // writes a file, creating missing parent folders first (made folders are remembered per run)
  async function putDeep(id, p, body, made) {
    var parts = p.split('/'), dir = '';
    for (var i = 0; i < parts.length - 1; i++) { dir += (dir ? '/' : '') + parts[i]; if (!made[dir]) { await mkdir(id, dir); made[dir] = 1; } }
    await putFile(id, p, body);
  }

  /* ================= server detection ================= */
  async function detect(id) {
    var def = await (await api('/servers/' + id + '/definition')).json();
    var root = (await listDir(id, '')) || [];
    var names = root.map(function (f) { return f.name.toLowerCase(); });
    var has = function (s) { return names.some(function (n) { return n.indexOf(s) >= 0; }); };
    var disp = (def.display || '').toLowerCase(), type = (def.type || '').toLowerCase();
    var data = def.data || {};
    var val = function (k) { return data[k] && data[k].value; };
    var info = { mc: String(val('version') || val('game-version') || val('mcversion') || ''), kind: null, label: '', loaders: [], hangar: null, dir: 'plugins', anyVersion: false, note: '' };
    function set(kind, label, loaders, hangar) { info.kind = kind; info.label = label; info.loaders = loaders; info.hangar = hangar; }
    if (/terraria/.test(type) || has('tmodloader.dll')) {
      var hasSub = root.some(function (f) { return f.name === 'tModLoader' && !f.isFile; });
      return { kind: 'tmod', label: 'tModLoader', dir: hasSub ? 'tModLoader/Mods' : 'Mods', loaders: [], def: def };
    }
    if (type.indexOf('minecraft') < 0 && !has('server.properties')) return null;
    if (/velocity/.test(disp) || has('velocity')) { set('plugins', 'Velocity', ['velocity'], 'VELOCITY'); info.anyVersion = true; }
    else if (/waterfall|bungee/.test(disp) || has('waterfall') || has('bungee')) { set('plugins', 'BungeeCord', ['bungeecord', 'waterfall'], 'WATERFALL'); info.anyVersion = true; }
    else if (/mohist|arclight|magma|banner|cardboard|youer/.test(disp) || has('mohist') || has('arclight')) { set('plugins', 'Hybrid', ['spigot', 'bukkit'], 'PAPER'); info.note = 'This is a hybrid server: it runs plugins and mods. Plugins work here now; mod support is coming next.'; }
    else if (/sponge/.test(disp) || has('sponge')) { set('plugins', 'Sponge', ['sponge'], null); info.note = 'Sponge only runs Sponge plugins, so only those are shown.'; }
    else if (/purpur/.test(disp) || has('purpur')) set('plugins', 'Purpur', ['purpur', 'paper', 'spigot', 'bukkit'], 'PAPER');
    else if (/paper|folia/.test(disp) || has('paper')) set('plugins', 'Paper', ['paper', 'spigot', 'bukkit'], 'PAPER');
    else if (/spigot|bukkit/.test(disp) || has('spigot')) set('plugins', 'Spigot', ['spigot', 'bukkit'], null);
    else if (/neoforge/.test(disp) || has('neoforge')) { set('mods', 'NeoForge', info.mc === '1.20.1' ? ['neoforge', 'forge'] : ['neoforge'], null); info.dir = 'mods'; }
    else if (/forge/.test(disp) || has('forge')) { set('mods', 'Forge', ['forge'], null); info.dir = 'mods'; }
    else if (/quilt/.test(disp) || has('quilt')) { set('mods', 'Quilt', ['quilt', 'fabric'], null); info.dir = 'mods'; }
    else if (/fabric/.test(disp) || has('fabric')) { set('mods', 'Fabric', ['fabric'], null); info.dir = 'mods'; }
    else { info.label = 'Vanilla'; }
    info.spigot = info.loaders.indexOf('spigot') >= 0 || info.loaders.indexOf('bukkit') >= 0;
    info.def = def;
    return info;
  }

  /* ================= sources ================= */
  var PAGE = 20;
  async function mrSearch(q, info, sort, offset, cat, packs) {
    var facets = [info.loaders.map(function (l) { return 'categories:' + l; })];
    if (cat) facets.push(['categories:' + cat]);
    if (packs) facets.push(['project_type:modpack']);
    else if (info.kind === 'mods') { facets.push(['project_type:mod']); facets.push(['server_side:required', 'server_side:optional']); }
    if (info.mc && !info.anyVersion && !packs) facets.push(['versions:' + info.mc]);
    var index = sort === 'relevance' && !q ? 'downloads' : sort;
    var j = await getJson('https://api.modrinth.com/v2/search?limit=' + PAGE + '&offset=' + (offset || 0) + '&index=' + index + '&query=' + encodeURIComponent(q) + '&facets=' + encodeURIComponent(JSON.stringify(facets)));
    return j.hits.map(function (h) { return { source: 'modrinth', id: h.project_id, slug: h.slug, name: h.title, author: h.author, desc: h.description, icon: h.icon_url, downloads: h.downloads, follows: h.follows, updated: h.date_modified, cats: (h.display_categories || h.categories || []).filter(function (c) { return CAT_ICON[c]; }), loaders: (h.categories || []).filter(function (c) { return /^(fabric|forge|neoforge|quilt)$/.test(c); }), mc: (h.versions || []).filter(function (v) { return /^\d+(\.\d+)+$/.test(v); }).slice(-1)[0] || '', url: 'https://modrinth.com/' + h.project_type + '/' + h.slug }; });
  }
  async function mrVersion(pid, info) {
    var u = 'https://api.modrinth.com/v2/project/' + pid + '/version?loaders=' + encodeURIComponent(JSON.stringify(info.loaders));
    if (info.mc && !info.anyVersion) u += '&game_versions=' + encodeURIComponent(JSON.stringify([info.mc]));
    var vs = await getJson(u);
    if (!vs.length) return null;
    var v = vs.filter(function (x) { return x.version_type === 'release'; })[0] || vs[0];
    var f = v.files.filter(function (x) { return x.primary; })[0] || v.files[0];
    return { versionId: v.id, version: v.version_number, published: v.date_published, url: f.url, file: f.filename, deps: (v.dependencies || []).filter(function (d) { return d.dependency_type === 'required' && d.project_id; }).map(function (d) { return d.project_id; }), notes: [] };
  }
  async function mrProject(pid) {
    var p = await getJson('https://api.modrinth.com/v2/project/' + pid);
    return { source: 'modrinth', id: p.id, slug: p.slug, name: p.title, icon: p.icon_url, url: 'https://modrinth.com/' + p.project_type + '/' + p.slug };
  }
  var HANGAR_SORT = { relevance: '', downloads: '-downloads', follows: '-stars', newest: '-newest', updated: '-updated' };
  // Modrinth plugin categories; Hangar has fewer, so only the ones with a clear match are searched there
  var CAT_ICON = { adventure: '🧭', cursed: '💀', decoration: '🏠', economy: '💲', equipment: '⚔️', food: '🍎', 'game-mechanics': '🎚️', library: '📚', magic: '✨', management: '🗂️', minigame: '🎯', mobs: '🐷', optimization: '⚡', social: '💬', storage: '📦', technology: '🔧', transportation: '🚚', utility: '🧰', worldgen: '🌍' };
  function catLabel(c) { return c === 'worldgen' ? 'World generation' : c.replace(/-/g, ' ').replace(/^./, function (x) { return x.toUpperCase(); }); }
  var CATEGORIES = ['adventure', 'cursed', 'decoration', 'economy', 'equipment', 'food', 'game-mechanics', 'library', 'magic', 'management', 'minigame', 'mobs', 'optimization', 'social', 'storage', 'technology', 'transportation', 'utility', 'worldgen'];
  var HANGAR_CAT = { economy: 'economy', management: 'admin_tools', social: 'chat', minigame: 'games', 'game-mechanics': 'gameplay', worldgen: 'world_management', library: 'dev_tools' };
  async function hgSearch(q, info, sort, offset, cat) {
    if (!info.hangar || (cat && !HANGAR_CAT[cat])) return [];
    var s = HANGAR_SORT[sort] || (q ? '' : '-downloads');
    var u = 'https://hangar.papermc.io/api/v1/projects?limit=' + PAGE + '&offset=' + (offset || 0) + '&q=' + encodeURIComponent(q) + '&platform=' + info.hangar + (s ? '&sort=' + s : '') + (cat ? '&category=' + HANGAR_CAT[cat] : '');
    if (info.mc && !info.anyVersion) u += '&version=' + encodeURIComponent(info.mc);
    var j = await getJson(u);
    return (j.result || []).map(function (p) { return { source: 'hangar', id: 'hangar:' + p.namespace.owner + '/' + p.namespace.slug, slug: p.namespace.slug, name: p.name, author: p.namespace.owner, desc: p.description, icon: p.avatarUrl, downloads: (p.stats || {}).downloads, follows: (p.stats || {}).stars, updated: p.lastUpdated, cats: Object.keys(HANGAR_CAT).filter(function (k) { return HANGAR_CAT[k] === p.category; }).slice(0, 1), url: 'https://hangar.papermc.io/' + p.namespace.owner + '/' + p.namespace.slug }; });
  }
  async function hgVersion(slug, info) {
    var u = 'https://hangar.papermc.io/api/v1/projects/' + encodeURIComponent(slug) + '/versions?limit=10&platform=' + info.hangar;
    if (info.mc && !info.anyVersion) u += '&platformVersion=' + encodeURIComponent(info.mc);
    var j = await getJson(u);
    var list = j.result || [];
    var v = list.filter(function (x) { return x.channel && x.channel.name === 'Release'; })[0] || list[0];
    if (!v || !v.downloads || !v.downloads[info.hangar]) return null;
    var d = v.downloads[info.hangar];
    var deps = ((v.pluginDependencies || {})[info.hangar] || []).filter(function (x) { return x.required; }).map(function (x) { return x.name; });
    return { versionId: v.name, version: v.name, published: v.createdAt, url: d.downloadUrl, external: d.externalUrl, file: d.fileInfo ? d.fileInfo.name : slug + '-' + v.name + '.jar', deps: [], notes: deps.length ? ['also needs: ' + deps.join(', ')] : [] };
  }
  /* SpigotMC via the Spiget API (search + versions); jars come from Spiget's CDN, which allows browser downloads. */
  // Vanilla Tweaks: no CORS, so everything goes through the NPM proxy at /gg/fetch/vt/
  var VT = '/gg/fetch/vt/', vtCache = {};
  var VT_FILE = /^(.+) v([\d.]+) \(MC [\d.]+\)\.zip(\.disabled)?$/i;
  function vtVer(mc) { return String(mc || '').split('.').slice(0, 2).join('.'); }
  function vtIcon(ver, name) { return VT + 'assets/resources/icons/datapacks/' + ver + '/' + encodeURIComponent(name) + '.png'; }
  async function vtPacks(mc) {
    var ver = vtVer(mc);
    if (!vtCache[ver]) vtCache[ver] = getJson(VT + 'assets/resources/json/' + ver + '/dpcategories.json').then(function (j) {
      var out = [];
      j.categories.forEach(function (c) { c.packs.forEach(function (p) { out.push({ source: 'vanillatweaks', id: 'vt:' + p.name, slug: p.name, name: p.display, author: 'Vanilla Tweaks', desc: p.description, icon: vtIcon(ver, p.name), updated: p.lastupdated ? new Date(p.lastupdated * 1000).toISOString() : '', cats: [], mc: mc, url: 'https://vanillatweaks.net/picker/datapacks/', vtCat: c.category, vtVersion: p.version }); }); });
      return out;
    }).catch(function (e) { delete vtCache[ver]; throw e; });
    return vtCache[ver];
  }
  async function vtSearch(q, info, sort, offset, cat) {
    if (info.kind !== 'datapacks' || cat) return []; // its categories do not map to Modrinth's
    var all = (await vtPacks(info.mc)).filter(function (p) { return !q || (p.name + ' ' + p.desc).toLowerCase().indexOf(q.toLowerCase()) >= 0; });
    if (sort === 'newest' || sort === 'updated') all = all.slice().sort(function (a, b) { return a.updated < b.updated ? 1 : -1; });
    return all.slice(offset || 0, (offset || 0) + PAGE);
  }
  async function vtVersion(item, info) {
    var p = (await vtPacks(info.mc)).filter(function (x) { return x.slug === item.slug; })[0];
    if (!p) return null;
    var ver = vtVer(info.mc);
    return { versionId: p.vtVersion, version: p.vtVersion, published: '', url: VT, file: p.slug + ' v' + p.vtVersion + ' (MC ' + ver + ').zip', deps: [], notes: [],
      getBlob: async function () { // the site zips the chosen packs on request; the pack is one zip inside that zip
        var r = await fetch(VT + 'assets/server/zipdatapacks.php', { method: 'POST', body: new URLSearchParams({ packs: JSON.stringify({ [p.vtCat.toLowerCase()]: [p.slug] }), version: ver }) });
        var j = await r.json();
        if (j.status !== 'success') throw new Error(item.name + ': Vanilla Tweaks could not build the pack');
        var buf = await (await fetch(VT + j.link.replace(/^\//, ''))).arrayBuffer();
        var e = zipEntries(buf).filter(function (x) { return /\.zip$/i.test(x.name); })[0];
        if (!e) throw new Error(item.name + ': unexpected download from Vanilla Tweaks');
        return new Blob([await zipRead(buf, e)]);
      } };
  }
  var SPIGET = 'https://api.spiget.org/v2';
  var SPIGET_SORT = { relevance: '-downloads', downloads: '-downloads', follows: '-likes', newest: '-releaseDate', updated: '-updateDate' };
  function spItem(r) {
    return { source: 'spigot', id: 'spigot:' + r.id, slug: String(r.id), name: r.name, author: '', desc: r.tag, icon: r.icon && r.icon.url ? 'https://www.spigotmc.org/' + r.icon.url : '', downloads: r.downloads, follows: r.likes, updated: r.updateDate ? new Date(r.updateDate * 1000).toISOString() : '', cats: [], mc: (r.testedVersions || []).slice(-1)[0] || '', url: 'https://www.spigotmc.org/resources/' + r.id, premium: r.premium };
  }
  async function spSearch(q, info, sort, offset, cat) {
    if (!info.spigot || cat) return []; // Spiget categories do not map to Modrinth's
    var qs = '?size=' + PAGE + '&page=' + (Math.floor((offset || 0) / PAGE) + 1) + '&sort=' + (SPIGET_SORT[sort] || '-downloads');
    var list = await getJson(q ? SPIGET + '/search/resources/' + encodeURIComponent(q) + qs + '&field=name' : SPIGET + '/resources' + qs);
    return (list || []).filter(function (r) { return !r.premium; }).map(spItem);
  }
  async function spVersion(id) {
    var res = await getJson(SPIGET + '/resources/' + id);
    var v = await getJson(SPIGET + '/resources/' + id + '/versions/latest');
    var external = res.external || (res.file && res.file.type && res.file.type !== '.jar');
    var safe = function (x) { return String(x || '').replace(/[^A-Za-z0-9._-]+/g, ''); };
    return { versionId: String(v.id), version: v.name, published: v.releaseDate ? new Date(v.releaseDate * 1000).toISOString() : '', url: external ? null : 'https://cdn.spiget.org/file/spiget-resources/' + id + '.jar', external: external ? 'https://www.spigotmc.org/resources/' + id : null, file: (safe(res.name.split(/[|\-–:(\[]/)[0]) || 'plugin') + '-' + (safe(v.name) || v.id) + '.jar', deps: [], notes: [] };
  }
  async function spByName(meta, target) {
    var list = await getJson(SPIGET + '/search/resources/' + encodeURIComponent(meta.name) + '?field=name&size=10&sort=-downloads');
    var r = (list || []).filter(function (x) { return !x.premium && (norm(x.name) === target || norm(x.name.split(/[|\-–:(\[]/)[0]) === target); })[0];
    if (!r) return null;
    var it = spItem(r), v = null;
    if (meta.version) {
      var vs = await getJson(SPIGET + '/resources/' + r.id + '/versions?size=100&sort=-releaseDate');
      v = (vs || []).filter(function (x) { return norm(x.name) === norm(meta.version) || sameVersion(x.name, meta.version); })[0];
    }
    return { source: 'spigot', id: it.id, slug: it.slug, name: it.name.split(/\s[|\-–]\s/)[0], icon: it.icon, url: it.url, version: v ? v.name : (meta.version || '?'), versionId: v ? String(v.id) : '', published: v && v.releaseDate ? new Date(v.releaseDate * 1000).toISOString() : '', byName: true };
  }
  /* GitHub releases and Jenkins builds. Their downloads go through the panel's own /gg/fetch/ proxy (Nginx Proxy Manager,
     logged-in users only) because those sites do not allow downloads from a browser page. */
  function fileBase(name) { return norm(String(name).replace(/\.(jar|zip)(\.disabled)?$/i, '').replace(/[-_ ]v?\d[\w.+-]*$/, '')); }
  function viaProxy(path) { return path.split('/').map(function (x) { return encodeURIComponent(decodeURIComponent(x)); }).join('/'); }
  var JENKINS = [
    { match: /^essentialsx/, name: 'EssentialsX', base: '/gg/fetch/ender/job/EssentialsX/', page: 'https://ci.ender.zone/job/EssentialsX/' }
  ];
  function jenkinsFor(file) { var b = fileBase(file); return /-dev\+/i.test(file) ? JENKINS.filter(function (j) { return j.match.test(b); })[0] : null; }
  async function ghVersion(m) {
    var rel = await getJson('https://api.github.com/repos/' + m.repo + '/releases/latest');
    var asset = (rel.assets || []).filter(function (a) { return fileBase(a.name) === m.base && /\.jar$/i.test(a.name); })[0];
    if (!asset) return null;
    return { versionId: rel.tag_name, version: rel.tag_name.replace(/^v/i, ''), published: rel.published_at || '', url: viaProxy('/gg/fetch/gh/' + m.repo + '/releases/download/' + rel.tag_name + '/' + asset.name), file: asset.name, deps: [], notes: [] };
  }
  async function jkVersion(m) {
    var j = JENKINS.filter(function (x) { return x.base === m.jenkins; })[0];
    if (!j) return null;
    var b = await getJson(j.base + 'lastSuccessfulBuild/api/json?tree=number,timestamp,artifacts[fileName,relativePath]');
    var art = (b.artifacts || []).filter(function (a) { return fileBase(a.fileName) === m.base; })[0];
    if (!art) return null;
    var ver = art.fileName.replace(/\.jar$/i, '').replace(/^.*?[-_ ](?=v?\d)/, '');
    return { versionId: String(b.number), version: ver, published: b.timestamp ? new Date(b.timestamp).toISOString() : '', url: viaProxy(j.base + 'lastSuccessfulBuild/artifact/' + art.relativePath), file: art.fileName, deps: [], notes: [] };
  }
  var SOURCE_NAME = { modrinth: 'Modrinth', hangar: 'Hangar', spigot: 'SpigotMC', github: 'GitHub', jenkins: 'Jenkins', vanillatweaks: 'Vanilla Tweaks' };
  function latest(item, info) {
    if (item.source === 'hangar') return hgVersion(item.slug, info);
    if (item.source === 'spigot') return spVersion(item.slug);
    if (item.source === 'github') return ghVersion(item);
    if (item.source === 'jenkins') return jkVersion(item);
    if (item.source === 'vanillatweaks') return vtVersion(item, info);
    return mrVersion(item.id, info);
  }

  /* ================= manifest + backups ================= */
  var MAN = '.gg-plugins.json';
  async function loadMan(id, dir) {
    try { var r = await api(fpath(id, dir + '/' + MAN)); if (!r.ok) return { files: {}, checked: {} }; var m = JSON.parse(await r.text()); m.files = m.files || {}; m.checked = m.checked || {}; return m; } catch (e) { return { files: {}, checked: {} }; }
  }
  function saveMan(ctx) { return putFile(ctx.id, ctx.info.dir + '/' + MAN, new Blob([JSON.stringify(ctx.man, null, 1)], { type: 'application/json' })); }
  async function backup(ctx, file) {
    var dir = ctx.info.dir;
    await mkdir(ctx.id, dir + '/.gg-backup');
    var ts = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    await putFile(ctx.id, dir + '/.gg-backup/' + ts + '_' + file, await getBlob(ctx.id, dir + '/' + file));
  }

  /* ================= recognise files added by hand ================= */
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function vparts(v) { return String(v || '').replace(/^v/i, '').split(/[^0-9]+/).filter(Boolean).slice(0, 4).map(Number); }
  function sameVersion(a, b) { var x = vparts(a), y = vparts(b); return x.length > 0 && x.join('.') === y.join('.'); }
  // true when version a is higher than version b (numeric parts only)
  function newer(a, b) {
    var x = vparts(a), y = vparts(b);
    if (!x.length || !y.length) return false;
    for (var i = 0; i < Math.max(x.length, y.length); i++) { var p = x[i] || 0, q = y[i] || 0; if (p !== q) return p > q; }
    return false;
  }

  // Minimal zip reader (central directory + deflate via DecompressionStream). No zip64: jars and .mrpack files are small.
  function zipEntries(buf) {
    var u8 = new Uint8Array(buf), dv = new DataView(buf), e;
    for (e = u8.length - 22; e >= Math.max(0, u8.length - 65557); e--) if (dv.getUint32(e, true) === 0x06054b50) break;
    if (e < 0 || e < u8.length - 65557) return null;
    var count = dv.getUint16(e + 10, true), off = dv.getUint32(e + 16, true), dec = new TextDecoder(), list = [];
    for (var i = 0; i < count && off + 46 <= u8.length; i++) {
      if (dv.getUint32(off, true) !== 0x02014b50) break;
      var nlen = dv.getUint16(off + 28, true), xlen = dv.getUint16(off + 30, true), clen = dv.getUint16(off + 32, true);
      list.push({ name: dec.decode(u8.subarray(off + 46, off + 46 + nlen)), method: dv.getUint16(off + 10, true), size: dv.getUint32(off + 20, true), local: dv.getUint32(off + 42, true) });
      off += 46 + nlen + xlen + clen;
    }
    return list;
  }
  async function zipRead(buf, f) {
    var u8 = new Uint8Array(buf), dv = new DataView(buf), lo = f.local;
    var begin = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), data = u8.subarray(begin, begin + f.size);
    if (f.method === 0) return data.slice();
    if (f.method === 8 && window.DecompressionStream) return new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    throw new Error('Unsupported zip compression');
  }
  // Name + version from the plugin or mod's own metadata file inside the jar.
  var META_FILES = ['paper-plugin.yml', 'plugin.yml', 'bungee.yml', 'velocity-plugin.json', 'fabric.mod.json', 'quilt.mod.json', 'META-INF/neoforge.mods.toml', 'META-INF/mods.toml'];
  async function readPluginMeta(buf) {
    var list = zipEntries(buf);
    if (!list) return null;
    var key = META_FILES.filter(function (k) { return list.some(function (x) { return x.name === k; }); })[0];
    if (!key) return null;
    var text = new TextDecoder().decode(await zipRead(buf, list.filter(function (x) { return x.name === key; })[0]));
    var meta = null;
    try {
      if (key === 'fabric.mod.json') { var j = JSON.parse(text); meta = { name: j.name || j.id, version: j.version }; }
      else if (key === 'quilt.mod.json') { var q = JSON.parse(text).quilt_loader || {}; meta = { name: (q.metadata || {}).name || q.id, version: q.version }; }
      else if (/\.json$/.test(key)) { var v = JSON.parse(text); meta = { name: v.name || v.id, version: v.version }; }
      else if (/\.toml$/.test(key)) {
        var mods = text.split(/\[\[mods\]\]/)[1] || '';
        var t = function (k) { var m = new RegExp('^\\s*' + k + '\\s*=\\s*["\']([^"\']+)', 'm').exec(mods); return m ? m[1] : ''; };
        meta = { name: t('displayName') || t('modId'), version: t('version') };
      } else {
        var get = function (k) { var m = text.match(new RegExp('^' + k + '\\s*:\\s*[\'"]?([^\'"\\r\\n#]+)', 'm')); return m ? m[1].trim() : ''; };
        meta = { name: get('name'), version: get('version') };
      }
    } catch (e) { return null; }
    if (meta && /\$\{/.test(meta.version || '')) meta.version = '';
    return meta && meta.name ? meta : null;
  }

  async function hangarByHash(name, sha, info) {
    if (!name || name.length < 2) return null;
    var j = await getJson('https://hangar.papermc.io/api/v1/projects?limit=3&q=' + encodeURIComponent(name) + '&platform=' + info.hangar);
    for (var a = 0; a < (j.result || []).length; a++) {
      var p = j.result[a];
      var vs = await getJson('https://hangar.papermc.io/api/v1/projects/' + encodeURIComponent(p.namespace.slug) + '/versions?limit=25&platform=' + info.hangar);
      for (var b = 0; b < (vs.result || []).length; b++) {
        var v = vs.result[b], d = (v.downloads || {})[info.hangar];
        if (d && d.fileInfo && d.fileInfo.sha256Hash === sha) {
          return { source: 'hangar', id: 'hangar:' + p.namespace.owner + '/' + p.namespace.slug, slug: p.namespace.slug, name: p.name, icon: p.avatarUrl || '', url: 'https://hangar.papermc.io/' + p.namespace.owner + '/' + p.namespace.slug, version: v.name, versionId: v.name, published: v.createdAt || '' };
        }
      }
    }
    return null;
  }

  // Finds the project by the plugin's own name, then the matching version if it exists there.
  async function matchByName(meta, info) {
    var target = norm(meta.name);
    if (target.length < 2) return null;
    try {
      var facets = [info.loaders.map(function (l) { return 'categories:' + l; })];
      var j = await getJson('https://api.modrinth.com/v2/search?limit=10&query=' + encodeURIComponent(meta.name) + '&facets=' + encodeURIComponent(JSON.stringify(facets)));
      var h = j.hits.filter(function (x) { return norm(x.title) === target || norm(x.slug) === target; })[0];
      if (h) {
        var vs = await getJson('https://api.modrinth.com/v2/project/' + h.project_id + '/version?loaders=' + encodeURIComponent(JSON.stringify(info.loaders)));
        var mv = meta.version ? (vs.filter(function (v) { return norm(v.version_number) === norm(meta.version); })[0] || vs.filter(function (v) { return sameVersion(v.version_number, meta.version); })[0]) : null;
        return { source: 'modrinth', id: h.project_id, slug: h.slug, name: h.title, icon: h.icon_url || '', url: 'https://modrinth.com/' + h.project_type + '/' + h.slug, version: mv ? mv.version_number : (meta.version || '?'), versionId: mv ? mv.id : '', published: mv ? mv.date_published : '', byName: true };
      }
    } catch (e) { }
    if (info.hangar) {
      try {
        var hj = await getJson('https://hangar.papermc.io/api/v1/projects?limit=10&q=' + encodeURIComponent(meta.name) + '&platform=' + info.hangar);
        var p = (hj.result || []).filter(function (x) { return norm(x.name) === target || norm(x.namespace.slug) === target; })[0];
        if (p) {
          var hv = await getJson('https://hangar.papermc.io/api/v1/projects/' + encodeURIComponent(p.namespace.slug) + '/versions?limit=50&platform=' + info.hangar);
          var v = meta.version ? (hv.result || []).filter(function (x) { return norm(x.name) === norm(meta.version) || sameVersion(x.name, meta.version); })[0] : null;
          return { source: 'hangar', id: 'hangar:' + p.namespace.owner + '/' + p.namespace.slug, slug: p.namespace.slug, name: p.name, icon: p.avatarUrl || '', url: 'https://hangar.papermc.io/' + p.namespace.owner + '/' + p.namespace.slug, version: v ? v.name : (meta.version || '?'), versionId: v ? v.name : '', published: v ? v.createdAt : '', byName: true };
        }
      } catch (e) { }
    }
    if (info.spigot) { try { return await spByName(meta, target); } catch (e) { } }
    return null;
  }

  var CHECK_VERSION = 5; // bump to re-check files that were not recognised by an older version of this script
  // Recognises jars that were not installed through this tab: exact hash (Modrinth, Hangar), then the name inside the jar.
  async function identify(ctx) {
    if (ctx.identifying) return 0;
    if (ctx.info.kind === 'datapacks') {
      var vtFix = false;
      Object.keys(ctx.man.files).forEach(function (f) { var m = ctx.man.files[f], ic = m.source === 'vanillatweaks' && vtIcon(vtVer(ctx.info.mc), m.slug); if (ic && m.icon !== ic) { m.icon = ic; vtFix = true; } });
      if (vtFix) saveMan(ctx).catch(function () { });
      var vtNew = ctx.files.filter(function (f) { return !ctx.man.files[f.name] && VT_FILE.test(f.name); });
      if (vtNew.length) {
        var packs = await vtPacks(ctx.info.mc).catch(function () { return []; });
        vtNew.forEach(function (f) {
          var m = f.name.match(VT_FILE), p = packs.filter(function (x) { return x.slug === m[1].toLowerCase(); })[0];
          if (p) ctx.man.files[f.name] = { source: 'vanillatweaks', id: p.id, slug: p.slug, name: p.name, icon: p.icon, url: p.url, version: m[2], versionId: m[2], published: '' };
        });
        await saveMan(ctx);
      }
    }
    var checked0 = ctx.man.checkedV === CHECK_VERSION ? (ctx.man.checked || {}) : {};
    var dir = ctx.info.dir;
    var todo = ctx.files.filter(function (f) {
      var m = ctx.man.files[f.name];
      if (m) return jenkinsFor(f.name) && m.source !== 'jenkins'; // dev builds: follow their Jenkins job instead of releases
      return checked0[f.name] !== f.size;
    });
    if (!todo.length) return 0;
    ctx.identifying = true;
    var newFiles = {}, newChecked = {}, found = 0, failed = [];
    try {
      var info = {};
      for (var i = 0; i < todo.length; i++) {
        var f = todo[i];
        try {
          var buf = await (await getBlob(ctx.id, dir + '/' + f.name)).arrayBuffer();
          info[f.name] = { sha1: hex(await crypto.subtle.digest('SHA-1', buf)), sha256: hex(await crypto.subtle.digest('SHA-256', buf)), meta: await readPluginMeta(buf).catch(function () { return null; }) };
        } catch (e) { failed.push(f.name); }
      }
      var names = Object.keys(info), mr = {}, projs = {};
      if (names.length) {
        try {
          var r = await fetch('https://api.modrinth.com/v2/version_files', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ hashes: names.map(function (k) { return info[k].sha1; }), algorithm: 'sha1' }) });
          if (r.ok) mr = await r.json();
          var pids = Object.keys(mr).map(function (k) { return mr[k].project_id; }).filter(function (x, n, all) { return all.indexOf(x) === n; });
          if (pids.length) (await getJson('https://api.modrinth.com/v2/projects?ids=' + encodeURIComponent(JSON.stringify(pids)))).forEach(function (p) { projs[p.id] = p; });
        } catch (e) { }
      }
      for (var k = 0; k < names.length; k++) {
        var file = names[k], it = info[file], v = mr[it.sha1], p = v && projs[v.project_id], hit = null;
        if (p) hit = { source: 'modrinth', id: p.id, slug: p.slug, name: p.title, icon: p.icon_url || '', url: 'https://modrinth.com/' + p.project_type + '/' + p.slug, version: v.version_number, versionId: v.id, published: v.date_published || '' };
        var guess = it.meta ? it.meta.name : file.replace(/\.jar(\.disabled)?$/i, '').replace(/[-_ ]?v?\d.*$/, '').replace(/[-_](paper|bukkit|spigot)$/i, '');
        if (!hit && ctx.info.hangar) { try { hit = await hangarByHash(guess, it.sha256, ctx.info); } catch (e) { } }
        var jk = jenkinsFor(file);
        if (jk) hit = { source: 'jenkins', id: 'jenkins:' + jk.base + fileBase(file), jenkins: jk.base, base: fileBase(file), name: it.meta ? it.meta.name : jk.name, icon: (ctx.man.files[file] || {}).icon || '', url: jk.page, version: file.replace(/\.jar(\.disabled)?$/i, '').replace(/^.*?[-_ ](?=v?\d)/, ''), versionId: '', published: '', byName: true };
        if (!hit && it.meta) hit = await matchByName(it.meta, ctx.info);
        if (hit) { newFiles[file] = hit; found++; } else newChecked[file] = (todo.filter(function (x) { return x.name === file; })[0] || {}).size;
      }
      // Files still unknown: look in the GitHub releases of plugins we do know (add-ons such as InvSee++_Give ship there).
      var left = names.filter(function (f) { return !newFiles[f]; });
      if (left.length) {
        try {
          var all = Object.assign({}, ctx.man.files, newFiles), mids = [], others = [], repos = [];
          Object.keys(all).forEach(function (f) {
            var m = all[f];
            if (m.source === 'modrinth') { if (mids.indexOf(m.id) < 0) mids.push(m.id); }
            else if ((m.source === 'hangar' || m.source === 'spigot') && others.indexOf(m) < 0) others.push(m);
          });
          var addRepo = function (text) { var mm = /github\.com\/([\w.-]+\/[\w.-]+)/i.exec(text || ''); if (!mm) return; var r = mm[1].replace(/\.git$/, ''); if (repos.indexOf(r) < 0) repos.push(r); };
          if (mids.length) (await getJson('https://api.modrinth.com/v2/projects?ids=' + encodeURIComponent(JSON.stringify(mids)))).forEach(function (pr) { addRepo(pr.source_url); });
          // Hangar and SpigotMC keep the source link somewhere in the project data (only runs while unknown files are left, once per file)
          for (var o = 0; o < others.length; o++) {
            var om = others[o];
            try { addRepo(JSON.stringify(om.source === 'hangar' ? await getJson('https://hangar.papermc.io/api/v1/projects/' + encodeURIComponent(om.slug)) : await getJson(SPIGET + '/resources/' + om.slug))); } catch (e) { }
          }
          for (var g = 0; g < repos.length && left.length; g++) {
            var rel = await getJson('https://api.github.com/repos/' + repos[g] + '/releases/latest').catch(function () { return null; });
            if (!rel) continue;
            left = left.filter(function (f) {
              var a = (rel.assets || []).filter(function (x) { return /\.jar$/i.test(x.name) && fileBase(x.name) === fileBase(f); })[0];
              if (!a) return true;
              var meta = info[f].meta;
              newFiles[f] = { source: 'github', id: 'github:' + repos[g] + ':' + fileBase(f), repo: repos[g], base: fileBase(f), name: meta ? meta.name : f.replace(/\.jar(\.disabled)?$/i, ''), icon: '', url: 'https://github.com/' + repos[g], version: meta && meta.version ? meta.version : '?', versionId: '', published: '', byName: true };
              delete newChecked[f]; found++;
              return false;
            });
          }
        } catch (e) { }
      }
      if (ctx.man.checkedV !== CHECK_VERSION) { ctx.man.checked = {}; ctx.man.checkedV = CHECK_VERSION; }
      Object.assign(ctx.man.files, newFiles);
      Object.assign(ctx.man.checked, newChecked);
      await saveMan(ctx);
      var packFiles = (ctx.man.pack && ctx.man.pack.files) || [];
      found = Object.keys(newFiles).filter(function (f) { return packFiles.indexOf(dir + '/' + f) < 0; }).length;
      if (found) msg(ctx, 'ok', 'Recognised ' + found + ' file' + (found > 1 ? 's' : '') + ' that ' + (found > 1 ? 'were' : 'was') + ' added by hand; they can now be updated here.');
      if (failed.length) msg(ctx, 'err', 'Could not read: ' + failed.join(', '));
    } catch (e) { msg(ctx, 'err', 'Could not check files added by hand: ' + e.message); }
    ctx.identifying = false;
    return found;
  }

  /* ================= actions ================= */
  async function install(ctx, item, seen) {
    seen = seen || {};
    if (seen[item.id]) return;
    seen[item.id] = 1;
    var info = ctx.info, dir = info.dir;
    if (info.kind === 'datapacks' && !ctx.dirMade) { await mkdir(ctx.id, dir.split('/')[0]); await mkdir(ctx.id, dir); ctx.dirMade = 1; }
    var v = await latest(item, info);
    if (!v) throw new Error(item.name + ': no version for ' + info.label + (info.anyVersion ? '' : ' ' + info.mc));
    if (!v.url) {
      if (v.external) { window.open(v.external, '_blank'); throw new Error(item.name + ' is only available from an external site; its download page was opened.'); }
      throw new Error(item.name + ': no download found');
    }
    var blob;
    if (v.getBlob) blob = await v.getBlob();
    else { var r = await fetch(v.url); if (!r.ok) throw new Error(item.name + ': download failed (' + r.status + ')'); blob = await r.blob(); }
    await mkdir(ctx.id, dir);
    var files = Object.keys(ctx.man.files);
    var existing = (ctx.files || []).map(function (f) { return f.name; });
    var old = files.filter(function (f) { return ctx.man.files[f].id === item.id && existing.indexOf(f) >= 0; })[0];
    if (old) { await backup(ctx, old); if (old !== v.file) await delFile(ctx.id, dir + '/' + old); delete ctx.man.files[old]; }
    else if (existing.indexOf(v.file) >= 0) { await backup(ctx, v.file); }
    await putFile(ctx.id, dir + '/' + v.file, blob);
    ctx.man.files[v.file] = { source: item.source, id: item.id, slug: item.slug, name: item.name, icon: item.icon || '', url: item.url, version: v.version, versionId: v.versionId, published: v.published || '' };
    await saveMan(ctx);
    ctx.changed = true;
    msg(ctx, 'ok', (old ? 'Updated ' : 'Installed ') + item.name + ' ' + v.version + (v.notes.length ? ' — ' + v.notes.join('; ') : ''));
    for (var i = 0; i < v.deps.length; i++) {
      var dep = v.deps[i];
      if (seen[dep] || files.some(function (f) { return ctx.man.files[f].id === dep; })) continue;
      var dp = await mrProject(dep);
      msg(ctx, 'ok', 'Also installing required dependency: ' + dp.name);
      await install(ctx, dp, seen);
    }
  }
  async function toggle(ctx, file) {
    var dir = ctx.info.dir, on = !/\.disabled$/.test(file);
    var target = on ? file + '.disabled' : file.replace(/\.disabled$/, '');
    await putFile(ctx.id, dir + '/' + target, await getBlob(ctx.id, dir + '/' + file));
    await delFile(ctx.id, dir + '/' + file);
    if (ctx.man.files[file]) { ctx.man.files[target] = ctx.man.files[file]; delete ctx.man.files[file]; await saveMan(ctx); }
    ctx.changed = true;
    msg(ctx, 'ok', (on ? 'Disabled ' : 'Enabled ') + niceName(ctx, target));
  }
  async function remove(ctx, file) {
    var dir = ctx.info.dir;
    await backup(ctx, file);
    await delFile(ctx.id, dir + '/' + file);
    var name = niceName(ctx, file);
    if (ctx.man.files[file]) { delete ctx.man.files[file]; await saveMan(ctx); }
    ctx.changed = true;
    msg(ctx, 'ok', 'Removed ' + name + ' (a copy is kept in ' + dir + '/.gg-backup)');
  }
  async function restart(ctx) {
    await api('/servers/' + ctx.id + '/stop', { method: 'POST' });
    for (var i = 0; i < 90; i++) { await sleep(1000); var s = await (await api('/servers/' + ctx.id + '/status')).json(); if (!s.running) break; }
    var r = await api('/servers/' + ctx.id + '/start', { method: 'POST' });
    if (!r.ok) throw new Error('Start failed (' + r.status + ')');
  }
  function niceName(ctx, file) { var m = ctx.man.files[file]; return m ? m.name : file.replace(/\.(jar|zip)(\.disabled)?$/, ''); }

  /* ================= server jar updates (Paper builds of the same Minecraft version) ================= */
  // Only newer builds of the same Minecraft version: switching versions can break worlds and plugins.
  // The jar is swapped in place (no reinstall, so server.properties etc. stay as they are) after a backup copy.
  function jarInfo(ctx) {
    var def = ctx.info.def || {}, data = def.data || {};
    var cmd = (def.run && def.run.command) || '';
    return { build: data.build ? String(data.build.value) : '', jar: (/-jar\s+(\S+)/.exec(cmd) || [])[1] || 'paper.jar' };
  }
  // The PufferPanel setting can be stale (jar swapped by hand), so the real Minecraft version + build come from the
  // jar itself: its sha256 is matched against PaperMC's build checksums. Cached in the manifest until the jar changes.
  async function realPaperVersion(ctx) {
    var cur = jarInfo(ctx), root = (await listDir(ctx.id, '')) || [];
    var jf = root.filter(function (f) { return f.name === cur.jar; })[0];
    if (!jf) return null;
    var pm = ctx.info.dir === 'plugins' ? ctx.man : await loadMan(ctx.id, 'plugins'), c = pm.jar; // the cache lives in the plugins manifest
    if (c && c.size === jf.size && c.mtime === jf.modifyTime) return c;
    var dirs = ((await listDir(ctx.id, 'versions')) || []).filter(function (f) { return !f.isFile && /^\d/.test(f.name); }).map(function (f) { return f.name; });
    if (ctx.info.mc && dirs.indexOf(ctx.info.mc) < 0) dirs.push(ctx.info.mc);
    dirs.sort(function (a, b) { return newer(a, b) ? -1 : newer(b, a) ? 1 : 0; });
    var sha = hex(await crypto.subtle.digest('SHA-256', await (await getBlob(ctx.id, cur.jar)).arrayBuffer()));
    var res = { size: jf.size, mtime: jf.modifyTime, mc: '', build: '' };
    for (var i = 0; i < dirs.length && !res.mc; i++) {
      try {
        var builds = await getJson('https://fill.papermc.io/v3/projects/paper/versions/' + encodeURIComponent(dirs[i]) + '/builds');
        var hit = builds.filter(function (b) { var d = b.downloads && b.downloads['server:default']; return d && d.checksums && d.checksums.sha256 === sha; })[0];
        if (hit) { res.mc = dirs[i]; res.build = String(hit.id); }
      } catch (e) { }
    }
    pm.jar = res;
    // a fresh server has no plugins folder yet; without it the cache cannot be saved and the 50 MB jar is hashed on every visit
    mkdir(ctx.id, 'plugins').then(function () { return putFile(ctx.id, 'plugins/' + MAN, new Blob([JSON.stringify(pm, null, 1)], { type: 'application/json' })); }).catch(function () { });
    return res;
  }
  async function checkJar(ctx) {
    var box = ctx.el.querySelector('.gg-m-jar');
    if (!box || ctx.info.label !== 'Paper' || !ctx.info.mc) return;
    var cur = jarInfo(ctx), builds;
    if (ctx.realJar && ctx.realJar.build) cur.build = ctx.realJar.build;
    try { builds = await getJson('https://fill.papermc.io/v3/projects/paper/versions/' + encodeURIComponent(ctx.info.mc) + '/builds'); }
    catch (e) { box.innerHTML = '<div class="gg-m-sub">Server jar: could not check PaperMC (' + esc(e.message) + ')</div>'; return; }
    var newest = builds.filter(function (b) { return b.channel === 'STABLE'; })[0] || builds[0];
    if (!newest) return;
    var head = 'Server jar: <b>Paper ' + esc(ctx.info.mc) + '</b> · build ' + esc(cur.build || '?');
    if (cur.build && +cur.build >= newest.id) { box.innerHTML = '<div class="gg-m-jarline">' + head + ' <span class="gg-m-badge">up to date</span></div>'; return; }
    var newer = builds.filter(function (b) { return !cur.build || b.id > +cur.build; }).slice(0, 12);
    var changes = [];
    newer.forEach(function (b) { (b.commits || []).forEach(function (c) { changes.push('#' + b.id + ' ' + String(c.message || '').split('\n')[0]); }); });
    box.innerHTML = '<div class="gg-m-jarbox"><div class="gg-m-jarline">' + head + ' → <b>build ' + newest.id + '</b> available <span class="gg-m-sub">(' + ago(newest.time) + ')</span>' +
      '<button class="gg-m-btn gold" data-jar>Update server jar</button></div>' +
      (changes.length ? '<details><summary>What changed (' + changes.length + ')</summary><ul>' + changes.slice(0, 40).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></details>' : '') + '</div>';
    var btn = box.querySelector('[data-jar]');
    btn.onclick = function () { busy(ctx, btn, 'Updating…', function () { return updateJar(ctx, newest, cur); }).then(function () { checkJar(ctx); }); };
  }
  async function updateJar(ctx, build, cur) {
    var url = build.downloads && build.downloads['server:default'] && build.downloads['server:default'].url;
    if (!url) throw new Error('No download for build ' + build.id);
    var r = await fetch(url);
    if (!r.ok) throw new Error('Download failed (' + r.status + ')');
    var blob = await r.blob(), head = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
    if (blob.size < 1e6 || head[0] !== 0x50 || head[1] !== 0x4b) throw new Error('The download does not look like a jar; nothing was changed.');
    var backupName = cur.jar + '.bak-build' + (cur.build || 'unknown');
    await putFile(ctx.id, backupName, await getBlob(ctx.id, cur.jar));
    await putFile(ctx.id, cur.jar, blob);
    var def = await (await api('/servers/' + ctx.id + '/definition')).json();
    if (def.data && def.data.build) {
      def.data.build.value = def.data.build.type === 'integer' ? build.id : String(build.id);
      // keep the Minecraft version in the settings in line with the jar, so a later reinstall cannot downgrade the world
      if (def.data.version && String(def.data.version.value) !== ctx.info.mc) def.data.version.value = ctx.info.mc;
      var w = await api('/servers/' + ctx.id + '/definition', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(def) });
      if (!w.ok) msg(ctx, 'err', 'Jar updated, but the build number in the server settings could not be saved (' + w.status + ').');
      ctx.info.def = def;
    }
    ctx.man.jar = null; ctx.realJar = { mc: ctx.info.mc, build: String(build.id) };
    ctx.changed = true;
    msg(ctx, 'ok', 'Server jar updated to Paper ' + ctx.info.mc + ' build ' + build.id + '. The old jar is kept as ' + backupName + '.');
  }

  /* ================= modpacks (.mrpack from Modrinth) ================= */
  function safePath(p) { return !!p && !/(^|[\/\\])\.\.([\/\\]|$)/.test(p) && !/^[\/\\]/.test(p) && !/^[a-z]:/i.test(p); }
  async function fetchAny(urls) {
    for (var i = 0; i < (urls || []).length; i++) {
      var u = urls[i];
      try { var r = await fetch(u); if (r.ok) return await r.blob(); } catch (e) { }
      var gh = /^https:\/\/github\.com\/([^\/]+\/[^\/]+\/releases\/download\/.+)$/.exec(u); // GitHub release files: through the panel proxy
      if (gh) { try { var r2 = await fetch(viaProxy('/gg/fetch/gh/' + gh[1])); if (r2.ok) return await r2.blob(); } catch (e) { } }
    }
    throw new Error('download failed');
  }
  function packStatus(ctx, text) { var el = ctx.el.querySelector('.gg-m-jar'); if (el) el.innerHTML = '<div class="gg-m-jarbox"><div class="gg-m-jarline">' + esc(text) + '</div></div>'; }
  async function packVersion(it, info) {
    var base = 'https://api.modrinth.com/v2/project/' + it.id + '/version?loaders=' + encodeURIComponent(JSON.stringify(info.loaders));
    var vs = await getJson(base + '&game_versions=' + encodeURIComponent(JSON.stringify([info.mc])));
    if (vs.length) return vs.filter(function (x) { return x.version_type === 'release'; })[0] || vs[0];
    var all = await getJson(base), mcs = [];
    all.forEach(function (v) { v.game_versions.forEach(function (g) { if (/^\d+(\.\d+)+$/.test(g) && mcs.indexOf(g) < 0) mcs.push(g); }); });
    mcs.sort(function (a, b) { return newer(a, b) ? -1 : 1; });
    throw new Error(it.name + ' has no version for ' + info.label + ' ' + info.mc + '. It is made for Minecraft ' + mcs.slice(0, 6).join(', ') + '. Make a server with that Minecraft version (or change the game version in Instellingen and reinstall) and install it there.');
  }
  // Installs (or updates) a modpack into this server: mods from the index, then overrides/ and server-overrides/.
  // Files from the previous version of the same pack that are no longer in it are backed up and removed (mods/ only).
  // Ids a Fabric/Quilt jar provides (incl. one level of bundled jars), what it hard-depends on, and whether it is client-only.
  async function modMeta(blob) {
    var out = { ids: [], deps: [], client: false };
    async function read(buf, top) {
      var es = zipEntries(buf) || [], j = es.filter(function (e) { return e.name === 'fabric.mod.json' || e.name === 'quilt.mod.json'; })[0];
      if (j) {
        try {
          var m = JSON.parse(new TextDecoder().decode(await zipRead(buf, j)).replace(/[\r\n\t]+/g, ' '));
          var q = m.quilt_loader || {}, id = m.id || q.id;
          if (id) out.ids.push(id);
          (m.provides || q.provides || []).forEach(function (p) { out.ids.push(typeof p === 'string' ? p : p.id); });
          if (top) {
            out.client = m.environment === 'client' || (m.minecraft && m.minecraft.environment === 'client');
            out.deps = Object.keys(m.depends || {}).concat((q.depends || []).map(function (d) { return typeof d === 'string' ? d : d.id; }).filter(function (d) { return d && !/^(quilt_loader|quilt_base)$/.test(d); }));
          }
        } catch (e) { }
      }
      if (top) for (var i = 0; i < es.length; i++) if (/^META-INF\/jars\/.+\.jar$/i.test(es[i].name)) { try { await read((await zipRead(buf, es[i])).buffer, false); } catch (e) { } }
    }
    try { await read(await blob.arrayBuffer(), true); } catch (e) { }
    return out;
  }
  // Packs often leave out libraries (and hide that with fabric_loader_dependencies.json) or keep mods that need client-only mods.
  // Fetch missing libraries from Modrinth; rename mods that still cannot load to .disabled. Never deletes anything.
  var CLIENT_CHECKERS = ['missingmodschecker']; // opens a window at startup, crashes a headless server
  async function fixPackDeps(ctx, metas, paths, needs) {
    var res = { added: [], off: [] }, loader = needs['quilt-loader'] ? 'quilt' : 'fabric', base = ['minecraft', 'java', 'fabricloader', 'fabric-loader'], tried = {};
    for (var round = 0; round < 4; round++) {
      var have = base.slice(), files = Object.keys(metas);
      files.forEach(function (f) { if (!metas[f].client) have = have.concat(metas[f].ids); });
      var bad = {};
      files.forEach(function (f) {
        var m = metas[f];
        if (m.ids.some(function (i) { return CLIENT_CHECKERS.indexOf(i) >= 0; })) { bad[f] = null; return; }
        if (!m.client) m.deps.forEach(function (d) { if (have.indexOf(d) < 0) (bad[f] = bad[f] || []).push(d); });
      });
      var miss = [];
      Object.keys(bad).forEach(function (f) { (bad[f] || []).forEach(function (d) { if (miss.indexOf(d) < 0 && !tried[d]) miss.push(d); }); });
      for (var i = 0; i < miss.length; i++) {
        var d = miss[i]; tried[d] = 1;
        try {
          var pr = null, slugs = [d, d.replace(/[-_](fabric|quilt)$/i, ''), d.replace(/_/g, '-')]; // mod id often differs from the Modrinth slug (balm-fabric -> balm)
          for (var s = 0; s < slugs.length && !pr; s++) { try { pr = await getJson('https://api.modrinth.com/v2/project/' + encodeURIComponent(slugs[s])); } catch (e) { } }
          if (!pr || pr.server_side === 'unsupported') continue;
          var vs = await getJson('https://api.modrinth.com/v2/project/' + pr.id + '/version?loaders=' + encodeURIComponent(JSON.stringify([loader])) + '&game_versions=' + encodeURIComponent(JSON.stringify([needs.minecraft])));
          var v = vs.filter(function (x) { return x.version_type === 'release'; })[0] || vs[0], fl = v && (v.files.filter(function (x) { return x.primary; })[0] || v.files[0]);
          if (!fl) continue;
          var b = await fetchAny([fl.url]), meta = await modMeta(b), p = 'mods/' + fl.filename;
          if (meta.ids.indexOf(d) < 0) continue; // slug matched a different mod
          await putFile(ctx.id, p, b); metas[p] = meta; paths.push(p); res.added.push(pr.title);
        } catch (e) { }
      }
      if (miss.length) continue; // re-check with the new libraries first
      var offs = Object.keys(bad);
      if (!offs.length) break;
      for (var k = 0; k < offs.length; k++) {
        var f = offs[k];
        await putFile(ctx.id, f + '.disabled', await getBlob(ctx.id, f));
        await delFile(ctx.id, f); // the copy above is the same file under the .disabled name
        delete metas[f]; paths[paths.indexOf(f)] = f + '.disabled';
        res.off.push(f.slice(5) + (bad[f] ? ' (needs ' + bad[f].join(', ') + ')' : ''));
      }
    }
    return res;
  }
  async function installPack(ctx, it) {
    var v = await packVersion(it, ctx.info);
    var f = v.files.filter(function (x) { return x.primary; })[0] || v.files[0];
    packStatus(ctx, 'Downloading ' + it.name + ' ' + v.version_number + '…');
    var buf = await (await fetch(f.url)).arrayBuffer();
    var entries = zipEntries(buf), idx = entries && entries.filter(function (e) { return e.name === 'modrinth.index.json'; })[0];
    if (!idx) throw new Error('This is not a valid Modrinth modpack.');
    var index = JSON.parse(new TextDecoder().decode(await zipRead(buf, idx)));
    var files = (index.files || []).filter(function (x) { return !(x.env && x.env.server === 'unsupported') && safePath(x.path); });
    // Packs often do not mark client-only mods; ask Modrinth which projects cannot run on a server and skip those.
    var skipped = [];
    try {
      var sha = files.map(function (x) { return x.hashes && x.hashes.sha1; }).filter(Boolean);
      if (sha.length) {
        var vf = await (await fetch('https://api.modrinth.com/v2/version_files', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ hashes: sha, algorithm: 'sha1' }) })).json();
        var pids = Object.keys(vf).map(function (k) { return vf[k].project_id; }).filter(function (x, n, all) { return all.indexOf(x) === n; });
        var side = {};
        for (var c = 0; c < pids.length; c += 100) (await getJson('https://api.modrinth.com/v2/projects?ids=' + encodeURIComponent(JSON.stringify(pids.slice(c, c + 100))))).forEach(function (pr) { side[pr.id] = pr; });
        files = files.filter(function (x) {
          var hv = x.hashes && vf[x.hashes.sha1], pr = hv && side[hv.project_id];
          if (pr && pr.server_side === 'unsupported') { skipped.push(pr.title); return false; }
          return true;
        });
      }
    } catch (e) { }
    var made = {}, done = 0, failed = [], queue = files.slice(), metas = {};
    async function worker() {
      while (queue.length) {
        var x = queue.shift();
        try { var blob = await fetchAny(x.downloads); if (/^mods\/[^\/]+\.jar$/i.test(x.path)) metas[x.path] = await modMeta(blob); await putDeep(ctx.id, x.path, blob, made); } catch (e) { failed.push(x.path.split('/').pop()); }
        done++; packStatus(ctx, 'Installing ' + it.name + ' ' + v.version_number + ': ' + done + ' / ' + files.length + ' files');
      }
    }
    await Promise.all([worker(), worker(), worker(), worker()]);
    var over = entries.filter(function (e) { return /^(server-)?overrides\/./.test(e.name) && !/\/$/.test(e.name); })
      .sort(function (a, b) { return (/^server-/.test(a.name) ? 1 : 0) - (/^server-/.test(b.name) ? 1 : 0); });
    var paths = files.map(function (x) { return x.path; });
    for (var i = 0; i < over.length; i++) {
      var p = over[i].name.replace(/^(server-)?overrides\//, '');
      if (!safePath(p)) continue;
      packStatus(ctx, 'Copying pack settings: ' + (i + 1) + ' / ' + over.length);
      var ob = new Blob([await zipRead(buf, over[i])]);
      if (/^mods\/[^\/]+\.jar$/i.test(p)) metas[p] = await modMeta(ob);
      await putDeep(ctx.id, p, ob, made);
      if (paths.indexOf(p) < 0) paths.push(p);
    }
    var fix = { added: [], off: [] };
    if (index.dependencies && (index.dependencies['fabric-loader'] || index.dependencies['quilt-loader'])) {
      packStatus(ctx, 'Checking mod dependencies…');
      try { fix = await fixPackDeps(ctx, metas, paths, index.dependencies); } catch (e) { }
    }
    var old = (ctx.man.pack && ctx.man.pack.id === it.id && ctx.man.pack.files) || [];
    var gone = old.filter(function (p) { return paths.indexOf(p) < 0 && /^mods\/[^\/]+\.jar$/i.test(p); });
    for (var g = 0; g < gone.length; g++) {
      try { await mkdir(ctx.id, 'mods/.gg-backup'); await putFile(ctx.id, 'mods/.gg-backup/' + gone[g].slice(5), await getBlob(ctx.id, gone[g])); await delFile(ctx.id, gone[g]); } catch (e) { }
    }
    var needs = index.dependencies || {};
    ctx.man.pack = { id: it.id, name: it.name, icon: it.icon || '', url: it.url, version: v.version_number, versionId: v.id, published: v.date_published, files: paths, needs: needs };
    await saveMan(ctx);
    ctx.changed = true;
    msg(ctx, 'ok', 'Installed modpack ' + it.name + ' ' + v.version_number + ' (' + (files.length - failed.length) + ' files' + (gone.length ? ', ' + gone.length + ' old mods moved to mods/.gg-backup' : '') + ').');
    if (skipped.length) msg(ctx, 'ok', 'Skipped client-only mods (they do not run on a server): ' + skipped.join(', '));
    if (fix.added.length) msg(ctx, 'ok', 'Added libraries the pack needs but does not include: ' + fix.added.join(', '));
    if (fix.off.length) msg(ctx, 'ok', 'Disabled mods that cannot run on a server (renamed to .disabled): ' + fix.off.join(', '));
    if (failed.length) msg(ctx, 'err', 'Could not download: ' + failed.slice(0, 8).join(', ') + (failed.length > 8 ? ' and ' + (failed.length - 8) + ' more' : ''));
    var loader = needs['fabric-loader'] || needs['quilt-loader'] || needs.forge || needs.neoforge;
    if (loader) msg(ctx, 'ok', 'This pack was made for ' + ctx.info.label + ' loader ' + loader + '.');
  }
  async function showPack(ctx) {
    var pk = ctx.man.pack;
    if (!pk || ctx.info.kind !== 'mods') return;
    var line = 'Modpack: <b>' + esc(pk.name) + '</b> · ' + esc(pk.version);
    packStatus(ctx, '');
    var el = ctx.el.querySelector('.gg-m-jar');
    el.innerHTML = '<div class="gg-m-jarbox"><div class="gg-m-jarline">' + line + ' <span class="gg-m-sub">checking for updates…</span></div></div>';
    try {
      var v = await packVersion(pk, ctx.info);
      if (v.id === pk.versionId || (pk.published && v.date_published <= pk.published)) {
        el.innerHTML = '<div class="gg-m-jarline">' + line + ' <span class="gg-m-badge">up to date</span><button class="gg-m-btn" data-repack title="Download the pack again and repair missing or changed files">Reinstall</button></div>';
        var rb = el.querySelector('[data-repack]');
        rb.onclick = function () { busy(ctx, rb, 'Reinstalling…', function () { return installPack(ctx, pk); }).then(function () { showPack(ctx); }); };
        return;
      }
      el.innerHTML = '<div class="gg-m-jarbox"><div class="gg-m-jarline">' + line + ' → <b>' + esc(v.version_number) + '</b> available <span class="gg-m-sub">(' + ago(v.date_published) + ')</span><button class="gg-m-btn gold" data-pack>Update modpack</button></div></div>';
      var b = el.querySelector('[data-pack]');
      b.onclick = function () { busy(ctx, b, 'Updating…', function () { return installPack(ctx, pk); }).then(function () { showPack(ctx); }); };
    } catch (e) { el.innerHTML = '<div class="gg-m-jarline">' + line + '</div>'; }
  }

  /* ================= new server from a modpack ================= */
  // Creates a Fabric server with the pack's Minecraft + loader version (same API call PufferPanel's own wizard makes),
  // installs it, then installs the pack. Only Fabric packs: Fabric is the mod template that runs on this host.
  var LOADER_TPL = { fabric: 'minecraft-fabric', forge: 'forge-host', neoforge: 'neoforge-host' };
  function loaderName(l) { return { fabric: 'Fabric', forge: 'Forge', neoforge: 'NeoForge', quilt: 'Quilt' }[l] || l; }
  // Java per Minecraft version: 26.x needs 25, 1.20.5+ needs 21, 1.18+ needs 17
  function javaFor(mc) { var p = vparts(mc); if (p[0] >= 26) return 25; if (p[0] === 1 && (p[1] > 20 || (p[1] === 20 && (p[2] || 0) >= 5))) return 21; if (p[0] === 1 && p[1] >= 18) return 17; return 8; }
  function openPackCreator() {
    if (document.querySelector('.gg-modal')) return;
    var box = document.createElement('div');
    box.className = 'gg-modal';
    box.innerHTML = '<div class="gg-modal-card gg-m"><div class="gg-m-head"><div><div class="gg-m-title">New server from a modpack</div><div class="gg-m-sub">Modpacks from Modrinth · the server gets the pack\'s Minecraft version and loader (Fabric, Forge or NeoForge)</div></div><button class="gg-m-btn" data-close>Close</button></div>' +
      '<div class="gg-m-msg"></div><div class="gg-m-jar"></div><div class="gg-m-bar"><input type="search" placeholder="Search modpacks…"><select class="gg-m-sort"><option value="relevance">Relevance</option><option value="downloads">Downloads</option><option value="follows">Follows</option><option value="newest">Newest</option><option value="updated">Updated</option></select></div><div class="gg-m-list"></div></div>';
    document.body.appendChild(box);
    var card = box.querySelector('.gg-modal-card'), list = card.querySelector('.gg-m-list'), info = { kind: 'mods', loaders: ['fabric', 'forge', 'neoforge', 'quilt'], mc: '', anyVersion: true }, results = [], timer;
    box.querySelector('[data-close]').onclick = function () { if (!box.dataset.busy) box.remove(); };
    var offset = 0, loading = false, more = false, token = 0;
    // more=true appends the next page; the end of the list scrolling into view loads it automatically
    async function find(next) {
      if (next && (loading || !more)) return;
      var my = next ? token : ++token;
      if (!next) { offset = 0; results = []; list.innerHTML = '<div class="gg-m-empty">Loading…</div>'; }
      loading = true;
      var page;
      try { page = await mrSearch(card.querySelector('input').value.trim(), info, card.querySelector('.gg-m-sort').value, offset, '', true); }
      catch (e) { loading = false; if (!next) list.innerHTML = '<div class="gg-m-empty">' + esc(e.message) + '</div>'; return; }
      loading = false;
      if (my !== token) return;
      var start = results.length;
      results = results.concat(page); offset += PAGE; more = page.length === PAGE;
      if (!next) list.innerHTML = '';
      var old = list.querySelector('.gg-m-more'); if (old) old.remove();
      list.insertAdjacentHTML('beforeend', page.map(function (it, i) { return cardHtml(it, '<button class="gg-m-btn gold" data-i="' + (start + i) + '">Choose</button>'); }).join('') || (start ? '' : '<div class="gg-m-empty">Nothing found.</div>'));
      list.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { choose(results[+b.dataset.i]); }; });
      if (more) {
        var m = document.createElement('div'); m.className = 'gg-m-more'; m.innerHTML = '<button class="gg-m-btn">Load more</button>';
        m.querySelector('button').onclick = function () { find(true); };
        list.appendChild(m);
        if (window.IntersectionObserver) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); find(true); } }, { root: box, rootMargin: '300px' }); io.observe(m); }
      }
    }
    card.querySelector('input').oninput = function () { clearTimeout(timer); timer = setTimeout(function () { find(); }, 350); };
    card.querySelector('.gg-m-sort').onchange = function () { find(); };
    async function choose(it) {
      card.querySelector('.gg-m-bar').style.display = 'none';
      list.innerHTML = '<div class="gg-m-empty">Reading ' + esc(it.name) + '…</div>';
      var vs = (await getJson('https://api.modrinth.com/v2/project/' + it.id + '/version')).filter(function (v) { return v.loaders.some(function (l) { return LOADER_TPL[l]; }); });
      if (!vs.length) { list.innerHTML = '<div class="gg-m-note">' + esc(it.name) + ' only has versions for loaders this panel cannot run yet (for example Quilt).</div>'; return; }
      var servers = (await (await api('/servers?limit=100')).json()).servers || [];
      var used = servers.map(function (x) { return +x.port; }), port = 25565; while (used.indexOf(port) >= 0) port++;
      list.innerHTML = '<div class="gg-m-row gg-c">' + (it.icon ? '<img src="' + esc(it.icon) + '" alt="">' : '<div class="gg-m-ph"></div>') + '<div class="gg-c-main"><div class="gg-c-title">' + esc(it.name) + '</div><div class="gg-c-desc">' + esc(it.desc || '') + '</div>' +
        '<div class="gg-form"><label>Pack version<select data-f="ver">' + vs.slice(0, 30).map(function (v, i) { return '<option value="' + i + '">' + esc(v.version_number) + ' · ' + esc(v.loaders.filter(function (l) { return LOADER_TPL[l]; }).map(loaderName).join('/')) + ' · MC ' + esc(v.game_versions.join(', ')) + '</option>'; }).join('') + '</select></label>' +
        '<label>Memory (MB)<input data-f="mem" type="number" min="1024" step="512" value="4096"></label>' +
        '<label>Port<input data-f="port" type="number" value="' + port + '"></label>' +
        '<label class="gg-check"><input data-f="eula" type="checkbox"> I accept the <a href="https://aka.ms/MinecraftEULA" target="_blank" rel="noopener">Minecraft EULA</a></label>' +
        '<div class="gg-m-sub">Players need this port to be open in the firewall (ufw and the Oracle security list) to join from outside.</div>' +
        '<button class="gg-m-btn gold" data-go>Create server and install pack</button></div></div></div>';
      var f = function (k) { return list.querySelector('[data-f=' + k + ']'); };
      list.querySelector('[data-go]').onclick = function () {
        var go = this; go.disabled = true; box.dataset.busy = 1;
        create(it, vs[+f('ver').value], wizName || it.name, +f('mem').value || 4096, +f('port').value || port, f('eula').checked)
          .catch(function (e) { msg({ el: card }, 'err', e.message); go.disabled = false; })
          .then(function () { delete box.dataset.busy; });
      };
    }
    async function create(it, v, name, mem, port, eula) {
      var status = function (t) { card.querySelector('.gg-m-jar').innerHTML = '<div class="gg-m-jarbox"><div class="gg-m-jarline">' + esc(t) + '</div></div>'; };
      var file = v.files.filter(function (x) { return x.primary; })[0] || v.files[0];
      status('Reading the modpack…');
      var buf = await (await fetch(file.url)).arrayBuffer(), entries = zipEntries(buf), idx = entries && entries.filter(function (e) { return e.name === 'modrinth.index.json'; })[0];
      if (!idx) throw new Error('This is not a valid Modrinth modpack.');
      var deps = JSON.parse(new TextDecoder().decode(await zipRead(buf, idx))).dependencies || {};
      var mc = deps.minecraft || v.game_versions[0];
      var kind = deps.neoforge ? 'neoforge' : deps.forge ? 'forge' : deps['fabric-loader'] ? 'fabric' : deps['quilt-loader'] ? 'quilt' : v.loaders[0];
      var loader = deps.neoforge || deps.forge || deps['fabric-loader'];
      if (!mc) throw new Error('The pack does not say which Minecraft version it needs.');
      if (!LOADER_TPL[kind]) throw new Error('This pack needs ' + loaderName(kind) + ', which this panel cannot run yet.');
      if (kind !== 'fabric' && !loader) throw new Error('The pack does not say which ' + loaderName(kind) + ' version it needs.');
      status('Creating the server (' + loaderName(kind) + ' ' + mc + (loader ? ', loader ' + loader : '') + ')…');
      var tpl = await (await api('/templates/0/' + LOADER_TPL[kind])).json();
      if (!tpl || !tpl.data) throw new Error('The ' + loaderName(kind) + ' template is missing in PufferPanel.');
      if (tpl.data['loader-version']) tpl.data['loader-version'].value = loader;
      if (tpl.data.javaversion) tpl.data.javaversion.value = javaFor(mc);
      if (kind === 'neoforge' && mc === '1.20.1') {
        var legacy = function (t) { return t.split('neoforged/neoforge/${loader-version}').join('neoforged/forge/1.20.1-${loader-version}').split('neoforge-${loader-version}').join('forge-1.20.1-${loader-version}'); };
        tpl.install = JSON.parse(legacy(JSON.stringify(tpl.install))); tpl.run.command = legacy(tpl.run.command);
      }
      var self = await (await api('/self')).json(), nodes = await (await api('/nodes')).json();
      tpl.name = name; tpl.node = (nodes[0] || {}).id || 0; tpl.environment = { type: 'host' }; tpl.users = [self.username];
      tpl.data['game-version'].value = mc; tpl.data.memory.value = mem; tpl.data.port.value = String(port); tpl.data.eula.value = !!eula;
      // fixed Fabric loader version from the pack instead of "latest"
      if (kind === 'fabric' && loader) tpl.install = JSON.parse(JSON.stringify(tpl.install).replace('-loader latest', '-loader ' + loader));
      var id = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(4)), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
      var r = await api('/servers/' + id, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(tpl) });
      if (!r.ok) throw new Error('Creating the server failed (' + r.status + ')');
      status('Installing Minecraft ' + mc + ' with ' + loaderName(kind) + '… (this can take a few minutes)');
      await api('/servers/' + id + '/install', { method: 'POST' });
      for (var i = 0; i < 300; i++) {
        await sleep(2000);
        var st = await (await api('/servers/' + id + '/status')).json();
        if (!st.installing && i > 2) break;
      }
      var root = (await listDir(id, '')) || [];
      if (!root.some(function (x) { return x.name === 'fabric-server.jar' || (x.name === 'libraries' && !x.isFile && kind !== 'fabric'); })) throw new Error('The server was created but the ' + loaderName(kind) + ' install did not finish; open it and press Install, then add the pack from Add-ons.');
      status('Installing the modpack…');
      var sinfo = await detect(id);
      var ctx = { id: id, info: sinfo, el: card, man: await loadMan(id, sinfo.dir), files: [], updates: {}, changed: false };
      await installPack(ctx, it);
      status('Done. Opening the new server…');
      setTimeout(function () { location.href = '/servers/view/' + id + '#addons'; }, 1500);
    }
    find();
  }
  // the name typed in the wizard's first step; that input is gone from the page by the template step
  var wizName = '';
  document.addEventListener('input', function (e) {
    if (location.pathname !== '/servers/new' || e.target.closest('.gg-modal')) return;
    var l = e.target.closest('.input-field'); l = l && l.querySelector('label');
    if (l && /server ?na(me|am)/i.test(l.textContent)) wizName = e.target.value.trim();
  }, true);
  function addPackButton() {
    if (location.pathname !== '/servers/new') return;
    var list = document.querySelector('.select-template .list');
    if (!list || list.querySelector('.gg-packtile')) return;
    var h = document.createElement('h3'); h.className = 'list-header gg-packtile'; h.textContent = 'Modrinth';
    var t = document.createElement('div'); t.className = 'list-item template gg-packtile';
    t.innerHTML = '<span class="title">🧩 Modpack (Fabric, Forge, NeoForge)</span>';
    t.onclick = openPackCreator;
    list.insertBefore(t, list.firstChild); list.insertBefore(h, t);
  }

  /* ================= Terraria (tModLoader) ================= */
  // tModLoader mods come from the Steam Workshop, which a browser cannot reach; this view manages the .tmod files
  // on the server: list (name + version from the file header), enable/disable via enabled.json, remove, upload.
  function readTmodHeader(buf) {
    var u8 = new Uint8Array(buf), pos = 4, dec = new TextDecoder();
    if (dec.decode(u8.subarray(0, 4)) !== 'TMOD') return null;
    function str() { var len = 0, shift = 0, b; do { b = u8[pos++]; len |= (b & 127) << shift; shift += 7; } while (b & 128); var t = dec.decode(u8.subarray(pos, pos + len)); pos += len; return t; }
    try { var tml = str(); pos += 20 + 256 + 4; return { tml: tml, name: str(), version: str() }; } catch (e) { return null; }
  }
  async function buildTmod(panel, id, info) {
    var dir = info.dir;
    panel.innerHTML = '<div class="gg-m"><div class="gg-m-head"><div><div class="gg-m-title">Mods</div><div class="gg-m-sub">Detected: tModLoader · files go to /' + esc(dir) + '</div></div></div>' +
      '<div class="gg-m-note">tModLoader mods come from the Steam Workshop. A browser cannot download those, so get a mod in tModLoader on your PC (its .tmod file is in Documents/My Games/Terraria/tModLoader/Mods) and upload it here.</div>' +
      '<div class="gg-m-banner"><span>Changes take effect after a restart.</span><button class="gg-m-btn gold">Restart now</button></div><div class="gg-m-msg"></div>' +
      '<div class="gg-m-bar"><label class="gg-m-btn gold" style="cursor:pointer">Upload .tmod<input type="file" accept=".tmod" multiple style="display:none"></label></div><div class="gg-m-list"><div class="gg-m-empty">Loading…</div></div></div>';
    var ctx = { id: id, info: info, el: panel, man: { files: {} }, files: [], changed: false };
    var EN = dir + '/enabled.json';
    async function enabled() { try { var r = await api(fpath(id, EN)); return r.ok ? JSON.parse(await r.text()) : []; } catch (e) { return []; } }
    async function saveEnabled(list) { await putFile(id, EN, new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' })); }
    async function show() {
      var files = ((await listDir(id, dir)) || []).filter(function (f) { return f.isFile && /\.tmod$/i.test(f.name); });
      var on = await enabled(), list = panel.querySelector('.gg-m-list');
      var st = await (await api('/servers/' + id + '/status')).json().catch(function () { return {}; });
      panel.querySelector('.gg-m-banner').style.display = ctx.changed && st.running ? 'flex' : 'none';
      if (!files.length) { list.innerHTML = '<div class="gg-m-empty">No mods yet.</div>'; return; }
      list.innerHTML = files.map(function (f, i) {
        var key = f.name.replace(/\.tmod$/i, ''), isOn = on.indexOf(key) >= 0;
        return rowHtml({ name: key, meta: '…' }, '<button class="gg-m-btn" data-t="' + i + '">' + (isOn ? 'Disable' : 'Enable') + '</button><button class="gg-m-btn red" data-r="' + i + '">Remove</button>', isOn ? '' : '<span class="gg-m-badge off">disabled</span>');
      }).join('');
      files.forEach(function (f, i) {
        var key = f.name.replace(/\.tmod$/i, ''), row = list.children[i];
        getBlob(id, dir + '/' + f.name).then(function (b) { return b.arrayBuffer(); }).then(function (buf) {
          var h = readTmodHeader(buf); row.querySelector('.gg-m-meta').textContent = h ? 'v' + h.version + ' · built for tModLoader ' + h.tml : f.name;
          if (h && h.name) row.querySelector('.gg-m-name').textContent = h.name;
        }).catch(function () { row.querySelector('.gg-m-meta').textContent = f.name; });
        var tb = row.querySelector('[data-t]'), rb = row.querySelector('[data-r]');
        tb.onclick = function () { tb.disabled = true; enabled().then(function (l) { var k = l.indexOf(key); if (k >= 0) l.splice(k, 1); else l.push(key); return saveEnabled(l); }).then(function () { ctx.changed = true; msg(ctx, 'ok', (tb.textContent === 'Disable' ? 'Disabled ' : 'Enabled ') + key); show(); }).catch(function (e) { msg(ctx, 'err', e.message); show(); }); };
        rb.onclick = function () {
          if (!rb.dataset.sure) { rb.dataset.sure = 1; rb.textContent = 'Sure? Click again'; return; }
          rb.disabled = true;
          (async function () { await mkdir(id, dir + '/.gg-backup'); await putFile(id, dir + '/.gg-backup/' + f.name, await getBlob(id, dir + '/' + f.name)); await delFile(id, dir + '/' + f.name); var l = await enabled(), k = l.indexOf(key); if (k >= 0) { l.splice(k, 1); await saveEnabled(l); } })()
            .then(function () { ctx.changed = true; msg(ctx, 'ok', 'Removed ' + key + ' (a copy is kept in ' + dir + '/.gg-backup)'); show(); }).catch(function (e) { msg(ctx, 'err', e.message); show(); });
        };
      });
    }
    panel.querySelector('input[type=file]').onchange = async function () {
      var fl = Array.prototype.slice.call(this.files);
      for (var i = 0; i < fl.length; i++) {
        try {
          if (!readTmodHeader(await fl[i].slice(0, 4096).arrayBuffer())) throw new Error(fl[i].name + ' is not a .tmod file');
          await putFile(id, dir + '/' + fl[i].name, fl[i]);
          var l = await enabled(), key = fl[i].name.replace(/\.tmod$/i, '');
          if (l.indexOf(key) < 0) { l.push(key); await saveEnabled(l); }
          ctx.changed = true; msg(ctx, 'ok', 'Uploaded and enabled ' + key);
        } catch (e) { msg(ctx, 'err', e.message); }
      }
      this.value = ''; show();
    };
    var rb = panel.querySelector('.gg-m-banner button');
    rb.onclick = function () { rb.disabled = true; restart(ctx).then(function () { ctx.changed = false; msg(ctx, 'ok', 'Server restarted.'); }).catch(function (e) { msg(ctx, 'err', e.message); }).then(function () { rb.disabled = false; show(); }); };
    show();
  }

  /* ================= project page inside the panel ================= */
  // Small markdown subset -> HTML. The result always goes through sanitize() before it is shown.
  function mdToHtml(md) {
    var lines = String(md || '').replace(/\r/g, '').split('\n'), out = [], code = false, list = null;
    function inline(t) {
      return t.replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g, '<img alt="$1" src="$2">')
        .replace(/\[([^\]]+)\]\(([^)\s]+)[^)]*\)/g, '<a href="$2">$1</a>')
        .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/__([^_]+)__/g, '<b>$1</b>')
        .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
    }
    function endList() { if (list) { out.push('</' + list + '>'); list = null; } }
    lines.forEach(function (l) {
      var m;
      if (/^\s*```/.test(l)) { endList(); out.push(code ? '</pre>' : '<pre>'); code = !code; return; }
      if (code) { out.push(l.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '\n'); return; }
      if ((m = /^(#{1,6})\s+(.*)/.exec(l))) { endList(); var n = Math.min(m[1].length + 2, 6); out.push('<h' + n + '>' + inline(m[2]) + '</h' + n + '>'); return; }
      if ((m = /^\s*[-*+]\s+(.*)/.exec(l))) { if (list !== 'ul') { endList(); out.push('<ul>'); list = 'ul'; } out.push('<li>' + inline(m[1]) + '</li>'); return; }
      if ((m = /^\s*\d+[.)]\s+(.*)/.exec(l))) { if (list !== 'ol') { endList(); out.push('<ol>'); list = 'ol'; } out.push('<li>' + inline(m[1]) + '</li>'); return; }
      if (/^\s*(-{3,}|\*{3,})\s*$/.test(l)) { endList(); out.push('<hr>'); return; }
      if (!l.trim()) { endList(); return; }
      endList(); out.push('<p>' + inline(l) + '</p>');
    });
    endList(); if (code) out.push('</pre>');
    return out.join('\n');
  }
  // Whitelist sanitizer: descriptions come from other sites, so only plain formatting, https images and links survive.
  var SAFE_TAGS = 'P BR HR H1 H2 H3 H4 H5 H6 UL OL LI A IMG B STRONG I EM U CODE PRE BLOCKQUOTE TABLE THEAD TBODY TR TD TH SPAN DIV CENTER DETAILS SUMMARY DEL S SUP SUB FONT'.split(' ');
  var DROP_TAGS = 'SCRIPT STYLE IFRAME OBJECT EMBED FORM INPUT BUTTON TEXTAREA SELECT LINK META SVG MATH NOSCRIPT TEMPLATE VIDEO AUDIO'.split(' ');
  function sanitize(html) {
    var root = new DOMParser().parseFromString('<div>' + html + '</div>', 'text/html').body.firstChild;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) return;
        var tag = c.nodeType === 1 ? c.tagName.toUpperCase() : '';
        if (SAFE_TAGS.indexOf(tag) < 0) {
          if (tag && DROP_TAGS.indexOf(tag) < 0) { walk(c); while (c.firstChild) node.insertBefore(c.firstChild, c); }
          node.removeChild(c); return;
        }
        var href = c.getAttribute('href'), src = c.getAttribute('src'), alt = c.getAttribute('alt');
        Array.prototype.slice.call(c.attributes).forEach(function (a) { c.removeAttribute(a.name); });
        if (tag === 'A' && href && /^https?:\/\//i.test(href)) { c.setAttribute('href', href); c.setAttribute('target', '_blank'); c.setAttribute('rel', 'noopener noreferrer'); }
        if (tag === 'IMG') {
          if (!src || !/^https:\/\//i.test(src)) { node.removeChild(c); return; }
          c.setAttribute('src', src); c.setAttribute('loading', 'lazy'); c.setAttribute('referrerpolicy', 'no-referrer'); if (alt) c.setAttribute('alt', alt);
        }
        walk(c);
      });
    })(root);
    return root.innerHTML;
  }
  async function projectBody(it) {
    if (it.source === 'modrinth') return mdToHtml((await getJson('https://api.modrinth.com/v2/project/' + it.id)).body);
    if (it.source === 'hangar') { var r = await fetch('https://hangar.papermc.io/api/v1/pages/main/' + encodeURIComponent(it.slug)); return r.ok ? mdToHtml(await r.text()) : ''; }
    if (it.source === 'spigot') { var res = await getJson(SPIGET + '/resources/' + it.slug); try { return new TextDecoder().decode(Uint8Array.from(atob(res.description || ''), function (ch) { return ch.charCodeAt(0); })); } catch (e) { return ''; } }
    return '';
  }
  function hasPage(it) { return it && (it.source === 'modrinth' || it.source === 'hangar' || it.source === 'spigot'); }
  async function openDetail(ctx, it) {
    var list = ctx.el.querySelector('.gg-m-list'), box = ctx.el.querySelector('.gg-m-detail'), bar = ctx.el.querySelector('.gg-m-bar');
    ctx.scrollBack = window.scrollY;
    list.style.display = 'none'; bar.style.display = 'none'; box.style.display = '';
    // installed from any source counts (e.g. a Jenkins dev build of the same plugin), so no second copy gets installed
    var installed = Object.keys(ctx.man.files).some(function (f) { var m = ctx.man.files[f], n = norm(it.name.split(/\s[|\-–]\s/)[0]); return m.id === it.id || norm(m.name) === n || fileBase(f) === n; });
    box.innerHTML = '<button class="gg-m-btn" data-back>← Back</button>' +
      '<div class="gg-m-dhead">' + (it.icon ? '<img src="' + esc(it.icon) + '" alt="">' : '<div class="gg-m-ph"></div>') +
      '<div class="gg-m-info"><div class="gg-m-title">' + esc(it.name) + (it.author ? '<span class="gg-c-by">by ' + esc(it.author) + '</span>' : '') + '</div>' +
      '<div class="gg-m-sub">' + esc(SOURCE_NAME[it.source]) + (it.downloads ? ' · ⬇ ' + num(it.downloads) + ' downloads' : '') + (it.follows != null ? ' · ♥ ' + num(it.follows) : '') + (it.updated ? ' · ⟳ updated ' + ago(it.updated) : '') + ' · <a href="' + esc(it.url) + '" target="_blank" rel="noopener">open site</a></div>' +
      '<div class="gg-m-sub gg-d-ver">Latest version: …</div><div class="gg-c-tags" style="margin-top:.4rem">' + tags(it.cats) + '</div></div>' +
      (installed ? '<button class="gg-m-btn" disabled>Installed</button>' : '<button class="gg-m-btn gold" data-install>Install</button>') + '</div>' +
      '<div class="gg-m-body"><div class="gg-m-empty">Loading description…</div></div>';
    window.scrollTo(0, ctx.el.getBoundingClientRect().top + window.scrollY - 80);
    box.querySelector('[data-back]').onclick = function () { closeDetail(ctx); };
    var ib = box.querySelector('[data-install]');
    if (ib) ib.onclick = function () { busy(ctx, ib, 'Installing…', function () { return ctx.view === 'packs' ? installPack(ctx, it) : install(ctx, it); }).then(function () { ib.textContent = 'Installed'; ib.disabled = true; ib.className = 'gg-m-btn'; }); };
    latest(it, ctx.info).then(function (v) { var el = box.querySelector('.gg-d-ver'); if (el) el.textContent = v ? 'Latest version for this server: ' + v.version + (v.published ? ' (' + ago(v.published) + ')' : '') : 'No version for this server type / Minecraft version'; }).catch(function () { var el = box.querySelector('.gg-d-ver'); if (el) el.textContent = ''; });
    var body = box.querySelector('.gg-m-body');
    try { var html = sanitize(await projectBody(it)); body.innerHTML = html || '<div class="gg-m-empty">No description.</div>'; }
    catch (e) { body.innerHTML = '<div class="gg-m-empty">Could not load the description: ' + esc(e.message) + '</div>'; }
  }
  function closeDetail(ctx) {
    var box = ctx.el.querySelector('.gg-m-detail');
    box.style.display = 'none'; box.innerHTML = '';
    ctx.el.querySelector('.gg-m-list').style.display = '';
    if (ctx.view !== 'installed') ctx.el.querySelector('.gg-m-bar').style.display = '';
    window.scrollTo(0, ctx.scrollBack || 0);
  }
  function bindPages(ctx, items) {
    ctx.el.querySelectorAll('.gg-m-list .gg-m-row').forEach(function (row, i) {
      var a = row.querySelector('.gg-m-name a'), it = items[i];
      if (!a || !hasPage(it)) return;
      a.onclick = function (e) { if (e.metaKey || e.ctrlKey || e.button === 1) return; e.preventDefault(); openDetail(ctx, it); };
      var pic = row.querySelector(':scope > img, :scope > .gg-m-ph'); // the icon opens the page too
      if (pic) { pic.classList.add('gg-click'); pic.onclick = function () { openDetail(ctx, it); }; }
    });
  }

  /* ================= UI ================= */
  function msg(ctx, cls, text) {
    var box = ctx.el.querySelector('.gg-m-msg');
    var d = document.createElement('div');
    d.className = cls; d.textContent = text;
    box.appendChild(d);
    while (box.children.length > 4) box.removeChild(box.firstChild);
  }
  async function busy(ctx, btn, label, fn) {
    var old = btn.textContent;
    btn.disabled = true; btn.textContent = label;
    try { await fn(); } catch (e) { msg(ctx, 'err', e.message || String(e)); }
    btn.disabled = false; btn.textContent = old;
    await refresh(ctx);
  }
  function rowHtml(it, actions, extra) {
    return '<div class="gg-m-row">' + (it.icon ? '<img src="' + esc(it.icon) + '" alt="" loading="lazy">' : '<div class="gg-m-ph"></div>') +
      '<div class="gg-m-info"><div class="gg-m-name">' + (it.url ? '<a href="' + esc(it.url) + '" target="_blank" rel="noopener">' + esc(it.name) + '</a>' : esc(it.name)) + (extra || '') + '</div>' +
      '<div class="gg-m-meta">' + esc(it.meta || '') + '</div>' + (it.desc ? '<div class="gg-m-desc">' + esc(it.desc) + '</div>' : '') + '</div>' +
      '<div class="gg-m-act">' + actions + '</div></div>';
  }
  function ago(d) {
    var t = Date.parse(d); if (!t) return '';
    var s = (Date.now() - t) / 1000, u = [[31536000, 'year'], [2592000, 'month'], [86400, 'day'], [3600, 'hour'], [60, 'minute']];
    for (var i = 0; i < u.length; i++) if (s >= u[i][0]) { var n = Math.floor(s / u[i][0]); return n + ' ' + u[i][1] + (n > 1 ? 's' : '') + ' ago'; }
    return 'just now';
  }
  function tags(cats) { return (cats || []).map(function (c) { return '<span class="gg-c-tag">' + (CAT_ICON[c] || '') + ' ' + esc(catLabel(c)) + '</span>'; }).join(''); }
  function cardHtml(it, button) {
    return '<div class="gg-m-row gg-c">' + (it.icon ? '<img src="' + esc(it.icon) + '" alt="" loading="lazy">' : '<div class="gg-m-ph"></div>') +
      '<div class="gg-c-main"><div class="gg-m-name gg-c-title"><a href="' + esc(it.url) + '" target="_blank" rel="noopener">' + esc(it.name) + '</a>' + (it.author ? '<span class="gg-c-by">by ' + esc(it.author) + '</span>' : '') + '</div>' +
      '<div class="gg-c-desc">' + esc(it.desc || '') + '</div>' +
      '<div class="gg-c-tags">' + tags(it.cats) + (it.loaders || []).map(function (l) { return '<span class="gg-c-tag ld-' + l + '">' + loaderName(l) + '</span>'; }).join('') + '<span class="gg-c-tag src">' + esc(SOURCE_NAME[it.source]) + '</span>' + (it.mc ? '<span class="gg-c-tag">MC ' + esc(it.mc) + '</span>' : '') + '</div></div>' +
      '<div class="gg-c-side"><div class="gg-c-stat">⬇ <b>' + num(it.downloads) + '</b> downloads</div>' +
      (it.follows != null ? '<div class="gg-c-stat">♥ <b>' + num(it.follows) + '</b> ' + (it.source === 'modrinth' ? 'followers' : it.source === 'hangar' ? 'stars' : 'likes') + '</div>' : '') +
      (it.updated ? '<div class="gg-c-stat">⟳ ' + ago(it.updated) + '</div>' : '') + button + '</div></div>';
  }
  async function refresh(ctx) {
    var listed = await listDir(ctx.id, ctx.info.dir);
    ctx.files = (listed || []).filter(function (f) { return f.isFile && (ctx.info.kind === 'datapacks' ? /\.zip(\.disabled)?$/i : /\.jar(\.disabled)?$/i).test(f.name); });
    ctx.man = await loadMan(ctx.id, ctx.info.dir);
    var gone = Object.keys(ctx.man.files).filter(function (f) { return !ctx.files.some(function (x) { return x.name === f; }); });
    if (listed && gone.length) { gone.forEach(function (f) { delete ctx.man.files[f]; }); saveMan(ctx).catch(function () { }); } // renamed or removed outside this tab
    var st = await (await api('/servers/' + ctx.id + '/status')).json().catch(function () { return {}; });
    var banner = ctx.el.querySelector('.gg-m-banner');
    banner.style.display = ctx.changed && st.running ? 'flex' : 'none';
    ctx.el.querySelector('[data-v=installed]').textContent = 'Installed (' + ctx.files.length + ')';
    if (ctx.view === 'installed') renderInstalled(ctx); else renderResults(ctx);
    if (ctx.view === 'packs' && ctx.results) renderResults(ctx);
    if (await identify(ctx)) {
      if (ctx.view === 'installed') { renderInstalled(ctx); checkUpdates(ctx); } else renderResults(ctx);
    }
  }
  function renderResults(ctx) {
    var list = ctx.el.querySelector('.gg-m-list');
    var have = {};
    Object.keys(ctx.man.files).forEach(function (f) { var m = ctx.man.files[f]; have[m.id] = 1; have['n:' + norm(m.name)] = 1; have['n:' + fileBase(f)] = 1; });
    if (!ctx.results) { list.innerHTML = '<div class="gg-m-empty">Loading…</div>'; return; }
    if (!ctx.results.length) { list.innerHTML = '<div class="gg-m-empty">Nothing found for ' + esc(ctx.info.label) + (ctx.info.anyVersion ? '' : ' ' + esc(ctx.info.mc)) + '.</div>'; return; }
    list.innerHTML = ctx.results.map(function (it, i) {
      if (ctx.view === 'packs') return cardHtml(it, ctx.man.pack && ctx.man.pack.id === it.id ? '<button class="gg-m-btn" disabled>Installed ' + esc(ctx.man.pack.version) + '</button>' : '<button class="gg-m-btn gold" data-i="' + i + '">Install modpack</button>');
      return cardHtml(it, have[it.id] || have['n:' + norm(it.name.split(/\s[|\-–]\s/)[0])] ? '<button class="gg-m-btn" disabled>Installed</button>' : '<button class="gg-m-btn gold" data-i="' + i + '">Install</button>');
    }).join('');
    list.querySelectorAll('button[data-i]').forEach(function (b) {
      b.onclick = function () {
        var it = ctx.results[+b.dataset.i];
        if (ctx.view === 'packs') busy(ctx, b, 'Installing…', function () { return installPack(ctx, it); }).then(function () { showPack(ctx); });
        else busy(ctx, b, 'Installing…', function () { return install(ctx, it); });
      };
    });
    bindPages(ctx, ctx.results);
    if (ctx.hasMore) {
      var more = document.createElement('div');
      more.className = 'gg-m-more';
      more.innerHTML = '<button class="gg-m-btn">Load more</button>';
      more.querySelector('button').onclick = function () { this.textContent = 'Loading…'; search(ctx, true); };
      list.appendChild(more);
      // load the next page automatically when the end of the list scrolls into view
      if (window.IntersectionObserver) {
        var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); more.querySelector('button').textContent = 'Loading…'; search(ctx, true); } }, { rootMargin: '300px' });
        io.observe(more);
      }
    }
  }
  function renderInstalled(ctx) {
    var list = ctx.el.querySelector('.gg-m-list');
    if (!ctx.files.length) { list.innerHTML = '<div class="gg-m-empty">No ' + esc(ctx.info.dir) + ' installed yet.</div>'; return; }
    list.innerHTML = ctx.files.map(function (f, i) {
      var m = ctx.man.files[f.name], off = /\.disabled$/.test(f.name);
      var it = m ? { name: m.name, icon: m.icon, url: m.url, meta: m.version + ' · ' + SOURCE_NAME[m.source] + (m.byName && !m.versionId ? ' · matched by name' : '') } : { name: f.name.replace(/\.(jar|zip)(\.disabled)?$/, ''), meta: (ctx.identifying ? 'checking… · ' : ctx.info.kind === 'datapacks' ? 'added by hand, not found on Modrinth · ' : 'added by hand, not found on Modrinth, Hangar, SpigotMC or GitHub · ') + f.name };
      var upd = m && ctx.updates[f.name];
      var badge = (off ? '<span class="gg-m-badge off">disabled</span>' : '') + (upd ? '<span class="gg-m-badge upd">update ' + esc(upd) + '</span>' : '');
      var acts = (upd ? '<button class="gg-m-btn gold" data-a="upd" data-i="' + i + '">Update</button>' : '') +
        '<button class="gg-m-btn" data-a="tog" data-i="' + i + '">' + (off ? 'Enable' : 'Disable') + '</button>' +
        '<button class="gg-m-btn red" data-a="rem" data-i="' + i + '">Remove</button>';
      return rowHtml(it, acts, badge);
    }).join('');
    bindPages(ctx, ctx.files.map(function (f) { return ctx.man.files[f.name]; }));
    list.querySelectorAll('button[data-a]').forEach(function (b) {
      var f = ctx.files[+b.dataset.i].name;
      b.onclick = function () {
        if (b.dataset.a === 'upd') busy(ctx, b, 'Updating…', function () { var m = ctx.man.files[f]; return install(ctx, Object.assign({}, m)).then(function () { delete ctx.updates[f]; }); });
        if (b.dataset.a === 'tog') busy(ctx, b, '…', function () { return toggle(ctx, f); });
        if (b.dataset.a === 'rem') {
          if (b.dataset.sure) busy(ctx, b, 'Removing…', function () { return remove(ctx, f); });
          else { b.dataset.sure = 1; b.textContent = 'Sure? Click again'; setTimeout(function () { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Remove'; } }, 4000); }
        }
      };
    });
  }
  // more=false starts a new search; more=true appends the next page of both sources.
  async function search(ctx, more) {
    var bar = ctx.el.querySelector('.gg-m-bar');
    var q = bar.querySelector('input').value.trim();
    var src = bar.querySelector('.gg-m-src').value;
    var sort = bar.querySelector('.gg-m-sort').value;
    var cat = bar.querySelector('.gg-m-cat').value;
    if (more) { if (ctx.loadingMore || !ctx.hasMore) return; ctx.loadingMore = true; }
    else { ctx.results = null; ctx.seenKeys = {}; ctx.offset = 0; ctx.hasMore = false; renderResults(ctx); }
    var token = more ? ctx.searchToken : (ctx.searchToken = {});
    var off = ctx.offset;
    var packs = ctx.view === 'packs';
    var want = function (x) { return packs ? x === 'modrinth' : (src === 'all' || src === x); };
    var parts = await Promise.all([
      want('modrinth') ? mrSearch(q, ctx.info, sort, off, cat, packs).catch(function (e) { msg(ctx, 'err', 'Modrinth: ' + e.message); return []; }) : [],
      want('hangar') ? hgSearch(q, ctx.info, sort, off, cat).catch(function (e) { msg(ctx, 'err', 'Hangar: ' + e.message); return []; }) : [],
      want('spigot') ? spSearch(q, ctx.info, sort, off, cat).catch(function (e) { msg(ctx, 'err', 'SpigotMC: ' + e.message); return []; }) : [],
      want('vanillatweaks') ? vtSearch(q, ctx.info, sort, off, cat).catch(function (e) { msg(ctx, 'err', 'Vanilla Tweaks: ' + e.message); return []; }) : []
    ]);
    ctx.loadingMore = false;
    if (token !== ctx.searchToken) return;
    var out = more ? ctx.results : [];
    var longest = Math.max.apply(null, parts.map(function (x) { return x.length; }));
    for (var i = 0; i < longest; i++) {
      parts.forEach(function (list) { var it = list[i]; if (!it) return; var k = norm(it.name.split(/\s[|\-–]\s/)[0]); if (ctx.seenKeys[k]) return; ctx.seenKeys[k] = 1; out.push(it); });
    }
    ctx.offset = off + PAGE;
    ctx.hasMore = parts.some(function (x) { return x.length >= PAGE; });
    ctx.results = out;
    renderResults(ctx);
  }
  async function checkUpdates(ctx) {
    ctx.updates = {};
    var names = Object.keys(ctx.man.files);
    await Promise.all(names.map(async function (f) {
      var m = ctx.man.files[f];
      try {
        if (!m.published && m.versionId && m.source !== 'vanillatweaks') { // older entries: look up when the installed version was published
          var cur = m.source === 'hangar' ? await getJson('https://hangar.papermc.io/api/v1/projects/' + encodeURIComponent(m.slug) + '/versions/' + encodeURIComponent(m.versionId))
            : m.source === 'spigot' ? await getJson(SPIGET + '/resources/' + m.slug + '/versions/' + m.versionId)
            : await getJson('https://api.modrinth.com/v2/version/' + m.versionId);
          m.published = cur.date_published || cur.createdAt || (cur.releaseDate ? new Date(cur.releaseDate * 1000).toISOString() : '');
          ctx.manDirty = true;
        }
        var v = await latest(m, ctx.info); if (v && v.versionId !== m.versionId && (m.published && v.published ? v.published > m.published : newer(v.version, m.version))) ctx.updates[f] = v.version; } catch (e) { }
    }));
    if (ctx.manDirty) { ctx.manDirty = false; saveMan(ctx).catch(function () { }); }
    if (ctx.view === 'installed') renderInstalled(ctx);
  }

  // data packs live in <level-name>/datapacks and come from Modrinth only
  async function dpInfo(id, info) {
    var lvl = 'world';
    try { var m = (await (await api(fpath(id, 'server.properties'))).text()).match(/^level-name=(.+)$/m); if (m && m[1].trim()) lvl = m[1].trim(); } catch (e) { }
    return Object.assign({}, info, { kind: 'datapacks', loaders: ['datapack'], hangar: null, spigot: false, dir: lvl + '/datapacks', anyVersion: false, note: '' });
  }
  async function buildPanel(panel, id, mode) {
    panel.innerHTML = '<div class="gg-m"><div class="gg-m-empty">Detecting server type…</div></div>';
    var info;
    try { info = await detect(id); } catch (e) { panel.innerHTML = '<div class="gg-m"><div class="gg-m-note">Could not read this server: ' + esc(e.message) + '</div></div>'; return; }
    if (!info) { panel.innerHTML = '<div class="gg-m"><div class="gg-m-note">This server has no add-on support yet.</div></div>'; return; }
    if (info.kind === 'tmod') return buildTmod(panel, id, info);
    var canDp = !/Velocity|BungeeCord/.test(info.label), main = info.kind === 'mods' ? 'Mods' : 'Plugins', hasMain = !!info.kind;
    if (canDp && (mode === 'datapacks' || !info.kind)) info = await dpInfo(id, info);
    var head = '<div class="gg-m-head"><div><div class="gg-m-title">' + (info.kind === 'datapacks' ? 'Data packs' : main) + '</div><div class="gg-m-sub">Detected: ' + esc(info.label) + (info.mc && !info.anyVersion ? ' ' + esc(info.mc) : '') + (info.kind ? ' · files go to /' + esc(info.dir) : '') + '</div></div></div>';
    if (!info.kind) {
      panel.innerHTML = '<div class="gg-m">' + head + '<div class="gg-m-note">Vanilla Minecraft cannot load plugins or mods. Use a Paper server for plugins, or Fabric/Forge for mods.</div></div>';
      return;
    }
    var word = info.kind === 'datapacks' ? 'data packs' : info.kind === 'mods' ? 'mods' : 'plugins';
    var modeMenu = canDp && hasMain ? '<span class="gg-m-modewrap"><button class="gg-m-mode" title="Switch between ' + main.toLowerCase() + ' and data packs">▾</button><span class="gg-m-modes" hidden><button data-mode="">' + main + '</button><button data-mode="datapacks">Data packs</button></span></span>' : '';
    panel.innerHTML = '<div class="gg-m">' + head + '<div class="gg-m-jar"></div>' +
      (info.note ? '<div class="gg-m-note">' + esc(info.note) + '</div>' : '') +
      '<div class="gg-m-banner"><span>Changes take effect after a restart.</span><button class="gg-m-btn gold">Restart now</button></div>' +
      '<div class="gg-m-msg"></div>' +
      '<div class="gg-m-views"><button data-v="browse" class="on">Browse ' + word + '</button>' + modeMenu + (info.kind === 'mods' ? '<button data-v="packs">Modpacks</button>' : '') + '<button data-v="installed">Installed</button></div>' +
      '<div class="gg-m-bar"><input type="search" placeholder="Search ' + word + '…">' +
      '<select class="gg-m-cat" title="Category"><option value="">All categories</option>' + CATEGORIES.map(function (c) { return '<option value="' + c + '">' + CAT_ICON[c] + ' ' + catLabel(c) + '</option>'; }).join('') + '</select>' +
      '<select class="gg-m-sort" title="Sort by"><option value="relevance">Relevance</option><option value="downloads">Downloads</option><option value="follows">Follows</option><option value="newest">Newest</option><option value="updated">Updated</option></select>' +
      '<select class="gg-m-src" title="Source"><option value="all">All sources</option><option value="modrinth">Modrinth</option>' + (info.hangar ? '<option value="hangar">Hangar</option>' : '') + (info.spigot ? '<option value="spigot">SpigotMC</option>' : '') + (info.kind === 'datapacks' ? '<option value="vanillatweaks">Vanilla Tweaks</option>' : '') + '</select></div>' +
      '<div class="gg-m-list"></div><div class="gg-m-detail" style="display:none"></div></div>';
    var ctx = { id: id, info: info, el: panel, man: { files: {} }, files: [], updates: {}, view: 'browse', results: null, changed: false };
    panel.ggCtx = ctx;
    var bar = panel.querySelector('.gg-m-bar'), timer;
    bar.querySelector('input').addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { search(ctx); }, 350); });
    bar.querySelectorAll('select').forEach(function (s) { s.addEventListener('change', function () { search(ctx); }); });
    var mb = panel.querySelector('.gg-m-mode');
    if (mb) {
      var ml = panel.querySelector('.gg-m-modes');
      mb.onclick = function (e) { e.stopPropagation(); ml.hidden = !ml.hidden; };
      document.addEventListener('click', function () { ml.hidden = true; });
      ml.querySelectorAll('button').forEach(function (o) { if (o.dataset.mode === (info.kind === 'datapacks' ? 'datapacks' : '')) o.className = 'on'; o.onclick = function () { panel.ggMode = o.dataset.mode; buildPanel(panel, id, o.dataset.mode); }; });
    }
    panel.querySelectorAll('.gg-m-views button[data-v]').forEach(function (b) {
      b.onclick = function () {
        ctx.view = b.dataset.v;
        var d = panel.querySelector('.gg-m-detail'); d.style.display = 'none'; d.innerHTML = ''; panel.querySelector('.gg-m-list').style.display = '';
        panel.querySelectorAll('.gg-m-views button[data-v]').forEach(function (x) { x.classList.toggle('on', x === b); });
        bar.style.display = ctx.view === 'installed' ? 'none' : '';
        bar.querySelector('.gg-m-src').style.display = ctx.view === 'packs' ? 'none' : '';
        bar.querySelector('input').placeholder = ctx.view === 'packs' ? 'Search modpacks…' : 'Search ' + word + '…';
        if (ctx.view === 'installed') { refresh(ctx); checkUpdates(ctx); } else search(ctx);
      };
    });
    var rb = panel.querySelector('.gg-m-banner button');
    rb.onclick = function () { busy(ctx, rb, 'Restarting…', function () { return restart(ctx).then(function () { ctx.changed = false; msg(ctx, 'ok', 'Server restarted.'); }); }); };
    var dp = info.kind === 'datapacks'; // data packs need the real version before they are recognised
    if (!dp) await refresh(ctx);
    if (info.label === 'Paper') {
      var sub = panel.querySelector('.gg-m-sub');
      try {
        var real = await realPaperVersion(ctx);
        if (real && real.mc) {
          ctx.realJar = real;
          if (real.mc !== info.mc) {
            info.mc = real.mc;
            sub.textContent = 'Detected: Paper ' + real.mc + ' (from ' + jarInfo(ctx).jar + '; the panel setting still says ' + (((info.def.data || {}).version || {}).value || '?') + ') · files go to /' + info.dir;
          }
        }
      } catch (e) { }
    }
    if (dp) await refresh(ctx);
    search(ctx);
    if (info.kind === 'mods') showPack(ctx); else if (info.kind !== 'datapacks') checkJar(ctx);
  }

  /* ================= tabs: "Meer" group + Add-ons ================= */
  var GROEP = ['icon-users', 'icon-sftp', 'icon-backup', 'icon-admin'];
  var wantAddons = location.hash === '#addons';
  var menu = null;
  function sluit() { if (menu) { menu.remove(); menu = null; } }
  function openMenu(meer) {
    var groep = [].slice.call(meer.parentNode.querySelectorAll('.gg-verborgen'));
    menu = document.createElement('div');
    menu.className = 'gg-meer-menu';
    groep.forEach(function (b) {
      var it = document.createElement('div');
      it.className = 'gg-meer-item' + (b.classList.contains('active') && !meer.closest('.tabs').classList.contains('gg-open') ? ' actief' : '');
      it.innerHTML = b.innerHTML;
      it.addEventListener('click', function () { b.click(); sluit(); });
      menu.appendChild(it);
    });
    document.body.appendChild(menu);
    var r = meer.getBoundingClientRect();
    menu.style.top = (r.bottom + 6) + 'px';
    menu.style.left = Math.max(8, Math.min(r.right - menu.offsetWidth, innerWidth - menu.offsetWidth - 8)) + 'px';
  }
  // Add-ons only show on server types it supports (Minecraft, tModLoader); looked up once per server
  var SUPPORT = {};
  function supported(id) {
    if (!(id in SUPPORT)) {
      SUPPORT[id] = null;
      api('/servers/' + id + '/definition').then(function (r) { return r.json(); }).then(function (d) { SUPPORT[id] = /minecraft|terraria|tmod|paper|fabric|forge|spigot|purpur|velocity/i.test((d.type || '') + ' ' + (d.display || '')); bouw(); }).catch(function () { SUPPORT[id] = false; });
    }
    return SUPPORT[id];
  }
  function serverId() { var m = location.pathname.match(/^\/servers\/view\/([^\/]+)/); return m ? m[1] : null; }

  // ip:port behind the server name; servers listen on 0.0.0.0, so show the public address players use
  var PUBLIC_IP = '134.98.134.42', ADDR = {}; // shortcut: fixed address, change it here if the VM's public IP changes
  function addAddress() {
    var id = serverId(), h = document.querySelector('.server-header');
    if (!id || !h || h.querySelector('.gg-ip')) return;
    if (ADDR[id] === undefined) { ADDR[id] = null; api('/servers/' + id).then(function (r) { return r.json(); }).then(function (j) { j = j.server || j; ADDR[id] = j.port ? (j.ip && j.ip !== '0.0.0.0' ? j.ip : PUBLIC_IP) + ':' + j.port : ''; addAddress(); }).catch(function () { ADDR[id] = ''; }); return; }
    if (!ADDR[id]) return;
    var name = h.querySelector('.name'), el = document.createElement('span');
    el.className = 'gg-ip'; el.textContent = ADDR[id]; el.title = 'Click to copy';
    el.onclick = function () { navigator.clipboard.writeText(ADDR[id]).then(function () { el.textContent = 'Copied'; setTimeout(function () { el.textContent = ADDR[id]; }, 1200); }); };
    (name || h).insertAdjacentElement(name ? 'afterend' : 'beforeend', el);
  }
  // the first create step: users, node and environment are always admin / LocalNode / host here, so hide them (defaults stay)
  function hideCreateDefaults() {
    if (location.pathname !== '/servers/new') return;
    document.querySelectorAll('main .dropdown-wrapper:not(.gg-hide) label').forEach(function (l) {
      if (/^(users|gebruikers|node|environment|omgeving)$/i.test(l.textContent.trim()) && !l.closest('.gg-modal')) l.closest('.dropdown-wrapper').classList.add('gg-hide');
    });
  }
  // live stats on the server tiles; gg-stats.py on the server writes /gg/stats/stats.json every minute (behind the panel login)
  var STATS = null, statsAt = 0;
  function gb(b) { return b < 1073741824 ? Math.round(b / 1048576) + ' MB' : (b / 1073741824).toFixed(b < 10737418240 ? 1 : 0) + ' GB'; }
  function dur(sec) { var d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60); return d ? d + 'd ' + h + 'h' : h ? h + 'h ' + m + 'm' : m + 'm'; }
  // starting = the game does not answer yet, or PufferPanel already says online before the stats script saw the process
  var anyStarting = false;
  function startingNow(id, domOnline) {
    var x = (STATS && STATS.servers[id]) || {};
    if (domOnline !== (x.up !== undefined)) { anyStarting = true; if (Date.now() - statsAt > 5000) statsAt = 0; } // panel state changed since the stats: fetch again
    return !!x.starting || (domOnline && x.up === undefined && /minecraft/.test(x.type || ''));
  }
  var pendingStart = {}; // started from a tile: yellow right away, until the stats see the process
  function statsTtl() { return anyStarting || location.pathname === '/servers' ? 5000 : 60000; }
  setInterval(function () { addStats(); addOnline(); }, 5000); // the panel changes the online state as an attribute, which does not trigger bouw()
  function addStats() {
    if (location.pathname !== '/servers') return;
    if (Date.now() - statsAt > statsTtl()) {
      statsAt = Date.now();
      fetch('/gg/stats/stats.json', { cache: 'no-store', credentials: 'include' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        STATS = j && Date.now() / 1000 - j.t < 180 ? j : { servers: {} }; // older than 3 minutes: the cron job is not running, show nothing
        document.querySelectorAll('.gg-players,.gg-stat,.gg-free,.gg-pwr,.gg-online').forEach(function (e) { e.remove(); });
        addStats();
      }).catch(function () { });
      return;
    }
    if (!STATS) return;
    anyStarting = false;
    var head = document.querySelector('main h1'); // the theme writes "Gameservers" into this h1 with ::before
    if (head && STATS.disk && !head.querySelector('.gg-free')) {
      var f = STATS.disk.free, warn = f < 5368709120 ? ' bad' : f < 10737418240 ? ' warn' : '';
      head.insertAdjacentHTML('beforeend', '<span class="gg-free' + warn + '">disk ' + gb(f) + ' free of ' + gb(STATS.disk.total) +
        (STATS.mem ? ' · RAM ' + gb(STATS.mem.used) + ' / ' + gb(STATS.mem.total) + ' in use' : '') + '</span>');
    }
    document.querySelectorAll('a[href^="/servers/view/"] .server').forEach(function (t) {
      var x = STATS.servers[t.parentNode.getAttribute('href').split('/').pop()];
      var tid = t.parentNode.getAttribute('href').split('/').pop();
      if (x && x.up !== undefined) delete pendingStart[tid];
      var state = !x ? '' : x.starting || Date.now() - (pendingStart[tid] || 0) < 60000 ? 'starting' : x.up !== undefined ? 'on' : 'off'; // the overview never refreshes its own online state
      t.classList.toggle('gg-starting', state === 'starting');
      t.classList.toggle('gg-s-on', state === 'on');
      t.classList.toggle('gg-s-off', state === 'off');
      if (state === 'starting') anyStarting = true;
      if (!x || t.querySelector('.gg-stat')) return;
      // chips with a Material Design icon each (the panel already loads that font)
      if (x.type === 'website') return; // the stats only see the small status checker, not the website itself
      var chips = [], chip = function (icon, text, cls, title) { chips.push('<span class="gg-chip ' + (cls || '') + '" data-i="' + icon + '" title="' + esc(title || '') + '">' + text + '</span>'); };
      if (x.starting) chip('\u{F0450}', 'starting', 'c-start', 'The server is still loading');
      if (x.up !== undefined) {
        var pct = x.memMax ? Math.min(100, Math.round(x.ram / x.memMax * 100)) : 0, lvl = pct > 90 ? 'bad' : pct > 75 ? 'warn' : 'ok';
        chip('\u{F035B}', gb(x.ram) + (x.memMax ? '<span class="gg-of"> / ' + gb(x.memMax) + '</span><i class="gg-bar ' + lvl + '"><b style="width:' + pct + '%"></b></i>' : ''), 'c-ram', 'Memory in use');
        if (x.cpu !== undefined) chip('\u{F061A}', x.cpu + '%', x.cpu > 150 ? 'c-bad' : x.cpu > 80 ? 'c-warn' : '', 'CPU (100% = one core)');
        chip('\u{F0150}', dur(x.up), '', 'Running for');
      } else {
        var last = x.lastPlayed || x.lastRun;
        if (last) chip('\u{F02DA}', dur(Date.now() / 1000 - last) + ' ago', 'c-muted', x.lastPlayed ? 'Last time players were online' : 'Last time it ran');
      }
      if (x.disk) chip('\u{F02CA}', gb(x.disk), 'c-muted', 'Disk space used');
      if (!t.querySelector('.gg-pwr')) {
        var id = t.parentNode.getAttribute('href').split('/').pop(), on = x.up !== undefined, btn = document.createElement('button');
        btn.className = 'gg-pwr'; btn.type = 'button'; btn.title = on ? 'Stop' : 'Start';
        var ico = function () { btn.innerHTML = '<span class="icon icon-' + (on ? 'stop' : 'play') + '"></span>'; };
        ico();
        btn.onclick = function (e) {
          e.preventDefault(); e.stopPropagation();
          if (btn.disabled) return;
          if (on && !btn.classList.contains('sure')) { btn.classList.add('sure'); btn.title = 'Click again to stop'; setTimeout(function () { btn.classList.remove('sure'); btn.title = 'Stop'; }, 3000); return; }
          btn.disabled = true;
          api('/servers/' + id + '/' + (on ? 'stop' : 'start'), { method: 'POST' }).then(function (r) { if (!r.ok) { btn.disabled = false; btn.title = 'Failed'; return; } if (!on) { pendingStart[id] = Date.now(); t.classList.add('gg-starting'); t.classList.remove('gg-s-off'); } setTimeout(function () { statsAt = 0; addStats(); }, 8000); }); // rebuilt with the new state
        };
        t.appendChild(btn);
      }
      var line = document.createElement('span');
      line.className = 'gg-stat'; line.innerHTML = chips.join('');
      t.appendChild(line);
      var p = x.players;
      if (p) {
        var b = document.createElement('span');
        b.className = 'gg-players' + (p.online ? ' on' : '');
        b.textContent = p.online + '/' + p.max;
        b.title = p.names && p.names.length ? p.names.join(', ') + (p.online > p.names.length ? ' +' + (p.online - p.names.length) : '') : (p.online === 1 ? '1 player online' : p.online + ' players online');
        t.appendChild(b);
      }
    });
  }
  function addOnline() {
    var id = serverId(), h = document.querySelector('.server-header');
    if (!id || !h) return;
    if (!STATS || Date.now() - statsAt > statsTtl()) { if (location.pathname !== '/servers') { statsAt = Date.now(); fetch('/gg/stats/stats.json', { cache: 'no-store', credentials: 'include' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { STATS = j && Date.now() / 1000 - j.t < 180 ? j : { servers: {} }; document.querySelectorAll('.gg-online').forEach(function (e) { e.remove(); }); addOnline(); }).catch(function () { }); } return; }
    var x = STATS.servers[id] || {}, p = x.players, b = x.backup, html = '';
    anyStarting = false; var dot = h.querySelector('.status'), st = dot && startingNow(id, dot.classList.contains('online')); if (dot) dot.classList.toggle('gg-starting', !!st); if (st) anyStarting = true;
    if (document.querySelector('.gg-online')) return;
    if (p && p.online) html += '<span class="gg-online-n">' + p.online + '/' + p.max + ' online</span>' + (p.names || []).map(function (n) {
      return '<span class="gg-online-p"><img src="https://mc-heads.net/avatar/' + encodeURIComponent(n) + '/20" alt="" loading="lazy">' + esc(n) + '</span>';
    }).join('');
    if (b && b.t) html += '<span class="gg-online-b">Last world backup ' + dur(Date.now() / 1000 - b.t) + ' ago · ' + gb(b.size) + '</span>';
    else if (b) html += '<span class="gg-online-b warn">In the nightly backup, no file yet</span>';
    else if (/minecraft|terraria/.test(x.type || '')) html += '<span class="gg-online-b warn">Not in the nightly world backup</span>';
    if (!html) return;
    var row = document.createElement('div');
    row.className = 'gg-online';
    row.innerHTML = html;
    h.insertAdjacentElement('afterend', row);
  }
  function bouw() {
    addPackButton();
    addOnline();
    addStats();
    hideCreateDefaults();
    addAddress();
    var tabs = document.querySelector('.tabs');
    var tb = tabs && tabs.querySelector(':scope > .tab-buttons');
    if (!tb) { sluit(); return; }
    var id = serverId();
    var vue = [].slice.call(tb.querySelectorAll(':scope > .tab-button:not(.gg-meer):not(.gg-addons)'));
    vue.forEach(function (b) {
      if (!b.ggBound) { b.ggBound = true; b.addEventListener('click', function () { tabs.classList.remove('gg-open'); if (location.hash === '#addons') history.replaceState(null, '', location.pathname + location.search); }); }
    });
    var groep = vue.filter(function (b) { return GROEP.some(function (c) { return b.querySelector('.icon.' + c); }); });
    var isAdmin = vue.some(function (b) { return b.querySelector('.icon.icon-admin'); });

    /* Add-ons tab (admins only, server pages only) */
    var panel = tabs.querySelector(':scope > .gg-tab');
    var btn = tb.querySelector(':scope > .gg-addons');
    if (panel && panel.dataset.id !== id) { panel.remove(); panel = null; if (btn) { btn.remove(); btn = null; } tabs.classList.remove('gg-open'); }
    if (isAdmin && id && !btn && supported(id)) {
      btn = document.createElement('div');
      btn.className = 'tab-button inactive has-icon gg-addons';
      btn.innerHTML = '<span class="icon gg-addons-icon"></span><span class="title">Add-ons</span>';
      btn.addEventListener('click', function () {
        tabs.classList.add('gg-open');
        history.replaceState(null, '', location.pathname + location.search + '#addons');
        if (!panel.dataset.built) { panel.dataset.built = 1; buildPanel(panel, id, panel.ggMode); }
      });
      var meerNow = tb.querySelector(':scope > .gg-meer');
      tb.insertBefore(btn, meerNow);
      panel = document.createElement('div');
      panel.className = 'gg-tab';
      panel.dataset.id = id;
      tabs.appendChild(panel);
      if (wantAddons || location.hash === '#addons') { wantAddons = false; btn.click(); }
    }
    if (btn) {
      var open = tabs.classList.contains('gg-open');
      if (btn.classList.contains('active') !== open) { btn.classList.toggle('active', open); btn.classList.toggle('inactive', !open); }
    }

    /* "Meer" group */
    if (groep.length >= 2) {
      groep.forEach(function (b) { if (!b.classList.contains('gg-verborgen')) b.classList.add('gg-verborgen'); });
      var meer = tb.querySelector(':scope > .gg-meer');
      if (!meer) {
        meer = document.createElement('div');
        meer.className = 'tab-button inactive has-icon gg-meer';
        meer.innerHTML = '<span class="icon gg-meer-icon"></span><span class="title">Meer</span>';
        meer.addEventListener('click', function (e) { e.stopPropagation(); if (menu) sluit(); else openMenu(meer); });
        tb.appendChild(meer);
      } else if (meer !== tb.lastElementChild) { tb.appendChild(meer); }
      var actief = !tabs.classList.contains('gg-open') && groep.some(function (b) { return b.classList.contains('active'); });
      if (meer.classList.contains('active') !== actief) { meer.classList.toggle('active', actief); meer.classList.toggle('inactive', !actief); }
    }
  }

  var gepland = false;
  new MutationObserver(function () {
    if (gepland) return;
    gepland = true;
    requestAnimationFrame(function () { gepland = false; bouw(); });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  document.addEventListener('click', function (e) { if (menu && !menu.contains(e.target)) sluit(); });
  addEventListener('resize', sluit);
})();
