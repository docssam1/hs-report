'use strict';
/* 원고(rounds/middleN.js) → bank/data/middleN-reviewed.json, 학습 포인트, 승인 검토지.
 *
 *   node tools/middle-bank/build.js 1                 검산 + 그림 + 데이터 생성
 *   node tools/middle-bank/build.js 1 --check         파일을 쓰지 않고 원고 검산만
 *   node tools/middle-bank/build.js 1 --blind <폴더>  정답 없는 문제·그림만 내보내기(교차 검산용)
 *
 * 원고 형식:
 * module.exports = { round: 1, approval: null, questions: [ 30개 ] };
 * 문항 = {
 *   no, subarea, detailType, learningPoint,
 *   original: { hasFigure, note,        // 원문 번호를 직접 보고 확인한 구조 메모
 *               solve: () => 값,        // 원문 조건을 코드로 다시 푼 값(풀 수 없으면 null 함수 대신 생략)
 *               answerNote },           // 기록된 정답과 다르거나 원문이 이상할 때 설명
 *   blocked: '이유',                    // 원문·그림·답을 확인할 수 없으면 variants 없이 이것만
 *   variants: [ 3개 { text, answer, unit?, answerContract?, solutionSteps: [..], figure?, solutionFigure?, solve: () => answer와 같은 값, change } ]
 * }
 * approval 은 원장 승인 전에는 반드시 null. 승인 후 { id, approvedAt } 를 넣고 다시 빌드한다.
 */
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../..');

const pointBandOf = no => (no <= 12 ? '2.7' : no <= 22 ? '3.4' : '4.2');
const pad = n => String(n).padStart(2, '0');
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function mockRound(round) {
  const sandbox = { window: {} };
  require('node:vm').runInNewContext(fs.readFileSync(path.join(root, 'mock-data.js'), 'utf8'), sandbox);
  return sandbox.window.GFIELD_MOCK.rounds[String(round)].items;
}
function loadSpec(round) { return require(path.join(__dirname, 'rounds', `middle${round}.js`)); }

/* 원고 검산. 문제가 있으면 모두 모아 한 번에 알려 준다. */
function checkSpec(round) {
  const spec = loadSpec(round), errors = [], notes = [], recorded = mockRound(round);
  assert.equal(spec.round, round, '원고의 회차 번호');
  assert.equal(spec.questions.length, 30, '원고는 30문항이어야 합니다');
  const texts = new Map();
  spec.questions.forEach((q, index) => {
    const tag = `${round}회 ${index + 1}번`, bad = m => errors.push(`${tag}: ${m}`);
    if (q.no !== index + 1) bad('번호 순서가 다릅니다');
    if (!q.original || typeof q.original.hasFigure !== 'boolean' || !q.original.note) bad('original.hasFigure / note 가 필요합니다');
    ['subarea', 'detailType', 'learningPoint'].forEach(k => { if (!q[k]) bad(k + ' 가 비었습니다'); });
    const record = recorded.find(it => it.no === q.no);
    if (q.original && typeof q.original.solve === 'function') {
      try { notes.push({ no: q.no, recorded: record && record.answer, solved: q.original.solve(), answerNote: q.original.answerNote || '' }); }
      catch (e) { bad('원문 검산 실패: ' + e.message); }
    } else notes.push({ no: q.no, recorded: record && record.answer, solved: null, answerNote: (q.original && q.original.answerNote) || '' });
    if (q.blocked) { if (q.variants && q.variants.length) bad('blocked 문항에는 variants 를 두지 않습니다'); return; }
    if (!Array.isArray(q.variants) || q.variants.length !== 3) { bad('유사문제는 정확히 3개'); return; }
    q.variants.forEach((v, i) => {
      const vtag = `v${i + 1} `;
      if (!v.text || v.answer === undefined || v.answer === null || v.answer === '') bad(vtag + 'text/answer 누락');
      if (!Array.isArray(v.solutionSteps) || v.solutionSteps.length < 2 || v.solutionSteps.some(s => !s)) bad(vtag + '풀이는 두 단계 이상');
      if (!v.change) bad(vtag + 'change(원문에서 바꾼 점) 누락');
      if (texts.has(v.text + (v.figure ? v.figure.svg : ''))) bad(vtag + '본문·그림이 ' + texts.get(v.text + (v.figure ? v.figure.svg : '')) + ' 와 같습니다');
      texts.set(v.text + (v.figure ? v.figure.svg : ''), tag + ' ' + vtag);
      if (q.original && q.original.hasFigure !== Boolean(v.figure)) bad(vtag + (q.original.hasFigure ? '원문에 그림이 있으니 figure 가 필요합니다' : '원문에 없는 그림은 넣지 않습니다'));
      if (typeof v.solve !== 'function') bad(vtag + 'solve() 검산 누락');
      else {
        try { const got = v.solve(); if (!same(got, v.answer)) bad(vtag + `검산 ${JSON.stringify(got)} ≠ 정답 ${JSON.stringify(v.answer)}`); }
        catch (e) { bad(vtag + '검산 실패: ' + e.message); }
      }
    });
  });
  return { spec, errors, notes, recorded };
}

async function renderFigures(figures) {
  if (!figures.length) return new Map();
  const { chromium } = require('playwright');
  const executablePath = process.env.GFIELD_QA_BROWSER_EXECUTABLE || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const browser = await chromium.launch({ executablePath });
  const out = new Map();
  try {
    const page = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 3 });
    for (const { key, fig } of figures) {
      await page.setContent(`<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}#f{display:inline-block;line-height:0;background:#fff}</style><div id="f">${fig.svg}</div>`);
      const escaped = await page.evaluate(() => {
        const svg = document.querySelector('#f svg'), box = svg.getBBox(), view = svg.viewBox.baseVal;
        return box.x < -0.5 || box.y < -0.5 || box.x + box.width > view.width + 0.5 || box.y + box.height > view.height + 0.5;
      });
      if (escaped) throw new Error(key + ': 그림 일부가 viewBox 밖으로 나갑니다');
      const png = await page.locator('#f').screenshot({ type: 'png' });
      out.set(key, { kind: 'raster', src: 'data:image/png;base64,' + png.toString('base64'), width: fig.width, height: fig.height, mimeType: 'image/png', description: fig.description });
    }
  } finally { await browser.close(); }
  return out;
}

async function buildData(round) {
  const { spec, errors, notes, recorded } = checkSpec(round);
  if (errors.length) throw new Error('원고 검산 실패\n' + errors.join('\n'));
  const approval = spec.approval || null;
  const open = spec.questions.filter(q => !q.blocked);
  const figures = [];
  open.forEach(q => q.variants.forEach((v, i) => {
    if (v.figure) figures.push({ key: `${q.no}-${i + 1}-q`, fig: v.figure });
    if (v.solutionFigure) figures.push({ key: `${q.no}-${i + 1}-s`, fig: v.solutionFigure });
  }));
  const rendered = await renderFigures(figures);
  const types = [], items = [];
  open.forEach(q => {
    const genId = `mid${round}-q${pad(q.no)}`, area = recorded.find(it => it.no === q.no).area;
    const contract = q.variants[0].answerContract || { kind: 'single-number' };
    types.push({
      id: genId + '-type', domain: area, middle: area, label: q.detailType,
      gradeBand: { from: null, to: null, status: 'not-specified' },
      solvingModel: 'reviewed-source-' + genId,
      visualModel: q.original.hasFigure ? 'stored-approved-figure' : 'text-only',
      answerContract: contract.kind, generatorId: genId,
      rendererId: q.original.hasFigure ? 'reviewed-raster' : 'text-block',
      searchAliases: [area, q.detailType]
    });
    q.variants.forEach((v, i) => {
      const answerContract = v.answerContract || Object.assign({ kind: 'single-number' }, v.unit ? { unit: v.unit, allowUnitOmission: true } : {});
      const asset = rendered.get(`${q.no}-${i + 1}-q`), solutionAsset = rendered.get(`${q.no}-${i + 1}-s`);
      const contentHash = crypto.createHash('sha256').update(JSON.stringify([v.text, v.answer, v.solutionSteps, v.figure ? v.figure.svg : '', v.solutionFigure ? v.solutionFigure.svg : ''])).digest('hex');
      const item = {
        id: `${genId}-v${i + 1}`, genId, sourceSet: 'middle', sourceRound: round, sourceNo: q.no, variantNo: i + 1,
        text: v.text, stem: v.text, answer: v.answer, solutionSteps: v.solutionSteps, solution: v.solutionSteps.join(' '),
        points: Number(pointBandOf(q.no)), pointBand: pointBandOf(q.no),
        area, subarea: q.subarea, detailType: q.detailType,
        reviewStatus: approval ? 'verified' : 'pending', teacherApproved: Boolean(approval),
        sourceMeta: { approvalId: approval ? approval.id : null, contentHash, variantRole: null, variantRoleLabel: null },
        answerContract
      };
      if (v.unit) item.unit = v.unit;
      if (asset) item.asset = asset;
      if (solutionAsset) item.solutionAsset = solutionAsset;
      items.push(item);
    });
  });
  const data = {
    version: approval ? '1.0.0' : '0.1.0-draft', sourceSet: 'middle', sourceRound: round,
    freezePolicy: { runtimeGeneration: false, fixedItemCount: items.length, variantsPerSourceQuestion: 3, availableSourceNos: open.map(q => q.no), partialRelease: open.length !== 30 },
    reviewSummary: { verified: approval ? items.length : 0, pending: approval ? 0 : items.length, unavailableSourceQuestions: 30 - open.length },
    approval: approval ? { id: approval.id, approvedAt: approval.approvedAt, teacherApprovedCount: items.length } : null,
    types, items
  };
  return { spec, data, notes };
}

function learningMapSource(spec) {
  const state = spec.approval ? '원장 승인' : '교사 검토 대기 초안';
  const rows = spec.questions.filter(q => !q.blocked).map(q => `    ${q.no}:${JSON.stringify(q.learningPoint)}`).join(',\n');
  return `/* 중급 ${spec.round}회 원문을 직접 보고 쓴 학습 포인트. ${state}. tools/middle-bank 에서 생성. */\n(function(root){\n  'use strict';\n  var points={\n${rows}\n  };\n  root.GFIELD_MIDDLE${spec.round}_LEARNING_MAP=Object.freeze(points);\n})(window);\n`;
}

/* 원장 승인용 검토지. 원문 지문·원문 그림은 싣지 않고, 번호로 원본 PDF 와 대조한다. */
function reviewHtml(spec, data, notes) {
  const e = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const show = v => e(Array.isArray(v) ? v.join(', ') : v);
  const img = a => (a ? `<p><img src="${a.src}" width="${a.width}" height="${a.height}" alt="${e(a.description)}"></p>` : '');
  const blocks = spec.questions.map(q => {
    const note = notes.find(n => n.no === q.no) || {};
    const head = `<h2>원문 ${q.no}번 · ${e(q.detailType)}</h2><p class="meta">원문 확인: ${e(q.original.note)}<br>기록된 정답: ${show(note.recorded)} · 원문 다시 풀기: ${note.solved === null ? '코드 검산 없음' : show(note.solved)}${note.answerNote ? `<br><b class="warn">확인 필요: ${e(note.answerNote)}</b>` : ''}<br>학습 포인트: ${e(q.learningPoint)}</p>`;
    if (q.blocked) return `<section>${head}<p class="warn"><b>보류:</b> ${e(q.blocked)}</p></section>`;
    return `<section>${head}` + q.variants.map((v, i) => {
      const item = data.items.find(x => x.sourceNo === q.no && x.variantNo === i + 1);
      return `<article><h3>${q.no}-${i + 1}</h3><p>${e(v.text)}</p>${img(item.asset)}<p><b>정답</b> ${show(v.answer)}${v.unit ? ' ' + e(v.unit) : ''}</p><ol>${v.solutionSteps.map(s => `<li>${e(s)}</li>`).join('')}</ol>${img(item.solutionAsset)}<p class="meta">원문에서 바꾼 점: ${e(v.change)}</p></article>`;
    }).join('') + '</section>';
  }).join('\n');
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>중급 ${spec.round}회 유사문제 승인 검토지</title><style>body{max-width:760px;margin:0 auto;padding:16px;font:15px/1.65 'Apple SD Gothic Neo','Noto Sans KR',sans-serif;color:#222;background:#fff}h2{margin:34px 0 6px;border-bottom:2px solid #222;font-size:18px}h3{margin:16px 0 4px;font-size:15px}article{border-bottom:1px solid #ddd;padding-bottom:8px;break-inside:avoid}.meta{color:#666;font-size:13px}.warn{color:#b42318}img{max-width:100%;height:auto}</style></head><body><h1>중급 ${spec.round}회 유사문제 ${data.items.length}문항 · ${spec.approval ? '승인됨' : '승인 대기'}</h1><p>원본 시험지의 같은 번호와 나란히 놓고 확인해 주세요. 보류 문항: ${spec.questions.filter(q => q.blocked).map(q => q.no + '번').join(', ') || '없음'}</p>\n${blocks}\n</body></html>\n`;
}

async function main() {
  const round = Number(process.argv[2]);
  if (!(round >= 1 && round <= 6)) throw new Error('회차 번호 1~6 을 지정하세요');
  if (process.argv.includes('--check')) {
    const { errors, notes } = checkSpec(round);
    console.log(JSON.stringify(notes));
    if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; } else console.log('원고 검산 통과');
    return;
  }
  const { spec, data, notes } = await buildData(round);
  const blindAt = process.argv.indexOf('--blind');
  if (blindAt > 0) {
    const dir = path.resolve(process.argv[blindAt + 1]);
    fs.mkdirSync(dir, { recursive: true });
    const questions = data.items.map(x => {
      const row = { id: x.id, text: x.text, answerShape: x.answerContract.kind, unit: x.unit || '' };
      if (x.asset) { row.figure = x.id + '.png'; fs.writeFileSync(path.join(dir, row.figure), Buffer.from(x.asset.src.split(',')[1], 'base64')); }
      return row;
    });
    fs.writeFileSync(path.join(dir, 'questions.json'), JSON.stringify(questions, null, 1));
    console.log(`blind export: ${questions.length} questions → ${dir}`);
    return;
  }
  fs.writeFileSync(path.join(root, `bank/data/middle${round}-reviewed.json`), JSON.stringify(data, null, 1) + '\n');
  fs.writeFileSync(path.join(root, `bank/middle${round}-learning-map.js`), learningMapSource(spec));
  fs.mkdirSync(path.join(root, 'docs/middle-bank-review'), { recursive: true });
  fs.writeFileSync(path.join(root, `docs/middle-bank-review/middle${round}-review.html`), reviewHtml(spec, data, notes));
  console.log(JSON.stringify({ round, items: data.items.length, blocked: spec.questions.filter(q => q.blocked).map(q => q.no), figures: data.items.filter(x => x.asset).length, approval: data.approval ? data.approval.id : null }));
}

module.exports = { checkSpec, buildData, loadSpec };
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
