/* LEVEL UP 학습 기록을 학생 계정(Supabase hs_levelup_progress)에 저장·불러오기.
   문제 하나가 한 줄(item_id)이고, 정답·힌트·풀이를 본 기록은 data(JSON)에 둔다. MISSION에서 「한 문제 다 풀어보기」로 고른 문제는 'walk:<구역 id>' 줄에 둔다.
   로그인 정보가 없거나 연결이 안 되면 아무것도 하지 않는다(화면은 이 기기 기록으로 그대로 동작). 계정 확인은 bank-saved-store.js의 account()를 쓴다. */
(function (root) {
  'use strict';
  var TABLE = 'hs_levelup_progress';
  var timers = {}, pending = {};

  function account() { return root.GFIELD_BANK_SAVED ? root.GFIELD_BANK_SAVED.account() : Promise.resolve(null); }
  async function call(path, options) {
    var response = await root.GFIELD_AUTH.rest(path, options || {}, 'student');
    if (!response.ok) { var e = new Error('SYNC_FAILED'); e.status = response.status; throw e; }
    return response.status === 204 ? null : response.json().catch(function () { return null; });
  }
  function unitOf(id) { var m = /^(?:walk:)?u(\d+)-/.exec(id); return m ? Number(m[1]) : 0; }

  /* 계정에 저장된 기록 전체. 계정을 확인하지 못하면 null */
  async function pull() {
    var me = await account();
    if (!me) return null;
    try {
      var rows = await call(TABLE + '?select=item_id,data,updated_at&owner_id=eq.' + encodeURIComponent(me.id) + '&limit=3000', { headers: { Accept: 'application/json' } });
      return { me: me, rows: Array.isArray(rows) ? rows : [] };
    } catch (e) { return null; }
  }
  /* 한 줄을 저장(같은 item_id면 덮어씀). 연달아 누르면 마지막 것만 보낸다. */
  function push(itemId, data) {
    pending[itemId] = data;
    clearTimeout(timers[itemId]);
    timers[itemId] = setTimeout(async function () {
      var body = pending[itemId]; delete pending[itemId];
      var me = await account();
      if (!me || !body) return;
      try {
        await call(TABLE + '?on_conflict=owner_id,item_id', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' },
          body: JSON.stringify({ student: me.student, unit: unitOf(itemId), item_id: itemId, data: body, updated_at: new Date().toISOString() })
        });
      } catch (e) {}
    }, 500);
  }
  /* 한꺼번에 저장(이 기기에만 있던 기록을 계정으로 올릴 때) */
  async function pushMany(entries) {
    var me = await account();
    if (!me || !entries.length) return false;
    try {
      await call(TABLE + '?on_conflict=owner_id,item_id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(entries.map(function (x) { return { student: me.student, unit: unitOf(x.id), item_id: x.id, data: x.data, updated_at: new Date().toISOString() }; }))
      });
      return true;
    } catch (e) { return false; }
  }
  root.LEVELUP_STORE = { pull: pull, push: push, pushMany: pushMany };
})(window);
