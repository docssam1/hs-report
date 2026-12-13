/* 승급과정 4-1 일일테스트 유사문제 생성기 (브라우저·Node 공용)
   시험지 9문제 × 낮춰서/같은 수준/높여서. 규칙에 따라 매번 새 문제를 만들고,
   서로 다른 두 방법(A·B)으로 정답을 계산해 일치할 때만 내보낸다. 일치하지 않으면 그 문제는 버리고 다시 만든다.
   난이도 규칙: 낮춰서 = 수의 범위를 줄임 / 같은 수준 = 원본과 같은 범위·조건 / 높여서 = 범위를 늘리거나 조건을 하나 더함. */
(function (root) {
  'use strict';

  /* ---------------------------------------------------------------- 난수 (같은 생성 번호면 같은 문제) */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function makeRng(seed) {
    var f = mulberry32(seed >>> 0);
    return {
      float: f,
      int: function (lo, hi) { return lo + Math.floor(f() * (hi - lo + 1)); },
      pick: function (a) { return a[Math.floor(f() * a.length)]; },
      shuffle: function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(f() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    };
  }
  function Retry(msg) { this.message = msg || 'retry'; }
  function fail(msg) { throw new Retry(msg); }
  function must(cond, msg) { if (!cond) fail(msg); }
  function mismatch(msg) { var e = new Error('검산 불일치: ' + msg); e.mismatch = true; throw e; }

  /* ---------------------------------------------------------------- 조사 */
  function hasFinal(word) {
    var ch = word.charCodeAt(word.length - 1);
    return ch >= 0xAC00 && ch <= 0xD7A3 && (ch - 0xAC00) % 28 !== 0;
  }
  function eun(w) { return w + (hasFinal(w) ? '은' : '는'); }
  function numFinal(n) { return '013678'.indexOf(String(n).slice(-1)) >= 0; }
  function numEun(n) { return n + (numFinal(n) ? '은' : '는'); }
  function numI(n) { return n + (numFinal(n) ? '이' : '가'); }
  function numEul(n) { return n + (numFinal(n) ? '을' : '를'); }
  function numGwa(n) { return n + (numFinal(n) ? '과' : '와'); }

  /* ---------------------------------------------------------------- 한글 수 읽기 */
  var DIG = '영일이삼사오육칠팔구';
  function groupKo(g) {
    var out = '', parts = [[1000, '천'], [100, '백'], [10, '십']];
    for (var i = 0; i < parts.length; i++) {
      var d = Math.floor(g / parts[i][0]); g -= d * parts[i][0];
      if (d) out += (d === 1 ? '' : DIG[d]) + parts[i][1];
    }
    if (g) out += DIG[g];
    return out;
  }
  function readKo(n) {
    var parts = [], rest = n, units = [[1e12, '조'], [1e8, '억'], [1e4, '만']];
    for (var i = 0; i < units.length; i++) {
      var g = Math.floor(rest / units[i][0]); rest -= g * units[i][0];
      if (g) parts.push((g === 1 && units[i][1] === '만' ? '' : groupKo(g)) + units[i][1]);
    }
    if (rest) parts.push(groupKo(rest));
    return parts.join(' ');
  }
  function parseKo(s) {
    var total = 0, chunks = s.split(' ');
    for (var c = 0; c < chunks.length; c++) {
      var chunk = chunks[c], mult = 1, units = [[1e12, '조'], [1e8, '억'], [1e4, '만']];
      for (var u = 0; u < units.length; u++) {
        if (chunk.charAt(chunk.length - 1) === units[u][1]) { mult = units[u][0]; chunk = chunk.slice(0, -1); break; }
      }
      var val = 0, cur = 0, chars = chunk === '' ? '일' : chunk;
      for (var i = 0; i < chars.length; i++) {
        var ch = chars.charAt(i), di = DIG.indexOf(ch);
        if (di > 0) cur = di;
        else if (ch === '천' || ch === '백' || ch === '십') { val += (cur || 1) * ({ '천': 1000, '백': 100, '십': 10 })[ch]; cur = 0; }
      }
      val += cur;
      total += (val || 1) * mult;
    }
    return total;
  }
  var PLACES = ['일', '십', '백', '천', '만', '십만', '백만', '천만', '억', '십억', '백억', '천억', '조', '십조', '백조', '천조'];
  var UNIT_NAME = { 1e12: '1조', 1e11: '1000억', 1e10: '100억', 1e9: '10억', 1e8: '1억', 1e7: '1000만', 1e6: '100만', 1e5: '10만', 1e4: '1만', 1000: '1000', 100: '100', 10: '10', 1: '1' };

  function sumPairs(list) { var s = 0; for (var i = 0; i < list.length; i++) s += list[i][0] * list[i][1]; return s; }

  /* ================================================================ S1-1 단위별 개수로 나타낸 수 */
  function g_u1_1(level, R) {
    var plan = {
      lower: { units: [1e6, 1e5, 1e4, 1000, 100, 10, 1], k: 4, max: [9, 40, 60, 90, 90, 90, 90] },
      same: { units: [1e9, 1e8, 1e5, 1e4, 1000, 1], k: 6, max: [4, 80, 99, 999, 999, 999] },
      higher: { units: [1e12, 1e8, 1e7, 1e5, 1e4, 1000, 1], k: 6, max: [9, 9999, 99, 99, 9999, 9999, 999] }
    }[level];
    var idx = R.shuffle(plan.units.map(function (_, i) { return i; })).slice(0, plan.k).sort(function (a, b) { return a - b; });
    var parts = idx.map(function (i) { return [plan.units[i], R.int(1, Math.max(2, plan.max[i]))]; });
    var hide = R.int(level === 'lower' ? 0 : 1, parts.length - 1);
    var n = sumPairs(parts);
    var uh = parts[hide][0], ch = parts[hide][1];
    var rest = 0, others = [];
    parts.forEach(function (p, i) { if (i !== hide) { rest += p[0] * p[1]; others.push(p[0] * p[1]); } });
    var a = (n - rest) / uh;                               // 방법 A: 합계 − 나머지
    var b = (n - others.reduce(function (x, y) { return x + y; }, 0)) / uh;   // 방법 B: 단위별 값으로 복원
    if (a !== ch || b !== ch || a !== Math.floor(a)) mismatch('u1-1');
    var names = parts.map(function (p, i) { return UNIT_NAME[p[0]] + (p[0] === 1e12 ? '가 ' : '이 ') + (i === hide ? '(      )' : p[1]) + '개'; });   // 1조가 / 10억이
    return {
      text: numEun(n) + ' ' + names.join(', ') + '인 수입니다. 빈칸에 알맞은 수를 쓰세요.', answer: String(ch),
      steps: [n + ' = ' + parts.map(function (p) { return UNIT_NAME[p[0]] + '×' + p[1]; }).join(' + ') + ' 입니다.',
        '빈칸을 뺀 나머지 값의 합은 ' + rest + '이므로, 빈칸이 나타내는 값은 ' + n + ' − ' + rest + ' = ' + (n - rest) + '입니다.',
        UNIT_NAME[uh] + '이 ' + ch + '개이므로 빈칸에 알맞은 수는 ' + ch + '입니다.'],
      check: '합계 역산과 단위별 값 복원이 일치'
    };
  }

  /* ================================================================ S1-2 단위 환산과 숫자가 나타내는 값 */
  function digitValuesString(s, d) { var out = [], L = s.length; for (var i = 0; i < L; i++) if (s.charAt(i) === d) out.push(Number(d) * Math.pow(10, L - 1 - i)); return out; }
  function g_u1_2(level, R) {
    var pool = {
      lower: [['소리', 340], ['여객기', 250], ['우주선', 7800], ['초음속 비행기', 600], ['고속열차', 90], ['물속의 소리', 1500], ['쾌속선', 40], ['인공위성', 7600], ['제트기', 280]],
      same: [['빛', 299790000], ['전파', 300000000], ['빛', 299790000]],
      higher: [['빛', 299790000], ['전파', 300000000]]
    }[level];
    var sp = R.pick(pool), obj = sp[0], v = sp[1];
    var t = level === 'lower' ? R.int(10, 3000) : (level === 'same' ? R.int(20, 1500) : R.int(20, 4000));
    var meters = v * t;
    must(meters % 1000 === 0, 'km');
    var km = meters / 1000, s = String(km);
    must(km >= 100, 'small');
    var mode = level === 'higher' ? 'sum' : 'one';
    var cands = [];
    for (var d = 1; d <= 9; d++) {
      var ds = String(d), cnt = s.split(ds).length - 1;
      if ((mode === 'one' && cnt === 1) || (mode === 'sum' && cnt >= 2)) cands.push(ds);
    }
    must(cands.length > 0, 'digit');
    var dd = R.pick(cands);
    var placesB = digitValuesString(s, dd), placesA = [];
    for (var p = 0; p < s.length; p++) if (Math.floor(km / Math.pow(10, p)) % 10 === Number(dd)) placesA.push(Number(dd) * Math.pow(10, p));
    if (placesA.slice().sort().join() !== placesB.slice().sort().join() || !placesA.length) mismatch('u1-2');
    var ans, q, last;
    if (mode === 'one') { ans = placesA[0]; q = '숫자 ' + numI(dd) + ' 나타내는 값은 얼마입니까?'; last = km + '에서 숫자 ' + numEun(dd) + ' ' + numEul(ans) + ' 나타냅니다.'; }
    else {
      ans = placesA.reduce(function (x, y) { return x + y; }, 0);
      q = '숫자 ' + numI(dd) + ' 나타내는 값을 모두 더하면 얼마입니까?';
      last = '숫자 ' + numI(dd) + ' 나타내는 값은 ' + placesA.slice().sort(function (x, y) { return y - x; }).join(', ') + '이므로 합은 ' + ans + '입니다.';
    }
    return {
      text: eun(obj) + ' 1초에 약 ' + v + 'm를 갑니다. ' + t + '초 동안 간 거리를 km 단위로 나타냈을 때 ' + q, answer: String(ans),
      steps: [t + '초 동안 간 거리는 ' + v + '×' + t + ' = ' + meters + 'm입니다.', '1km = 1000m이므로 ' + meters + 'm = ' + km + 'km입니다.', last],
      check: '수식 방법과 문자열 방법의 자리값이 일치'
    };
  }

  /* ================================================================ S1-3 □가 있는 수의 크기 비교 */
  function interval(p) {
    return [Number(p.replace(/□/g, '0')), Number(p.replace(/□/g, '9'))];
  }
  /* 같은 자리 수인 두 수는 '맨 앞부터 같은 숫자가 이어지다 처음 달라지는 자리'에서 크기가 정해지므로, 그 자리보다 앞에는 □를 두지 않는다. */
  function mkPattern(R, prefix, length, density) {
    var s = prefix;
    while (s.length < length) s += R.float() < density ? '□' : String(R.int(0, 9));
    return s;
  }
  function g_u1_3(level, R) {
    var pats = [];
    function digitNot(not) { var d; do { d = R.int(1, 9); } while (not.indexOf(d) >= 0); return d; }
    if (level === 'lower') {
      var lens = R.shuffle([4, 5, 6]).slice(0, 3);
      lens.forEach(function (L) { pats.push(mkPattern(R, String(R.int(1, 9)), L, 0.45)); });
    } else if (level === 'same') {
      var L = R.int(7, 8), p = 2, base = String(R.int(1, 8)) + String(R.int(0, 9));
      var a = R.int(0, 8), b = R.int(a + 1, 9);
      pats.push(mkPattern(R, base + String(a), L, 0.55));
      pats.push(mkPattern(R, base + String(b), L, 0.55));
      pats.push(mkPattern(R, String(base.charAt(0)) + String(R.int(0, 9)), L - 2, 0.5));
      pats.push(mkPattern(R, String(R.int(Number(base.charAt(0)) + 1, 9)), L, 0.65));
      must(Number(base.charAt(0)) < 9, 'lead');
    } else {
      var L2 = R.int(8, 9), base3 = String(R.int(1, 8)) + String(R.int(0, 9)) + String(R.int(0, 9));
      var ds = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      ds.forEach(function (d) { pats.push(mkPattern(R, base3 + String(d), L2, 0.55)); });
      pats.push(mkPattern(R, base3 + String(R.int(0, 9)), L2 - 1, 0.5));
      pats.push(mkPattern(R, String(R.int(Number(base3.charAt(0)) + 1, 9)), L2 - 1, 0.6));
      must(Number(base3.charAt(0)) < 9, 'lead');
    }
    pats = R.shuffle(pats);
    var marks = 'ㄱㄴㄷㄹㅁ';
    var iv = pats.map(interval);
    var idx = pats.map(function (_, i) { return i; });
    var orderA = idx.slice().sort(function (x, y) { return iv[y][0] - iv[x][0]; });
    for (var i = 0; i + 1 < orderA.length; i++) must(iv[orderA[i]][0] > iv[orderA[i + 1]][1], 'order');
    // 방법 B: 무작위 대입 3000회
    for (var t = 0; t < 3000; t++) {
      var vals = pats.map(function (p) { return Number(p.replace(/□/g, function () { return String(Math.floor(R.float() * 10)); })); });
      var ord = idx.slice().sort(function (x, y) { return vals[y] - vals[x]; });
      for (var k = 0; k < ord.length; k++) if (ord[k] !== orderA[k]) mismatch('u1-3');
    }
    var ans = orderA.map(function (i) { return marks.charAt(i); }).join(' > ');
    var body = pats.map(function (p, i) { return marks.charAt(i) + '  ' + p; }).join('\n');
    var steps = ['자리 수가 많은 수가 더 큽니다. 자리 수가 같으면 높은 자리부터 차례로 숫자를 비교합니다. □에 어떤 숫자가 들어가도 크기가 달라지지 않는 자리에서 비교해야 합니다.'];
    for (var j = 0; j + 1 < orderA.length; j++) {
      var x = orderA[j], y = orderA[j + 1], px = pats[x], py = pats[y];
      if (px.length !== py.length) steps.push(marks.charAt(x) + '은 ' + px.length + '자리, ' + marks.charAt(y) + '은 ' + py.length + '자리이므로 ' + marks.charAt(x) + ' > ' + marks.charAt(y) + '입니다.');
      else {
        var pos = 0; while (px.charAt(pos) === py.charAt(pos)) pos++;
        steps.push(marks.charAt(x) + '과 ' + marks.charAt(y) + '은 ' + (pos ? '앞 ' + pos + '자리(' + px.slice(0, pos) + ')가 같고 ' : '') + (pos + 1) + '번째 자리에서 ' + px.charAt(pos) + ' > ' + py.charAt(pos) + '이므로 ' + marks.charAt(x) + ' > ' + marks.charAt(y) + '입니다.');
      }
    }
    steps.push('따라서 큰 수부터 차례로 쓰면 ' + ans + '입니다.');
    return {
      text: '□ 안에는 0부터 9까지의 숫자 중에서 어떤 숫자를 넣어도 됩니다. ' + pats.length + '개의 수의 크기를 비교하여 큰 수부터 차례로 기호를 쓰세요.\n' + body,
      answer: ans, steps: steps, check: '구간 분리와 무작위 대입 3000회가 일치'
    };
  }

  /* ================================================================ S1-4 뛰어 세기 */
  function g_u1_4(level, R) {
    var start, step, jumps, ask;
    if (level === 'lower') { start = R.int(30, 3000) * 100000; step = R.int(2, 90) * 1000000; jumps = R.int(2, 3); ask = jumps + R.int(1, 3); }
    else if (level === 'same') { start = R.int(2, 9) * 1e12 + R.int(0, 99) * 1e10; step = R.int(5, 99) * 1e10; jumps = R.int(2, 4); ask = jumps + R.int(1, 3); }
    else { start = R.int(20, 90) * 1e12 + R.int(0, 99) * 1e10; step = R.int(10, 99) * 1e10 + R.int(0, 9) * 1e8; jumps = R.int(3, 5); ask = jumps + R.int(2, 4); }
    must(start % 1e5 === 0 && step % 1e5 === 0, 'unit');
    var after = start + jumps * step, res = start + ask * step;
    must(res < 9e14, 'big');
    // 방법 B: 읽은 말을 다시 수로
    if (parseKo(readKo(start)) !== start || parseKo(readKo(after)) !== after || parseKo(readKo(res)) !== res) mismatch('u1-4 read');
    if ((parseKo(readKo(after)) - parseKo(readKo(start))) / jumps !== step) mismatch('u1-4 step');
    return {
      text: readKo(start) + '에서 ' + jumps + '번 뛰어 센 수가 ' + readKo(after) + '입니다. 같은 규칙으로 ' + readKo(start) + '에서 ' + ask + '번 뛰어 센 수를 읽어 보세요.',
      answer: readKo(res),
      steps: [readKo(start) + ' = ' + start + ', ' + readKo(after) + ' = ' + after + '입니다.',
        jumps + '번 뛰어 세어 ' + after + ' − ' + start + ' = ' + (after - start) + '만큼 커졌으므로 한 번에 ' + step + '씩 뛰어 센 것입니다.',
        ask + '번 뛰어 세면 ' + start + ' + ' + step + '×' + ask + ' = ' + res + '이고, 읽으면 ' + readKo(res) + '입니다.'],
      check: '수 계산과 읽기·되읽기 변환이 일치'
    };
  }

  /* ================================================================ S2-1 이어 붙인 수의 마지막 세 자리 */
  function g_u2_1(level, R) {
    var n = level === 'lower' ? R.int(20, 189) : (level === 'same' ? R.int(190, 2800) : R.int(2900, 6000));
    var rem = n, width = 1, first = 1, cnt = 9;
    while (rem > width * cnt) { rem -= width * cnt; width++; first *= 10; cnt *= 10; }
    var full = Math.floor(rem / width), extra = rem % width, lastFull = first + full - 1;
    var before = ''; for (var x = Math.max(1, lastFull - 3); x <= lastFull; x++) before += x;
    var tailA = (before + (extra ? String(lastFull + 1).slice(0, extra) : '')).slice(-3);
    var s = ''; for (var i = 1; s.length < n + 10; i++) s += i;
    var tailB = s.slice(0, n).slice(-3);
    if (tailA !== tailB) mismatch('u2-1');
    var steps = ['한 자리 수 1~9는 9개로 9자리, 두 자리 수 10~99는 90개로 180자리입니다.'];
    if (width >= 3) steps.push('세 자리 수 100~999는 900개로 2700자리입니다.');
    if (width === 4) steps.push('1부터 999까지 쓰면 9 + 180 + 2700 = 2889자리입니다.');
    steps.push((n - rem) + '자리까지 쓴 뒤 ' + rem + '자리가 더 필요하고, ' + width + '자리 수를 ' + full + '개 쓰면 ' + lastFull + '까지이고' +
      (extra ? ' ' + extra + '자리가 남아 ' + (lastFull + 1) + '의 앞 ' + extra + '자리(' + String(lastFull + 1).slice(0, extra) + ')까지 씁니다.' : ' 남는 자리가 없습니다.'));
    steps.push('마지막 세 자리는 ' + tailA + '입니다.');
    return {
      text: '다음은 1부터 자연수를 차례로 계속해서 붙여 써서 ' + n + '자리 수를 만든 것입니다. 이때 마지막 세 자리 수 □□□는 얼마입니까?\n12345678910111…□□□',
      answer: tailA, steps: steps, check: '구간 계산과 실제 이어 붙인 수가 일치'
    };
  }

  /* ================================================================ S2-2 범위 안에서 자리 조건을 만족하는 수의 개수 */
  function g_u2_2(level, R) {
    var a, b, cond;
    if (level === 'lower') { a = R.int(1000, 8000); b = a + R.int(150, 450); cond = 'eq'; }
    else if (level === 'same') { a = R.int(100000, 900000); b = a + R.int(300, 1700); cond = 'eq'; }
    else { a = R.int(100000, 900000); b = a + R.int(1000, 3000); cond = R.pick(['eq_gt', 'eq_lt']); }
    function ok(n) { var t = Math.floor(n / 10) % 10, h = Math.floor(n / 100) % 10, o = n % 10; return t === h && (cond === 'eq' || (cond === 'eq_gt' && o > t) || (cond === 'eq_lt' && o < t)); }
    var cntA = 0, groups = {};
    for (var n = a + 1; n < b; n++) if (ok(n)) { cntA++; var g = Math.floor(n / 1000); groups[g] = (groups[g] || 0) + 1; }
    var cntB = 0;
    for (var pre = Math.floor(a / 1000); pre <= Math.floor(b / 1000); pre++) for (var h = 0; h < 10; h++) for (var o = 0; o < 10; o++) {
      var m = pre * 1000 + h * 100 + h * 10 + o; if (m > a && m < b && ok(m)) cntB++;
    }
    if (cntA !== cntB) mismatch('u2-2');
    must(cntA >= 10, 'few');
    var tail = { eq: '수는', eq_gt: '일의 자리 수가 십의 자리 수보다 큰 수는', eq_lt: '일의 자리 수가 십의 자리 수보다 작은 수는' }[cond];
    var steps = [(a + 1) + '부터 ' + (b - 1) + '까지의 수에서 백의 자리와 십의 자리가 같은 수를 천의 자리 이상이 같은 묶음별로 세어 봅니다.',
      Object.keys(groups).sort(function (x, y) { return x - y; }).map(function (k) { return k + '□□□ 묶음 ' + groups[k] + '개'; }).join(', ') + '입니다.',
      '모두 더하면 ' + cntA + '개입니다.'];
    return {
      text: a + '보다 크고 ' + b + '보다 작은 자연수 중에서 십의 자리와 백의 자리 수가 같' + (cond === 'eq' ? '은 ' : '고, ') + tail + ' 모두 몇 개입니까?',
      answer: String(cntA), steps: steps, check: '하나씩 검사와 조합 생성 세기가 일치'
    };
  }

  /* ================================================================ S2-3 수 카드로 만든 k번째로 큰 수 */
  function factorial(n) { var f = 1; for (var i = 2; i <= n; i++) f *= i; return f; }
  function distinctPermsDesc(cards) {
    var out = [], sorted = cards.slice().sort(function (x, y) { return x - y; });
    (function rec(rest, cur) {
      if (!rest.length) { if (cur[0] !== 0) out.push(cur.join('')); return; }
      for (var i = 0; i < rest.length; i++) { if (i && rest[i] === rest[i - 1]) continue; rec(rest.slice(0, i).concat(rest.slice(i + 1)), cur.concat(rest[i])); }
    })(sorted, []);
    return out.sort().reverse();
  }
  function kthLargestCount(counter, k) {
    var total = 0, key; for (key in counter) total += counter[key];
    var cnt = {}; for (key in counter) cnt[key] = counter[key];
    var digits = [], remaining = k;
    for (var pos = 0; pos < total; pos++) {
      var ds = Object.keys(cnt).map(Number).sort(function (x, y) { return y - x; });
      for (var i = 0; i < ds.length; i++) {
        var d = ds[i];
        if (cnt[d] === 0 || (pos === 0 && d === 0)) continue;
        cnt[d]--;
        var ways = factorial(total - pos - 1); for (var kk in cnt) ways /= factorial(cnt[kk]);
        ways = Math.round(ways);
        if (remaining <= ways) { digits.push(d); break; }
        remaining -= ways; cnt[d]++;
      }
    }
    return digits.join('');
  }
  function g_u2_3(level, R) {
    var cards, nth;
    if (level === 'lower') { cards = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort(function (x, y) { return x - y; }); nth = R.int(3, 6); }
    else if (level === 'same') { cards = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).sort(function (x, y) { return x - y; }); nth = R.int(4, 8); }
    else { cards = [0].concat(R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort(function (x, y) { return x - y; })); nth = R.int(8, 14); }
    var seq = []; cards.forEach(function (c) { seq.push(c, c); });
    var list = distinctPermsDesc(seq);
    must(nth <= list.length, 'nth');
    var a = list[nth - 1];
    var counter = {}; seq.forEach(function (c) { counter[c] = (counter[c] || 0) + 1; });
    var b = kthLargestCount(counter, nth);
    if (a !== b) mismatch('u2-3');
    var n = seq.length;
    return {
      text: '다음의 수 카드를 두 번씩 사용하여 ' + n + '자리 자연수를 만들었을 때 ' + nth + '번째로 큰 수를 쓰세요.\n' + cards.join('   '),
      answer: a,
      steps: ['카드를 두 번씩 모두 사용하면 ' + n + '자리 수가 됩니다.' + (cards.indexOf(0) >= 0 ? ' 맨 앞자리에는 0이 올 수 없습니다.' : ''),
        '가장 큰 수부터 큰 자리의 숫자를 큰 것부터 정하고, 앞자리가 정해질 때마다 만들 수 있는 수의 개수를 세어 순서를 따라갑니다.',
        '큰 수부터 ' + nth + '번째 수는 ' + a + '입니다. (큰 수부터: ' + list.slice(0, nth).join(', ') + ')'],
      check: '모든 수를 나열해 정렬한 결과와 경우의 수 계산이 일치'
    };
  }

  /* ================================================================ S2-4 조건에 맞는 가장 큰 수 */
  function solveMaxA(L, cap, fixed, rel) {
    var nodes = 0, LIMIT = 400000;
    function feasible(prefix) {
      var used = {}, i, d;
      for (i = 0; i < prefix.length; i++) used[prefix[i]] = (used[prefix[i]] || 0) + 1;
      for (d in used) if (used[d] > cap) return false;
      for (i = 0; i < prefix.length; i++) { var pos = L - i; if (fixed[pos] !== undefined && fixed[pos] !== prefix[i]) return false; }
      var room = 0; for (d = 1; d <= 9; d++) room += cap - (used[d] || 0);
      if (room < L - prefix.length) return false;
      var need = {};
      for (i = prefix.length; i < L; i++) { var ps = L - i; if (fixed[ps] !== undefined) need[fixed[ps]] = (need[fixed[ps]] || 0) + 1; }
      for (d in need) if ((used[d] || 0) + need[d] > cap) return false;
      if (rel) {
        var p = rel[0], q = rel[1], m = rel[2], ip = L - p, iq = L - q;
        var dpK = ip < prefix.length ? prefix[ip] : (fixed[p] !== undefined ? fixed[p] : null);
        var dqK = iq < prefix.length ? prefix[iq] : (fixed[q] !== undefined ? fixed[q] : null);
        var pCounted = ip < prefix.length || fixed[p] !== undefined, qCounted = iq < prefix.length || fixed[q] !== undefined;
        var base = {}, k;
        for (k in used) base[k] = used[k];
        for (k in need) base[k] = (base[k] || 0) + need[k];
        var cand = false;
        for (var dq = 1; dq <= 9; dq++) {
          var dp = m * dq; if (dp > 9) continue;
          if (dpK !== null && dpK !== dp) continue;
          if (dqK !== null && dqK !== dq) continue;
          var tmp = {}; for (k in base) tmp[k] = base[k];
          if (!pCounted) tmp[dp] = (tmp[dp] || 0) + 1;
          if (!qCounted) tmp[dq] = (tmp[dq] || 0) + 1;
          var okc = true; for (k in tmp) if (tmp[k] > cap) okc = false;
          if (okc) cand = true;
        }
        if (!cand) return false;
        if (dpK !== null && dqK !== null && dpK !== m * dqK) return false;
      }
      return true;
    }
    function dfs(prefix) {
      if (++nodes > LIMIT) fail('nodes');
      if (prefix.length === L) return prefix;
      for (var d = 9; d >= 1; d--) {
        var nxt = prefix.concat(d);
        if (feasible(nxt)) { var r = dfs(nxt); if (r) return r; }
      }
      return null;
    }
    return dfs([]);
  }
  function solveMaxB(L, cap, fixed, rel) {
    var pairs = [null], best = null;
    if (rel) { pairs = []; for (var dq = 1; dq <= 9; dq++) if (rel[2] * dq <= 9) pairs.push([rel[2] * dq, dq]); }
    pairs.forEach(function (pr) {
      var digits = {}, pos;
      for (pos in fixed) digits[pos] = fixed[pos];
      if (pr) {
        var p = rel[0], q = rel[1];
        if ((digits[q] !== undefined && digits[q] !== pr[1]) || (digits[p] !== undefined && digits[p] !== pr[0])) return;
        digits[q] = pr[1]; digits[p] = pr[0];
      }
      var used = {}; for (pos in digits) used[digits[pos]] = (used[digits[pos]] || 0) + 1;
      for (var d in used) if (used[d] > cap) return;
      for (pos = L; pos >= 1; pos--) {
        if (digits[pos] !== undefined) continue;
        var found = false;
        for (var x = 9; x >= 1; x--) if ((used[x] || 0) < cap) { digits[pos] = x; used[x] = (used[x] || 0) + 1; found = true; break; }
        if (!found) return;
      }
      var arr = []; for (pos = L; pos >= 1; pos--) arr.push(digits[pos]);
      if (!best || arr.join('') > best.join('')) best = arr;
    });
    return best;
  }
  function g_u2_4(level, R) {
    var L, nfix, useRel;
    if (level === 'lower') { L = R.int(8, 9); nfix = R.int(1, 2); useRel = false; }
    else if (level === 'same') { L = R.int(13, 14); nfix = 2; useRel = true; }
    else { L = R.int(15, 16); nfix = 3; useRel = true; }
    var positions = R.shuffle(Array.apply(null, Array(L)).map(function (_, i) { return i + 1; }));
    var rel = null, fixed = {};
    if (useRel) { var p = positions.pop(), q = positions.pop(); rel = [p, q, 2]; }
    for (var i = 0; i < nfix; i++) fixed[positions.pop()] = R.int(1, 9);
    var A = solveMaxA(L, 2, fixed, rel), B = solveMaxB(L, 2, fixed, rel);
    must(A && B, 'infeasible');
    if (A.join('') !== B.join('')) mismatch('u2-4');
    var best = A.join('');
    var conds = ['1부터 9까지의 숫자를 2번까지 사용하여 만든 ' + L + '자리 자연수입니다.'];
    Object.keys(fixed).map(Number).sort(function (x, y) { return y - x; }).forEach(function (pos) { conds.push(PLACES[pos - 1] + '의 자리 수는 ' + fixed[pos] + '입니다.'); });
    if (rel) conds.push(PLACES[rel[0] - 1] + '의 자리 수가 ' + PLACES[rel[1] - 1] + '의 자리 수의 ' + rel[2] + '배입니다.');
    var steps = ['조건에서 정해진 자리의 숫자를 먼저 놓고 사용한 횟수를 셉니다.', '남은 자리에는 높은 자리부터 큰 숫자를 넣되, 같은 숫자를 2번보다 많이 쓰지 않습니다.'];
    if (rel) steps.push(PLACES[rel[0] - 1] + '의 자리 수가 ' + PLACES[rel[1] - 1] + '의 자리 수의 ' + rel[2] + '배이므로 두 숫자의 짝을 정하고, 큰 수가 되는 짝을 비교합니다.');
    steps.push('가장 큰 수는 ' + best + '입니다.');
    return { text: '조건을 만족하는 가장 큰 수를 구하세요.\n' + conds.map(function (c, i2) { return (i2 + 1) + ') ' + c; }).join('\n'), answer: best, steps: steps, check: '되짚기 탐색과 관계 쌍을 정한 뒤 채우는 방법이 일치' };
  }

  /* ================================================================ S2-5 순열 사이의 수의 개수 */
  function rankDescFormula(descDigits, numStr) {
    var n = descDigits.length, remaining = descDigits.slice(), rank = 1;
    for (var pos = 0; pos < n; pos++) {
      var d = Number(numStr.charAt(pos)), bigger = 0;
      for (var i = 0; i < remaining.length; i++) if (remaining[i] > d && !(pos === 0 && remaining[i] === 0)) bigger++;
      rank += bigger * factorial(n - pos - 1);
      remaining.splice(remaining.indexOf(d), 1);
    }
    return rank;
  }
  function rankDescViaAscending(digits, numStr) {      // 방법 B: 작은 수부터의 순위로 계산한 뒤 뒤집는다
    var n = digits.length, remaining = digits.slice(), smaller = 0, nonzero = digits.filter(function (d) { return d !== 0; }).length;
    for (var pos = 0; pos < n; pos++) {
      var d = Number(numStr.charAt(pos)), less = 0;
      for (var i = 0; i < remaining.length; i++) if (remaining[i] < d && !(pos === 0 && remaining[i] === 0)) less++;
      smaller += less * factorial(n - pos - 1);
      remaining.splice(remaining.indexOf(d), 1);
    }
    var total = nonzero * factorial(n - 1);
    return total - (smaller + 1) + 1;
  }
  function prevPermutation(a) {
    a = a.slice(); var i = a.length - 2;
    while (i >= 0 && a[i] <= a[i + 1]) i--;
    if (i < 0) return null;
    var j = a.length - 1; while (a[j] >= a[i]) j--;
    var t = a[i]; a[i] = a[j]; a[j] = t;
    var l = i + 1, r = a.length - 1; while (l < r) { t = a[l]; a[l] = a[r]; a[r] = t; l++; r--; }
    return a;
  }
  function g_u2_5(level, R) {
    var digits, tcount, kth;
    if (level === 'lower') { digits = R.pick([[0, 1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6]]); tcount = R.int(3, 4); kth = R.int(2, 3); }
    else if (level === 'same') { digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; tcount = R.int(4, 6); kth = R.int(2, 3); }
    else { digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; tcount = R.int(6, 7); kth = R.int(4, 6); }
    var desc = digits.slice().sort(function (x, y) { return y - x; });
    var head = desc.slice(0, desc.length - tcount), tail = R.shuffle(desc.slice(desc.length - tcount));
    var num = head.concat(tail).join('');
    must(num !== desc.join(''), 'same');
    var rA = rankDescFormula(desc, num), rB = rankDescViaAscending(digits, num);
    if (rA !== rB) mismatch('u2-5 rank');
    var ans = rA - kth - 1;
    must(ans >= 1, 'adjacent');
    var cur = desc.slice(); for (var i = 1; i < kth; i++) cur = prevPermutation(cur);
    var kthStr = cur.join('');
    var ordWord = { 2: '두', 3: '세', 4: '네', 5: '다섯', 6: '여섯', 7: '일곱' }[kth];
    var dtxt = digits[0] === 0 && digits.length === 10 ? '0부터 9까지의' : (digits[0] + '부터 ' + digits[digits.length - 1] + '까지의');
    return {
      text: dtxt + ' 숫자를 한 번씩만 사용하여 만들 수 있는 ' + digits.length + '자리 자연수 중에서 ' + numGwa(num) + ' ' + ordWord + ' 번째로 큰 수 사이에 있는 수는 모두 몇 개입니까?',
      answer: String(ans),
      steps: ['가장 큰 수부터 차례로 세면 ' + kth + '번째로 큰 수는 ' + kthStr + '입니다.',
        numEun(num) + ' 큰 수부터 ' + rA + '번째 수입니다. (앞에 오는 수의 개수를 자리별로 세어 구합니다.)',
        kth + '번째 수와 ' + rA + '번째 수 사이에는 ' + rA + ' − ' + kth + ' − 1 = ' + ans + '개가 있습니다.'],
      check: '큰 수부터의 순위와 작은 수부터의 순위로 구한 값이 일치'
    };
  }

  /* ================================================================ 3단원(곱셈과 나눗셈) 일일테스트 새 유형 6개 (2026-12-12) */
  function c3(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function numRo(n) { return n + ('036'.indexOf(String(n).slice(-1)) >= 0 ? '으로' : '로'); }

  /* 1,2차시 2번: 운반 수고비와 깬 병의 변상 */
  function g_u3_bottle(level, R) {
    var N, k, a, b;
    if (level === 'lower') { N = R.int(12, 30) * 10; k = R.int(5, 19); a = R.pick([10, 20, 30]); b = a + R.pick([10, 20, 30]); }
    else if (level === 'same') { N = R.int(600, 999); k = R.int(21, 69); a = R.pick([20, 30, 40, 50]); b = a + R.pick([10, 20, 30, 40]); }
    else { N = R.int(1200, 2800); k = R.int(41, 149); a = R.int(5, 9) * 5; b = a + R.int(3, 9) * 5; }
    must(k * 10 < N, 'many broken');
    var A = (N - k) * a - k * b;
    var B = 0; for (var i = 0; i < N; i++) B += i < k ? -b : a;
    if (A !== B) mismatch('u3-bottle');
    must(A > 0, 'neg');
    return {
      text: '유리병 한 개를 운반하면 ' + a + '원씩 수고비를 받고, 한 개를 깨면 수고비도 못 받고 오히려 ' + b + '원씩 물어내야 합니다. 운반할 유리병은 모두 ' + N + '개였는데 운반 도중 ' + k + '개를 깼다면 받을 수고비는 얼마입니까?',
      answer: c3(A) + '원',
      steps: ['깨지 않고 운반한 병은 ' + N + ' − ' + k + ' = ' + (N - k) + '개입니다.',
        '받는 수고비는 ' + (N - k) + ' × ' + a + ' = ' + c3((N - k) * a) + '원, 물어내는 돈은 ' + k + ' × ' + b + ' = ' + c3(k * b) + '원입니다.',
        '받을 수고비는 ' + c3((N - k) * a) + ' − ' + c3(k * b) + ' = ' + c3(A) + '원입니다.'],
      check: '식으로 구한 값과 병을 하나씩 더하고 뺀 값이 일치'
    };
  }

  /* 1,2차시 7번: 더하고 곱할 것을 빼고 곱한 계산 바로잡기 */
  function g_u3_wrongcalc(level, R) {
    var a, m, x, text, ansA, wrong, steps, ansB = null;
    if (level === 'lower') { a = R.int(12, 89); m = R.int(3, 9); x = a + R.int(4, 40); }
    else if (level === 'same') { a = R.int(120, 480); m = R.int(12, 29); x = a + R.int(8, 60); }
    else { a = R.int(150, 600); m = R.int(13, 39); x = a + R.int(30, 400); }
    if (level !== 'higher') {
      wrong = (x - a) * m; ansA = (wrong / m + a + a) * m;
      ansB = wrong + 2 * a * m;
      for (var y = 1, hit = null; y < 5000; y++) if ((y - a) * m === wrong) { hit = y; break; }
      if (hit === null || (hit + a) * m !== ansA || ansB !== ansA) mismatch('u3-wrongcalc');
      text = '어떤 수에 ' + numEul(a) + ' 더한 다음 ' + numEul(m) + ' 곱해야 할 것을 잘못하여 어떤 수에서 ' + numEul(a) + ' 뺀 다음 ' + numEul(m) + ' 곱하였더니 ' + numI(c3(wrong)) + ' 되었습니다. 바르게 계산하면 얼마입니까?';
      steps = ['잘못 계산한 식은 (어떤 수 − ' + a + ') × ' + m + ' = ' + c3(wrong) + '입니다.',
        '어떤 수 − ' + a + ' = ' + c3(wrong) + ' ÷ ' + m + ' = ' + (wrong / m) + '이므로 어떤 수는 ' + (wrong / m) + ' + ' + a + ' = ' + x + '입니다.',
        '바르게 계산하면 (' + x + ' + ' + a + ') × ' + m + ' = ' + (x + a) + ' × ' + m + ' = ' + c3(ansA) + '입니다.'];
    } else {
      /* 높여서: 빼고 곱할 것을 더하고 나누어 몫과 나머지가 나온 경우 */
      var s = x + a, q = Math.floor(s / m), r = s % m;
      must(r > 0 && q >= 10, 'rem');
      ansA = (q * m + r - a - a) * m;
      for (var y2 = 1, found = []; y2 < 3000; y2++) if (Math.floor((y2 + a) / m) === q && (y2 + a) % m === r) found.push(y2);
      if (found.length !== 1 || (found[0] - a) * m !== ansA) mismatch('u3-wrongcalc-h');
      must(ansA > 0, 'neg');
      text = '어떤 수에서 ' + numEul(a) + ' 뺀 다음 ' + numEul(m) + ' 곱해야 할 것을 잘못하여 어떤 수에 ' + numEul(a) + ' 더한 다음 ' + numRo(m) + ' 나누었더니 몫이 ' + q + ', 나머지가 ' + numI(r) + ' 되었습니다. 바르게 계산하면 얼마입니까?';
      steps = ['잘못 계산한 식에서 어떤 수 + ' + a + ' = ' + m + ' × ' + q + ' + ' + r + ' = ' + s + '입니다.',
        '어떤 수는 ' + s + ' − ' + a + ' = ' + x + '입니다.',
        '바르게 계산하면 (' + x + ' − ' + a + ') × ' + m + ' = ' + (x - a) + ' × ' + m + ' = ' + c3(ansA) + '입니다.'];
    }
    return { text: text, answer: c3(ansA), steps: steps, check: '거꾸로 풀어 찾은 어떤 수와 차례로 대입해 찾은 어떤 수가 일치' };
  }

  /* 1,2차시 8번: 색 테이프를 일정하게 겹쳐 이은 길이 */
  function g_u3_tape(level, R) {
    var n, L, o;
    if (level === 'lower') { n = R.int(5, 12); L = R.int(3, 9) * 5; o = R.int(2, 6); }
    else if (level === 'same') { n = R.int(15, 30); L = R.int(8, 16) * 10; o = R.int(5, 45); }
    else { n = R.int(25, 45); L = R.int(120, 250); o = R.int(12, 60); }
    must(o * 2 < L, 'overlap');
    var T = n * L - (n - 1) * o;
    var oA = (n * L - T) / (n - 1), oB = null;
    for (var t = 1; t < L; t++) if (n * L - (n - 1) * t === T) { oB = t; break; }
    if (oA !== oB) mismatch('u3-tape');
    var Ttxt = level === 'higher' ? Math.floor(T / 100) + 'm' + (T % 100 ? ' ' + (T % 100) + 'cm' : '') : T + 'cm';
    must(level !== 'higher' || T % 100 !== 0, 'round');
    return {
      text: '길이가 ' + L + 'cm인 색 테이프 ' + n + '장을 일정한 길이씩 겹쳐서 한 줄로 이어 붙였습니다. 이어 붙인 색 테이프 전체의 길이가 ' + Ttxt + '일 때 색 테이프를 몇 cm씩 겹쳐서 이어 붙였습니까?',
      answer: oA + 'cm',
      steps: [(level === 'higher' ? Ttxt + ' = ' + T + 'cm이고, ' : '') + '색 테이프 ' + n + '장의 길이의 합은 ' + L + ' × ' + n + ' = ' + c3(n * L) + 'cm입니다.',
        n + '장을 이으면 겹친 곳은 ' + n + ' − 1 = ' + (n - 1) + '군데이고, 겹친 길이의 합은 ' + c3(n * L) + ' − ' + c3(T) + ' = ' + c3(n * L - T) + 'cm입니다.',
        '한 군데에서 겹친 길이는 ' + c3(n * L - T) + ' ÷ ' + (n - 1) + ' = ' + oA + 'cm입니다.'],
      check: '겹친 길이의 합을 나눈 값과 겹친 길이를 하나씩 대입한 값이 일치'
    };
  }

  /* 3,4차시 1번: 몫이 정해진 나눗셈의 빈칸 숫자 */
  function g_u3_blankdiv(level, R) {
    var d, q, digitsN, pos;
    if (level === 'lower') { d = R.int(21, 39); q = R.int(4, 9); digitsN = 3; pos = 1; }
    else if (level === 'same') { d = R.int(40, 69); q = R.int(11, 19); digitsN = 3; pos = 1; }
    else { d = R.int(52, 98); q = R.int(15, 99); digitsN = 4; pos = 1; }
    var lo = q * d, hi = q * d + d - 1, N = R.int(lo, hi), s = String(N);
    must(s.length === digitsN, 'len');
    var place = Math.pow(10, pos), idx = digitsN - 1 - pos;
    var base = N - Number(s.charAt(idx)) * place;
    var A = [], B = [];
    for (var dg = 1; dg <= 9; dg++) {
      var v = base + dg * place;
      if (v >= lo && v <= hi) A.push(dg);
      if (Math.floor(v / d) === q) B.push(dg);
    }
    if (A.join() !== B.join()) mismatch('u3-blankdiv');
    must(A.length >= 2 && A.length <= 7, 'count');
    var shown = s.slice(0, idx) + '□' + s.slice(idx + 1);
    var r0 = base + A[0] * place - lo, r1 = base + A[A.length - 1] * place - lo;
    return {
      text: '다음 나눗셈의 몫은 ' + q + '입니다. 1부터 9까지의 숫자 중에서 □ 안에 들어갈 수 있는 숫자를 모두 구하세요.\n' + shown + ' ÷ ' + d,
      answer: A.join(', '),
      steps: ['검산식으로 바꾸면 ' + d + ' × ' + q + ' + (나머지) = ' + shown + '이고, 나머지는 0부터 ' + (d - 1) + '까지입니다.',
        d + ' × ' + q + ' = ' + lo + '이므로 ' + shown + '의 범위는 ' + lo + '부터 ' + lo + ' + ' + (d - 1) + ' = ' + hi + '까지입니다.',
        '□에 ' + A[0] + '부터 ' + A[A.length - 1] + '까지 넣으면 나머지가 ' + r0 + '부터 ' + r1 + '까지 되어 몫이 ' + q + '입니다. 들어갈 수 있는 숫자는 ' + A.join(', ') + '입니다.'],
      check: '검산식 범위와 실제 나눗셈의 몫이 일치'
    };
  }

  /* 3,4차시 2번: 수 카드로 만든 세 자리 수 중 몫이 정해지고 나머지가 있는 수 */
  function g_u3_carddiv(level, R) {
    var pool, ncards, d, cards, extra = null;
    if (level === 'lower') { ncards = 4; d = R.int(12, 30); }
    else if (level === 'same') { ncards = 5; d = R.int(25, 49); }
    else { ncards = 6; d = R.int(40, 79); }
    pool = level === 'same' ? R.pick([[5, 6, 7, 8, 9], [1, 2, 3, 4, 5], [2, 4, 6, 8, 9], [1, 3, 5, 7, 9], [3, 4, 5, 6, 7], [4, 5, 6, 7, 8]]) :
      R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, ncards).sort(function (x, y) { return x - y; });
    cards = pool;
    var lo = Math.ceil(100 / d), hi = Math.floor(999 / d) - 1, q = R.int(lo, hi);
    if (level === 'higher') extra = R.int(Math.floor(d / 4), Math.floor(d / 2));
    function ok(n) { var r = n % d; return Math.floor(n / d) === q && r > 0 && (extra === null || r > extra); }
    var A = 0, B = 0;
    for (var i = 0; i < cards.length; i++) for (var j = 0; j < cards.length; j++) for (var k = 0; k < cards.length; k++) {
      if (i === j || j === k || i === k) continue;
      if (ok(cards[i] * 100 + cards[j] * 10 + cards[k])) A++;
    }
    var list = [];
    for (var n = q * d + 1; n < q * d + d; n++) {
      var s = String(n);
      if (s.length !== 3 || !ok(n)) continue;
      var u = s.split('').map(Number);
      if (u[0] !== u[1] && u[1] !== u[2] && u[0] !== u[2] && u.every(function (z) { return cards.indexOf(z) >= 0; })) { B++; list.push(n); }
    }
    if (A !== B) mismatch('u3-carddiv');
    must(A >= 2 && A <= 9, 'count');
    var cond = extra === null ? '몫이 ' + q + '이고 나머지가 있는' : '몫이 ' + q + '이고 나머지가 ' + extra + '보다 큰';
    return {
      text: '수 카드 ' + cards.join(', ') + ' 중에서 3장을 한 번씩만 사용하여 세 자리 수를 만들려고 합니다. 만들 수 있는 수 중에서 ' + numRo(d) + ' 나누었을 때 ' + cond + ' 세 자리 수는 모두 몇 개입니까?',
      answer: A + '개',
      steps: [d + ' × ' + q + ' = ' + (q * d) + '이고 나머지는 ' + (extra === null ? '1' : (extra + 1)) + '부터 ' + (d - 1) + '까지이므로, 찾는 수는 ' + (q * d + (extra === null ? 1 : extra + 1)) + '부터 ' + (q * d + d - 1) + '까지입니다.',
        '이 범위에서 수 카드 ' + cards.join(', ') + '의 서로 다른 숫자로만 된 수를 찾습니다.',
        list.join(', ') + '이므로 모두 ' + A + '개입니다.'],
      check: '수 카드로 만든 수를 모두 나눠 본 결과와 범위 안의 수를 검사한 결과가 일치'
    };
  }

  /* 3,4차시 5번: 몫과 나머지가 정해진 나눗셈에서 나누어지는 수의 개수 */
  function g_u3_quorem(level, R) {
    var q, r, lo, hi, word;
    if (level === 'lower') { q = R.int(3, 9); r = R.int(2, 12); lo = 100; hi = 999; word = '세 자리 수'; }
    else if (level === 'same') { q = R.int(11, 25); r = R.int(10, 29); lo = 100; hi = 999; word = '세 자리 수'; }
    else { q = R.int(21, 60); r = R.int(15, 49); lo = 1000; hi = 9999; word = '네 자리 수'; }
    var bmin = Math.max(r + 1, Math.ceil((lo - r) / q)), bmax = Math.floor((hi - r) / q);
    var A = bmax - bmin + 1, B = 0;
    for (var b = 1; b <= hi; b++) { var a = q * b + r; if (b > r && a >= lo && a <= hi && Math.floor(a / b) === q && a % b === r) B++; }
    if (A !== B) mismatch('u3-quorem');
    must(A >= 3, 'few');
    var limited = Math.ceil((lo - r) / q) > r + 1;
    return {
      text: '다음 식에서 ㉮가 될 수 있는 ' + word + '는 모두 몇 개입니까?\n㉮ ÷ ㉯ = ' + q + ' … ' + r,
      answer: A + '개',
      steps: ['나머지 ' + numEun(r) + ' 나누는 수보다 작아야 하므로 ㉯는 ' + (r + 1) + ' 이상입니다.',
        '㉮ = ㉯ × ' + q + ' + ' + r + '이 ' + word + '이므로 ㉯는 ' + Math.ceil((lo - r) / q) + ' 이상 ' + bmax + ' 이하입니다.' + (limited ? '' : ' 두 조건을 함께 보면 ㉯는 ' + bmin + ' 이상입니다.'),
        '㉯는 ' + bmin + '부터 ' + bmax + '까지 ' + bmax + ' − ' + bmin + ' + 1 = ' + A + '개이므로 ㉮도 ' + A + '개입니다.'],
      check: '㉯의 범위로 센 값과 ㉯를 하나씩 대입한 값이 일치'
    };
  }

  /* ================================================================ 시험지 원본에 맞춘 새 유형 3개 (2026-12-13) */

  /* 1,2차시 3번: 터널을 완전히 통과한 시간으로 트럭 길이 구하기 */
  function g_u3_truck(level, R) {
    var T, L, v, t, text, steps, ansB = null, b;
    if (level === 'higher') {
      v = R.int(9, 24); T = R.int(6, 20); var t1 = R.int(15, 40), t2 = t1 + R.int(6, 30);
      var L1 = v * t1 - T, L2 = v * t2 - T;
      must(L1 >= 100 && L2 <= 990, 'range');
      for (b = 1; b < 100; b++) if ((L1 + b) * t2 === (L2 + b) * t1) { ansB = b; break; }
      if (ansB !== T) mismatch('u3-truck-h');
      text = '일정한 빠르기로 달리는 트럭이 길이가 ' + L1 + 'm인 터널을 완전히 통과하는 데 ' + t1 + '초, 길이가 ' + L2 + 'm인 터널을 완전히 통과하는 데 ' + t2 + '초가 걸렸습니다. 트럭의 길이는 몇 m입니까?';
      steps = ['두 번 달린 거리의 차는 터널 길이의 차와 같으므로 ' + L2 + ' − ' + L1 + ' = ' + (L2 - L1) + 'm를 ' + t2 + ' − ' + t1 + ' = ' + (t2 - t1) + '초 동안 달립니다.',
        '1초에 달리는 거리는 ' + (L2 - L1) + ' ÷ ' + (t2 - t1) + ' = ' + v + 'm입니다.',
        '트럭의 길이는 ' + v + ' × ' + t1 + ' − ' + L1 + ' = ' + (v * t1) + ' − ' + L1 + ' = ' + T + 'm입니다.'];
    } else {
      if (level === 'lower') { v = R.int(5, 15); t = R.int(10, 40); T = R.int(4, 12); L = v * t - T; must(L >= 50 && L <= 400, 'range'); }
      else { v = R.int(70, 190) * 5; t = R.int(20, 70); T = R.int(6, 20); must(v * t % 100 === 0, 'whole'); L = v * t / 100 - T; must(L >= 100 && L <= 500, 'range'); }
      var unit = level === 'lower' ? 'm' : 'cm', per = level === 'lower' ? 1 : 100;
      for (b = 1; b < 100; b++) if (v * t === (L + b) * per) { ansB = b; break; }
      if (ansB !== T) mismatch('u3-truck');
      text = '길이가 ' + L + 'm인 터널이 있습니다. 이 터널을 1초에 ' + v + unit + '씩 달리는 트럭이 완전히 통과하는 데 ' + t + '초가 걸렸다면 트럭의 길이는 몇 m입니까?';
      steps = ['트럭이 ' + t + '초 동안 달린 거리는 ' + v + ' × ' + t + ' = ' + c3(v * t) + unit + (per === 100 ? ' = ' + (v * t / 100) + 'm' : '') + '입니다.',
        '완전히 통과할 때까지 달린 거리는 터널의 길이와 트럭의 길이를 더한 것입니다.',
        '트럭의 길이는 ' + (v * t / per) + ' − ' + L + ' = ' + T + 'm입니다.'];
    }
    return { text: text, answer: T + 'm', steps: steps, check: '식으로 구한 길이와 길이를 하나씩 대입한 값이 일치' };
  }

  /* 3,4차시 6번: 곱셈 세로셈의 빈칸. mask의 o는 보이는 숫자, x는 빈칸(위에서부터 곱해지는 수, 곱하는 수, 부분곱, 곱).
     같은 수준은 원본과 같은 자리의 빈칸 11개를 그대로 쓴다. */
  var MUL_MASK = {
    lower: { x: 'xox', y: 'xo', parts: ['xox', 'oxo'], total: 'oxox' },
    same: { x: 'xox', y: 'oxo', parts: ['xox', 'oxox', 'xoxo'], total: 'oxoxoo' },
    higher: { x: 'xox', y: 'oxo', parts: ['xox', 'oxox', 'xoxo'], total: 'oxoxxo' }
  };
  var PLACE_NAME = ['일', '십', '백'];
  function masked(n, mask) {
    var s = String(n);
    if (s.length !== mask.length) return null;
    var out = '';
    for (var i = 0; i < s.length; i++) out += mask.charAt(i) === 'o' ? s.charAt(i) : '□';
    return out;
  }
  function mulRows(x, y, mask) {
    var yd = String(y).split('').reverse().map(Number);
    if (yd.length !== mask.y.length) return null;
    var rows = [masked(x, mask.x), masked(y, mask.y)];
    for (var i = 0; i < yd.length; i++) rows.push(masked(x * yd[i], mask.parts[i]));
    rows.push(masked(x * y, mask.total));
    return rows.indexOf(null) < 0 ? rows : null;
  }
  function fits(n, shown) {
    var s = String(n);
    if (s.length !== shown.length) return false;
    for (var i = 0; i < s.length; i++) if (shown.charAt(i) !== '□' && shown.charAt(i) !== s.charAt(i)) return false;
    return true;
  }
  function candidates(shown) {
    var list = [];
    for (var n = Math.pow(10, shown.length - 1); n < Math.pow(10, shown.length); n++) if (fits(n, shown)) list.push(n);
    return list;
  }
  function mulSvg(rows, partCount) {
    var W = rows[rows.length - 1].length, cell = 34, rowH = 40, left = 44, width = left + W * cell + 8, out = [], y = 8;
    function cx(col) { return left + col * cell + cell / 2; }
    function row(text, shift, top) {
      for (var i = 0; i < text.length; i++) {
        var col = W - shift - text.length + i, ch = text.charAt(i);
        if (ch === '□') out.push('<rect x="' + (cx(col) - 13) + '" y="' + (top + 4) + '" width="26" height="30" fill="none" stroke="#222" stroke-width="1.4"/>');
        else out.push('<text x="' + cx(col) + '" y="' + (top + 27) + '" text-anchor="middle" font-size="22" fill="#111">' + ch + '</text>');
      }
    }
    function rule(at) { out.push('<line x1="8" y1="' + at + '" x2="' + (width - 4) + '" y2="' + at + '" stroke="#222" stroke-width="1.4"/>'); }
    row(rows[0], 0, y); y += rowH;
    out.push('<text x="' + (cx(W - rows[1].length - 1)) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="22" fill="#111">×</text>');
    row(rows[1], 0, y); y += rowH + 4; rule(y); y += 4;
    for (var p = 0; p < partCount; p++) { row(rows[2 + p], p, y); y += rowH; }
    y += 4; rule(y); y += 4;
    row(rows[rows.length - 1], 0, y); y += rowH + 4;
    return '<svg class="mul-fig" viewBox="0 0 ' + width + ' ' + y + '" style="display:block;width:100%;max-width:' + width + 'px;height:auto;margin:12px auto 0;font-family:inherit" role="img" aria-label="곱셈 세로셈 빈칸 채우기">' + out.join('') + '</svg>';
  }
  function g_u3_vertical(level, R) {
    var mask = MUL_MASK[level], two = mask.y.length === 2;
    var x = R.int(112, 987);
    var y = two ? R.int(12, 98) : R.int(2, 4) * 100 + R.int(1, 9) * 10 + R.int(2, 4);
    must(x % 10 !== 0 && y % 10 > 1 && (!two || Math.floor(y / 10) !== y % 10), 'zero');
    var rows = mulRows(x, y, mask);
    must(rows, 'shape');
    var partCount = mask.y.length, shownX = rows[0], shownY = rows[1];
    /* 방법 A: 빈칸이 있는 두 수에 가능한 숫자를 넣고, 만든 세로셈 모양이 문제와 글자까지 같은지 본다 */
    var key = rows.join('/'), A = [];
    var xs = candidates(shownX), ys = candidates(shownY);
    xs.forEach(function (a) { ys.forEach(function (b) { var m = mulRows(a, b, mask); if (m && m.join('/') === key) A.push(a + '×' + b); }); });
    must(A.length === 1, 'not unique');
    /* 방법 B: 풀이 순서대로, 곱하는 수의 보이는 숫자 줄부터 맞춰 곱해지는 수의 후보를 줄인다 */
    var known = [];                                    // [자리(0=일), 숫자] 높은 자리부터
    for (var k = partCount - 1; k >= 0; k--) { var ch = shownY.charAt(partCount - 1 - k); if (ch !== '□') known.push([k, Number(ch)]); }
    var left = xs, kept = [];
    known.forEach(function (kd) { left = left.filter(function (a) { return fits(a * kd[1], rows[2 + kd[0]]); }); kept.push(left); });
    var B = [];
    left.forEach(function (a) {
      ys.forEach(function (b) {
        var yd = String(b).split('').reverse().map(Number);
        if (yd.every(function (d, i) { return fits(a * d, rows[2 + i]); }) && fits(a * b, rows[rows.length - 1])) B.push(a + '×' + b);
      });
    });
    if (B.join() !== A.join() || A[0] !== x + '×' + y) mismatch('u3-vertical');
    var list = function (arr) { return arr.length <= 6 ? arr.join(', ') : arr.slice(0, 6).join(', ') + ' …'; };
    var parts = String(y).split('').reverse().map(function (d, i) { return x + ' × ' + d + ' = ' + (x * Number(d)); });
    var steps = known.map(function (kd, i) {
      var josa = '013678'.indexOf(String(kd[1])) >= 0 ? '과의' : '와의';
      return (i ? '그중 ' : '') + '곱하는 수의 ' + PLACE_NAME[kd[0]] + '의 자리 ' + kd[1] + josa + ' 곱이 ' + rows[2 + kd[0]] + ' 모양이 되는 ' + shownX + (i ? '는 ' : '는 ') + list(kept[i]) + '입니다.';
    });
    /* 곱하는 수의 숫자가 빈칸인 줄: 어떤 숫자를 곱해 그 모양이 되는 수만 남긴다 */
    var narrowed = left;
    for (var u = partCount - 1; u >= 0; u--) {
      if (known.some(function (kd) { return kd[0] === u; })) continue;
      var next = narrowed.filter(function (a) { for (var d = 1; d <= 9; d++) if (fits(a * d, rows[2 + u])) return true; return false; });
      if (next.length < narrowed.length) steps.push('또 곱하는 수의 ' + PLACE_NAME[u] + '의 자리에 어떤 숫자를 넣어 ' + rows[2 + u] + ' 모양을 만들 수 있는 수는 ' + list(next) + '입니다.');
      narrowed = next;
    }
    steps.push('남은 수에 곱하는 수를 넣어 곱까지 확인하면 ' + x + ' × ' + y + ' 하나뿐입니다.');
    steps.push(parts.join(', ') + '이고, 모두 더하면 ' + (x * y) + '입니다.');
    return {
      text: '다음 곱셈 세로셈의 □ 안에 알맞은 숫자를 써넣으세요.\n' + shownX + ' × ' + shownY + '\n' + rows.slice(2).join('\n'),
      html: '<div>다음 곱셈 세로셈의 □ 안에 알맞은 숫자를 써넣으세요.</div>' + mulSvg(rows, partCount),
      answer: x + ' × ' + y + ' = ' + (x * y), steps: steps, check: '모든 숫자를 넣어 본 결과와 줄마다 후보를 줄인 결과가 하나로 일치'
    };
  }

  /* 3,4차시 8번: 사각형 종이의 아래 두 꼭짓점이 한 점에서 만나도록 양쪽에서 접은 그림.
     a·d = 위 왼쪽·오른쪽의 접은 각, b·c = 아랫변과 가운데 점을 잇는 선이 이루는 각, x = 가운데 점에서 위쪽 두 선이 이루는 각 */
  function foldGeometry(a, d, b, c) {
    var rad = Math.PI / 180, W = 300;
    var BO = W * Math.sin(c * rad) / Math.sin((b + c) * rad), CO = W * Math.sin(b * rad) / Math.sin((b + c) * rad);
    var AB = BO * Math.sin((90 - a + b / 2) * rad) / Math.sin(a * rad), CD = CO * Math.sin((90 - d + c / 2) * rad) / Math.sin(d * rad);
    var B = [0, 0], C = [W, 0];
    return { W: W, B: B, C: C, O: [BO * Math.cos(b * rad), BO * Math.sin(b * rad)],
      A: [AB * Math.cos((90 + b / 2) * rad), AB * Math.sin((90 + b / 2) * rad)],
      D: [W + CD * Math.cos((90 - c / 2) * rad), CD * Math.sin((90 - c / 2) * rad)],
      P: [-BO, 0], Q: [W + CO, 0], AB: AB, CD: CD };
  }
  function angleAt(v, p, q) {
    var x1 = p[0] - v[0], y1 = p[1] - v[1], x2 = q[0] - v[0], y2 = q[1] - v[1];
    return Math.acos((x1 * x2 + y1 * y2) / Math.sqrt((x1 * x1 + y1 * y1) * (x2 * x2 + y2 * y2))) * 180 / Math.PI;
  }
  function foldSvg(g, marks) {
    var pad = 14, names = ['A', 'B', 'C', 'D', 'O', 'P', 'Q'];
    var xs = names.map(function (k) { return g[k][0]; }), ys = names.map(function (k) { return g[k][1]; });
    var minX = Math.min.apply(null, xs) - pad, maxX = Math.max.apply(null, xs) + pad, maxY = Math.max.apply(null, ys) + pad, minY = -pad;
    var pt = {}; names.forEach(function (k) { pt[k] = [g[k][0] - minX, maxY - g[k][1]]; });
    var f = function (n) { return Math.round(n * 100) / 100; };
    var out = [];
    ['AP', 'PB', 'DQ', 'QC'].forEach(function (s) { out.push(line(s, true)); });
    ['AD', 'DC', 'CB', 'BA', 'AO', 'DO', 'BO', 'CO'].forEach(function (s) { out.push(line(s, false)); });
    function line(s, dashed) {
      var p = pt[s.charAt(0)], q = pt[s.charAt(1)];
      return '<line data-seg="' + s + '" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '" stroke="#222" stroke-width="' + (dashed ? '1' : '1.5') + '"' + (dashed ? ' stroke-dasharray="3 4"' : '') + '/>';
    }
    marks.forEach(function (m) {
      var v = pt[m.at], p = pt[m.from], q = pt[m.to];
      var a1 = Math.atan2(p[1] - v[1], p[0] - v[0]), a2 = Math.atan2(q[1] - v[1], q[0] - v[0]);
      var turn = a2 - a1; while (turn > Math.PI) turn -= 2 * Math.PI; while (turn < -Math.PI) turn += 2 * Math.PI;
      var r = 24, mid = a1 + turn / 2, dist = Math.max(m.at === 'O' ? 46 : 50, 18 / Math.sin(Math.abs(turn) / 2));
      out.push('<path d="M ' + f(v[0] + r * Math.cos(a1)) + ' ' + f(v[1] + r * Math.sin(a1)) + ' A ' + r + ' ' + r + ' 0 0 ' + (turn > 0 ? 1 : 0) + ' ' + f(v[0] + r * Math.cos(a2)) + ' ' + f(v[1] + r * Math.sin(a2)) + '" fill="none" stroke="#222" stroke-width="1"/>');
      out.push('<text data-mark="' + m.key + '" x="' + f(v[0] + dist * Math.cos(mid)) + '" y="' + f(v[1] + dist * Math.sin(mid) + 7) + '" text-anchor="middle" font-size="20" fill="#111">' + m.label + '</text>');
    });
    var width = f(maxX - minX), height = f(maxY - minY);
    return '<svg class="fold-fig" viewBox="0 0 ' + width + ' ' + height + '" style="display:block;width:100%;max-width:' + Math.round(Math.min(width, 420)) + 'px;height:auto;margin:12px auto 0;font-family:inherit" role="img" aria-label="양쪽을 접은 사각형 종이">' + out.join('') + '</svg>';
  }
  function g_u3_fold(level, R) {
    var a, d, b, c;
    if (level === 'lower') { a = R.int(5, 9) * 5; d = R.int(5, 9) * 5; b = R.int(2, 4) * 10; c = R.int(2, 4) * 10; }
    else if (level === 'same') { a = R.int(30, 43); d = R.int(33, 46); b = R.int(9, 15) * 2; c = R.int(12, 18) * 2; }
    else { a = R.int(27, 46); d = R.int(27, 46); b = R.int(9, 17) * 2; c = R.int(9, 17) * 2; }
    var x = a + d + (b + c) / 2;
    must(x >= 80 && x <= 140, 'center');
    var g = foldGeometry(a, d, b, c);
    must(g.AB > 0.7 * g.W && g.AB < 1.45 * g.W && g.CD > 0.45 * g.W && g.CD < 1.2 * g.W, 'shape');
    var dx = g.D[0] - g.A[0], dy = g.D[1] - g.A[1];
    var room = Math.abs(dx * (g.A[1] - g.O[1]) - (g.A[0] - g.O[0]) * dy) / Math.sqrt(dx * dx + dy * dy);
    must(dx > 0.55 * g.W && room > 62, 'room');
    /* 방법 B: 그림의 좌표에서 각을 다시 잰다 */
    var measured = [angleAt(g.O, g.A, g.D), angleAt(g.A, g.B, g.O), angleAt(g.D, g.C, g.O), angleAt(g.B, g.C, g.O), angleAt(g.C, g.B, g.O), angleAt(g.A, g.P, g.B), angleAt(g.D, g.Q, g.C)];
    var expected = [x, a, d, b, c, a, d];
    if (measured.some(function (m, i) { return Math.abs(m - expected[i]) > 1e-6; })) mismatch('u3-fold');
    var reverse = level === 'higher';
    var marks = [
      { key: 'a', at: 'A', from: 'B', to: 'O', label: reverse ? '㉠' : a + '°' },
      { key: 'd', at: 'D', from: 'C', to: 'O', label: d + '°' },
      { key: 'b', at: 'B', from: 'C', to: 'O', label: b + '°' },
      { key: 'c', at: 'C', from: 'B', to: 'O', label: c + '°' },
      { key: 'x', at: 'O', from: 'A', to: 'D', label: reverse ? x + '°' : '㉠' }];
    var lead = '다음 그림은 사각형 모양의 종이를 양쪽에서 접은 것입니다. 각 ㉠의 크기를 구하세요.';
    var L = 90 - a + b / 2, Rt = 90 - d + c / 2, low = 180 - b - c;
    var steps = ['접은 부분의 각은 접기 전과 같으므로, 아래 왼쪽 꼭짓점의 접은 각은 (180° − ' + b + '°) ÷ 2 = ' + (90 - b / 2) + '°, 아래 오른쪽은 (180° − ' + c + '°) ÷ 2 = ' + (90 - c / 2) + '°입니다.',
      '아래쪽 삼각형에서 가운데 점의 각은 180° − ' + b + '° − ' + c + '° = ' + low + '°입니다.'];
    if (reverse) {
      steps.push('오른쪽 삼각형에서 가운데 점의 각은 180° − ' + d + '° − ' + (90 - c / 2) + '° = ' + Rt + '°입니다.',
        '한 바퀴는 360°이므로 왼쪽 삼각형에서 가운데 점의 각은 360° − ' + x + '° − ' + low + '° − ' + Rt + '° = ' + L + '°입니다.',
        '㉠ = 180° − ' + (90 - b / 2) + '° − ' + L + '° = ' + a + '°입니다.');
    } else {
      steps.push('왼쪽 삼각형에서 가운데 점의 각은 180° − ' + a + '° − ' + (90 - b / 2) + '° = ' + L + '°, 오른쪽 삼각형에서는 180° − ' + d + '° − ' + (90 - c / 2) + '° = ' + Rt + '°입니다.',
        '㉠ = 360° − ' + L + '° − ' + low + '° − ' + Rt + '° = ' + x + '°입니다.');
    }
    return {
      text: lead + ' (위 왼쪽 ' + (reverse ? '㉠' : a + '°') + ', 위 오른쪽 ' + d + '°, 아래 왼쪽 ' + b + '°, 아래 오른쪽 ' + c + '°, 가운데 ' + (reverse ? x + '°' : '㉠') + ')',
      html: '<div>' + lead + '</div>' + foldSvg(g, marks),
      answer: (reverse ? a : x) + '°', steps: steps, check: '각의 합으로 구한 값과 그림 좌표에서 잰 각이 일치'
    };
  }

  /* 3,4차시 3번: 범위 · 몫과 나머지가 같음 · 자리 숫자 조건을 모두 만족하는 세 자리 수 */
  function g_u3_sameqr(level, R) {
    var d, lo, width, need = [], N, i;
    if (level === 'lower') { d = R.int(2, 5) * 10 - 1; width = 100; lo = R.int(10, 80) * 10; }
    else if (level === 'same') { d = R.int(31, 79); width = 150; lo = R.int(2, 16) * 50; }
    else { d = R.int(24, 79); width = 300; lo = R.int(2, 12) * 50; }
    var hi = lo + width;
    function digit(n, place) { return Math.floor(n / place) % 10; }
    function compare(a, aName, b, bName) {
      var less = R.int(0, 1) === 0;
      return { text: aName + '의 자리 숫자가 ' + bName + '의 자리 숫자보다 ' + (less ? '작습니다.' : '큽니다.'),
        say: aName + '의 자리 숫자가 ' + bName + '의 자리 숫자보다 ' + (less ? '작은' : '큰') + ' 수',
        ok: function (n) { return less ? digit(n, a) < digit(n, b) : digit(n, a) > digit(n, b); } };
    }
    need.push(compare(100, '백', 10, '십'));
    if (level === 'higher') need.push(compare(1, '일', 10, '십'));
    /* 방법 A: 수 = (나누는 수 + 1) × 몫, 몫은 나누는 수보다 작다 */
    var cands = [];
    for (i = 1; i < d; i++) { N = (d + 1) * i; if (N > lo && N < hi && N >= 100) cands.push({ n: N, q: i }); }
    must(cands.length >= (level === 'higher' ? 3 : 2), 'few');
    var left = cands, kept = [];
    need.forEach(function (c) {
      /* 조건 하나만으로는 답이 정해지지 않아야 모든 조건이 쓰인다 */
      must(need.length === 1 || cands.filter(function (x) { return c.ok(x.n); }).length > 1, 'idle condition');
      left = left.filter(function (x) { return c.ok(x.n); }); kept.push(left);
    });
    must(left.length === 1, 'not unique');
    var answer = left[0].n;
    /* 방법 B: 모든 세 자리 수를 실제로 나누어 본다 */
    var B = [];
    for (N = 100; N <= 999; N++) {
      var r = N % d, q = (N - r) / d;
      if (N > lo && N < hi && q === r && need.every(function (c) { return c.ok(N); })) B.push(N);
    }
    if (B.length !== 1 || B[0] !== answer) mismatch('u3-sameqr');
    var lines = [lo + '보다 크고 ' + hi + '보다 작은 세 자리 수입니다.', numRo(d) + ' 나누었을 때 몫과 나머지가 같습니다.']
      .concat(need.map(function (c) { return c.text; }));
    var lead = '다음 조건을 모두 만족하는 자연수를 구하세요.';
    var list = function (arr) { return arr.map(function (x) { return x.n; }).join(', '); };
    var steps = ['몫과 나머지를 같은 수 □라 하면 구하는 수는 ' + d + ' × □ + □ = ' + (d + 1) + ' × □입니다. 나머지는 나누는 수보다 작으므로 □는 ' + d + '보다 작습니다.',
      lo + '보다 크고 ' + hi + '보다 작은 수는 ' + cands.map(function (x) { return (d + 1) + ' × ' + x.q + ' = ' + x.n; }).join(', ') + '입니다.'];
    need.forEach(function (c, k) { steps.push((k ? '그중 ' : '이 중에서 ') + c.say + '는 ' + list(kept[k]) + '입니다.'); });
    return {
      text: lead + '\n' + lines.map(function (s) { return '- ' + s; }).join('\n'),
      html: '<div>' + lead + '</div><ul class="choice-list" style="border:1px solid #333;padding:10px 12px 10px 30px;word-break:keep-all">' + lines.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>',
      answer: String(answer), steps: steps, check: '식으로 찾은 수와 모든 세 자리 수를 나누어 찾은 수가 일치'
    };
  }

  /* 1,2차시 4번: 같은 숫자가 이어지는 큰 수에 수를 곱한 결과의 자리 숫자 합 */
  function digitTotal(s) { var t = 0; for (var i = 0; i < s.length; i++) t += Number(s.charAt(i)); return t; }
  function repeated(a, k) { return new Array(k + 1).join(String(a)); }
  function repTimes(a, k, m) {   // aaa…a(k자리) × m 을 세로셈처럼 일의 자리부터 계산
    var carry = 0, out = [];
    for (var i = 0; i < k; i++) { var v = a * m + carry; out.push(v % 10); carry = Math.floor(v / 10); }
    while (carry) { out.push(carry % 10); carry = Math.floor(carry / 10); }
    return out.reverse().join('');
  }
  function g_u3_repdigit(level, R) {
    var a = R.int(2, 8), n, m;
    if (level === 'lower') { n = R.int(20, 60); m = R.pick([19, 29, 99]); }
    else if (level === 'same') { n = R.int(100, 299); m = R.pick([99, 199, 299, 399, 499]); }
    else { n = R.int(500, 2000); m = R.pick([999, 1999, 2999]); }
    var c = (a * m) % 9 || 9;   // 자릿수가 늘 때 가운데에 더 들어가는 숫자
    function grows(k) {
      var s = repTimes(a, k, m), t = repTimes(a, k + 1, m);
      for (var i = 0; i <= s.length; i++) if (s.slice(0, i) + c + s.slice(i) === t) return true;
      return false;
    }
    var k0 = 1; while (k0 < 9 && !(grows(k0) && grows(k0 + 1) && grows(k0 + 2))) k0++;
    must(k0 <= 5, 'slow pattern');
    var S0 = digitTotal(repTimes(a, k0, m)), answer = S0 + c * (n - k0);
    if (digitTotal(repTimes(a, n, m)) !== answer) mismatch('u3-repdigit');
    var shown = []; for (var k = 1; k <= k0 + 1; k++) shown.push(repeated(a, k) + ' × ' + m + ' = ' + repTimes(a, k, m));
    return {
      text: '모든 자리의 숫자가 ' + a + '인 ' + n + '자리 수에 ' + numEul(m) + ' 곱하여 어떤 수를 얻었습니다. 이 수의 모든 자리 숫자의 합은 얼마입니까?',
      answer: String(answer),
      steps: ['자리 수가 작은 것부터 곱해 봅니다. ' + shown.join(', '),
        k0 + '자리 수부터는 자릿수가 1 늘 때마다 곱의 가운데에 숫자 ' + numI(c) + ' 하나씩 더 들어갑니다.',
        k0 + '자리 수일 때 곱의 자리 숫자의 합은 ' + S0 + '이고, ' + n + '자리 수는 ' + numI(c) + ' ' + (n - k0) + '개 더 많으므로 ' + S0 + ' + ' + c + ' × ' + (n - k0) + ' = ' + answer + '입니다.'],
      check: '규칙으로 구한 합과 곱을 끝까지 계산해 더한 합이 일치'
    };
  }

  /* 1,2차시 5번: 거듭제곱 여러 개를 곱한 값의 일의 자리 */
  function unitCycle(b) { var c = [], u = b % 10; while (c.indexOf(u) < 0) { c.push(u); u = u * b % 10; } return c; }
  function g_u3_powers(level, R) {
    var count = level === 'lower' ? 3 : level === 'same' ? 4 : 5;
    var pool = [2, 3, 4, 7, 8, 9], bases = [];
    while (bases.length < count) bases.push(pool.splice(R.int(0, pool.length - 1), 1)[0]);
    bases.sort(function (a, b) { return a - b; });
    var first = level === 'lower' ? R.int(11, 90) : R.int(2001, 2095);
    var units = [], lines = [];
    bases.forEach(function (b, i) {
      var e = first + i, cyc = unitCycle(b), rest = e % cyc.length, u = cyc[(rest || cyc.length) - 1];
      units.push(u);
      lines.push(numEul(b) + ' ' + e + '번 곱한 수: 일의 자리는 ' + cyc.join(', ') + '이 ' + cyc.length + '개마다 반복됩니다. ' + e + ' ÷ ' + cyc.length + '의 나머지가 ' + rest + '이므로 일의 자리는 ' + u + '입니다.');
    });
    var product = units.reduce(function (p, u) { return p * u; }, 1), answer = product % 10;
    var B = 1;   // 방법 B: 지수만큼 실제로 곱하며 일의 자리만 남긴다
    bases.forEach(function (b, i) { for (var k = 0; k < first + i; k++) B = B * b % 10; });
    if (B !== answer) mismatch('u3-powers');
    var lead = '다음 곱의 일의 자리 숫자를 구하세요.';
    lines.push(units.join(' × ') + ' = ' + product + '이므로 구하는 일의 자리 숫자는 ' + answer + '입니다.');
    return {
      text: lead + '\n' + bases.map(function (b, i) { return b + '^' + (first + i); }).join(' × '),
      html: '<div>' + lead + '</div><div style="margin-top:16px;font-size:1.25em;text-align:center">' +
        bases.map(function (b, i) { return '<span style="white-space:nowrap">' + b + '<sup>' + (first + i) + '</sup></span>'; }).join(' × ') + '</div>',
      answer: String(answer), steps: lines, check: '반복 규칙으로 구한 값과 지수만큼 곱한 값이 일치'
    };
  }

  /* 1,2차시 6번: 0이 있는 수 카드로 만든 곱의 최댓값과 최솟값의 차 */
  function digitMask(n) {   // 쓰인 숫자를 비트로 표시한다. 같은 숫자가 두 번이면 -1
    var mask = 0;
    do { var d = n % 10; if (mask & (1 << d)) return -1; mask |= 1 << d; n = (n - d) / 10; } while (n);
    return mask;
  }
  function g_u3_zerocards(level, R) {
    var picks = level === 'lower' ? 3 : level === 'same' ? 4 : 5;
    var la = level === 'lower' ? 2 : 3, lb = level === 'higher' ? 3 : 2;
    var pool = [1, 2, 3, 4, 5, 6, 7, 8, 9], cards = [0];
    while (cards.length <= picks) cards.push(pool.splice(R.int(0, pool.length - 1), 1)[0]);
    cards.sort(function (a, b) { return a - b; });
    var found = {};   // 곱 → 곱셈식 (방법 A: 카드를 차례로 놓아 본다)
    (function place(seq, left) {
      if (!left.length) {
        if (seq[0] === 0 || seq[la] === 0) return;
        var x = Number(seq.slice(0, la).join('')), y = Number(seq.slice(la).join(''));
        if (la === lb && x < y) { var t = x; x = y; y = t; }
        found[x * y] = x + ' × ' + y + ' = ' + c3(x * y);
        return;
      }
      left.forEach(function (d, i) { place(seq.concat(d), left.slice(0, i).concat(left.slice(i + 1))); });
    })([], cards);
    var values = Object.keys(found).map(Number).sort(function (a, b) { return a - b; });
    var max = values[values.length - 1], min = values[0];
    /* 방법 B: 두 수를 모두 넣어 보고, 숫자가 겹치지 않으면서 카드를 모두 쓴 것만 남긴다 */
    var full = cards.reduce(function (m, d) { return m | (1 << d); }, 0), hi = -1, lo = Infinity;
    for (var x = Math.pow(10, la - 1); x < Math.pow(10, la); x++) {
      var mx = digitMask(x);
      if (mx < 0 || (mx & full) !== mx) continue;
      for (var y = Math.pow(10, lb - 1); y < Math.pow(10, lb); y++) {
        var my = digitMask(y);
        if (my < 0 || (mx & my) !== 0 || (mx | my) !== full) continue;
        hi = Math.max(hi, x * y); lo = Math.min(lo, x * y);
      }
    }
    if (hi !== max || lo !== min) mismatch('u3-zerocards');
    var name = { 2: '두 자리 수', 3: '세 자리 수' };
    var top = values.slice(-3).reverse().map(function (v) { return found[v]; }), low = values.slice(0, 3).map(function (v) { return found[v]; });
    var last = cards[cards.length - 1];
    return {
      text: '수 카드 ' + cards.slice(0, -1).join(', ') + ', ' + numEul(last) + ' 모두 한 번씩 사용하여 ' + name[la] + '와 ' + name[lb] + '의 곱셈식을 만들었습니다. 곱이 가장 큰 값과 가장 작은 값의 차를 구하세요.',
      answer: c3(max - min),
      steps: ['곱이 크려면 큰 숫자를 두 수의 높은 자리에 놓고 견줍니다. 큰 것부터 ' + top.join(', ') + '이므로 가장 큰 값은 ' + c3(max) + '입니다.',
        '0은 맨 앞에 올 수 없으므로 0이 아닌 작은 숫자를 맨 앞에 놓고 견줍니다. 작은 것부터 ' + low.join(', ') + '이므로 가장 작은 값은 ' + c3(min) + '입니다.',
        '차는 ' + c3(max) + ' − ' + c3(min) + ' = ' + c3(max - min) + '입니다.'],
      check: '카드를 놓아 본 결과와 두 수를 모두 넣어 본 결과가 일치'
    };
  }

  /* 3,4차시 4번: 곱셈·나눗셈 관계 세 개로 네 자연수의 곱 구하기 */
  function g_u3_fourproduct(level, R) {
    var k, t, a, d;
    if (level === 'lower') { k = R.int(2, 4); t = R.int(2, 6); a = R.int(3, 12); d = R.int(3, 12); }
    else if (level === 'same') { k = R.int(3, 9); t = R.int(4, 16); a = R.int(5, 30); d = R.int(5, 30); }
    else { k = R.int(6, 15); t = R.int(6, 24); a = R.int(12, 60); d = R.int(12, 60); }
    var b = k * t, P = a * b, Q = b * d;
    var range = level === 'lower' ? [20, 300] : level === 'same' ? [200, 999] : [1000, 9999];
    must(a !== d && P >= range[0] && P <= range[1] && Q >= range[0] && Q <= range[1], 'range');
    var cd = Q / k, answer = P * cd;
    /* 방법 B: ㉡이 될 수 있는 수를 모두 넣어 네 수를 만들어 곱해 본다 */
    var seen = 0;
    for (var v = k; v <= Math.min(P, Q); v += k) {
      if (P % v || Q % v) continue;
      seen++;
      if ((P / v) * v * (v / k) * (Q / v) !== answer) mismatch('u3-fourproduct');
    }
    if (!seen) mismatch('u3-fourproduct-none');
    var lead = '네 자연수 ㉠, ㉡, ㉢, ㉣이 다음을 만족할 때, ㉠ × ㉡ × ㉢ × ㉣의 값을 구하세요.';
    var conds = ['㉠ × ㉡ = ' + c3(P), '㉡ ÷ ㉢ = ' + k, '㉡ × ㉣ = ' + c3(Q)];
    return {
      text: lead + '\n' + conds.join(', '),
      html: '<div style="word-break:keep-all">' + lead.replace('㉠ × ㉡ × ㉢ × ㉣', '<span style="white-space:nowrap">㉠ × ㉡ × ㉢ × ㉣</span>') + '</div><div style="margin-top:14px;border:1px solid #333;padding:12px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px 18px">' +
        conds.map(function (s) { return '<span style="white-space:nowrap">' + s + '</span>'; }).join('') + '</div>',
      answer: c3(answer),
      steps: ['구하는 곱은 (㉠ × ㉡) × (㉢ × ㉣)이므로 ㉢ × ㉣만 더 구하면 됩니다.',
        '㉡ ÷ ㉢ = ' + k + '이므로 ㉡은 ㉢의 ' + k + '배입니다. 따라서 ㉡ × ㉣은 ㉢ × ㉣의 ' + k + '배입니다.',
        '㉢ × ㉣ = ' + c3(Q) + ' ÷ ' + k + ' = ' + c3(cd) + '입니다.',
        '㉠ × ㉡ × ㉢ × ㉣ = ' + c3(P) + ' × ' + c3(cd) + ' = ' + c3(answer) + '입니다.'],
      check: '식으로 구한 값과 가능한 네 수를 모두 곱해 본 값이 일치'
    };
  }

  /* ================================================================ 공개 API */
  var FAMILIES = {
    'u1-1-q1': g_u1_1, 'u1-1-q2': g_u1_2, 'u1-1-q3': g_u1_3, 'u1-1-q4': g_u1_4,
    'u1-3-q1': g_u2_1, 'u1-3-q2': g_u2_2, 'u1-3-q3': g_u2_3, 'u1-3-q4': g_u2_4, 'u1-3-q5': g_u2_5,
    'u3-12-q2': g_u3_bottle, 'u3-12-q3': g_u3_truck, 'u3-12-q4': g_u3_repdigit, 'u3-12-q5': g_u3_powers, 'u3-12-q6': g_u3_zerocards, 'u3-34-q6': g_u3_vertical, 'u3-34-q8': g_u3_fold,
    'u3-12-q7': g_u3_wrongcalc, 'u3-12-q8': g_u3_tape,
    'u3-34-q1': g_u3_blankdiv, 'u3-34-q2': g_u3_carddiv, 'u3-34-q3': g_u3_sameqr, 'u3-34-q4': g_u3_fourproduct, 'u3-34-q5': g_u3_quorem,
    'u3-34-q10': g_u2_1     // 3단원 3,4차시 10번은 1단원 3,4차시 1번과 같은 유형(이어 붙인 수의 마지막 세 자리)
  };
  var LEVEL_IDS = ['lower', 'same', 'higher'];

  /* 한 문제를 만든다. 조건에 안 맞거나 검산이 어긋난 후보는 버리고 다시 만든다(검산 불일치는 따로 센다). */
  function generateOne(sourceId, level, R, seen) {
    var fn = FAMILIES[sourceId];
    if (!fn) throw new Error('알 수 없는 문제 유형: ' + sourceId);
    var rejected = 0, mismatches = 0;
    for (var attempt = 0; attempt < 400; attempt++) {
      try {
        var it = fn(level, R);
        if (seen && seen[it.text]) { rejected++; continue; }
        if (seen) seen[it.text] = true;
        it.source = sourceId; it.level = level; it.rejected = rejected; it.mismatches = mismatches;
        return it;
      } catch (e) {
        if (e instanceof Retry) { rejected++; continue; }
        if (e && e.mismatch) { mismatches++; continue; }     // 검산이 어긋난 문제는 절대 내보내지 않는다
        throw e;
      }
    }
    var ex = new Error('문제를 만들지 못했습니다: ' + sourceId + ' ' + level); ex.exhausted = true; throw ex;
  }

  /* requests: [{source, level, count}] → 순서대로 만든 문제 목록 (한 번의 생성 안에서 본문이 같은 문제는 없다) */
  function generateSet(requests, seed) {
    var R = makeRng(seed), seen = {}, out = [];
    out.short = [];                                   // 서로 다른 문제를 더 만들 수 없던 조합
    requests.forEach(function (rq) {
      var made = 0;
      for (var i = 0; i < rq.count; i++) {
        try { var it = generateOne(rq.source, rq.level, R, seen); }
        catch (e) { if (e && e.exhausted) break; throw e; }
        it.id = rq.source + '-' + rq.level + '-' + seed + '-' + (out.length + 1);
        out.push(it); made++;
      }
      if (made < rq.count) out.short.push({ source: rq.source, level: rq.level, wanted: rq.count, made: made });
    });
    return out;
  }

  var api = { generateOne: generateOne, generateSet: generateSet, makeRng: makeRng, sources: Object.keys(FAMILIES), levels: LEVEL_IDS, readKo: readKo, parseKo: parseKo };
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.UPGRADE41_GEN = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
