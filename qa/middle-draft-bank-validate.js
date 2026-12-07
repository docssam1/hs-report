'use strict';
/* 중급 1~6회 공용 검사. 회차별 파일(qa/middleN-reviewed-bank-validate.js)이 부른다.
   승인 전에는 "학생에게 열리지 않는다"를, 승인 후에는 "승인 3문항이 모두 있다"를 확인한다. */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), crypto = require('node:crypto');
const dir = path.resolve(__dirname, '..'), read = p => fs.readFileSync(path.join(dir, p), 'utf8');

module.exports = function validateMiddleRound(round) {
  const { checkSpec } = require('../tools/middle-bank/build.js');
  const { spec, errors } = checkSpec(round);
  assert.deepEqual(errors, [], '원고 검산');
  const raw = read(`bank/data/middle${round}-reviewed.json`), data = JSON.parse(raw);
  const open = spec.questions.filter(q => !q.blocked).map(q => q.no);
  assert.equal(data.sourceSet, 'middle'); assert.equal(data.sourceRound, round);
  assert.deepEqual(data.freezePolicy.availableSourceNos, open, '보류 문항은 공개 번호에서 빠진다');
  assert.equal(data.items.length, open.length * 3);
  const approved = Boolean(data.approval);
  assert.equal(approved, Boolean(spec.approval), '원고와 데이터의 승인 상태');

  const adapter = require('../bank/adapters/middle-rounds-reviewed-adapter.js')[round];
  adapter.useData(data);
  assert.equal(adapter.listTypes().length, open.length);
  assert.equal(adapter.listSourceItems().length, open.length);
  adapter.listSourceItems().forEach(x => assert.deepEqual(adapter.validateSourceItem(x), []));
  for (const q of spec.questions.filter(q => !q.blocked)) {
    const genId = `mid${round}-q${String(q.no).padStart(2, '0')}`, group = data.items.filter(x => x.genId === genId);
    assert.equal(group.length, 3); assert.deepEqual(group.map(x => x.variantNo), [1, 2, 3]);
    assert.equal(Boolean(adapter.getGenerator(genId)), approved, genId + ' 생성기는 승인 후에만 열린다');
    group.forEach((x, i) => {
      const v = q.variants[i];
      assert.equal(x.text, v.text, x.id + ' 데이터가 원고와 다릅니다. 다시 빌드하세요.');
      assert.deepEqual(x.answer, v.answer, x.id);
      assert.equal(x.sourceMeta.contentHash, crypto.createHash('sha256').update(JSON.stringify([v.text, v.answer, v.solutionSteps, v.figure ? v.figure.svg : '', v.solutionFigure ? v.solutionFigure.svg : ''])).digest('hex'), x.id + ' 해시');
      assert.equal(x.reviewStatus, approved ? 'verified' : 'pending');
      assert.equal(x.teacherApproved, approved);
      assert.equal(x.pointBand, q.no <= 12 ? '2.7' : q.no <= 22 ? '3.4' : '4.2');
      assert.equal(Boolean(x.asset), q.original.hasFigure, x.id + ' 원문 그림 유무');
      for (const key of ['asset', 'solutionAsset']) if (x[key]) { assert.equal(x[key].kind, 'raster'); assert.match(x[key].src, /^data:image\/png;base64,/); }
    });
  }

  const adapters = require('../bank/core/adapter-registry.js');
  const ctx = { window: { QUESTION_BANK_ADAPTERS: adapters }, URLSearchParams, Set, Map, fetch: () => { throw Error('Unexpected network'); } };
  vm.runInNewContext(read('bank/bank-fixed.js'), ctx);
  const fixed = ctx.window.BANK_FIXED, bankCode = 'middle' + round;
  assert.equal(fixed.validate(data, bankCode).items.length, open.length * 3);
  const ids = open.map(no => `mid${round}-q${String(no).padStart(2, '0')}`);
  if (approved) assert.equal(fixed.select(data, { bankCode, genIds: ids, pointBand: 'all' }).questions.length, open.length * 3);
  else {
    assert.throws(() => fixed.select(data, { bankCode, genIds: ids.slice(0, 1), pointBand: 'all' }), /검수 중/);
    const listed = JSON.parse(/const MIDDLE_PRACTICE_ROUNDS=Object\.freeze\((\[[^\]]*\])\)/.exec(read('mock.html'))[1]);
    assert.ok(!listed.includes(round), '승인 전 회차는 성적 화면에 연결하지 않는다');
    assert.equal(require('../bank/bank-registry.js').sourceItemGenerator(`middle|${round}|1`), null, '승인 전 회차는 레지스트리에 없다');
  }
  const generatorRounds = JSON.parse(/var MIDDLE_ROUNDS=(\[[^\]]*\]);/.exec(read('bank/personal-mock.js'))[1]);
  assert.equal(generatorRounds.includes(round), approved, '모의고사 생성기는 승인한 회차만 싣는다');
  if (!approved) assert.doesNotMatch(read('mock.html'), new RegExp(`bank/middle${round}-learning-map\\.js`), '승인 전 학습 포인트는 성적 화면에 싣지 않는다');
  const blockedMap = vm.runInNewContext('(' + /const MIDDLE_BLOCKED=Object\.freeze\((\{[^}]*\})\)/.exec(read('mock.html'))[1] + ')');
  assert.deepEqual(Array.from(blockedMap[round] || []), spec.questions.filter(q => q.blocked).map(q => q.no), '성적 화면의 보류 번호');
  // 학습 포인트 지도는 성적 화면에 싣지 않기로 해 올리지 않았다. 파일이 있을 때만 확인한다.
  if (fs.existsSync(path.join(dir, `bank/middle${round}-learning-map.js`))) {
    const sandbox = { window: {} };
    vm.runInNewContext(read(`bank/middle${round}-learning-map.js`), sandbox);
    assert.deepEqual(Object.keys(sandbox.window[`GFIELD_MIDDLE${round}_LEARNING_MAP`]).map(Number), open);
  }
  assert.ok(!/\.private-work|\/Users\/|CloudStorage/.test(raw), '개인 경로 노출 없음');
  console.log(`PASS: Middle ${round} ${data.items.length} variants / ${approved ? 'approved' : 'pending (locked)'} / blocked ${30 - open.length}.`);
};
