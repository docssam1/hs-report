// 2026-11-29: 4-1 실력 교재 검증 3문항(u3). 키는 실력 원문 id(4-1s-…). pool[0]은 원문(2026 답지에서 바뀐 문항은 바뀐 문제), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// 답 검증: scratchpad poolwork-u3/verify.py(완전 탐색·직접 계산). 세로셈 빈칸 문항은 원문 배치대로 SVG로 그렸다.
(function (root) {
  "use strict";
  const POOLS = {
 "4-1s-u3-e1-example-1-1": {
  "key": "silryeok41U3E1Example11",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 □ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요?</p><p style=\"text-align:center\">978×96 &lt; □ &lt; 3408×78</p>",
    "answer": "171935개",
    "solution": "<ol><li>978×96=93888, 3408×78=265824입니다.</li><li>□ 안에는 93888보다 크고 265824보다 작은 자연수, 곧 93889부터 265823까지 들어갈 수 있습니다.</li><li>개수는 265824−93888−1=171935(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 □ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요?</p><p style=\"text-align:center\">864×57 &lt; □ &lt; 2715×46</p>",
    "answer": "75641개",
    "solution": "<ol><li>864×57=49248, 2715×46=124890입니다.</li><li>□ 안에는 49248보다 크고 124890보다 작은 자연수, 곧 49249부터 124889까지 들어갈 수 있습니다.</li><li>개수는 124890−49248−1=75641(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 □ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요?</p><p style=\"text-align:center\">739×84 &lt; □ &lt; 4126×53</p>",
    "answer": "156601개",
    "solution": "<ol><li>739×84=62076, 4126×53=218678입니다.</li><li>□ 안에는 62076보다 크고 218678보다 작은 자연수, 곧 62077부터 218677까지 들어갈 수 있습니다.</li><li>개수는 218678−62076−1=156601(개)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e1-mission-1": {
  "key": "silryeok41U3E1Mission1",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음의 □와 ○에 들어갈 수 있는 자연수의 개수를 각각 구하세요.</p><p style=\"text-align:center\">35×78 &lt; □ &lt; 156×35 &lt; ○ &lt; 95×12×7</p>",
    "answer": "□: 2729개, ○: 2519개",
    "solution": "<ol><li>35×78=2730, 156×35=5460, 95×12×7=7980입니다.</li><li>□는 2730보다 크고 5460보다 작은 자연수이므로 5460−2730−1=2729(개)입니다.</li><li>○는 5460보다 크고 7980보다 작은 자연수이므로 7980−5460−1=2519(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음의 □와 ○에 들어갈 수 있는 자연수의 개수를 각각 구하세요.</p><p style=\"text-align:center\">42×65 &lt; □ &lt; 138×42 &lt; ○ &lt; 84×15×6</p>",
    "answer": "□: 3065개, ○: 1763개",
    "solution": "<ol><li>42×65=2730, 138×42=5796, 84×15×6=7560입니다.</li><li>□는 2730보다 크고 5796보다 작은 자연수이므로 5796−2730−1=3065(개)입니다.</li><li>○는 5796보다 크고 7560보다 작은 자연수이므로 7560−5796−1=1763(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음의 □와 ○에 들어갈 수 있는 자연수의 개수를 각각 구하세요.</p><p style=\"text-align:center\">27×96 &lt; □ &lt; 143×27 &lt; ○ &lt; 75×14×6</p>",
    "answer": "□: 1268개, ○: 2438개",
    "solution": "<ol><li>27×96=2592, 143×27=3861, 75×14×6=6300입니다.</li><li>□는 2592보다 크고 3861보다 작은 자연수이므로 3861−2592−1=1268(개)입니다.</li><li>○는 3861보다 크고 6300보다 작은 자연수이므로 6300−3861−1=2438(개)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e1-mission-2": {
  "key": "silryeok41U3E1Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어느 과수원에서 52명이 귤을 따고 있다. 하루 동안 귤을 남자는 255개씩, 여자는 238개씩 딴다고 한다. 남자와 여자의 수가 같다면 19일 동안 남자는 여자보다 귤을 몇 개 더 딸 수 있나요?</p>",
    "answer": "8398개",
    "solution": "<ol><li>남자와 여자의 수가 같으므로 남자도 여자도 52÷2=26(명)입니다.</li><li>한 사람이 하루에 남자가 여자보다 255−238=17(개) 더 땁니다.</li><li>19일 동안 남자 26명이 더 따는 귤은 17×26×19=8398(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 과수원에서 48명이 귤을 따고 있다. 하루 동안 귤을 남자는 273개씩, 여자는 256개씩 딴다고 한다. 남자와 여자의 수가 같다면 23일 동안 남자는 여자보다 귤을 몇 개 더 딸 수 있나요?</p>",
    "answer": "9384개",
    "solution": "<ol><li>남자와 여자의 수가 같으므로 남자도 여자도 48÷2=24(명)입니다.</li><li>한 사람이 하루에 남자가 여자보다 273−256=17(개) 더 땁니다.</li><li>23일 동안 남자 24명이 더 따는 귤은 17×24×23=9384(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 과수원에서 64명이 귤을 따고 있다. 하루 동안 귤을 남자는 318개씩, 여자는 294개씩 딴다고 한다. 남자와 여자의 수가 같다면 17일 동안 남자는 여자보다 귤을 몇 개 더 딸 수 있나요?</p>",
    "answer": "13056개",
    "solution": "<ol><li>남자와 여자의 수가 같으므로 남자도 여자도 64÷2=32(명)입니다.</li><li>한 사람이 하루에 남자가 여자보다 318−294=24(개) 더 땁니다.</li><li>17일 동안 남자 32명이 더 따는 귤은 24×32×17=13056(개)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e1-mission-5": {
  "key": "silryeok41U3E1Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어느 공장에서 하루에 기계 한 대로 37대의 TV를 만들 수 있다고 한다. 이 공장에는 23대의 기계가 있고, 토요일과 일요일에는 일하지 않는다고 한다. 올해 6월 1일이 목요일이라면 이 공장에서 올해 6월 한 달 동안 만든 TV는 모두 몇 대인가요?</p>",
    "answer": "18722대",
    "solution": "<ol><li>6월은 30일까지 있고, 1일이 목요일이므로 토요일은 3, 10, 17, 24일, 일요일은 4, 11, 18, 25일입니다.</li><li>쉬는 날이 8일이므로 일한 날은 30−8=22(일)입니다.</li><li>하루에 만드는 TV는 37×23=851(대)이므로 모두 851×22=18722(대)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 공장에서 하루에 기계 한 대로 42대의 TV를 만들 수 있다고 한다. 이 공장에는 18대의 기계가 있고, 토요일과 일요일에는 일하지 않는다고 한다. 올해 4월 1일이 토요일이라면 이 공장에서 올해 4월 한 달 동안 만든 TV는 모두 몇 대인가요?</p>",
    "answer": "15120대",
    "solution": "<ol><li>4월은 30일까지 있고, 1일이 토요일이므로 토요일은 1, 8, 15, 22, 29일, 일요일은 2, 9, 16, 23, 30일입니다.</li><li>쉬는 날이 10일이므로 일한 날은 30−10=20(일)입니다.</li><li>하루에 만드는 TV는 42×18=756(대)이므로 모두 756×20=15120(대)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 공장에서 하루에 기계 한 대로 26대의 TV를 만들 수 있다고 한다. 이 공장에는 35대의 기계가 있고, 토요일과 일요일에는 일하지 않는다고 한다. 올해 7월 1일이 월요일이라면 이 공장에서 올해 7월 한 달 동안 만든 TV는 모두 몇 대인가요?</p>",
    "answer": "20930대",
    "solution": "<ol><li>7월은 31일까지 있고, 1일이 월요일이므로 토요일은 6, 13, 20, 27일, 일요일은 7, 14, 21, 28일입니다.</li><li>쉬는 날이 8일이므로 일한 날은 31−8=23(일)입니다.</li><li>하루에 만드는 TV는 26×35=910(대)이므로 모두 910×23=20930(대)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e2-example-2-1": {
  "key": "silryeok41U3E2Example21",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 계산을 하세요.</p><ol class=\"source-subquestions\"><li>53×25+53×75</li><li>278×34−78×34</li><li>199999×33333</li><li>999×222+333×334</li><li>488×25</li><li>5×7×25×3×16</li></ol>",
    "answer": "(1) 5300 / (2) 6800 / (3) 6666566667 / (4) 333000 / (5) 12200 / (6) 42000",
    "solution": "<ol><li>(1) 53×(25+75)=53×100=5300입니다.</li><li>(2) (278−78)×34=200×34=6800입니다.</li><li>(3) 199999=200000−1이므로 200000×33333−33333=6666600000−33333=6666566667입니다.</li><li>(4) 999×222=333×666이므로 333×666+333×334=333×(666+334)=333×1000=333000입니다.</li><li>(5) 488=122×4이므로 122×(4×25)=122×100=12200입니다.</li><li>(6) 25×16=400을 먼저 곱하면 5×7×25×3×16=400×5×7×3=400×105=42000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 계산을 하세요.</p><ol class=\"source-subquestions\"><li>67×38+67×62</li><li>435×26−235×26</li><li>299999×22222</li><li>888×333+444×334</li><li>364×25</li><li>5×3×25×9×16</li></ol>",
    "answer": "(1) 6700 / (2) 5200 / (3) 6666577778 / (4) 444000 / (5) 9100 / (6) 54000",
    "solution": "<ol><li>(1) 67×(38+62)=67×100=6700입니다.</li><li>(2) (435−235)×26=200×26=5200입니다.</li><li>(3) 299999=300000−1이므로 300000×22222−22222=6666600000−22222=6666577778입니다.</li><li>(4) 888×333=444×666이므로 444×666+444×334=444×(666+334)=444×1000=444000입니다.</li><li>(5) 364=91×4이므로 91×(4×25)=91×100=9100입니다.</li><li>(6) 25×16=400을 먼저 곱하면 5×3×25×9×16=400×5×3×9=400×135=54000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 계산을 하세요.</p><ol class=\"source-subquestions\"><li>84×46+84×54</li><li>367×45−167×45</li><li>399999×11111</li><li>666×111+222×667</li><li>528×25</li><li>5×11×25×2×16</li></ol>",
    "answer": "(1) 8400 / (2) 9000 / (3) 4444388889 / (4) 222000 / (5) 13200 / (6) 44000",
    "solution": "<ol><li>(1) 84×(46+54)=84×100=8400입니다.</li><li>(2) (367−167)×45=200×45=9000입니다.</li><li>(3) 399999=400000−1이므로 400000×11111−11111=4444400000−11111=4444388889입니다.</li><li>(4) 666×111=222×333이므로 222×333+222×667=222×(333+667)=222×1000=222000입니다.</li><li>(5) 528=132×4이므로 132×(4×25)=132×100=13200입니다.</li><li>(6) 25×16=400을 먼저 곱하면 5×11×25×2×16=400×5×11×2=400×110=44000입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e2-example-2-2": {
  "key": "silryeok41U3E2Example22",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>아래의 식의 계산 결과에서 일의 자리 수는 얼마인가요?</p><p style=\"text-align:center\">7×7×…×7×7(7이 125개) + 3×3×…×3×3(3이 83개)</p>",
    "answer": "4",
    "solution": "<ol><li>7을 거듭 곱하면 일의 자리 수는 7, 9, 3, 1이 이 순서로 되풀이됩니다. 125÷4=31…1이므로 7이 125개인 곱의 일의 자리 수는 7입니다.</li><li>3을 거듭 곱하면 일의 자리 수는 3, 9, 7, 1이 이 순서로 되풀이됩니다. 83÷4=20…3이므로 3이 83개인 곱의 일의 자리 수는 7입니다.</li><li>7+7=14이므로 계산 결과의 일의 자리 수는 4입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 식의 계산 결과에서 일의 자리 수는 얼마인가요?</p><p style=\"text-align:center\">8×8×…×8×8(8이 98개) + 7×7×…×7×7(7이 61개)</p>",
    "answer": "1",
    "solution": "<ol><li>8을 거듭 곱하면 일의 자리 수는 8, 4, 2, 6이 이 순서로 되풀이됩니다. 98÷4=24…2이므로 8이 98개인 곱의 일의 자리 수는 4입니다.</li><li>7을 거듭 곱하면 일의 자리 수는 7, 9, 3, 1이 이 순서로 되풀이됩니다. 61÷4=15…1이므로 7이 61개인 곱의 일의 자리 수는 7입니다.</li><li>4+7=11이므로 계산 결과의 일의 자리 수는 1입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 식의 계산 결과에서 일의 자리 수는 얼마인가요?</p><p style=\"text-align:center\">2×2×…×2×2(2가 107개) + 7×7×…×7×7(7이 90개)</p>",
    "answer": "7",
    "solution": "<ol><li>2를 거듭 곱하면 일의 자리 수는 2, 4, 8, 6이 이 순서로 되풀이됩니다. 107÷4=26…3이므로 2가 107개인 곱의 일의 자리 수는 8입니다.</li><li>7을 거듭 곱하면 일의 자리 수는 7, 9, 3, 1이 이 순서로 되풀이됩니다. 90÷4=22…2이므로 7이 90개인 곱의 일의 자리 수는 9입니다.</li><li>8+9=17이므로 계산 결과의 일의 자리 수는 7입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e2-example-2-3": {
  "key": "silryeok41U3E2Example23",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 □ 안에 &lt;, =, &gt;를 넣으세요.</p><svg viewBox=\"0 0 303 70\" style=\"width:303px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"2를 300번 곱한 수와 3을 200번 곱한 수 사이의 빈칸\"><text x=\"10.0\" y=\"58\" textLength=\"119.3\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">2×2×2×…×2</text><path d=\"M11.0 41 Q11.0 34 18.0 34 L62.7 34 Q69.7 34 69.7 28 Q69.7 34 76.7 34 L121.3 34 Q128.3 34 128.3 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"69.7\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">300번</text><rect x=\"141.3\" y=\"41\" width=\"20\" height=\"21\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"173.3\" y=\"58\" textLength=\"119.3\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">3×3×3×…×3</text><path d=\"M174.3 41 Q174.3 34 181.3 34 L226.0 34 Q233.0 34 233.0 28 Q233.0 34 240.0 34 L284.6 34 Q291.6 34 291.6 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"233.0\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">200번</text></svg>",
    "answer": "&lt;",
    "solution": "<ol><li>2를 3번씩 묶으면 2×2×2=8이므로, 2를 300번 곱한 수는 8을 100번 곱한 수입니다.</li><li>3을 2번씩 묶으면 3×3=9이므로, 3을 200번 곱한 수는 9를 100번 곱한 수입니다.</li><li>8&lt;9이므로 같은 횟수(100번)만큼 곱한 결과도 왼쪽이 더 작습니다. □ 안에는 &lt;를 넣습니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 □ 안에 &lt;, =, &gt;를 넣으세요.</p><svg viewBox=\"0 0 303 70\" style=\"width:303px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"3을 300번 곱한 수와 2를 400번 곱한 수 사이의 빈칸\"><text x=\"10.0\" y=\"58\" textLength=\"119.3\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">3×3×3×…×3</text><path d=\"M11.0 41 Q11.0 34 18.0 34 L62.7 34 Q69.7 34 69.7 28 Q69.7 34 76.7 34 L121.3 34 Q128.3 34 128.3 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"69.7\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">300번</text><rect x=\"141.3\" y=\"41\" width=\"20\" height=\"21\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"173.3\" y=\"58\" textLength=\"119.3\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">2×2×2×…×2</text><path d=\"M174.3 41 Q174.3 34 181.3 34 L226.0 34 Q233.0 34 233.0 28 Q233.0 34 240.0 34 L284.6 34 Q291.6 34 291.6 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"233.0\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">400번</text></svg>",
    "answer": "&gt;",
    "solution": "<ol><li>3을 3번씩 묶으면 3×3×3=27이므로, 3을 300번 곱한 수는 27을 100번 곱한 수입니다.</li><li>2를 4번씩 묶으면 2×2×2×2=16이므로, 2를 400번 곱한 수는 16을 100번 곱한 수입니다.</li><li>27&gt;16이므로 같은 횟수(100번)만큼 곱한 결과도 왼쪽이 더 큽니다. □ 안에는 &gt;를 넣습니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 □ 안에 &lt;, =, &gt;를 넣으세요.</p><svg viewBox=\"0 0 348 70\" style=\"width:348px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"11을 200번 곱한 수와 5를 300번 곱한 수 사이의 빈칸\"><text x=\"10.0\" y=\"58\" textLength=\"164.9\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">11×11×11×…×11</text><path d=\"M11.0 41 Q11.0 34 18.0 34 L85.5 34 Q92.5 34 92.5 28 Q92.5 34 99.5 34 L166.9 34 Q173.9 34 173.9 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"92.5\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">200번</text><rect x=\"186.9\" y=\"41\" width=\"20\" height=\"21\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"218.9\" y=\"58\" textLength=\"119.3\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">5×5×5×…×5</text><path d=\"M219.9 41 Q219.9 34 226.9 34 L271.6 34 Q278.6 34 278.6 28 Q278.6 34 285.6 34 L330.2 34 Q337.2 34 337.2 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"278.6\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">300번</text></svg>",
    "answer": "&lt;",
    "solution": "<ol><li>11을 2번씩 묶으면 11×11=121이므로, 11을 200번 곱한 수는 121을 100번 곱한 수입니다.</li><li>5를 3번씩 묶으면 5×5×5=125이므로, 5를 300번 곱한 수는 125를 100번 곱한 수입니다.</li><li>121&lt;125이므로 같은 횟수(100번)만큼 곱한 결과도 왼쪽이 더 작습니다. □ 안에는 &lt;를 넣습니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e2-mission-3": {
  "key": "silryeok41U3E2Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>아래의 식의 계산 결과에서 일의 자리 수는 얼마인가요?</p><svg viewBox=\"0 0 309 70\" style=\"width:309px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"22를 222번 곱한 수와 17을 177번 곱한 수의 합\"><text x=\"10.0\" y=\"58\" textLength=\"128.4\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">22×22×…×22</text><path d=\"M11.0 41 Q11.0 34 18.0 34 L67.2 34 Q74.2 34 74.2 28 Q74.2 34 81.2 34 L130.4 34 Q137.4 34 137.4 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"74.2\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">222번</text><text x=\"154.4\" y=\"58\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:19px;fill:#222\">+</text><text x=\"170.4\" y=\"58\" textLength=\"128.4\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">17×17×…×17</text><path d=\"M171.4 41 Q171.4 34 178.4 34 L227.7 34 Q234.7 34 234.7 28 Q234.7 34 241.7 34 L290.9 34 Q297.9 34 297.9 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"234.7\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">177번</text></svg>",
    "answer": "1",
    "solution": "<ol><li>곱의 일의 자리 수는 일의 자리 수끼리의 곱으로만 정해집니다.</li><li>22를 거듭 곱하면 일의 자리 수는 2, 4, 8, 6이 되풀이됩니다. 222÷4=55…2이므로 일의 자리 수는 4입니다.</li><li>17을 거듭 곱하면 일의 자리 수는 7, 9, 3, 1이 되풀이됩니다. 177÷4=44…1이므로 일의 자리 수는 7입니다.</li><li>4+7=11이므로 일의 자리 수는 1입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 식의 계산 결과에서 일의 자리 수는 얼마인가요?</p><svg viewBox=\"0 0 309 70\" style=\"width:309px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"13을 132번 곱한 수와 28을 127번 곱한 수의 합\"><text x=\"10.0\" y=\"58\" textLength=\"128.4\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">13×13×…×13</text><path d=\"M11.0 41 Q11.0 34 18.0 34 L67.2 34 Q74.2 34 74.2 28 Q74.2 34 81.2 34 L130.4 34 Q137.4 34 137.4 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"74.2\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">132번</text><text x=\"154.4\" y=\"58\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:19px;fill:#222\">+</text><text x=\"170.4\" y=\"58\" textLength=\"128.4\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">28×28×…×28</text><path d=\"M171.4 41 Q171.4 34 178.4 34 L227.7 34 Q234.7 34 234.7 28 Q234.7 34 241.7 34 L290.9 34 Q297.9 34 297.9 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"234.7\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">127번</text></svg>",
    "answer": "3",
    "solution": "<ol><li>곱의 일의 자리 수는 일의 자리 수끼리의 곱으로만 정해집니다.</li><li>13을 거듭 곱하면 일의 자리 수는 3, 9, 7, 1이 되풀이됩니다. 132÷4=33…0이므로 일의 자리 수는 1입니다.</li><li>28을 거듭 곱하면 일의 자리 수는 8, 4, 2, 6이 되풀이됩니다. 127÷4=31…3이므로 일의 자리 수는 2입니다.</li><li>1+2=3이므로 일의 자리 수는 3입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 식의 계산 결과에서 일의 자리 수는 얼마인가요?</p><svg viewBox=\"0 0 309 70\" style=\"width:309px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"12를 123번 곱한 수와 27을 272번 곱한 수의 합\"><text x=\"10.0\" y=\"58\" textLength=\"128.4\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">12×12×…×12</text><path d=\"M11.0 41 Q11.0 34 18.0 34 L67.2 34 Q74.2 34 74.2 28 Q74.2 34 81.2 34 L130.4 34 Q137.4 34 137.4 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"74.2\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">123번</text><text x=\"154.4\" y=\"58\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:19px;fill:#222\">+</text><text x=\"170.4\" y=\"58\" textLength=\"128.4\" lengthAdjust=\"spacingAndGlyphs\" style=\"font-family:inherit;font-size:19px;fill:#222\">27×27×…×27</text><path d=\"M171.4 41 Q171.4 34 178.4 34 L227.7 34 Q234.7 34 234.7 28 Q234.7 34 241.7 34 L290.9 34 Q297.9 34 297.9 41\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"234.7\" y=\"24\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">272번</text></svg>",
    "answer": "9",
    "solution": "<ol><li>곱의 일의 자리 수는 일의 자리 수끼리의 곱으로만 정해집니다.</li><li>12를 거듭 곱하면 일의 자리 수는 2, 4, 8, 6이 되풀이됩니다. 123÷4=30…3이므로 일의 자리 수는 8입니다.</li><li>27을 거듭 곱하면 일의 자리 수는 7, 9, 3, 1이 되풀이됩니다. 272÷4=68…0이므로 일의 자리 수는 1입니다.</li><li>8+1=9이므로 일의 자리 수는 9입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e2-mission-6": {
  "key": "silryeok41U3E2Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>각 자리 수의 합이 19이고 천의 자리 수를 제외한 각 자리 수의 곱이 24인 네 자리 자연수 중에서 가장 큰 것을 구하세요.</p>",
    "answer": "9622",
    "solution": "<ol><li>가장 큰 수를 만들려면 천의 자리에 가장 큰 수 9를 놓습니다.</li><li>그러면 나머지 세 자리 수의 합은 19−9=10이고, 곱은 24입니다.</li><li>곱이 24인 세 수 중 합이 10인 것은 6, 2, 2입니다. 큰 수부터 차례로 놓으면 9622입니다.</li></ol>"
   },
   {
    "prompt": "<p>각 자리 수의 합이 20이고 천의 자리 수를 제외한 각 자리 수의 곱이 36인 네 자리 자연수 중에서 가장 큰 것을 구하세요.</p>",
    "answer": "9632",
    "solution": "<ol><li>가장 큰 수를 만들려면 천의 자리에 가장 큰 수 9를 놓습니다.</li><li>그러면 나머지 세 자리 수의 합은 20−9=11이고, 곱은 36입니다.</li><li>곱이 36인 세 수 중 합이 11인 것은 6, 3, 2입니다. 큰 수부터 차례로 놓으면 9632입니다.</li></ol>"
   },
   {
    "prompt": "<p>각 자리 수의 합이 18이고 천의 자리 수를 제외한 각 자리 수의 곱이 20인 네 자리 자연수 중에서 가장 큰 것을 구하세요.</p>",
    "answer": "9522",
    "solution": "<ol><li>가장 큰 수를 만들려면 천의 자리에 가장 큰 수 9를 놓습니다.</li><li>그러면 나머지 세 자리 수의 합은 18−9=9이고, 곱은 20입니다.</li><li>곱이 20인 세 수 중 합이 9인 것은 5, 2, 2입니다. 큰 수부터 차례로 놓으면 9522입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e3-example-3-1": {
  "key": "silryeok41U3E3Example31",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>기쁨이네 아파트 계단은 한 층에 16개씩이다. 기쁨이가 아파트 1층부터 계단으로 집까지 올라갔다가 다시 1층으로 내려오는 데 계단은 모두 192개이다. 기쁨이네 집은 몇 층에 있을까요?</p>",
    "answer": "7층",
    "solution": "<ol><li>올라간 계단과 내려온 계단의 수는 같으므로 올라간 계단은 192÷2=96(개)입니다.</li><li>96÷16=6이므로 1층에서 6개 층만큼 올라갔습니다.</li><li>기쁨이네 집은 1+6=7(층)입니다.</li></ol>"
   },
   {
    "prompt": "<p>기쁨이네 아파트 계단은 한 층에 18개씩이다. 기쁨이가 아파트 1층부터 계단으로 집까지 올라갔다가 다시 1층으로 내려오는 데 계단은 모두 324개이다. 기쁨이네 집은 몇 층에 있을까요?</p>",
    "answer": "10층",
    "solution": "<ol><li>올라간 계단과 내려온 계단의 수는 같으므로 올라간 계단은 324÷2=162(개)입니다.</li><li>162÷18=9이므로 1층에서 9개 층만큼 올라갔습니다.</li><li>기쁨이네 집은 1+9=10(층)입니다.</li></ol>"
   },
   {
    "prompt": "<p>기쁨이네 아파트 계단은 한 층에 14개씩이다. 기쁨이가 아파트 1층부터 계단으로 집까지 올라갔다가 다시 1층으로 내려오는 데 계단은 모두 308개이다. 기쁨이네 집은 몇 층에 있을까요?</p>",
    "answer": "12층",
    "solution": "<ol><li>올라간 계단과 내려온 계단의 수는 같으므로 올라간 계단은 308÷2=154(개)입니다.</li><li>154÷14=11이므로 1층에서 11개 층만큼 올라갔습니다.</li><li>기쁨이네 집은 1+11=12(층)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e3-example-3-2": {
  "key": "silryeok41U3E3Example32",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>길이가 897m인 도로 양쪽에 처음부터 끝까지 같은 간격으로 140그루의 나무를 심으려고 한다. 나무는 몇 m 간격으로 심어야 하나요?</p>",
    "answer": "13m",
    "solution": "<ol><li>한쪽에 심는 나무는 140÷2=70(그루)입니다.</li><li>처음부터 끝까지 심으므로 한쪽의 간격 수는 70−1=69(군데)입니다.</li><li>간격은 897÷69=13(m)입니다.</li></ol>"
   },
   {
    "prompt": "<p>길이가 770m인 도로 양쪽에 처음부터 끝까지 같은 간격으로 112그루의 나무를 심으려고 한다. 나무는 몇 m 간격으로 심어야 하나요?</p>",
    "answer": "14m",
    "solution": "<ol><li>한쪽에 심는 나무는 112÷2=56(그루)입니다.</li><li>처음부터 끝까지 심으므로 한쪽의 간격 수는 56−1=55(군데)입니다.</li><li>간격은 770÷55=14(m)입니다.</li></ol>"
   },
   {
    "prompt": "<p>길이가 799m인 도로 양쪽에 처음부터 끝까지 같은 간격으로 96그루의 나무를 심으려고 한다. 나무는 몇 m 간격으로 심어야 하나요?</p>",
    "answer": "17m",
    "solution": "<ol><li>한쪽에 심는 나무는 96÷2=48(그루)입니다.</li><li>처음부터 끝까지 심으므로 한쪽의 간격 수는 48−1=47(군데)입니다.</li><li>간격은 799÷47=17(m)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e3-mission-2": {
  "key": "silryeok41U3E3Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>길이가 460m인 도로의 양쪽에 처음부터 끝까지 나무를 심으려고 한다. 23m 간격으로 나무를 심는다면 나무는 모두 몇 그루가 필요한가요?</p>",
    "answer": "42그루",
    "solution": "<ol><li>한쪽의 간격 수는 460÷23=20(군데)입니다.</li><li>처음부터 끝까지 심으므로 한쪽에 심는 나무는 20+1=21(그루)입니다.</li><li>양쪽에 심으므로 21×2=42(그루)가 필요합니다.</li></ol>"
   },
   {
    "prompt": "<p>길이가 504m인 도로의 양쪽에 처음부터 끝까지 나무를 심으려고 한다. 24m 간격으로 나무를 심는다면 나무는 모두 몇 그루가 필요한가요?</p>",
    "answer": "44그루",
    "solution": "<ol><li>한쪽의 간격 수는 504÷24=21(군데)입니다.</li><li>처음부터 끝까지 심으므로 한쪽에 심는 나무는 21+1=22(그루)입니다.</li><li>양쪽에 심으므로 22×2=44(그루)가 필요합니다.</li></ol>"
   },
   {
    "prompt": "<p>길이가 612m인 도로의 양쪽에 처음부터 끝까지 나무를 심으려고 한다. 36m 간격으로 나무를 심는다면 나무는 모두 몇 그루가 필요한가요?</p>",
    "answer": "36그루",
    "solution": "<ol><li>한쪽의 간격 수는 612÷36=17(군데)입니다.</li><li>처음부터 끝까지 심으므로 한쪽에 심는 나무는 17+1=18(그루)입니다.</li><li>양쪽에 심으므로 18×2=36(그루)가 필요합니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e3-mission-3": {
  "key": "silryeok41U3E3Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>원영이는 전체가 756쪽인 동화책을 3주일 동안에 모두 읽으려고 한다. 매일 똑같은 쪽수를 읽으려 할 때, 원영이가 셋째 날에는 몇 쪽부터 몇 쪽까지 읽어야 하나요?</p>",
    "answer": "73쪽부터 108쪽까지",
    "solution": "<ol><li>3주일은 3×7=21(일)입니다.</li><li>하루에 756÷21=36(쪽)씩 읽습니다.</li><li>둘째 날까지 36×2=72(쪽)을 읽으므로 셋째 날에는 73쪽부터 36×3=108(쪽)까지 읽습니다.</li></ol>"
   },
   {
    "prompt": "<p>원영이는 전체가 868쪽인 동화책을 4주일 동안에 모두 읽으려고 한다. 매일 똑같은 쪽수를 읽으려 할 때, 원영이가 셋째 날에는 몇 쪽부터 몇 쪽까지 읽어야 하나요?</p>",
    "answer": "63쪽부터 93쪽까지",
    "solution": "<ol><li>4주일은 4×7=28(일)입니다.</li><li>하루에 868÷28=31(쪽)씩 읽습니다.</li><li>둘째 날까지 31×2=62(쪽)을 읽으므로 셋째 날에는 63쪽부터 31×3=93(쪽)까지 읽습니다.</li></ol>"
   },
   {
    "prompt": "<p>원영이는 전체가 630쪽인 동화책을 2주일 동안에 모두 읽으려고 한다. 매일 똑같은 쪽수를 읽으려 할 때, 원영이가 셋째 날에는 몇 쪽부터 몇 쪽까지 읽어야 하나요?</p>",
    "answer": "91쪽부터 135쪽까지",
    "solution": "<ol><li>2주일은 2×7=14(일)입니다.</li><li>하루에 630÷14=45(쪽)씩 읽습니다.</li><li>둘째 날까지 45×2=90(쪽)을 읽으므로 셋째 날에는 91쪽부터 45×3=135(쪽)까지 읽습니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e3-mission-5": {
  "key": "silryeok41U3E3Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>귤이 45개씩 들어있는 상자와 32개씩 들어있는 바구니가 있다. 상자와 바구니는 모두 25개이고 상자와 바구니에 들어있는 귤은 878개다. 바구니는 몇 개인가요?</p>",
    "answer": "19개",
    "solution": "<ol><li>25개가 모두 상자라면 귤은 45×25=1125(개)입니다.</li><li>실제 귤은 878개이므로 1125−878=247(개)가 모자랍니다.</li><li>상자 하나를 바구니로 바꿀 때마다 귤이 45−32=13(개)씩 줄어드므로 바구니는 247÷13=19(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>귤이 38개씩 들어있는 상자와 24개씩 들어있는 바구니가 있다. 상자와 바구니는 모두 30개이고 상자와 바구니에 들어있는 귤은 916개다. 바구니는 몇 개인가요?</p>",
    "answer": "16개",
    "solution": "<ol><li>30개가 모두 상자라면 귤은 38×30=1140(개)입니다.</li><li>실제 귤은 916개이므로 1140−916=224(개)가 모자랍니다.</li><li>상자 하나를 바구니로 바꿀 때마다 귤이 38−24=14(개)씩 줄어드므로 바구니는 224÷14=16(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>귤이 52개씩 들어있는 상자와 35개씩 들어있는 바구니가 있다. 상자와 바구니는 모두 28개이고 상자와 바구니에 들어있는 귤은 1269개다. 바구니는 몇 개인가요?</p>",
    "answer": "11개",
    "solution": "<ol><li>28개가 모두 상자라면 귤은 52×28=1456(개)입니다.</li><li>실제 귤은 1269개이므로 1456−1269=187(개)가 모자랍니다.</li><li>상자 하나를 바구니로 바꿀 때마다 귤이 52−35=17(개)씩 줄어드므로 바구니는 187÷17=11(개)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e4-example-4-1": {
  "key": "silryeok41U3E4Example41",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>48을 어떤 수로 나누고 26을 곱해야 할 것을 잘못하여 48에 어떤 수를 곱하고 26으로 나누었더니 몫이 22이고 나머지가 4였다. 바르게 계산한 값을 구하세요.</p>",
    "answer": "104",
    "solution": "<ol><li>잘못 계산한 식은 (48×어떤 수)÷26=22…4입니다.</li><li>48×어떤 수=26×22+4=576이므로 어떤 수는 576÷48=12입니다.</li><li>바르게 계산하면 48÷12×26=4×26=104입니다.</li></ol>"
   },
   {
    "prompt": "<p>60을 어떤 수로 나누고 34를 곱해야 할 것을 잘못하여 60에 어떤 수를 곱하고 34로 나누었더니 몫이 26이고 나머지가 16이었다. 바르게 계산한 값을 구하세요.</p>",
    "answer": "136",
    "solution": "<ol><li>잘못 계산한 식은 (60×어떤 수)÷34=26…16입니다.</li><li>60×어떤 수=34×26+16=900이므로 어떤 수는 900÷60=15입니다.</li><li>바르게 계산하면 60÷15×34=4×34=136입니다.</li></ol>"
   },
   {
    "prompt": "<p>72를 어떤 수로 나누고 28을 곱해야 할 것을 잘못하여 72에 어떤 수를 곱하고 28로 나누었더니 몫이 46이고 나머지가 8이었다. 바르게 계산한 값을 구하세요.</p>",
    "answer": "112",
    "solution": "<ol><li>잘못 계산한 식은 (72×어떤 수)÷28=46…8입니다.</li><li>72×어떤 수=28×46+8=1296이므로 어떤 수는 1296÷72=18입니다.</li><li>바르게 계산하면 72÷18×28=4×28=112입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e4-example-4-3": {
  "key": "silryeok41U3E4Example43",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>연속하는 두 자연수의 곱을 78로 나누었더니 몫이 26이고 나머지가 42였다. 연속하는 두 자연수를 각각 구하세요.</p>",
    "answer": "45, 46",
    "solution": "<ol><li>두 자연수의 곱은 78×26+42=2070입니다.</li><li>같은 수를 두 번 곱해 2070에 가까운 수를 찾으면 45×45=2025입니다.</li><li>45×46=2070이므로 연속하는 두 자연수는 45, 46입니다.</li></ol>"
   },
   {
    "prompt": "<p>연속하는 두 자연수의 곱을 64로 나누었더니 몫이 21이고 나머지가 62였다. 연속하는 두 자연수를 각각 구하세요.</p>",
    "answer": "37, 38",
    "solution": "<ol><li>두 자연수의 곱은 64×21+62=1406입니다.</li><li>같은 수를 두 번 곱해 1406에 가까운 수를 찾으면 37×37=1369입니다.</li><li>37×38=1406이므로 연속하는 두 자연수는 37, 38입니다.</li></ol>"
   },
   {
    "prompt": "<p>연속하는 두 자연수의 곱을 85로 나누었더니 몫이 32이고 나머지가 36이었다. 연속하는 두 자연수를 각각 구하세요.</p>",
    "answer": "52, 53",
    "solution": "<ol><li>두 자연수의 곱은 85×32+36=2756입니다.</li><li>같은 수를 두 번 곱해 2756에 가까운 수를 찾으면 52×52=2704입니다.</li><li>52×53=2756이므로 연속하는 두 자연수는 52, 53입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e4-mission-2": {
  "key": "silryeok41U3E4Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 수에 25를 곱해야 할 것을 잘못하여 나누었더니 몫이 9이고 나머지가 12였다. 바르게 계산한 값을 구하세요.</p>",
    "answer": "5925",
    "solution": "<ol><li>어떤 수÷25=9…12이므로 어떤 수는 25×9+12=237입니다.</li><li>바르게 계산하면 237×25=5925입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에 32를 곱해야 할 것을 잘못하여 나누었더니 몫이 14이고 나머지가 27이었다. 바르게 계산한 값을 구하세요.</p>",
    "answer": "15200",
    "solution": "<ol><li>어떤 수÷32=14…27이므로 어떤 수는 32×14+27=475입니다.</li><li>바르게 계산하면 475×32=15200입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에 18을 곱해야 할 것을 잘못하여 나누었더니 몫이 23이고 나머지가 11이었다. 바르게 계산한 값을 구하세요.</p>",
    "answer": "7650",
    "solution": "<ol><li>어떤 수÷18=23…11이므로 어떤 수는 18×23+11=425입니다.</li><li>바르게 계산하면 425×18=7650입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e4-mission-5": {
  "key": "silryeok41U3E4Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>연속된 두 짝수의 곱을 53으로 나눈 몫이 25, 나머지가 43이다. 연속된 두 짝수를 구하세요.</p>",
    "answer": "36, 38",
    "solution": "<ol><li>두 짝수의 곱은 53×25+43=1368입니다.</li><li>같은 수를 두 번 곱해 1368에 가까운 수를 찾으면 37×37=1369이므로 두 짝수는 37의 바로 앞뒤 짝수입니다.</li><li>36×38=1368이므로 연속된 두 짝수는 36, 38입니다.</li></ol>"
   },
   {
    "prompt": "<p>연속된 두 짝수의 곱을 61로 나눈 몫이 30, 나머지가 18이다. 연속된 두 짝수를 구하세요.</p>",
    "answer": "42, 44",
    "solution": "<ol><li>두 짝수의 곱은 61×30+18=1848입니다.</li><li>같은 수를 두 번 곱해 1848에 가까운 수를 찾으면 43×43=1849이므로 두 짝수는 43의 바로 앞뒤 짝수입니다.</li><li>42×44=1848이므로 연속된 두 짝수는 42, 44입니다.</li></ol>"
   },
   {
    "prompt": "<p>연속된 두 짝수의 곱을 47로 나눈 몫이 17, 나머지가 41이다. 연속된 두 짝수를 구하세요.</p>",
    "answer": "28, 30",
    "solution": "<ol><li>두 짝수의 곱은 47×17+41=840입니다.</li><li>같은 수를 두 번 곱해 840에 가까운 수를 찾으면 29×29=841이므로 두 짝수는 29의 바로 앞뒤 짝수입니다.</li><li>28×30=840이므로 연속된 두 짝수는 28, 30입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e5-example-5-2": {
  "key": "silryeok41U3E5Example52",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>24로 나누었을 때 몫과 나머지의 합이 가장 큰 세 자리 자연수를 구하세요.</p>",
    "answer": "983",
    "solution": "<ol><li>999÷24=41…15이므로 세 자리 수를 24로 나눈 몫은 41보다 클 수 없고, 나머지는 23보다 클 수 없습니다.</li><li>몫이 41이면 나머지는 15까지만 될 수 있어 몫과 나머지의 합은 많아야 56입니다.</li><li>몫이 40이고 나머지가 가장 큰 23이면 합은 40+23=63으로 더 큽니다. 몫을 더 줄이면 합이 작아지므로 구하는 수는 24×40+23=983입니다.</li></ol>"
   },
   {
    "prompt": "<p>37로 나누었을 때 몫과 나머지의 합이 가장 큰 세 자리 자연수를 구하세요.</p>",
    "answer": "998",
    "solution": "<ol><li>999÷37=27…0이므로 세 자리 수를 37로 나눈 몫은 27보다 클 수 없고, 나머지는 36보다 클 수 없습니다.</li><li>몫이 27이면 나머지는 0까지만 될 수 있어 몫과 나머지의 합은 많아야 27입니다.</li><li>몫이 26이고 나머지가 가장 큰 36이면 합은 26+36=62로 더 큽니다. 몫을 더 줄이면 합이 작아지므로 구하는 수는 37×26+36=998입니다.</li></ol>"
   },
   {
    "prompt": "<p>19로 나누었을 때 몫과 나머지의 합이 가장 큰 세 자리 자연수를 구하세요.</p>",
    "answer": "987",
    "solution": "<ol><li>999÷19=52…11이므로 세 자리 수를 19로 나눈 몫은 52보다 클 수 없고, 나머지는 18보다 클 수 없습니다.</li><li>몫이 52이면 나머지는 11까지만 될 수 있어 몫과 나머지의 합은 많아야 63입니다.</li><li>몫이 51이고 나머지가 가장 큰 18이면 합은 51+18=69로 더 큽니다. 몫을 더 줄이면 합이 작아지므로 구하는 수는 19×51+18=987입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e5-mission-3": {
  "key": "silryeok41U3E5Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>세 자리의 자연수 중에서 28로 나누었을 때 몫과 나머지가 같은 수 중에서 가장 큰 수와 가장 작은 수의 합을 구하세요.</p>",
    "answer": "899",
    "solution": "<ol><li>몫과 나머지가 모두 □이면 수는 28×□+□=29×□입니다. 나머지는 28보다 작아야 하므로 □는 27까지입니다.</li><li>세 자리 수가 되는 가장 작은 □는 4이므로 가장 작은 수는 29×4=116이고, 가장 큰 수는 29×27=783입니다.</li><li>두 수의 합은 116+783=899입니다.</li></ol>"
   },
   {
    "prompt": "<p>세 자리의 자연수 중에서 31로 나누었을 때 몫과 나머지가 같은 수 중에서 가장 큰 수와 가장 작은 수의 합을 구하세요.</p>",
    "answer": "1088",
    "solution": "<ol><li>몫과 나머지가 모두 □이면 수는 31×□+□=32×□입니다. 나머지는 31보다 작아야 하므로 □는 30까지입니다.</li><li>세 자리 수가 되는 가장 작은 □는 4이므로 가장 작은 수는 32×4=128이고, 가장 큰 수는 32×30=960입니다.</li><li>두 수의 합은 128+960=1088입니다.</li></ol>"
   },
   {
    "prompt": "<p>세 자리의 자연수 중에서 23으로 나누었을 때 몫과 나머지가 같은 수 중에서 가장 큰 수와 가장 작은 수의 합을 구하세요.</p>",
    "answer": "648",
    "solution": "<ol><li>몫과 나머지가 모두 □이면 수는 23×□+□=24×□입니다. 나머지는 23보다 작아야 하므로 □는 22까지입니다.</li><li>세 자리 수가 되는 가장 작은 □는 5이므로 가장 작은 수는 24×5=120이고, 가장 큰 수는 24×22=528입니다.</li><li>두 수의 합은 120+528=648입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e5-mission-4": {
  "key": "silryeok41U3E5Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 식에서 ㉮가 될 수 있는 가장 작은 세 자리 자연수를 구하세요.</p><div class=\"equation\">㉮÷㉯=18…23</div>",
    "answer": "455",
    "solution": "<ol><li>나머지 23은 나누는 수 ㉯보다 작아야 하므로 ㉯는 24 이상입니다.</li><li>㉮=18×㉯+23이므로 ㉯가 가장 작을 때 ㉮도 가장 작습니다.</li><li>㉮=18×24+23=455이고 세 자리 수이므로 답은 455입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 식에서 ㉮가 될 수 있는 가장 작은 세 자리 자연수를 구하세요.</p><div class=\"equation\">㉮÷㉯=12…37</div>",
    "answer": "493",
    "solution": "<ol><li>나머지 37은 나누는 수 ㉯보다 작아야 하므로 ㉯는 38 이상입니다.</li><li>㉮=12×㉯+37이므로 ㉯가 가장 작을 때 ㉮도 가장 작습니다.</li><li>㉮=12×38+37=493이고 세 자리 수이므로 답은 493입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 식에서 ㉮가 될 수 있는 가장 작은 세 자리 자연수를 구하세요.</p><div class=\"equation\">㉮÷㉯=7…16</div>",
    "answer": "135",
    "solution": "<ol><li>나머지 16은 나누는 수 ㉯보다 작아야 하므로 ㉯는 17 이상입니다.</li><li>㉮=7×㉯+16이므로 ㉯가 가장 작을 때 ㉮도 가장 작습니다.</li><li>㉮=7×17+16=135이고 세 자리 수이므로 답은 135입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e5-mission-5": {
  "key": "silryeok41U3E5Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>13으로 나눌 때, 나머지가 몫보다 1이 큰 세 자리 자연수는 모두 몇 개인가요?</p>",
    "answer": "4개",
    "solution": "<ol><li>몫을 □라 하면 나머지는 □+1이므로 수는 13×□+□+1=14×□+1입니다.</li><li>나머지 □+1은 13보다 작아야 하므로 □는 11까지입니다.</li><li>세 자리 수가 되려면 □는 8 이상이어야 하므로 □=8부터 11까지 4개입니다(113, 127, 141, 155).</li></ol>"
   },
   {
    "prompt": "<p>17로 나눌 때, 나머지가 몫보다 1이 큰 세 자리 자연수는 모두 몇 개인가요?</p>",
    "answer": "10개",
    "solution": "<ol><li>몫을 □라 하면 나머지는 □+1이므로 수는 17×□+□+1=18×□+1입니다.</li><li>나머지 □+1은 17보다 작아야 하므로 □는 15까지입니다.</li><li>세 자리 수가 되려면 □는 6 이상이어야 하므로 □=6부터 15까지 10개입니다(109, 127, 145, 163, 181, 199, 217, 235, 253, 271).</li></ol>"
   },
   {
    "prompt": "<p>15로 나눌 때, 나머지가 몫보다 1이 큰 세 자리 자연수는 모두 몇 개인가요?</p>",
    "answer": "7개",
    "solution": "<ol><li>몫을 □라 하면 나머지는 □+1이므로 수는 15×□+□+1=16×□+1입니다.</li><li>나머지 □+1은 15보다 작아야 하므로 □는 13까지입니다.</li><li>세 자리 수가 되려면 □는 7 이상이어야 하므로 □=7부터 13까지 7개입니다(113, 129, 145, 161, 177, 193, 209).</li></ol>"
   }
  ]
 },
 "4-1s-u3-e5-mission-6": {
  "key": "silryeok41U3E5Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>100보다 크고 300보다 작은 자연수 중에서 19로 나누었을 때 몫과 나머지의 합이 25가 되는 수는 모두 몇 개인가요?</p>",
    "answer": "9개",
    "solution": "<ol><li>몫을 □라 하면 나머지는 25−□이므로 수는 19×□+25−□=18×□+25입니다.</li><li>나머지 25−□는 19보다 작아야 하므로 □는 7 이상입니다.</li><li>100보다 크고 300보다 작으려면 □는 7부터 15까지이므로 모두 9개입니다.</li></ol>"
   },
   {
    "prompt": "<p>200보다 크고 500보다 작은 자연수 중에서 23으로 나누었을 때 몫과 나머지의 합이 30이 되는 수는 모두 몇 개인가요?</p>",
    "answer": "14개",
    "solution": "<ol><li>몫을 □라 하면 나머지는 30−□이므로 수는 23×□+30−□=22×□+30입니다.</li><li>나머지 30−□는 23보다 작아야 하므로 □는 8 이상입니다.</li><li>200보다 크고 500보다 작으려면 □는 8부터 21까지이므로 모두 14개입니다.</li></ol>"
   },
   {
    "prompt": "<p>100보다 크고 400보다 작은 자연수 중에서 17로 나누었을 때 몫과 나머지의 합이 20이 되는 수는 모두 몇 개인가요?</p>",
    "answer": "15개",
    "solution": "<ol><li>몫을 □라 하면 나머지는 20−□이므로 수는 17×□+20−□=16×□+20입니다.</li><li>나머지 20−□는 17보다 작아야 하므로 □는 4 이상입니다.</li><li>100보다 크고 400보다 작으려면 □는 6부터 20까지이므로 모두 15개입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e6-example-6-2": {
  "key": "silryeok41U3E6Example62",
  "resultContract": "multi-part",
  "answerVisualRequired": true,
  "pool": [
   {
    "prompt": "<p>□ 안에 알맞은 숫자를 찾으세요.</p><svg viewBox=\"0 0 179 214\" style=\"width:170px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"나눗셈 세로셈 빈칸\"><rect x=\"111.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"137.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"20.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"57.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><rect x=\"85.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><text x=\"148.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"96.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"122.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><text x=\"96.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"111.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"137.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"85.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><rect x=\"137.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"137.0\" y=\"177.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"83.0\" y1=\"110.0\" x2=\"161.0\" y2=\"110.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"83.0\" y1=\"174.0\" x2=\"161.0\" y2=\"174.0\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M74.0 47.0 Q82.0 62.0 74.0 77.0\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"74.0\" y1=\"47.0\" x2=\"161.0\" y2=\"47.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "847÷35=24…7 (빈칸: 몫 24, 나누는 수 35, 나누어지는 수 847, 147, 140, 나머지 7)",
    "solution": "<ol><li>나누는 수의 일의 자리가 5이고 (나누는 수)×(몫의 십의 자리)=70이므로 35×2=70입니다. 나누는 수는 35, 몫의 십의 자리는 2입니다.</li><li>나누어지는 수의 앞 두 자리 □4에서 70을 빼면 1□가 되어야 하므로 앞 두 자리는 84, 나누어지는 수는 847입니다.</li><li>84−70=14이고 7을 내려 쓰면 147입니다.</li><li>35×(몫의 일의 자리)는 십의 자리가 4이고 147보다 크지 않아야 하므로 35×4=140, 몫의 일의 자리는 4입니다.</li><li>나머지는 147−140=7입니다. 따라서 847÷35=24…7입니다.</li></ol>",
    "answerVisual": "<svg viewBox=\"0 0 179 214\" style=\"width:170px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"나눗셈 세로셈 빈칸 정답\"><rect x=\"111.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><rect x=\"137.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">4</text><rect x=\"20.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">3</text><text x=\"57.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><rect x=\"85.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">8</text><text x=\"122.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><text x=\"148.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"96.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"122.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><text x=\"96.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"111.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">4</text><rect x=\"137.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">7</text><rect x=\"85.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">1</text><text x=\"122.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><rect x=\"137.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">0</text><rect x=\"137.0\" y=\"177.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"197.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">7</text><line x1=\"83.0\" y1=\"110.0\" x2=\"161.0\" y2=\"110.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"83.0\" y1=\"174.0\" x2=\"161.0\" y2=\"174.0\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M74.0 47.0 Q82.0 62.0 74.0 77.0\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"74.0\" y1=\"47.0\" x2=\"161.0\" y2=\"47.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>"
   },
   {
    "prompt": "<p>□ 안에 알맞은 숫자를 찾으세요.</p><svg viewBox=\"0 0 179 214\" style=\"width:170px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"나눗셈 세로셈 빈칸\"><rect x=\"111.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"137.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"20.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"57.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">3</text><rect x=\"85.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">3</text><text x=\"148.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><text x=\"96.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><text x=\"122.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><text x=\"96.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"111.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"137.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"85.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><rect x=\"137.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"137.0\" y=\"177.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"83.0\" y1=\"110.0\" x2=\"161.0\" y2=\"110.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"83.0\" y1=\"174.0\" x2=\"161.0\" y2=\"174.0\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M74.0 47.0 Q82.0 62.0 74.0 77.0\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"74.0\" y1=\"47.0\" x2=\"161.0\" y2=\"47.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "831÷33=25…6 (빈칸: 몫 25, 나누는 수 33, 나누어지는 수 831, 171, 165, 나머지 6)",
    "solution": "<ol><li>나누는 수의 일의 자리가 3이고 (나누는 수)×(몫의 십의 자리)=66이므로 33×2=66입니다. 나누는 수는 33, 몫의 십의 자리는 2입니다.</li><li>나누어지는 수의 앞 두 자리 □3에서 66을 빼면 1□가 되어야 하므로 앞 두 자리는 83, 나누어지는 수는 831입니다.</li><li>83−66=17이고 1을 내려 쓰면 171입니다.</li><li>33×(몫의 일의 자리)는 십의 자리가 6이고 171보다 크지 않아야 하므로 33×5=165, 몫의 일의 자리는 5입니다.</li><li>나머지는 171−165=6입니다. 따라서 831÷33=25…6입니다.</li></ol>",
    "answerVisual": "<svg viewBox=\"0 0 179 214\" style=\"width:170px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"나눗셈 세로셈 빈칸 정답\"><rect x=\"111.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><rect x=\"137.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">5</text><rect x=\"20.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">3</text><text x=\"57.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">3</text><rect x=\"85.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">8</text><text x=\"122.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">3</text><text x=\"148.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><text x=\"96.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><text x=\"122.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><text x=\"96.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"111.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">7</text><rect x=\"137.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">1</text><rect x=\"85.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">1</text><text x=\"122.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><rect x=\"137.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">5</text><rect x=\"137.0\" y=\"177.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"197.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">6</text><line x1=\"83.0\" y1=\"110.0\" x2=\"161.0\" y2=\"110.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"83.0\" y1=\"174.0\" x2=\"161.0\" y2=\"174.0\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M74.0 47.0 Q82.0 62.0 74.0 77.0\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"74.0\" y1=\"47.0\" x2=\"161.0\" y2=\"47.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>"
   },
   {
    "prompt": "<p>□ 안에 알맞은 숫자를 찾으세요.</p><svg viewBox=\"0 0 179 214\" style=\"width:170px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"나눗셈 세로셈 빈칸\"><rect x=\"111.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"137.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"20.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"57.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">8</text><rect x=\"85.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><text x=\"148.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">8</text><text x=\"96.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"122.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><text x=\"96.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"111.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"137.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"85.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><rect x=\"137.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"137.0\" y=\"177.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"83.0\" y1=\"110.0\" x2=\"161.0\" y2=\"110.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"83.0\" y1=\"174.0\" x2=\"161.0\" y2=\"174.0\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M74.0 47.0 Q82.0 62.0 74.0 77.0\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"74.0\" y1=\"47.0\" x2=\"161.0\" y2=\"47.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "918÷38=24…6 (빈칸: 몫 24, 나누는 수 38, 나누어지는 수 918, 158, 152, 나머지 6)",
    "solution": "<ol><li>나누는 수의 일의 자리가 8이고 (나누는 수)×(몫의 십의 자리)=76이므로 38×2=76입니다. 나누는 수는 38, 몫의 십의 자리는 2입니다.</li><li>나누어지는 수의 앞 두 자리 □1에서 76을 빼면 1□가 되어야 하므로 앞 두 자리는 91, 나누어지는 수는 918입니다.</li><li>91−76=15이고 8을 내려 쓰면 158입니다.</li><li>38×(몫의 일의 자리)는 십의 자리가 5이고 158보다 크지 않아야 하므로 38×4=152, 몫의 일의 자리는 4입니다.</li><li>나머지는 158−152=6입니다. 따라서 918÷38=24…6입니다.</li></ol>",
    "answerVisual": "<svg viewBox=\"0 0 179 214\" style=\"width:170px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"나눗셈 세로셈 빈칸 정답\"><rect x=\"111.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><rect x=\"137.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">4</text><rect x=\"20.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">3</text><text x=\"57.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">8</text><rect x=\"85.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">9</text><text x=\"122.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><text x=\"148.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">8</text><text x=\"96.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"122.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><text x=\"96.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"111.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"122.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">5</text><rect x=\"137.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">8</text><rect x=\"85.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">1</text><text x=\"122.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><rect x=\"137.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><rect x=\"137.0\" y=\"177.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"148.0\" y=\"197.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">6</text><line x1=\"83.0\" y1=\"110.0\" x2=\"161.0\" y2=\"110.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"83.0\" y1=\"174.0\" x2=\"161.0\" y2=\"174.0\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M74.0 47.0 Q82.0 62.0 74.0 77.0\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"74.0\" y1=\"47.0\" x2=\"161.0\" y2=\"47.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>"
   }
  ]
 },
 "4-1s-u3-e6-example-6-4": {
  "key": "silryeok41U3E6Example64",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>오른쪽 곱셈식에서 ㄱ, ㄴ, ㄷ, ㄹ은 0이 아닌 서로 다른 숫자를 나타낸다. 이때, ㄱ+ㄴ+ㄷ+ㄹ의 값을 구하세요.</p><svg viewBox=\"0 0 114 182\" style=\"width:108px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"자음으로 나타낸 두 자리 수끼리의 곱셈 세로셈\"><text x=\"57.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄱ</text><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><text x=\"57.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄷ</text><text x=\"83.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄹ</text><text x=\"31.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄷ</text><text x=\"57.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"83.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄷ</text><text x=\"31.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄱ</text><text x=\"57.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"57.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><text x=\"83.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><line x1=\"18.0\" y1=\"78.0\" x2=\"96.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"96.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "16",
    "solution": "<ol><li>ㄱㄴ×ㄷ=ㄱㄴ이므로 ㄷ=1입니다.</li><li>ㄷ=1이므로 ㄱㄴ×ㄹ=1ㄴ1입니다. 일의 자리끼리 곱한 ㄴ×ㄹ의 일의 자리 숫자가 1이 되도록 서로 다른 숫자를 넣어 보면 ㄱㄴ=57, ㄹ=3일 때 57×3=171로 맞습니다.</li><li>확인하면 57×13=741이므로 곱 ㄴ41에 맞습니다(ㄱ=5, ㄴ=7, ㄷ=1, ㄹ=3).</li><li>ㄱ+ㄴ+ㄷ+ㄹ=5+7+1+3=16입니다.</li></ol>"
   },
   {
    "prompt": "<p>오른쪽 곱셈식에서 ㄱ, ㄴ, ㄷ, ㄹ은 0이 아닌 서로 다른 숫자를 나타낸다. 이때, ㄱ+ㄴ+ㄷ+ㄹ의 값을 구하세요.</p><svg viewBox=\"0 0 114 182\" style=\"width:108px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"자음으로 나타낸 두 자리 수끼리의 곱셈 세로셈\"><text x=\"57.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄱ</text><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><text x=\"57.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄷ</text><text x=\"83.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄹ</text><text x=\"31.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄷ</text><text x=\"57.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄹ</text><text x=\"83.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"31.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄱ</text><text x=\"57.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"57.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">8</text><text x=\"83.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><line x1=\"18.0\" y1=\"78.0\" x2=\"96.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"96.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "13",
    "solution": "<ol><li>ㄱㄴ×ㄷ=ㄱㄴ이므로 ㄷ=1입니다.</li><li>ㄷ=1이므로 ㄱㄴ×ㄹ=1ㄹㄴ입니다. 일의 자리끼리 곱한 ㄴ×ㄹ의 일의 자리 숫자가 ㄴ이 되도록 서로 다른 숫자를 넣어 보면 ㄱㄴ=45, ㄹ=3일 때 45×3=135로 맞습니다.</li><li>확인하면 45×13=585이므로 곱 ㄴ85에 맞습니다(ㄱ=4, ㄴ=5, ㄷ=1, ㄹ=3).</li><li>ㄱ+ㄴ+ㄷ+ㄹ=4+5+1+3=13입니다.</li></ol>"
   },
   {
    "prompt": "<p>오른쪽 곱셈식에서 ㄱ, ㄴ, ㄷ, ㄹ은 0이 아닌 서로 다른 숫자를 나타낸다. 이때, ㄱ+ㄴ+ㄷ+ㄹ의 값을 구하세요.</p><svg viewBox=\"0 0 114 182\" style=\"width:108px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"자음으로 나타낸 두 자리 수끼리의 곱셈 세로셈\"><text x=\"57.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄱ</text><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><text x=\"57.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄷ</text><text x=\"83.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄹ</text><text x=\"31.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄷ</text><text x=\"57.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄷ</text><text x=\"83.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄹ</text><text x=\"31.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄱ</text><text x=\"57.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">ㄴ</text><text x=\"57.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"83.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><line x1=\"18.0\" y1=\"78.0\" x2=\"96.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"96.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "14",
    "solution": "<ol><li>ㄱㄴ×ㄷ=ㄱㄴ이므로 ㄷ=1입니다.</li><li>ㄷ=1이므로 ㄱㄴ×ㄹ=11ㄹ입니다. 일의 자리끼리 곱한 ㄴ×ㄹ의 일의 자리 숫자가 ㄹ이 되도록 서로 다른 숫자를 넣어 보면 ㄱㄴ=56, ㄹ=2일 때 56×2=112로 맞습니다.</li><li>확인하면 56×12=672이므로 곱 ㄴ72에 맞습니다(ㄱ=5, ㄴ=6, ㄷ=1, ㄹ=2).</li><li>ㄱ+ㄴ+ㄷ+ㄹ=5+6+1+2=14입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u3-e6-mission-2": {
  "key": "silryeok41U3E6Mission2",
  "resultContract": "multi-part",
  "answerVisualRequired": true,
  "pool": [
   {
    "prompt": "<p>□ 안에 알맞은 숫자를 써넣으세요.</p><svg viewBox=\"0 0 166 182\" style=\"width:158px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"곱셈 세로셈 빈칸\"><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><text x=\"109.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><rect x=\"124.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><rect x=\"98.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"135.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><text x=\"57.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"72.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><text x=\"135.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><text x=\"31.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"46.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><text x=\"109.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"46.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"72.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><text x=\"135.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><line x1=\"18.0\" y1=\"78.0\" x2=\"148.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"148.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "265×74: 1060, 1855, 19610",
    "solution": "<ol><li>26□×4=1□60에서 일의 자리를 보면 □×4의 일의 자리가 0이고, 조건에 맞는 것은 265×4=1060입니다.</li><li>265×□=1□55가 되는 □는 7입니다(265×7=1855).</li><li>따라서 265×74=1060+18550=19610입니다.</li></ol>",
    "answerVisual": "<svg viewBox=\"0 0 166 182\" style=\"width:158px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"곱셈 세로셈 빈칸 정답\"><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><text x=\"109.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><rect x=\"124.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"135.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">5</text><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><rect x=\"98.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">7</text><text x=\"135.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><text x=\"57.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"72.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">0</text><text x=\"109.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><text x=\"135.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><text x=\"31.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"46.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"57.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">8</text><text x=\"83.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><text x=\"109.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"46.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"57.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">9</text><rect x=\"72.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">6</text><text x=\"109.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><text x=\"135.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><line x1=\"18.0\" y1=\"78.0\" x2=\"148.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"148.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>"
   },
   {
    "prompt": "<p>□ 안에 알맞은 숫자를 써넣으세요.</p><svg viewBox=\"0 0 166 182\" style=\"width:158px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"곱셈 세로셈 빈칸\"><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">3</text><text x=\"109.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"124.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><rect x=\"98.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"135.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"57.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"72.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"135.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><text x=\"31.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"46.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><text x=\"109.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"46.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"72.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"135.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><line x1=\"18.0\" y1=\"78.0\" x2=\"148.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"148.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "325×47: 2275, 1300, 15275",
    "solution": "<ol><li>32□×7=2□75에서 일의 자리를 보면 □×7의 일의 자리가 5이고, 조건에 맞는 것은 325×7=2275입니다.</li><li>325×□=1□00이 되는 □는 4입니다(325×4=1300).</li><li>따라서 325×47=2275+13000=15275입니다.</li></ol>",
    "answerVisual": "<svg viewBox=\"0 0 166 182\" style=\"width:158px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"곱셈 세로셈 빈칸 정답\"><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">3</text><text x=\"109.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"124.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"135.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">5</text><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><rect x=\"98.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">4</text><text x=\"135.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"57.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"72.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><text x=\"109.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"135.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><text x=\"31.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"46.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"57.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">3</text><text x=\"83.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><text x=\"109.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"46.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"57.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">5</text><rect x=\"72.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><text x=\"109.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"135.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><line x1=\"18.0\" y1=\"78.0\" x2=\"148.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"148.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>"
   },
   {
    "prompt": "<p>□ 안에 알맞은 숫자를 써넣으세요.</p><svg viewBox=\"0 0 166 182\" style=\"width:158px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"곱셈 세로셈 빈칸\"><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><text x=\"109.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><rect x=\"124.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><rect x=\"98.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"135.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><text x=\"57.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"72.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">9</text><text x=\"135.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><text x=\"31.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"46.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><text x=\"109.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"46.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"72.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">3</text><text x=\"135.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><line x1=\"18.0\" y1=\"78.0\" x2=\"148.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"148.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "278×85: 1390, 2224, 23630",
    "solution": "<ol><li>27□×5=1□90에서 일의 자리를 보면 □×5의 일의 자리가 0이고, 조건에 맞는 것은 278×5=1390입니다.</li><li>278×□=2□24가 되는 □는 8입니다(278×8=2224).</li><li>따라서 278×85=1390+22240=23630입니다.</li></ol>",
    "answerVisual": "<svg viewBox=\"0 0 166 182\" style=\"width:158px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"곱셈 세로셈 빈칸 정답\"><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><text x=\"109.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><rect x=\"124.0\" y=\"17.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"135.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">8</text><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><rect x=\"98.0\" y=\"49.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">8</text><text x=\"135.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><text x=\"57.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"72.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">3</text><text x=\"109.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">9</text><text x=\"135.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><text x=\"31.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"46.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"57.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><text x=\"83.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><text x=\"109.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"46.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"57.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">3</text><rect x=\"72.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">6</text><text x=\"109.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">3</text><text x=\"135.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text><line x1=\"18.0\" y1=\"78.0\" x2=\"148.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"148.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>"
   }
  ]
 },
 "4-1s-u3-e6-mission-5": {
  "key": "silryeok41U3E6Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 곱셈식에서 ㉠, ㉡은 서로 다른 숫자를 나타낸다. ㉠㉠×㉡㉡의 값을 구하세요.</p><svg viewBox=\"0 0 140 182\" style=\"width:133px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"㉠㉡×㉠㉡ 세로셈\"><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉠</text><text x=\"109.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉡</text><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><text x=\"83.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉠</text><text x=\"109.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉡</text><rect x=\"46.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"72.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><rect x=\"20.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"46.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><rect x=\"46.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"72.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"98.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"18.0\" y1=\"78.0\" x2=\"122.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"122.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "1694",
    "solution": "<ol><li>㉠㉡×㉡의 일의 자리가 4이므로 ㉡×㉡의 일의 자리가 4이고, ㉠㉡×㉠의 일의 자리가 4이므로 ㉠×㉡의 일의 자리가 4입니다.</li><li>이 두 조건과 곱 ㉠㉡×㉠㉡이 5천 몇백 몇십 몇이 되는 것을 함께 따져 보면 ㉠=7, ㉡=2입니다(72×2=144, 72×7=504, 72×72=5184).</li><li>㉠㉠×㉡㉡=77×22=1694입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 곱셈식에서 ㉠, ㉡은 서로 다른 숫자를 나타낸다. ㉠㉠×㉡㉡의 값을 구하세요.</p><svg viewBox=\"0 0 140 182\" style=\"width:133px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"㉠㉡×㉠㉡ 세로셈\"><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉠</text><text x=\"109.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉡</text><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><text x=\"83.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉠</text><text x=\"109.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉡</text><rect x=\"46.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"72.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><rect x=\"20.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"46.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">8</text><rect x=\"46.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"72.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"98.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"18.0\" y1=\"78.0\" x2=\"122.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"122.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "4356",
    "solution": "<ol><li>㉠㉡×㉡의 일의 자리가 6이므로 ㉡×㉡의 일의 자리가 6이고, ㉠㉡×㉠의 일의 자리가 6이므로 ㉠×㉡의 일의 자리가 6입니다.</li><li>이 두 조건과 곱 ㉠㉡×㉠㉡이 8천 몇백 몇십 몇이 되는 것을 함께 따져 보면 ㉠=9, ㉡=4입니다(94×4=376, 94×9=846, 94×94=8836).</li><li>㉠㉠×㉡㉡=99×44=4356입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 곱셈식에서 ㉠, ㉡은 서로 다른 숫자를 나타낸다. ㉠㉠×㉡㉡의 값을 구하세요.</p><svg viewBox=\"0 0 140 182\" style=\"width:133px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"㉠㉡×㉠㉡ 세로셈\"><text x=\"83.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉠</text><text x=\"109.0\" y=\"37.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉡</text><text x=\"31.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">×</text><text x=\"83.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉠</text><text x=\"109.0\" y=\"69.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">㉡</text><rect x=\"46.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"72.0\" y=\"81.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"109.0\" y=\"101.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">9</text><rect x=\"20.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"46.0\" y=\"113.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"83.0\" y=\"133.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><text x=\"31.0\" y=\"165.0\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><rect x=\"46.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"72.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"98.0\" y=\"145.0\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"18.0\" y1=\"78.0\" x2=\"122.0\" y2=\"78.0\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.0\" y1=\"142.0\" x2=\"122.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
    "answer": "5082",
    "solution": "<ol><li>㉠㉡×㉡의 일의 자리가 9이므로 ㉡×㉡의 일의 자리가 9이고, ㉠㉡×㉠의 일의 자리가 2이므로 ㉠×㉡의 일의 자리가 2입니다.</li><li>이 두 조건과 곱 ㉠㉡×㉠㉡이 4천 몇백 몇십 몇이 되는 것을 함께 따져 보면 ㉠=6, ㉡=7입니다(67×7=469, 67×6=402, 67×67=4489).</li><li>㉠㉠×㉡㉡=66×77=5082입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_41_POOLS = Object.assign(root.HSE_SILRYEOK_41_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);
