'use strict';
/* 정답을 보지 않고 다시 푼 결과(answers.json: [{id, answer, note}])를 원고 정답과 대조한다.
 *   node tools/middle-bank/compare-blind.js <회차> <answers.json>
 * 표기만 다른 경우도 모두 보여 주므로 사람이 판정한다. */
const fs = require('node:fs');
const { loadSpec } = require('./build.js');
const round = Number(process.argv[2]);
const blind = new Map(JSON.parse(fs.readFileSync(process.argv[3], 'utf8')).map(row => [row.id, row]));
const norm = value => String(Array.isArray(value) ? value.join(',') : value).replace(/\s+/g, '').replace(/(개|명|번|가지|원|살|분|초|cm|m|g|kg|바퀴|쪽|일|점|장|마리)(?=,|$)/g, '');
const rows = [];
let total = 0;
for (const q of loadSpec(round).questions) {
  if (q.blocked) continue;
  q.variants.forEach((v, i) => {
    total++;
    const id = `mid${round}-q${String(q.no).padStart(2, '0')}-v${i + 1}`, other = blind.get(id);
    if (!other) rows.push({ id, expected: v.answer, blind: '(없음)' });
    else if (norm(other.answer) !== norm(v.answer) || other.note) rows.push({ id, expected: v.answer, blind: other.answer, note: other.note || '' });
  });
}
console.log(`대조 ${total}문항, 확인할 항목 ${rows.length}개`);
rows.forEach(row => console.log(JSON.stringify(row)));
