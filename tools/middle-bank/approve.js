'use strict';
/* 원장이 중급 1~6회 유사문제를 승인한 뒤 한 번만 실행한다. 승인 없이 실행하지 않는다.
 *
 *   node tools/middle-bank/approve.js --id "<승인 기록 ID>" --date 2026-12-07 [--rounds 1,2,3]
 *
 * 하는 일: ① 원고에 승인 기록 ② 데이터 다시 만들기 ③ 성적 화면 연결(mock.html)
 *         ④ 관리자 화면에 해당 회차 학생 승인 칸 추가(admin.html)
 *         ⑤ 모의고사 생성기에 회차 추가(bank/personal-mock.js)
 * 학생 접근 권한은 주지 않는다. 회차별 mock-mid-N 승인은 관리자 화면에서 원장이 한다.
 * 커밋·푸시도 하지 않는다. */
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..', '..');
const file = p => path.join(root, p), read = p => fs.readFileSync(file(p), 'utf8');

const args = process.argv.slice(2);
const option = name => { const i = args.indexOf('--' + name); return i < 0 ? '' : String(args[i + 1] || ''); };
const id = option('id').trim(), approvedAt = option('date').trim();
const rounds = (option('rounds') || '1,2,3,4,5,6').split(',').map(Number);
assert.ok(id && /^[\w가-힣 .:-]+$/.test(id), '--id 에 원장 승인 기록 ID 를 넣어야 합니다.');
assert.match(approvedAt, /^\d{4}-\d{2}-\d{2}$/, '--date 는 YYYY-MM-DD 형식입니다.');
assert.ok(rounds.every(r => Number.isInteger(r) && r >= 1 && r <= 6), '--rounds 는 1~6 입니다.');

/* 바꿀 내용을 모두 계산한 뒤에 쓴다. 한 곳이라도 모양이 다르면 아무것도 바꾸지 않는다. */
const writes = new Map();
for (const round of rounds) {
  const spec = `tools/middle-bank/rounds/middle${round}.js`, source = read(spec);
  const pattern = /^(\s*|module\.exports = \{ round: \d, )approval: null(?=,)/m;
  assert.ok(pattern.test(source), spec + ': 승인 전 상태(approval: null)가 아닙니다.');
  writes.set(spec, source.replace(pattern, (all, head) => `${head}approval: { id: ${JSON.stringify(id)}, approvedAt: ${JSON.stringify(approvedAt)} }`));
}

const mock = read('mock.html');
const listPattern = /const MIDDLE_PRACTICE_ROUNDS=Object\.freeze\((\[[^\]]*\])\)/;
const listed = JSON.parse(listPattern.exec(mock)[1]);
const open = [...new Set(listed.concat(rounds))].sort((a, b) => a - b);
writes.set('mock.html', mock.replace(listPattern, `const MIDDLE_PRACTICE_ROUNDS=Object.freeze(${JSON.stringify(open)})`));

const generator = read('bank/personal-mock.js'), generatorPattern = /var MIDDLE_ROUNDS=(\[[^\]]*\]);/;
assert.ok(generatorPattern.test(generator), 'bank/personal-mock.js 의 중급 회차 목록을 찾지 못했습니다.');
const generated = [...new Set(JSON.parse(generatorPattern.exec(generator)[1]).concat(rounds))].sort((a, b) => a - b);
writes.set('bank/personal-mock.js', generator.replace(generatorPattern, `var MIDDLE_ROUNDS=${JSON.stringify(generated)};`));
const page = read('bank/personal-mock.html'), versionPattern = /personal-mock\.js\?v=[\w-]+/;
assert.ok(versionPattern.test(page), 'bank/personal-mock.html 의 버전 표시를 찾지 못했습니다.');
writes.set('bank/personal-mock.html', page.replace(versionPattern, `personal-mock.js?v=${approvedAt.replace(/-/g, '')}-middle-approved`));

let admin = read('admin.html');
const matrixAnchor = "const ADDITIONAL_ROUND_ACCESS=[", productAnchor = "    ['mock-mid-7','중급 모의고사 7회'],\n";
assert.ok(admin.includes(matrixAnchor) && admin.includes(productAnchor), 'admin.html 의 승인 목록 모양이 바뀌었습니다.');
const fresh = rounds.filter(r => !admin.includes(`'mock-mid-${r}'`)).sort((a, b) => a - b);
admin = admin.replace(matrixAnchor, () => matrixAnchor + fresh.map(r => `['mock-mid-${r}','중급 ${r}회','middle${r}'],`).join(''));
admin = admin.replace(productAnchor, () => fresh.map(r => `    ['mock-mid-${r}','중급 모의고사 ${r}회'],\n`).join('') + productAnchor);
writes.set('admin.html', admin);

for (const [name, text] of writes) fs.writeFileSync(file(name), text);
for (const round of rounds) process.stdout.write(execFileSync(process.execPath, [file('tools/middle-bank/build.js'), String(round)], { cwd: root }));
console.log(`승인 반영: 중급 ${rounds.join(', ')}회 · 성적 화면 연결 ${open.join(', ')}회. 검사 후 커밋하세요.`);
