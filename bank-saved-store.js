/* 문제은행·모의고사 생성기에서 만든 문제지 기록 저장소.
   로그인한 학생 계정(Supabase hs_bank_worksheets)에 저장한다. 문제 전체가 아니라 고른 유형·난이도·문항 수·번호표(seed)만 남긴다.
   계정에 저장하지 못하면(로그인 정보 없음·연결 실패) 이 기기에만 남기고, 다음에 연결되면 계정으로 옮긴다.
   쓰는 곳: elementary4/saved.js(4학년 유사문제 은행·테스트 문제은행), bank/personal-mock.js(모의고사 생성기), index.html 홈의 「내가 만든 문제지」.
   모의고사 시험지(bank='mock')는 문제 번호만 남기고, 보관 개수를 문제은행 문제지와 따로 센다. */
(function (root) {
  'use strict';
  var TABLE = 'hs_bank_worksheets';
  var LOCAL_KEY = 'gfield_bank_saved_v1';
  var KEEP = 60;          // 학생 한 명이 계정에 남기는 문제은행 문제지 수
  var MOCK_KEEP = 30;     // 모의고사 생성기 시험지는 따로 센다
  var LOCAL_KEEP = 20;
  var COLUMNS = 'id,bank,title,question_count,recipe,wrong,created_at';
  var accountPromise = null;

  function studentName() {
    try { return String(localStorage.getItem('gfield_student') || '').trim(); } catch (e) { return ''; }
  }
  function readLocal() {
    try { var all = JSON.parse(localStorage.getItem(LOCAL_KEY) || '{}'); return all && typeof all === 'object' ? all : {}; } catch (e) { return {}; }
  }
  function localRows(name) { var rows = readLocal()[name]; return Array.isArray(rows) ? rows : []; }
  function writeLocal(name, rows) {
    var all = readLocal(), mock = 0, sheet = 0;
    all[name] = rows.filter(function (r) { return r.bank === 'mock' ? ++mock <= MOCK_KEEP : ++sheet <= LOCAL_KEEP; });
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify(all)); return true; } catch (e) { return false; }
  }
  function clean(record) {
    var wrong = (record.wrong || []).map(Number).filter(function (n) { return Number.isInteger(n) && n >= 1 && n <= 150; });
    return {
      bank: record.bank === 'testbank' || record.bank === 'mock' ? record.bank : 'elementary4',
      title: String(record.title || '문제지').slice(0, 120),
      question_count: Math.max(1, Math.min(150, Number(record.question_count) || 1)),
      recipe: record.recipe || {},
      wrong: Array.from(new Set(wrong)).sort(function (a, b) { return a - b; })
    };
  }

  /* 로그인한 학생 계정. 없으면 null(이 기기에만 저장). */
  function account() {
    if (accountPromise) return accountPromise;
    accountPromise = (async function () {
      var auth = root.GFIELD_AUTH;
      if (!auth) return null;
      var user = await auth.getUser('student');
      if (!user || !user.id) return null;
      var response = await auth.rest('hs_accounts?select=student,active&user_id=eq.' + encodeURIComponent(user.id) + '&limit=1', { headers: { Accept: 'application/json' } }, 'student');
      if (!response.ok) return null;
      var rows = await response.json();
      var row = Array.isArray(rows) && rows[0];
      return row && row.active && row.student ? { id: user.id, student: row.student } : null;
    })().catch(function () { return null; });
    return accountPromise;
  }
  async function call(path, options) {
    var response = await root.GFIELD_AUTH.rest(path, options || {}, 'student');
    if (!response.ok) { var error = new Error('SAVE_FAILED'); error.status = response.status; throw error; }
    return response.status === 204 ? null : response.json().catch(function () { return null; });
  }
  var JSON_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json', Prefer: 'return=representation' };

  async function insert(me, record) {
    var rows = await call(TABLE + '?select=' + COLUMNS, { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify(Object.assign(clean(record), { student: me.student })) });
    return rows && rows[0];
  }
  /* 이 기기에만 남아 있던 문제지를 계정으로 옮긴다. 동시에 두 번 옮겨 기록이 겹치지 않게 한 번씩만 돈다. */
  var uploading = null;
  function uploadLocal(me) {
    if (!uploading) uploading = moveLocal(me).finally(function () { uploading = null; });
    return uploading;
  }
  async function moveLocal(me) {
    var name = me.student, rows = localRows(name);
    if (!rows.length) return;
    var left = [];
    for (var i = rows.length - 1; i >= 0; i -= 1) {   // 오래된 것부터
      try { await insert(me, rows[i]); } catch (e) { left.unshift(rows[i]); }
    }
    writeLocal(name, left);
  }
  async function prune(me, bank) {
    var mock = bank === 'mock', group = mock ? '&bank=eq.mock' : '&bank=in.(elementary4,testbank)';
    try {
      var old = await call(TABLE + '?select=id&owner_id=eq.' + me.id + group + '&order=created_at.desc&offset=' + (mock ? MOCK_KEEP : KEEP) + '&limit=100', { headers: { Accept: 'application/json' } });
      if (old && old.length) await call(TABLE + '?id=in.(' + old.map(function (r) { return r.id; }).join(',') + ')', { method: 'DELETE' });
    } catch (e) {}
  }

  /* 최근 문제지 목록. { rows, device }: device가 true면 계정이 아니라 이 기기에서만 읽은 목록이다. */
  async function list(options) {
    var opt = options || {}, max = opt.bank === 'mock' ? MOCK_KEEP : opt.bank ? KEEP : KEEP + MOCK_KEEP, limit = Math.max(1, Math.min(max, opt.limit || max));
    var me = await account();
    var name = me ? me.student : studentName();
    var pick = function (rows) { return rows.filter(function (r) { return !opt.bank || r.bank === opt.bank; }).slice(0, limit); };
    if (me) {
      try {
        await uploadLocal(me);
        var path = TABLE + '?select=' + COLUMNS + '&owner_id=eq.' + me.id + (opt.bank ? '&bank=eq.' + opt.bank : '') + '&order=created_at.desc&limit=' + limit;
        var rows = await call(path, { headers: { Accept: 'application/json' } });
        var local = localRows(name).map(function (r) { return Object.assign({}, r, { device: true }); });
        return { rows: pick(local.concat(rows || [])), device: false };
      } catch (e) {}
    }
    return { rows: pick(localRows(name).map(function (r) { return Object.assign({}, r, { device: true }); })), device: true };
  }

  /* 새 문제지 저장. replaceId가 있으면 그 기록을 바꿔 쓴다(같은 구성으로 「새 문제」를 다시 누른 경우). */
  async function save(record, replaceId) {
    var me = await account(), data = clean(record);
    if (me && !(replaceId && String(replaceId).indexOf('local-') === 0)) {
      try {
        var row;
        if (replaceId) {
          var change = Object.assign({}, data, { updated_at: new Date().toISOString() });
          delete change.bank;   // bank 칸은 바꿀 권한이 없어, 함께 보내면 덮어쓰기가 거절된다
          var rows = await call(TABLE + '?id=eq.' + encodeURIComponent(replaceId) + '&select=' + COLUMNS, { method: 'PATCH', headers: JSON_HEADERS, body: JSON.stringify(change) });
          row = rows && rows[0];
        }
        if (!row) { row = await insert(me, data); prune(me, data.bank); }
        if (row) return row;
      } catch (e) {}
    }
    var name = me ? me.student : studentName();
    if (!name) return null;
    var rowsLocal = localRows(name).filter(function (r) { return r.id !== replaceId; });
    var saved = Object.assign(data, { id: 'local-' + Date.now().toString(36), created_at: new Date().toISOString() });
    rowsLocal.unshift(saved);
    return writeLocal(name, rowsLocal) ? Object.assign({ device: true }, saved) : null;
  }

  function patchLocal(id, change) {
    var me = studentName(), rows = localRows(me), hit = false;
    rows = rows.map(function (r) { if (r.id !== id) return r; hit = true; return change(r); }).filter(Boolean);
    if (hit) writeLocal(me, rows);
    return hit;
  }
  async function setWrong(id, wrong) {
    var value = clean({ wrong: wrong }).wrong;
    if (String(id).indexOf('local-') === 0) return patchLocal(id, function (r) { return Object.assign({}, r, { wrong: value }); });
    await call(TABLE + '?id=eq.' + encodeURIComponent(id), { method: 'PATCH', headers: JSON_HEADERS, body: JSON.stringify({ wrong: value, updated_at: new Date().toISOString() }) });
    return true;
  }
  async function remove(id) {
    if (String(id).indexOf('local-') === 0) return patchLocal(id, function () { return null; });
    await call(TABLE + '?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
    return true;
  }
  async function get(id) {
    var found = (await list({})).rows.find(function (r) { return String(r.id) === String(id); });
    return found || null;
  }

  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  var BANKS = { elementary4: { name: '4학년 유사문제 은행', path: 'elementary4/' }, testbank: { name: '테스트 문제은행', path: 'testbank/index.html' }, mock: { name: '모의고사 생성기', path: 'bank/personal-mock.html' } };

  root.GFIELD_BANK_SAVED = { list: list, save: save, setWrong: setWrong, remove: remove, get: get, account: account, when: when, BANKS: BANKS, KEEP: KEEP, MOCK_KEEP: MOCK_KEEP };
})(window);
