/* Stand-in for claude.ai's window.claude.use('db' | 'room') so the game's online features run on our own server.
   On claude.ai the real window.claude already exists, so this file does nothing there. */
(function () {
  if (window.claude && typeof window.claude.use === 'function') return;

  var clientId = Math.random().toString(36).slice(2) + Date.now().toString(36); // per page load, survives reconnects
  var origin = location.origin;

  function post(path, body) {
    return fetch(origin + path, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-client': clientId }, body: JSON.stringify(body),
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status);
        return j;
      });
    });
  }
  function docSnap(id, data) { return { id: id, exists: data != null, data: function () { return data == null ? undefined : data; } }; }
  function querySnap(docs) {
    var list = docs.map(function (d) { return docSnap(d.id, d.data); });
    return { docs: list, size: list.length, empty: !list.length, forEach: function (f) { list.forEach(f); } };
  }

  // ---------- live socket (rooms + gift pushes) ----------
  var ws = null, isOpen = false, backoff = 500, offlineTimer = null, hiddenTimer = null, pingTimer = null;
  var rooms = {}; // name -> { cb, presence }
  var gifts = {}; // to -> [refresh fns]
  function needed() { return Object.keys(rooms).length > 0 || Object.keys(gifts).length > 0; }
  function send(m) { if (ws && isOpen) ws.send(JSON.stringify(m)); }
  function shape(p) { var me = p.peer === clientId; return { peer: p.peer, kind: 'viewer', isMe: me, sameTab: me, presence: p.presence || {} }; }

  function connect() {
    if (ws || !needed() || document.visibilityState === 'hidden') return;
    var sock = ws = new WebSocket(origin.replace(/^http/, 'ws') + '/api/ws');
    sock.onopen = function () {
      if (ws !== sock) return;
      isOpen = true; backoff = 500; clearTimeout(offlineTimer); offlineTimer = null;
      send({ t: 'hello', clientId: clientId });
      Object.keys(rooms).forEach(function (n) {
        send({ t: 'join', room: n });
        if (rooms[n].presence) send({ t: 'presence', room: n, p: rooms[n].presence });
      });
      Object.keys(gifts).forEach(function (to) { send({ t: 'subGift', to: to }); gifts[to].forEach(function (f) { f(); }); }); // catch up on gifts missed while offline
      clearInterval(pingTimer); pingTimer = setInterval(function () { send({ t: 'ping' }); }, 20000);
    };
    sock.onmessage = function (e) {
      var m; try { m = JSON.parse(e.data); } catch (x) { return; }
      if (m.t === 'peers' && rooms[m.room] && rooms[m.room].cb) rooms[m.room].cb({ peers: m.peers.map(shape) });
      else if (m.t === 'gift' && gifts[m.to]) gifts[m.to].forEach(function (f) { f(); });
    };
    sock.onclose = function () {
      if (ws !== sock) return;
      ws = null; isOpen = false; clearInterval(pingTimer);
      if (!needed()) return;
      // Vercel ends sockets every <=300 s; reconnect quietly and only clear ghosts if we stay offline
      if (!offlineTimer) offlineTimer = setTimeout(function () {
        Object.keys(rooms).forEach(function (n) { if (rooms[n].cb) rooms[n].cb({ peers: [] }); });
      }, 10000);
      setTimeout(connect, backoff + Math.random() * 250);
      backoff = Math.min(8000, backoff * 2);
    };
    sock.onerror = function () {};
  }
  function closeIfIdle() { if (!needed() && ws) { var s = ws; ws = null; isOpen = false; clearInterval(pingTimer); s.close(1000); } }

  // a hidden tab keeps a server copy (and the free quota) busy, so let go after a minute
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      clearTimeout(hiddenTimer);
      hiddenTimer = setTimeout(function () { if (ws) { var s = ws; s.close(1000); } }, 60000);
    } else { clearTimeout(hiddenTimer); connect(); }
  });

  // ---------- db (Firestore-like subset the game uses) ----------
  function docRef(path) {
    var id = path.split('/')[1];
    return {
      id: id,
      get: function () { return post('/api/db', { op: 'get', path: path }).then(function (j) { return docSnap(id, j.exists ? j.data : null); }); },
      set: function (d) { return post('/api/db', { op: 'set', path: path, data: d }).then(function () {}); },
      update: function (d) { return post('/api/db', { op: 'update', path: path, data: d }).then(function () {}); },
      delete: function () { return post('/api/db', { op: 'delete', path: path }).then(function () {}); },
    };
  }
  function coll(name, q) {
    q = q || {};
    var with_ = function (k, v) { var n = {}; for (var x in q) n[x] = q[x]; n[k] = v; return coll(name, n); };
    var get = function () { return post('/api/db', { op: 'query', coll: name, query: q }).then(function (j) { return querySnap(j.docs || []); }); };
    return {
      doc: function (id) { return docRef(name + '/' + id); },
      add: function (d) { return post('/api/db', { op: 'add', coll: name, data: d }).then(function (j) { return docRef(name + '/' + j.id); }); },
      where: function (f, op, v) { if (op !== '==') throw new Error('only == is supported'); return with_('where', [f, v]); },
      orderBy: function (f, dir) { return with_('orderBy', dir === 'desc' ? 'desc' : 'asc'); },
      limit: function (n) { return with_('limit', n); },
      get: get,
      // only gifts-to-me is live (the game's one use); each push re-reads the list
      onSnapshot: function (cb, err) {
        if (name !== 'tyGifts' || !q.where || q.where[0] !== 'to') { if (err) err(new Error('live query not supported')); return function () {}; }
        var to = q.where[1], alive = true;
        var refresh = function () { get().then(function (s) { if (alive) cb(s); }, function (e) { if (alive && err) err(e); }); };
        (gifts[to] = gifts[to] || []).push(refresh);
        if (isOpen) send({ t: 'subGift', to: to }); else connect();
        refresh();
        return function () {
          alive = false;
          var l = gifts[to] || []; l.splice(l.indexOf(refresh), 1);
          if (!l.length) { delete gifts[to]; send({ t: 'unsubGift', to: to }); closeIfIdle(); }
        };
      },
    };
  }
  var db = {
    doc: function (path) { return docRef(path); },
    collection: function (name) { return coll(name); },
    // checks the password on the server; the hash is never sent to browsers (used by the login hunk in index.html)
    login: function (path, h, hRaw) { return post('/api/login', { path: path, h: h, hRaw: hRaw }); },
  };

  // ---------- room ----------
  var room = {
    join: function (name) {
      var entry = rooms[name] = { cb: null, presence: null };
      if (isOpen) send({ t: 'join', room: name }); else connect();
      return Promise.resolve({
        onPeers: function (cb) { entry.cb = cb; return function () { entry.cb = null; }; },
        presence: function (p) { entry.presence = p; send({ t: 'presence', room: name, p: p }); return Promise.resolve(); },
        // the game drops a room for good on onClose, so it is never called; reconnects stay invisible
        leave: function () { if (rooms[name] === entry) { delete rooms[name]; send({ t: 'leave', room: name }); closeIfIdle(); } return Promise.resolve(); },
      });
    },
  };

  window.claude = { use: function (n) { return Promise.resolve(n === 'db' ? db : n === 'room' ? room : null); } };
})();
