/* HS 어드바이저 오답노트를 학생 계정에 저장한다(지우기 전까지 서버에 남는다).
   어드바이저 화면 파일(비공개 저장공간)은 고치지 않고, 그 화면이 쓰는 localStorage 두 항목을
   서버 표 hs_advisor_notes 와 맞춘다. 학생 로그인에서만 쓴다. */
(function (root) {
  'use strict'
  var LISTS = {
    note: { key: 'hsAdvisor.note.v1', cap: 300, id: function (x) { return x && x.key }, time: function (x) { return x.addedAt || 0 } },
    book: { key: 'hsAdvisor.notebooks.v1', cap: 60, id: function (x) { return x && x.id }, time: function (x) { return x.createdAt || 0 } }
  }
  var KINDS = ['note', 'book']
  var STATE = 'hsAdvisor.sync.v1', STASH = 'hsAdvisor.stash.', TABLE = 'hs_advisor_notes'
  var A, slot, uid, busy = false, last = '', holdUntil = 0

  // 서버(jsonb)는 항목 순서를 바꿔 돌려주므로, 순서를 맞춘 글로 같은지 본다.
  function stable(v) {
    if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']'
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().filter(function (k) { return v[k] !== undefined }).map(function (k) { return JSON.stringify(k) + ':' + stable(v[k]) }).join(',') + '}'
    return JSON.stringify(v === undefined ? null : v)
  }
  function sig(v) {
    var s = stable(v), h = 2166136261
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
    return (h >>> 0).toString(36) + '.' + s.length
  }
  function get(key) { try { return root.localStorage.getItem(key) } catch (e) { return null } }
  function set(key, value) { try { root.localStorage.setItem(key, value); return true } catch (e) { return false } }
  function drop(key) { try { root.localStorage.removeItem(key) } catch (e) {} }
  function parse(raw, fallback) { try { var v = JSON.parse(raw); return v == null ? fallback : v } catch (e) { return fallback } }
  // 저장 항목이 아예 없으면 null(지운 것이 아니라 브라우저 저장이 비워진 것), 있으면 목록.
  function read(kind) {
    var raw = get(LISTS[kind].key)
    if (raw === null) return null
    var list = parse(raw, null)
    return Array.isArray(list) ? list.filter(function (x) { return LISTS[kind].id(x) }) : null
  }
  function state() { var s = parse(get(STATE), null); return s && s.uid && s.seen ? s : null }
  function save(seen) { set(STATE, JSON.stringify({ uid: uid, seen: seen })) }
  function blank() { return { note: {}, book: {} } }

  async function request(path, options) {
    var res = await A.rest(path, options, slot)
    if (!res.ok) throw new Error('SYNC_' + res.status)
    return res
  }

  // 한 기기를 다른 계정이 쓰면, 앞 계정의 목록은 따로 두고 이 계정의 것을 꺼낸다.
  function switchAccount() {
    var before = state()
    if (!before || before.uid === uid) return
    var keep = { seen: before.seen }
    KINDS.forEach(function (k) { keep[k] = get(LISTS[k].key) })
    set(STASH + before.uid, JSON.stringify(keep))
    var mine = parse(get(STASH + uid), null)
    KINDS.forEach(function (k) {
      if (mine && typeof mine[k] === 'string') set(LISTS[k].key, mine[k]); else drop(LISTS[k].key)
    })
    save(mine && mine.seen ? mine.seen : blank())
    drop(STASH + uid)
  }

  async function pull(signal) {
    var res = await request(TABLE + '?select=kind,item_id,data&limit=1000', { signal: signal })
    var rows = await res.json()
    var before = state(), seen = before ? before.seen : blank()
    KINDS.forEach(function (kind) {
      var spec = LISTS[kind], server = new Map(), out = [], mine = seen[kind] || {}, next = {}
      rows.forEach(function (r) { if (r.kind === kind && r.data && spec.id(r.data) === r.item_id) server.set(r.item_id, r.data) })
      var local = read(kind)
      if (local === null) {
        server.forEach(function (data, id) { out.push(data); next[id] = sig(data) })
      } else {
        var here = new Set()
        local.forEach(function (item) {
          var id = spec.id(item); here.add(id)
          var remote = server.get(id), mineSig = sig(item)
          if (remote) {
            var remoteSig = sig(remote)
            if (mineSig !== remoteSig && mine[id] === mineSig) { out.push(remote); next[id] = remoteSig }   // 다른 기기에서 바뀜
            else { out.push(item); if (mineSig === remoteSig) next[id] = remoteSig; else if (mine[id]) next[id] = mine[id] }
          } else if (mine[id] !== mineSig) out.push(item)                                                   // 새로 담았거나 고친 것: 올린다
          // 그 밖: 올렸던 그대로인데 서버에 없다 = 다른 기기에서 지웠다
        })
        server.forEach(function (data, id) {
          if (here.has(id)) return
          if (mine[id]) next[id] = mine[id]                 // 여기서 지웠다: push 가 서버에서도 지운다
          else { out.push(data); next[id] = sig(data) }     // 다른 기기에서 담았다
        })
      }
      out.sort(function (a, b) { return spec.time(b) - spec.time(a) })
      // 화면이 담는 수를 넘는 것은 서버에만 남긴다.
      out.slice(spec.cap).forEach(function (item) { delete next[spec.id(item)] })
      out = out.slice(0, spec.cap)
      if (out.length || local !== null) set(spec.key, JSON.stringify(out))
      seen[kind] = next
    })
    save(seen)
  }

  async function push() {
    if (busy) return
    var before = state()
    if (!before || before.uid !== uid) return
    busy = true
    var seen = before.seen, raw = KINDS.map(function (k) { return get(LISTS[k].key) }).join('\u0001'), failed = false
    try {
      // 열어 둔 화면 뒤에서 로그인이 다른 학생으로 바뀌었으면 아무것도 올리지 않는다.
      var now = await A.getSession(slot)
      if (!now || !now.user || now.user.id !== uid) { busy = false; return }
      for (var n = 0; n < KINDS.length; n++) {
        var kind = KINDS[n], spec = LISTS[kind], local = read(kind), mine = seen[kind] || (seen[kind] = {})
        if (local === null) continue
        var here = new Map(local.map(function (item) { return [spec.id(item), item] }))
        var rows = []
        here.forEach(function (item, id) {
          if (mine[id] !== sig(item)) rows.push({ kind: kind, item_id: id, data: item, updated_at: new Date().toISOString() })
        })
        // 큰 이름 저장본은 하나씩 보내, 하나가 안 올라가도 나머지는 올라가게 한다.
        var size = kind === 'book' ? 1 : 25
        for (var i = 0; i < rows.length; i += size) {
          var part = rows.slice(i, i + size)
          try {
            await request(TABLE + '?on_conflict=owner_id,kind,item_id', { method: 'POST',
              headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(part) })
            part.forEach(function (row) { mine[row.item_id] = sig(row.data) })
            save(seen)
          } catch (e) { failed = true }
        }
        var gone = Object.keys(mine).filter(function (id) { return !here.has(id) })
        // 목록이 가득 차 밀려난 것은 지운 것이 아니다.
        if (local.length >= spec.cap) gone.forEach(function (id) { delete mine[id] })
        else for (var g = 0; g < gone.length; g++) {
          await request(TABLE + '?kind=eq.' + kind + '&item_id=eq.' + encodeURIComponent(gone[g]), { method: 'DELETE', headers: { Prefer: 'return=minimal' } })
          delete mine[gone[g]]
          save(seen)
        }
        save(seen)
      }
      if (failed) throw new Error('SYNC_PART')
      last = raw
    } catch (e) { holdUntil = Date.now() + 30000 }
    busy = false
  }

  function changed() { return KINDS.map(function (k) { return get(LISTS[k].key) }).join('\u0001') !== last }

  // 화면을 열기 전에 부른다. 서버를 못 읽으면 false 이고 아무것도 바꾸지 않는다.
  async function boot(auth, useSlot, wait) {
    A = auth; slot = useSlot
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort() }, wait || 6000)
    try {
      var session = await A.getSession(slot)
      uid = session && session.user && session.user.id
      if (!uid) return false
      switchAccount()
      await pull(stop.signal)
      return true
    } catch (e) { return false } finally { clearTimeout(timer) }
  }

  // 화면이 열린 뒤에 부른다(document.write 가 지우지 않도록).
  function watch() {
    push()
    setInterval(function () { if (Date.now() >= holdUntil && changed()) push() }, 1500)
    document.addEventListener('visibilitychange', function () { if (changed()) push() })
    root.addEventListener('online', function () { holdUntil = 0; push() })
    var ask = root.confirm.bind(root)
    root.confirm = function (text) { return ask(String(text).replace('이 기기에서 지울까요?', '지울까요? 서버에 저장된 것도 함께 지워져요.')) }
  }

  root.HSNoteSync = { boot: boot, watch: watch, push: push }
})(window)
