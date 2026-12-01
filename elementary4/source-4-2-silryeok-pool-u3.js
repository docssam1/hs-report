// 2026-11-29: 4-2 실력 교재 검증 3문항(3단원). 키는 실력 원문 id(4-2s-…). pool[0]은 원문(2026판), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// 답 검증: scratchpad poolwork-u3/verify.py(완전 탐색·직접 계산). 수직선·세로 덧셈식은 원문 배치대로 SVG로 그렸다.
(function (root) {
  "use strict";
  const POOLS = {
 "4-2s-u3-e1-example-1-3": {
  "key": "silryeok42U3E1Example13",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>4부터 0.005씩 큰 수로 뛰어서 센 수를 소수 세 자리 수 □.□□□로 나타내려고 합니다. 한 번 뛰어서 센 수부터 처음 20개의 수 중에서 생략할 수 있는 숫자 0의 개수는 모두 몇 개인가요?</p>",
    "answer": "11개",
    "solution": "<ol><li>4부터 0.005씩 뛰어서 센 수 20개는 4.005, 4.010, 4.015, …, 4.100입니다.</li><li>소수 끝자리의 0은 생략할 수 있으므로, 소수 셋째 자리 숫자가 0인 수를 찾습니다. 4.010, 4.020, 4.030, 4.040, 4.050, 4.060, 4.070, 4.080, 4.090, 4.100의 10개입니다.</li><li>이 중 4.100은 4.1과 같으므로 0을 2개 생략할 수 있고, 나머지 9개는 0을 1개씩 생략할 수 있습니다.</li><li>따라서 생략할 수 있는 0은 모두 9 + 2 = 11(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>7부터 0.004씩 큰 수로 뛰어서 센 수를 소수 세 자리 수 □.□□□로 나타내려고 합니다. 한 번 뛰어서 센 수부터 처음 30개의 수 중에서 생략할 수 있는 숫자 0의 개수는 모두 몇 개인가요?</p>",
    "answer": "7개",
    "solution": "<ol><li>7부터 0.004씩 뛰어서 센 수 30개는 7.004, 7.008, 7.012, …, 7.120입니다.</li><li>소수 끝자리의 0은 생략할 수 있으므로, 소수 셋째 자리 숫자가 0인 수를 찾습니다. 7.020, 7.040, 7.060, 7.080, 7.100, 7.120의 6개입니다.</li><li>이 중 7.100은 7.1과 같으므로 0을 2개 생략할 수 있고, 나머지 5개는 0을 1개씩 생략할 수 있습니다.</li><li>따라서 생략할 수 있는 0은 모두 5 + 2 = 7(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>3부터 0.008씩 큰 수로 뛰어서 센 수를 소수 세 자리 수 □.□□□로 나타내려고 합니다. 한 번 뛰어서 센 수부터 처음 25개의 수 중에서 생략할 수 있는 숫자 0의 개수는 모두 몇 개인가요?</p>",
    "answer": "6개",
    "solution": "<ol><li>3부터 0.008씩 뛰어서 센 수 25개는 3.008, 3.016, 3.024, …, 3.200입니다.</li><li>소수 끝자리의 0은 생략할 수 있으므로, 소수 셋째 자리 숫자가 0인 수를 찾습니다. 3.040, 3.080, 3.120, 3.160, 3.200의 5개입니다.</li><li>이 중 3.200은 3.2와 같으므로 0을 2개 생략할 수 있고, 나머지 4개는 0을 1개씩 생략할 수 있습니다.</li><li>따라서 생략할 수 있는 0은 모두 4 + 2 = 6(개)입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e2-example-2-1": {
  "key": "silryeok42U3E2Example21",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 두 수 ㉠, ㉡의 차를 소수로 나타내세요.</p><p>㉠ : <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 457, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 6301, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 2750인 수<br>㉡ : 48.9보다 8.4의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>만큼 더 큰 수</p>",
    "answer": "62.476",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 457이면 45.7, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 6301이면 63.01, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 2750이면 2.75입니다.</li><li>㉠ = 45.7 + 63.01 + 2.75 = 111.46입니다.</li><li>8.4의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>은 0.084이므로 ㉡ = 48.9 + 0.084 = 48.984입니다.</li><li>두 수의 차는 111.46 − 48.984 = 62.476입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 두 수 ㉠, ㉡의 차를 소수로 나타내세요.</p><p>㉠ : <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 382, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 5204, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 1630인 수<br>㉡ : 37.6보다 6.5의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>만큼 더 큰 수</p>",
    "answer": "54.205",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 382이면 38.2, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 5204이면 52.04, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 1630이면 1.63입니다.</li><li>㉠ = 38.2 + 52.04 + 1.63 = 91.87입니다.</li><li>6.5의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>은 0.065이므로 ㉡ = 37.6 + 0.065 = 37.665입니다.</li><li>두 수의 차는 91.87 − 37.665 = 54.205입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 두 수 ㉠, ㉡의 차를 소수로 나타내세요.</p><p>㉠ : <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 529, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 4107, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 3860인 수<br>㉡ : 56.3보다 7.2의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>만큼 더 큰 수</p>",
    "answer": "41.458",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 529이면 52.9, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 4107이면 41.07, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 3860이면 3.86입니다.</li><li>㉠ = 52.9 + 41.07 + 3.86 = 97.83입니다.</li><li>7.2의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>은 0.072이므로 ㉡ = 56.3 + 0.072 = 56.372입니다.</li><li>두 수의 차는 97.83 − 56.372 = 41.458입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e2-example-2-2": {
  "key": "silryeok42U3E2Example22",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>수직선에서 ㉠과 ㉡에 알맞은 소수의 합을 구하세요.</p><svg viewBox=\"0 0 380 100\" style=\"width:380px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"0.3부터 0.84까지 9칸으로 나눈 수직선, ㉠은 0.3에서 2칸, ㉡은 0.3에서 6칸 간 눈금\"><line x1=\"18\" y1=\"28\" x2=\"362\" y2=\"28\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"34.0\" y1=\"22\" x2=\"34.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"68.7\" y1=\"22\" x2=\"68.7\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"103.3\" y1=\"22\" x2=\"103.3\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"138.0\" y1=\"22\" x2=\"138.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"172.7\" y1=\"22\" x2=\"172.7\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"207.3\" y1=\"22\" x2=\"207.3\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"242.0\" y1=\"22\" x2=\"242.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"276.7\" y1=\"22\" x2=\"276.7\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"311.3\" y1=\"22\" x2=\"311.3\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"346.0\" y1=\"22\" x2=\"346.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"34.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">0.3</text><text x=\"346.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">0.84</text><line x1=\"103.3\" y1=\"80\" x2=\"103.3\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"103.3,37 99.7,45 106.9,45\" style=\"fill:#222\"/><text x=\"103.3\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉠</text><line x1=\"242.0\" y1=\"80\" x2=\"242.0\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"242.0,37 238.4,45 245.6,45\" style=\"fill:#222\"/><text x=\"242.0\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉡</text></svg>",
    "answer": "1.08",
    "solution": "<ol><li>0.84 − 0.3 = 0.54이고, 이것은 0.01이 54개인 수입니다.</li><li>0.3부터 0.84까지가 9칸이므로 한 칸은 0.01이 54÷9=6(개)인 수, 곧 0.06입니다.</li><li>㉠은 0.3에서 2칸 간 곳이므로 0.3 + 0.06 + 0.06 = 0.42입니다.</li><li>㉡은 0.3에서 6칸 간 곳이므로 0.42에서 4칸 더 간 0.42 + 0.06 + 0.06 + 0.06 + 0.06 = 0.66입니다.</li><li>㉠과 ㉡의 합은 0.42 + 0.66 = 1.08입니다.</li></ol>"
   },
   {
    "prompt": "<p>수직선에서 ㉠과 ㉡에 알맞은 소수의 합을 구하세요.</p><svg viewBox=\"0 0 380 100\" style=\"width:380px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"0.5부터 1.13까지 9칸으로 나눈 수직선, ㉠은 0.5에서 3칸, ㉡은 0.5에서 7칸 간 눈금\"><line x1=\"18\" y1=\"28\" x2=\"362\" y2=\"28\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"34.0\" y1=\"22\" x2=\"34.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"68.7\" y1=\"22\" x2=\"68.7\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"103.3\" y1=\"22\" x2=\"103.3\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"138.0\" y1=\"22\" x2=\"138.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"172.7\" y1=\"22\" x2=\"172.7\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"207.3\" y1=\"22\" x2=\"207.3\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"242.0\" y1=\"22\" x2=\"242.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"276.7\" y1=\"22\" x2=\"276.7\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"311.3\" y1=\"22\" x2=\"311.3\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"346.0\" y1=\"22\" x2=\"346.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"34.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">0.5</text><text x=\"346.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">1.13</text><line x1=\"138.0\" y1=\"80\" x2=\"138.0\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"138.0,37 134.4,45 141.6,45\" style=\"fill:#222\"/><text x=\"138.0\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉠</text><line x1=\"276.7\" y1=\"80\" x2=\"276.7\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"276.7,37 273.1,45 280.3,45\" style=\"fill:#222\"/><text x=\"276.7\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉡</text></svg>",
    "answer": "1.7",
    "solution": "<ol><li>1.13 − 0.5 = 0.63이고, 이것은 0.01이 63개인 수입니다.</li><li>0.5부터 1.13까지가 9칸이므로 한 칸은 0.01이 63÷9=7(개)인 수, 곧 0.07입니다.</li><li>㉠은 0.5에서 3칸 간 곳이므로 0.5 + 0.07 + 0.07 + 0.07 = 0.71입니다.</li><li>㉡은 0.5에서 7칸 간 곳이므로 0.71에서 4칸 더 간 0.71 + 0.07 + 0.07 + 0.07 + 0.07 = 0.99입니다.</li><li>㉠과 ㉡의 합은 0.71 + 0.99 = 1.7입니다.</li></ol>"
   },
   {
    "prompt": "<p>수직선에서 ㉠과 ㉡에 알맞은 소수의 합을 구하세요.</p><svg viewBox=\"0 0 380 100\" style=\"width:380px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"0.4부터 0.88까지 8칸으로 나눈 수직선, ㉠은 0.4에서 2칸, ㉡은 0.4에서 5칸 간 눈금\"><line x1=\"18\" y1=\"28\" x2=\"362\" y2=\"28\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"34.0\" y1=\"22\" x2=\"34.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"73.0\" y1=\"22\" x2=\"73.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"112.0\" y1=\"22\" x2=\"112.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"151.0\" y1=\"22\" x2=\"151.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"190.0\" y1=\"22\" x2=\"190.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"229.0\" y1=\"22\" x2=\"229.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"268.0\" y1=\"22\" x2=\"268.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"307.0\" y1=\"22\" x2=\"307.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"346.0\" y1=\"22\" x2=\"346.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"34.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">0.4</text><text x=\"346.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">0.88</text><line x1=\"112.0\" y1=\"80\" x2=\"112.0\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"112.0,37 108.4,45 115.6,45\" style=\"fill:#222\"/><text x=\"112.0\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉠</text><line x1=\"229.0\" y1=\"80\" x2=\"229.0\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"229.0,37 225.4,45 232.6,45\" style=\"fill:#222\"/><text x=\"229.0\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉡</text></svg>",
    "answer": "1.22",
    "solution": "<ol><li>0.88 − 0.4 = 0.48이고, 이것은 0.01이 48개인 수입니다.</li><li>0.4부터 0.88까지가 8칸이므로 한 칸은 0.01이 48÷8=6(개)인 수, 곧 0.06입니다.</li><li>㉠은 0.4에서 2칸 간 곳이므로 0.4 + 0.06 + 0.06 = 0.52입니다.</li><li>㉡은 0.4에서 5칸 간 곳이므로 0.52에서 3칸 더 간 0.52 + 0.06 + 0.06 + 0.06 = 0.7입니다.</li><li>㉠과 ㉡의 합은 0.52 + 0.7 = 1.22입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e2-mission-2": {
  "key": "silryeok42U3E2Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>수직선에서 ㉠과 ㉡이 나타내는 소수의 합을 구하세요.</p><svg viewBox=\"0 0 380 100\" style=\"width:380px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"0.9, 1, 1.1가 표시되고 각 사이를 4칸으로 나눈 수직선, ㉠은 0.9에서 2칸, ㉡은 0.9에서 7칸 간 눈금\"><line x1=\"18\" y1=\"28\" x2=\"362\" y2=\"28\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"34.0\" y1=\"20\" x2=\"34.0\" y2=\"36\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"73.0\" y1=\"22\" x2=\"73.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"112.0\" y1=\"22\" x2=\"112.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"151.0\" y1=\"22\" x2=\"151.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"190.0\" y1=\"20\" x2=\"190.0\" y2=\"36\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"229.0\" y1=\"22\" x2=\"229.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"268.0\" y1=\"22\" x2=\"268.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"307.0\" y1=\"22\" x2=\"307.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"346.0\" y1=\"20\" x2=\"346.0\" y2=\"36\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"34.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">0.9</text><text x=\"190.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">1</text><text x=\"346.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">1.1</text><line x1=\"112.0\" y1=\"80\" x2=\"112.0\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"112.0,37 108.4,45 115.6,45\" style=\"fill:#222\"/><text x=\"112.0\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉠</text><line x1=\"307.0\" y1=\"80\" x2=\"307.0\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"307.0,37 303.4,45 310.6,45\" style=\"fill:#222\"/><text x=\"307.0\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉡</text></svg>",
    "answer": "2.025",
    "solution": "<ol><li>0.9에서 1까지는 0.1이고, 이것을 4칸으로 똑같이 나누었습니다.</li><li>0.1은 0.001이 100개인 수이므로 한 칸은 0.001이 100÷4=25(개)인 수, 곧 0.025입니다.</li><li>㉠은 0.9에서 2칸 간 곳이므로 0.9 + 0.025 + 0.025 = 0.95입니다.</li><li>㉡은 1에서 3칸 간 곳이므로 1 + 0.025 + 0.025 + 0.025 = 1.075입니다.</li><li>㉠과 ㉡의 합은 0.95 + 1.075 = 2.025입니다.</li></ol>"
   },
   {
    "prompt": "<p>수직선에서 ㉠과 ㉡이 나타내는 소수의 합을 구하세요.</p><svg viewBox=\"0 0 380 100\" style=\"width:380px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"2.6, 2.7, 2.8가 표시되고 각 사이를 4칸으로 나눈 수직선, ㉠은 2.6에서 1칸, ㉡은 2.6에서 6칸 간 눈금\"><line x1=\"18\" y1=\"28\" x2=\"362\" y2=\"28\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"34.0\" y1=\"20\" x2=\"34.0\" y2=\"36\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"73.0\" y1=\"22\" x2=\"73.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"112.0\" y1=\"22\" x2=\"112.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"151.0\" y1=\"22\" x2=\"151.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"190.0\" y1=\"20\" x2=\"190.0\" y2=\"36\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"229.0\" y1=\"22\" x2=\"229.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"268.0\" y1=\"22\" x2=\"268.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"307.0\" y1=\"22\" x2=\"307.0\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"346.0\" y1=\"20\" x2=\"346.0\" y2=\"36\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"34.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">2.6</text><text x=\"190.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">2.7</text><text x=\"346.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">2.8</text><line x1=\"73.0\" y1=\"80\" x2=\"73.0\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"73.0,37 69.4,45 76.6,45\" style=\"fill:#222\"/><text x=\"73.0\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉠</text><line x1=\"268.0\" y1=\"80\" x2=\"268.0\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"268.0,37 264.4,45 271.6,45\" style=\"fill:#222\"/><text x=\"268.0\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉡</text></svg>",
    "answer": "5.375",
    "solution": "<ol><li>2.6에서 2.7까지는 0.1이고, 이것을 4칸으로 똑같이 나누었습니다.</li><li>0.1은 0.001이 100개인 수이므로 한 칸은 0.001이 100÷4=25(개)인 수, 곧 0.025입니다.</li><li>㉠은 2.6에서 1칸 간 곳이므로 2.6 + 0.025 = 2.625입니다.</li><li>㉡은 2.7에서 2칸 간 곳이므로 2.7 + 0.025 + 0.025 = 2.75입니다.</li><li>㉠과 ㉡의 합은 2.625 + 2.75 = 5.375입니다.</li></ol>"
   },
   {
    "prompt": "<p>수직선에서 ㉠과 ㉡이 나타내는 소수의 합을 구하세요.</p><svg viewBox=\"0 0 380 100\" style=\"width:380px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"0.4, 0.5, 0.6가 표시되고 각 사이를 5칸으로 나눈 수직선, ㉠은 0.4에서 3칸, ㉡은 0.4에서 8칸 간 눈금\"><line x1=\"18\" y1=\"28\" x2=\"362\" y2=\"28\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"34.0\" y1=\"20\" x2=\"34.0\" y2=\"36\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"65.2\" y1=\"22\" x2=\"65.2\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"96.4\" y1=\"22\" x2=\"96.4\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"127.6\" y1=\"22\" x2=\"127.6\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"158.8\" y1=\"22\" x2=\"158.8\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"190.0\" y1=\"20\" x2=\"190.0\" y2=\"36\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"221.2\" y1=\"22\" x2=\"221.2\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"252.4\" y1=\"22\" x2=\"252.4\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"283.6\" y1=\"22\" x2=\"283.6\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"314.8\" y1=\"22\" x2=\"314.8\" y2=\"34\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"346.0\" y1=\"20\" x2=\"346.0\" y2=\"36\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"34.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">0.4</text><text x=\"190.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">0.5</text><text x=\"346.0\" y=\"55\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:16px\">0.6</text><line x1=\"127.6\" y1=\"80\" x2=\"127.6\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"127.6,37 124.0,45 131.2,45\" style=\"fill:#222\"/><text x=\"127.6\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉠</text><line x1=\"283.6\" y1=\"80\" x2=\"283.6\" y2=\"42\" style=\"stroke:#222;stroke-width:1.2px\"/><polygon points=\"283.6,37 280.0,45 287.2,45\" style=\"fill:#222\"/><text x=\"283.6\" y=\"98\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:17px\">㉡</text></svg>",
    "answer": "1.02",
    "solution": "<ol><li>0.4에서 0.5까지는 0.1이고, 이것을 5칸으로 똑같이 나누었습니다.</li><li>0.1은 0.001이 100개인 수이므로 한 칸은 0.001이 100÷5=20(개)인 수, 곧 0.02입니다.</li><li>㉠은 0.4에서 3칸 간 곳이므로 0.4 + 0.02 + 0.02 + 0.02 = 0.46입니다.</li><li>㉡은 0.5에서 3칸 간 곳이므로 0.5 + 0.02 + 0.02 + 0.02 = 0.56입니다.</li><li>㉠과 ㉡의 합은 0.46 + 0.56 = 1.02입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e2-mission-5": {
  "key": "silryeok42U3E2Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>㉮와 ㉯의 차를 구하세요.</p><p>㉮ 0.1이 43개, 0.01이 59개, 0.001이 78개인 수보다 2.9 더 큰 수<br>㉯ <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 14개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 27개, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 825개인 수보다 1.68 작은 수</p>",
    "answer": "7.053",
    "solution": "<ol><li>0.1이 43개, 0.01이 59개, 0.001이 78개인 수는 4.3 + 0.59 + 0.078 = 4.968입니다.</li><li>㉮ = 4.968 + 2.9 = 7.868입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 14개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 27개, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 825개인 수는 1.4 + 0.27 + 0.825 = 2.495입니다.</li><li>㉯ = 2.495 − 1.68 = 0.815입니다.</li><li>㉮와 ㉯의 차는 7.868 − 0.815 = 7.053입니다.</li></ol>"
   },
   {
    "prompt": "<p>㉮와 ㉯의 차를 구하세요.</p><p>㉮ 0.1이 36개, 0.01이 48개, 0.001이 95개인 수보다 3.4 더 큰 수<br>㉯ <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 21개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 35개, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 764개인 수보다 1.57 작은 수</p>",
    "answer": "5.931",
    "solution": "<ol><li>0.1이 36개, 0.01이 48개, 0.001이 95개인 수는 3.6 + 0.48 + 0.095 = 4.175입니다.</li><li>㉮ = 4.175 + 3.4 = 7.575입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 21개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 35개, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 764개인 수는 2.1 + 0.35 + 0.764 = 3.214입니다.</li><li>㉯ = 3.214 − 1.57 = 1.644입니다.</li><li>㉮와 ㉯의 차는 7.575 − 1.644 = 5.931입니다.</li></ol>"
   },
   {
    "prompt": "<p>㉮와 ㉯의 차를 구하세요.</p><p>㉮ 0.1이 52개, 0.01이 67개, 0.001이 84개인 수보다 1.8 더 큰 수<br>㉯ <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 18개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 43개, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 916개인 수보다 2.35 작은 수</p>",
    "answer": "6.958",
    "solution": "<ol><li>0.1이 52개, 0.01이 67개, 0.001이 84개인 수는 5.2 + 0.67 + 0.084 = 5.954입니다.</li><li>㉮ = 5.954 + 1.8 = 7.754입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 18개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>이 43개, <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>이 916개인 수는 1.8 + 0.43 + 0.916 = 3.146입니다.</li><li>㉯ = 3.146 − 2.35 = 0.796입니다.</li><li>㉮와 ㉯의 차는 7.754 − 0.796 = 6.958입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e3-exploration": {
  "key": "silryeok42U3E3Exploration",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>0부터 같은 수만큼 커지는 규칙으로 뛰어 세기를 하였습니다. 뛰어 센 수 중에서 연속된 5개의 수를 골라 둘째 번 작은 수와 둘째 번 큰 수의 차를 구했더니 0.668이었습니다. 0을 포함하여 작은 수부터 100번째에 놓인 수를 구하세요.</p>",
    "answer": "33.066",
    "solution": "<ol><li>연속된 5개의 수에서 둘째 번 작은 수는 둘째 수, 둘째 번 큰 수는 넷째 수이므로 두 수의 차는 2번 뛰어 센 크기입니다.</li><li>0.334 + 0.334 = 0.668이므로 한 번 뛰어 센 크기는 0.334입니다.</li><li>0이 첫째 수이므로 100번째 수는 0에서 99번 뛰어 센 수, 곧 0.334를 99번 더한 수입니다.</li><li>0.334를 100번 더한 수는 0.334의 100배인 33.4이고, 99번 더한 수는 이보다 0.334만큼 작은 33.4 − 0.334 = 33.066입니다.</li></ol>"
   },
   {
    "prompt": "<p>0부터 같은 수만큼 커지는 규칙으로 뛰어 세기를 하였습니다. 뛰어 센 수 중에서 연속된 5개의 수를 골라 둘째 번 작은 수와 둘째 번 큰 수의 차를 구했더니 0.854였습니다. 0을 포함하여 작은 수부터 100번째에 놓인 수를 구하세요.</p>",
    "answer": "42.273",
    "solution": "<ol><li>연속된 5개의 수에서 둘째 번 작은 수는 둘째 수, 둘째 번 큰 수는 넷째 수이므로 두 수의 차는 2번 뛰어 센 크기입니다.</li><li>0.427 + 0.427 = 0.854이므로 한 번 뛰어 센 크기는 0.427입니다.</li><li>0이 첫째 수이므로 100번째 수는 0에서 99번 뛰어 센 수, 곧 0.427을 99번 더한 수입니다.</li><li>0.427을 100번 더한 수는 0.427의 100배인 42.7이고, 99번 더한 수는 이보다 0.427만큼 작은 42.7 − 0.427 = 42.273입니다.</li></ol>"
   },
   {
    "prompt": "<p>0부터 같은 수만큼 커지는 규칙으로 뛰어 세기를 하였습니다. 뛰어 센 수 중에서 연속된 5개의 수를 골라 둘째 번 작은 수와 둘째 번 큰 수의 차를 구했더니 0.538이었습니다. 0을 포함하여 작은 수부터 101번째에 놓인 수를 구하세요.</p>",
    "answer": "26.9",
    "solution": "<ol><li>연속된 5개의 수에서 둘째 번 작은 수는 둘째 수, 둘째 번 큰 수는 넷째 수이므로 두 수의 차는 2번 뛰어 센 크기입니다.</li><li>0.269 + 0.269 = 0.538이므로 한 번 뛰어 센 크기는 0.269입니다.</li><li>0이 첫째 수이므로 101번째 수는 0에서 100번 뛰어 센 수, 곧 0.269를 100번 더한 수입니다.</li><li>0.269를 100번 더한 수는 0.269의 100배인 26.9입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e3-example-3-2": {
  "key": "silryeok42U3E3Example32",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>지희, 정수, 승유의 몸무게를 재었더니 지희와 정수의 몸무게의 합은 74.2kg, 정수와 승유의 몸무게의 합은 78.6kg, 승유와 지희의 몸무게의 합은 71.4kg이었습니다. 가장 무거운 사람의 몸무게는 몇 kg인지 구하세요.</p>",
    "answer": "40.7kg",
    "solution": "<ol><li>세 합을 모두 더하면 74.2 + 78.6 + 71.4 = 224.2(kg)이고, 이것은 세 사람의 몸무게를 각각 두 번씩 더한 것입니다.</li><li>224.2의 절반은 112.1이므로 세 사람의 몸무게의 합은 112.1kg입니다.</li><li>지희: 112.1 − 78.6 = 33.5(kg), 정수: 112.1 − 71.4 = 40.7(kg), 승유: 112.1 − 74.2 = 37.9(kg)입니다.</li><li>가장 무거운 사람은 정수이고, 몸무게는 40.7kg입니다.</li></ol>"
   },
   {
    "prompt": "<p>민호, 서연, 도윤의 몸무게를 재었더니 민호와 서연의 몸무게의 합은 68.3kg, 서연과 도윤의 몸무게의 합은 73.8kg, 도윤과 민호의 몸무게의 합은 79.1kg이었습니다. 가장 무거운 사람의 몸무게는 몇 kg인지 구하세요.</p>",
    "answer": "42.3kg",
    "solution": "<ol><li>세 합을 모두 더하면 68.3 + 73.8 + 79.1 = 221.2(kg)이고, 이것은 세 사람의 몸무게를 각각 두 번씩 더한 것입니다.</li><li>221.2의 절반은 110.6이므로 세 사람의 몸무게의 합은 110.6kg입니다.</li><li>민호: 110.6 − 73.8 = 36.8(kg), 서연: 110.6 − 79.1 = 31.5(kg), 도윤: 110.6 − 68.3 = 42.3(kg)입니다.</li><li>가장 무거운 사람은 도윤이고, 몸무게는 42.3kg입니다.</li></ol>"
   },
   {
    "prompt": "<p>하준, 수아, 지안의 몸무게를 재었더니 하준과 수아의 몸무게의 합은 74.5kg, 수아와 지안의 몸무게의 합은 72.1kg, 지안과 하준의 몸무게의 합은 76.8kg이었습니다. 가장 무거운 사람의 몸무게는 몇 kg인지 구하세요.</p>",
    "answer": "39.6kg",
    "solution": "<ol><li>세 합을 모두 더하면 74.5 + 72.1 + 76.8 = 223.4(kg)이고, 이것은 세 사람의 몸무게를 각각 두 번씩 더한 것입니다.</li><li>223.4의 절반은 111.7이므로 세 사람의 몸무게의 합은 111.7kg입니다.</li><li>하준: 111.7 − 72.1 = 39.6(kg), 수아: 111.7 − 76.8 = 34.9(kg), 지안: 111.7 − 74.5 = 37.2(kg)입니다.</li><li>가장 무거운 사람은 하준이고, 몸무게는 39.6kg입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e3-example-3-3": {
  "key": "silryeok42U3E3Example33",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>런던 올림픽의 남자 100m 결승전에서 1위인 우사인 볼트는 2위인 요한 블레이크보다 0.08초 빨리 달렸습니다. 두 선수의 기록의 합이 19.38초일 때, 우사인 볼트의 기록은 몇 초인가요?</p>",
    "answer": "9.65초",
    "solution": "<ol><li>우사인 볼트의 기록은 요한 블레이크의 기록보다 0.08초 짧습니다(빠를수록 기록이 짧습니다).</li><li>두 기록의 합에서 차를 빼면 19.38 − 0.08 = 19.3(초)이고, 이것은 우사인 볼트의 기록을 두 번 더한 것과 같습니다.</li><li>19.3의 절반은 9.65이므로 우사인 볼트의 기록은 9.65초입니다.</li><li>확인: 요한 블레이크의 기록은 9.65 + 0.08 = 9.73(초)이고, 9.65 + 9.73 = 19.38(초)입니다.</li></ol>"
   },
   {
    "prompt": "<p>수영 대회의 여자 50m 자유형 결승전에서 1위인 서윤이는 2위인 하린이보다 0.36초 빨리 들어왔습니다. 두 선수의 기록의 합이 57.14초일 때, 서윤이의 기록은 몇 초인가요?</p>",
    "answer": "28.39초",
    "solution": "<ol><li>서윤이의 기록은 하린이의 기록보다 0.36초 짧습니다(빠를수록 기록이 짧습니다).</li><li>두 기록의 합에서 차를 빼면 57.14 − 0.36 = 56.78(초)이고, 이것은 서윤이의 기록을 두 번 더한 것과 같습니다.</li><li>56.78의 절반은 28.39이므로 서윤이의 기록은 28.39초입니다.</li><li>확인: 하린이의 기록은 28.39 + 0.36 = 28.75(초)이고, 28.39 + 28.75 = 57.14(초)입니다.</li></ol>"
   },
   {
    "prompt": "<p>육상 대회의 남자 200m 결승전에서 1위인 민재는 2위인 현우보다 0.14초 빨리 달렸습니다. 두 선수의 기록의 합이 49.06초일 때, 민재의 기록은 몇 초인가요?</p>",
    "answer": "24.46초",
    "solution": "<ol><li>민재의 기록은 현우의 기록보다 0.14초 짧습니다(빠를수록 기록이 짧습니다).</li><li>두 기록의 합에서 차를 빼면 49.06 − 0.14 = 48.92(초)이고, 이것은 민재의 기록을 두 번 더한 것과 같습니다.</li><li>48.92의 절반은 24.46이므로 민재의 기록은 24.46초입니다.</li><li>확인: 현우의 기록은 24.46 + 0.14 = 24.6(초)이고, 24.46 + 24.6 = 49.06(초)입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e3-mission-6": {
  "key": "silryeok42U3E3Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>참외, 복숭아, 자두가 각각 1개씩 있습니다. 참외와 복숭아의 무게는 0.614kg, 복숭아와 자두의 무게는 0.481kg입니다. 참외와 자두의 무게가 0.505kg이라면 자두의 무게는 몇 kg인가요?</p>",
    "answer": "0.186kg",
    "solution": "<ol><li>세 무게를 모두 더하면 0.614 + 0.481 + 0.505 = 1.6(kg)이고, 이것은 세 과일의 무게를 각각 두 번씩 더한 것입니다.</li><li>1.6의 절반은 0.8이므로 세 과일의 무게의 합은 0.8kg입니다.</li><li>자두의 무게는 세 과일의 무게의 합에서 참외와 복숭아의 무게를 뺀 0.8 − 0.614 = 0.186(kg)입니다.</li></ol>"
   },
   {
    "prompt": "<p>사과, 귤, 배가 각각 1개씩 있습니다. 사과와 귤의 무게는 0.382kg, 귤과 배의 무게는 0.59kg입니다. 사과와 배의 무게가 0.744kg이라면 배의 무게는 몇 kg인가요?</p>",
    "answer": "0.476kg",
    "solution": "<ol><li>세 무게를 모두 더하면 0.382 + 0.59 + 0.744 = 1.716(kg)이고, 이것은 세 과일의 무게를 각각 두 번씩 더한 것입니다.</li><li>1.716의 절반은 0.858이므로 세 과일의 무게의 합은 0.858kg입니다.</li><li>배의 무게는 세 과일의 무게의 합에서 사과와 귤의 무게를 뺀 0.858 − 0.382 = 0.476(kg)입니다.</li></ol>"
   },
   {
    "prompt": "<p>감, 키위, 레몬이 각각 1개씩 있습니다. 감과 키위의 무게는 0.31kg, 키위와 레몬의 무게는 0.232kg입니다. 감과 레몬의 무게가 0.348kg이라면 레몬의 무게는 몇 kg인가요?</p>",
    "answer": "0.135kg",
    "solution": "<ol><li>세 무게를 모두 더하면 0.31 + 0.232 + 0.348 = 0.89(kg)이고, 이것은 세 과일의 무게를 각각 두 번씩 더한 것입니다.</li><li>0.89의 절반은 0.445이므로 세 과일의 무게의 합은 0.445kg입니다.</li><li>레몬의 무게는 세 과일의 무게의 합에서 감과 키위의 무게를 뺀 0.445 − 0.31 = 0.135(kg)입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e4-exploration": {
  "key": "silryeok42U3E4Exploration",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>5.008보다 크고 5.3보다 작은 소수 세 자리 수는 모두 몇 개인가요?</p>",
    "answer": "262개",
    "solution": "<ol><li>5.3은 5.300과 같으므로, 5.008보다 크고 5.300보다 작은 수 중 소수 셋째 자리까지 나타낸 수는 5.009부터 5.299까지입니다.</li><li>5.009는 0.001이 5009개인 수, 5.299는 0.001이 5299개인 수이므로 이런 수는 5299 − 5009 + 1 = 291(개)입니다.</li><li>이 중 5.010, 5.020, …, 5.290처럼 소수 셋째 자리 숫자가 0인 수는 끝의 0을 생략하면 5.01, 5.02, …처럼 소수 세 자리 수가 아니므로 뺍니다. 이런 수는 29개입니다.</li><li>따라서 소수 세 자리 수는 291 − 29 = 262(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>3.016보다 크고 3.5보다 작은 소수 세 자리 수는 모두 몇 개인가요?</p>",
    "answer": "435개",
    "solution": "<ol><li>3.5는 3.500과 같으므로, 3.016보다 크고 3.500보다 작은 수 중 소수 셋째 자리까지 나타낸 수는 3.017부터 3.499까지입니다.</li><li>3.017은 0.001이 3017개인 수, 3.499는 0.001이 3499개인 수이므로 이런 수는 3499 − 3017 + 1 = 483(개)입니다.</li><li>이 중 3.020, 3.030, …, 3.490처럼 소수 셋째 자리 숫자가 0인 수는 끝의 0을 생략하면 3.02, 3.03, …처럼 소수 세 자리 수가 아니므로 뺍니다. 이런 수는 48개입니다.</li><li>따라서 소수 세 자리 수는 483 − 48 = 435(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>7.104보다 크고 7.62보다 작은 소수 세 자리 수는 모두 몇 개인가요?</p>",
    "answer": "464개",
    "solution": "<ol><li>7.62는 7.620과 같으므로, 7.104보다 크고 7.620보다 작은 수 중 소수 셋째 자리까지 나타낸 수는 7.105부터 7.619까지입니다.</li><li>7.105는 0.001이 7105개인 수, 7.619는 0.001이 7619개인 수이므로 이런 수는 7619 − 7105 + 1 = 515(개)입니다.</li><li>이 중 7.110, 7.120, …, 7.610처럼 소수 셋째 자리 숫자가 0인 수는 끝의 0을 생략하면 7.11, 7.12, …처럼 소수 세 자리 수가 아니므로 뺍니다. 이런 수는 51개입니다.</li><li>따라서 소수 세 자리 수는 515 − 51 = 464(개)입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e4-example-4-2": {
  "key": "silryeok42U3E4Example42",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 소수의 덧셈식은 1부터 9까지의 숫자가 한 번씩 모두 사용되었습니다. <span style='white-space:nowrap'>㉠&gt;㉣</span>, <span style='white-space:nowrap'>㉡&gt;㉤</span>, <span style='white-space:nowrap'>㉢&gt;㉥일</span> 때, 세 자리 수 ㉠㉡㉢이 될 수 있는 수 중에서 가장 작은 것은 얼마인가요?</p><svg viewBox=\"0 0 150 120\" style=\"width:150px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"세로 덧셈식: ㉠.㉡㉢ 더하기 ㉣.㉤㉥은 8.64\"><line x1=\"8\" y1=\"80\" x2=\"140\" y2=\"80\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"54\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉠</text><text x=\"70\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉡</text><text x=\"122\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉢</text><text x=\"22\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">+</text><text x=\"54\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉣</text><text x=\"70\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉤</text><text x=\"122\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉥</text><text x=\"54\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">8</text><text x=\"70\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">6</text><text x=\"122\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">4</text></svg>",
    "answer": "593",
    "solution": "<ol><li>합에 8, 6, 4가 쓰였으므로 ㉠~㉥에는 1, 2, 3, 5, 7, 9가 한 번씩 들어갑니다.</li><li>소수 둘째 자리: ㉢ + ㉥은 4 또는 14입니다. 남은 숫자 중 합이 4인 것은 1과 3, 합이 14인 것은 5와 9뿐입니다.</li><li>㉢ + ㉥ = 4일 때(㉢ = 3, ㉥ = 1): 남은 2, 5, 7, 9 중 ㉡ + ㉤은 6 또는 16이어야 하는데 6은 만들 수 없으므로 ㉡ + ㉤ = 16(㉡ = 9, ㉤ = 7)이고 1을 받아올립니다. 그러면 ㉠ + ㉣ = 8 − 1 = 7 = 5 + 2이므로 ㉠ = 5, ㉣ = 2입니다. 식은 5.93 + 2.71 = 8.64입니다.</li><li>㉢ + ㉥ = 14일 때(㉢ = 9, ㉥ = 5): 1을 받아올리므로 남은 1, 2, 3, 7 중 ㉡ + ㉤ = 5(㉡ = 3, ㉤ = 2)이고, ㉠ + ㉣ = 8 = 7 + 1이므로 ㉠ = 7, ㉣ = 1입니다. 식은 7.39 + 1.25 = 8.64입니다.</li><li>㉠㉡㉢이 될 수 있는 수는 593과 739이므로 가장 작은 것은 593입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 소수의 덧셈식은 1부터 9까지의 숫자가 한 번씩 모두 사용되었습니다. <span style='white-space:nowrap'>㉠&gt;㉣</span>, <span style='white-space:nowrap'>㉡&gt;㉤</span>, <span style='white-space:nowrap'>㉢&gt;㉥일</span> 때, 세 자리 수 ㉠㉡㉢이 될 수 있는 수 중에서 가장 작은 것은 얼마인가요?</p><svg viewBox=\"0 0 150 120\" style=\"width:150px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"세로 덧셈식: ㉠.㉡㉢ 더하기 ㉣.㉤㉥은 7.83\"><line x1=\"8\" y1=\"80\" x2=\"140\" y2=\"80\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"54\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉠</text><text x=\"70\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉡</text><text x=\"122\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉢</text><text x=\"22\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">+</text><text x=\"54\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉣</text><text x=\"70\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉤</text><text x=\"122\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉥</text><text x=\"54\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">7</text><text x=\"70\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">8</text><text x=\"122\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">3</text></svg>",
    "answer": "569",
    "solution": "<ol><li>합에 7, 8, 3이 쓰였으므로 ㉠~㉥에는 1, 2, 4, 5, 6, 9가 한 번씩 들어갑니다.</li><li>소수 둘째 자리: ㉢ + ㉥은 3 또는 13입니다. 남은 숫자 중 합이 3인 것은 1과 2, 합이 13인 것은 4와 9뿐입니다.</li><li>㉢ + ㉥ = 3일 때(㉢ = 2, ㉥ = 1): 남은 4, 5, 6, 9 중 ㉡ + ㉤은 8 또는 18이어야 하는데 둘 다 만들 수 없습니다.</li><li>㉢ + ㉥ = 13일 때(㉢ = 9, ㉥ = 4): 1을 받아올리므로 남은 1, 2, 5, 6 중 ㉡ + ㉤ = 7이고, ㉠ + ㉣ = 7입니다. ㉡, ㉤이 6과 1이면 ㉠ = 5, ㉣ = 2(5.69 + 2.14 = 7.83), ㉡, ㉤이 5와 2이면 ㉠ = 6, ㉣ = 1(6.59 + 1.24 = 7.83)입니다.</li><li>㉠㉡㉢이 될 수 있는 수는 569와 659이므로 가장 작은 것은 569입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 소수의 덧셈식은 1부터 9까지의 숫자가 한 번씩 모두 사용되었습니다. <span style='white-space:nowrap'>㉠&gt;㉣</span>, <span style='white-space:nowrap'>㉡&gt;㉤</span>, <span style='white-space:nowrap'>㉢&gt;㉥일</span> 때, 세 자리 수 ㉠㉡㉢이 될 수 있는 수 중에서 가장 작은 것은 얼마인가요?</p><svg viewBox=\"0 0 150 120\" style=\"width:150px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"세로 덧셈식: ㉠.㉡㉢ 더하기 ㉣.㉤㉥은 9.45\"><line x1=\"8\" y1=\"80\" x2=\"140\" y2=\"80\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"54\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉠</text><text x=\"70\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉡</text><text x=\"122\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉢</text><text x=\"22\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">+</text><text x=\"54\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉣</text><text x=\"70\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉤</text><text x=\"122\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉥</text><text x=\"54\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">9</text><text x=\"70\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">4</text><text x=\"122\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">5</text></svg>",
    "answer": "628",
    "solution": "<ol><li>합에 9, 4, 5가 쓰였으므로 ㉠~㉥에는 1, 2, 3, 6, 7, 8이 한 번씩 들어갑니다.</li><li>소수 둘째 자리: ㉢ + ㉥은 5 또는 15입니다. 남은 숫자 중 합이 5인 것은 2와 3, 합이 15인 것은 7과 8뿐입니다.</li><li>㉢ + ㉥ = 5일 때(㉢ = 3, ㉥ = 2): 남은 1, 6, 7, 8 중 ㉡ + ㉤은 4 또는 14여야 하는데 4는 만들 수 없으므로 ㉡ + ㉤ = 14(㉡ = 8, ㉤ = 6)이고 1을 받아올립니다. 그러면 ㉠ + ㉣ = 9 − 1 = 8 = 7 + 1이므로 ㉠ = 7, ㉣ = 1입니다. 식은 7.83 + 1.62 = 9.45입니다.</li><li>㉢ + ㉥ = 15일 때(㉢ = 8, ㉥ = 7): 1을 받아올리므로 남은 1, 2, 3, 6 중 ㉡ + ㉤ = 3(㉡ = 2, ㉤ = 1)이고, ㉠ + ㉣ = 9 = 6 + 3이므로 ㉠ = 6, ㉣ = 3입니다. 식은 6.28 + 3.17 = 9.45입니다.</li><li>㉠㉡㉢이 될 수 있는 수는 628과 783이므로 가장 작은 것은 628입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e4-example-4-4": {
  "key": "silryeok42U3E4Example44",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>서로 다른 5장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 소수 두 자리 수와 가장 큰 소수 세 자리 수의 차가 4.059일 때 ㉠이 될 수 있는 수를 모두 더하세요. 단, 4장의 수 카드는 0부터 9까지의 숫자입니다.</p><p style=\"text-align:center\"><span class=\"number-card\">6</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">1</span>, <span class=\"number-card\">㉠</span>, <span class=\"number-card\">.</span></p>",
    "answer": "14",
    "solution": "<ol><li>소수의 끝자리 숫자 0은 생략하므로, 끝자리가 0인 수는 소수 두 자리 수나 소수 세 자리 수로 보지 않습니다.</li><li>㉠은 6, 0, 1이 아닌 2부터 9까지의 숫자입니다.</li><li>㉠이 2, 3, 4, 5일 때: 가장 작은 소수 두 자리 수는 10.㉠6이고, 가장 큰 소수 세 자리 수는 6.㉠10이 끝자리가 0이므로 6.㉠01입니다. 차는 항상 10.㉠6 − 6.㉠01 = 4.059입니다(예: 10.26 − 6.201 = 4.059).</li><li>㉠이 7, 8, 9일 때: 가장 작은 소수 두 자리 수는 10.67이고, 가장 큰 소수 세 자리 수는 ㉠.601입니다. 차는 3.069, 2.069, 1.069로 4.059가 아닙니다.</li><li>㉠이 될 수 있는 수는 2, 3, 4, 5이므로 모두 더하면 2 + 3 + 4 + 5 = 14입니다.</li></ol>"
   },
   {
    "prompt": "<p>서로 다른 5장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 소수 두 자리 수와 가장 큰 소수 세 자리 수의 차가 2.079일 때 ㉠이 될 수 있는 수를 모두 더하세요. 단, 4장의 수 카드는 0부터 9까지의 숫자입니다.</p><p style=\"text-align:center\"><span class=\"number-card\">8</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">1</span>, <span class=\"number-card\">㉠</span>, <span class=\"number-card\">.</span></p>",
    "answer": "27",
    "solution": "<ol><li>소수의 끝자리 숫자 0은 생략하므로, 끝자리가 0인 수는 소수 두 자리 수나 소수 세 자리 수로 보지 않습니다.</li><li>㉠은 8, 0, 1이 아닌 2부터 9까지의 숫자입니다.</li><li>㉠이 2부터 7까지일 때: 가장 작은 소수 두 자리 수는 10.㉠8이고, 가장 큰 소수 세 자리 수는 8.㉠10이 끝자리가 0이므로 8.㉠01입니다. 차는 항상 10.㉠8 − 8.㉠01 = 2.079입니다(예: 10.28 − 8.201 = 2.079).</li><li>㉠이 9일 때: 가장 작은 소수 두 자리 수는 10.89이고, 가장 큰 소수 세 자리 수는 9.801입니다. 차는 1.089로 2.079가 아닙니다.</li><li>㉠이 될 수 있는 수는 2, 3, 4, 5, 6, 7이므로 모두 더하면 2 + 3 + 4 + 5 + 6 + 7 = 27입니다.</li></ol>"
   },
   {
    "prompt": "<p>서로 다른 5장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 소수 두 자리 수와 가장 큰 소수 세 자리 수의 차가 13.068일 때 ㉠이 될 수 있는 수를 모두 더하세요. 단, 4장의 수 카드는 0부터 9까지의 숫자입니다.</p><p style=\"text-align:center\"><span class=\"number-card\">7</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">㉠</span>, <span class=\"number-card\">.</span></p>",
    "answer": "18",
    "solution": "<ol><li>소수의 끝자리 숫자 0은 생략하므로, 끝자리가 0인 수는 소수 두 자리 수나 소수 세 자리 수로 보지 않습니다.</li><li>㉠은 7, 0, 2가 아닌 1, 3, 4, 5, 6, 8, 9 중 하나입니다.</li><li>㉠이 1일 때: 가장 작은 소수 두 자리 수는 10.27, 가장 큰 소수 세 자리 수는 7.201이고 차는 3.069입니다.</li><li>㉠이 3, 4, 5, 6일 때: 가장 작은 소수 두 자리 수는 20.㉠7이고, 가장 큰 소수 세 자리 수는 7.㉠20이 끝자리가 0이므로 7.㉠02입니다. 차는 항상 20.㉠7 − 7.㉠02 = 13.068입니다(예: 20.37 − 7.302 = 13.068).</li><li>㉠이 8, 9일 때: 가장 작은 소수 두 자리 수는 20.78이고, 가장 큰 소수 세 자리 수는 ㉠.702입니다. 차는 12.078, 11.078로 13.068이 아닙니다.</li><li>㉠이 될 수 있는 수는 3, 4, 5, 6이므로 모두 더하면 3 + 4 + 5 + 6 = 18입니다.</li></ol>"
   }
  ]
 },
 "4-2s-u3-e4-mission-5": {
  "key": "silryeok42U3E4Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 덧셈식에서 자리 숫자 ㉠, ㉡, ㉢, ㉣은 0이 아닌 서로 다른 숫자이고, <span style='white-space:nowrap'>㉠&gt;㉢</span>, <span style='white-space:nowrap'>㉡&gt;㉣일</span> 때, 두 자리 수 ㉠㉡이 될 수 있는 수 중에서 가장 작은 것을 구하세요.</p><svg viewBox=\"0 0 150 120\" style=\"width:150px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"세로 덧셈식: 0.㉠㉡ 더하기 0.㉢㉣은 1.5\"><line x1=\"8\" y1=\"80\" x2=\"140\" y2=\"80\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"54\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">0</text><text x=\"70\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉠</text><text x=\"122\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉡</text><text x=\"22\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">+</text><text x=\"54\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">0</text><text x=\"70\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉢</text><text x=\"122\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉣</text><text x=\"54\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">1</text><text x=\"70\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">5</text></svg>",
    "answer": "87",
    "solution": "<ol><li>소수 둘째 자리: 1.5는 1.50과 같으므로 ㉡ + ㉣의 일의 자리 숫자는 0입니다. ㉡, ㉣은 1부터 9까지이므로 ㉡ + ㉣ = 10이고, 1을 받아올립니다.</li><li>소수 첫째 자리: ㉠ + ㉢ + 1 = 15이므로 ㉠ + ㉢ = 14입니다.</li><li>㉠ &gt; ㉢이므로 (㉠, ㉢)은 (8, 6), (9, 5)이고, ㉡ &gt; ㉣이므로 (㉡, ㉣)은 (6, 4), (7, 3), (8, 2), (9, 1)입니다.</li><li>㉠㉡이 가장 작으려면 ㉠ = 8, ㉢ = 6이어야 합니다. 이때 8, 6과 겹치지 않는 (㉡, ㉣)은 (7, 3), (9, 1)이므로 가장 작은 ㉡은 7입니다.</li><li>따라서 가장 작은 ㉠㉡은 87입니다(0.87 + 0.63 = 1.5).</li></ol>"
   },
   {
    "prompt": "<p>다음 덧셈식에서 자리 숫자 ㉠, ㉡, ㉢, ㉣은 0이 아닌 서로 다른 숫자이고, <span style='white-space:nowrap'>㉠&gt;㉢</span>, <span style='white-space:nowrap'>㉡&gt;㉣일</span> 때, 두 자리 수 ㉠㉡이 될 수 있는 수 중에서 가장 작은 것을 구하세요.</p><svg viewBox=\"0 0 150 120\" style=\"width:150px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"세로 덧셈식: 0.㉠㉡ 더하기 0.㉢㉣은 1.4\"><line x1=\"8\" y1=\"80\" x2=\"140\" y2=\"80\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"54\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">0</text><text x=\"70\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉠</text><text x=\"122\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉡</text><text x=\"22\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">+</text><text x=\"54\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">0</text><text x=\"70\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉢</text><text x=\"122\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉣</text><text x=\"54\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">1</text><text x=\"70\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">4</text></svg>",
    "answer": "78",
    "solution": "<ol><li>소수 둘째 자리: 1.4는 1.40과 같으므로 ㉡ + ㉣의 일의 자리 숫자는 0입니다. ㉡, ㉣은 1부터 9까지이므로 ㉡ + ㉣ = 10이고, 1을 받아올립니다.</li><li>소수 첫째 자리: ㉠ + ㉢ + 1 = 14이므로 ㉠ + ㉢ = 13입니다.</li><li>㉠ &gt; ㉢이므로 (㉠, ㉢)은 (7, 6), (8, 5), (9, 4)이고, ㉡ &gt; ㉣이므로 (㉡, ㉣)은 (6, 4), (7, 3), (8, 2), (9, 1)입니다.</li><li>㉠㉡이 가장 작으려면 ㉠ = 7, ㉢ = 6이어야 합니다. 이때 7, 6과 겹치지 않는 (㉡, ㉣)은 (8, 2), (9, 1)이므로 가장 작은 ㉡은 8입니다.</li><li>따라서 가장 작은 ㉠㉡은 78입니다(0.78 + 0.62 = 1.4).</li></ol>"
   },
   {
    "prompt": "<p>다음 덧셈식에서 자리 숫자 ㉠, ㉡, ㉢, ㉣은 0이 아닌 서로 다른 숫자이고, <span style='white-space:nowrap'>㉠&gt;㉢</span>, <span style='white-space:nowrap'>㉡&gt;㉣일</span> 때, 두 자리 수 ㉠㉡이 될 수 있는 수 중에서 가장 작은 것을 구하세요.</p><svg viewBox=\"0 0 150 120\" style=\"width:150px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"세로 덧셈식: 0.㉠㉡ 더하기 0.㉢㉣은 1.3\"><line x1=\"8\" y1=\"80\" x2=\"140\" y2=\"80\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"54\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">0</text><text x=\"70\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉠</text><text x=\"122\" y=\"32\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉡</text><text x=\"22\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">+</text><text x=\"54\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">0</text><text x=\"70\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉢</text><text x=\"122\" y=\"66\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">㉣</text><text x=\"54\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">1</text><text x=\"70\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">.</text><text x=\"92\" y=\"108\" text-anchor=\"middle\" style=\"font-family:inherit;fill:#222;font-size:21px\">3</text></svg>",
    "answer": "76",
    "solution": "<ol><li>소수 둘째 자리: 1.3은 1.30과 같으므로 ㉡ + ㉣의 일의 자리 숫자는 0입니다. ㉡, ㉣은 1부터 9까지이므로 ㉡ + ㉣ = 10이고, 1을 받아올립니다.</li><li>소수 첫째 자리: ㉠ + ㉢ + 1 = 13이므로 ㉠ + ㉢ = 12입니다.</li><li>㉠ &gt; ㉢이므로 (㉠, ㉢)은 (7, 5), (8, 4), (9, 3)이고, ㉡ &gt; ㉣이므로 (㉡, ㉣)은 (6, 4), (7, 3), (8, 2), (9, 1)입니다.</li><li>㉠㉡이 가장 작으려면 ㉠ = 7, ㉢ = 5이어야 합니다. 이때 7, 5와 겹치지 않는 (㉡, ㉣)은 (6, 4), (8, 2), (9, 1)이므로 가장 작은 ㉡은 6입니다.</li><li>따라서 가장 작은 ㉠㉡은 76입니다(0.76 + 0.54 = 1.3).</li></ol>"
   }
  ]
 },
 "4-2s-u3-e4-mission-6": {
  "key": "silryeok42U3E4Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>0.47보다 작은 소수 세 자리 수가 있습니다. 이 수의 소수 둘째 자리와 소수 셋째 자리 숫자를 바꾼 수는 처음 수보다 0.018만큼 더 큽니다. 처음의 소수 세 자리 수가 될 수 있는 수 중에서 가장 큰 수를 구하세요.</p>",
    "answer": "0.468",
    "solution": "<ol><li>처음 수의 소수 둘째 자리 숫자를 ㉮, 소수 셋째 자리 숫자를 ㉯라고 하면, 바꾼 수가 더 크므로 ㉯ &gt; ㉮입니다.</li><li>두 숫자의 차가 1이면 바꾼 수와 처음 수의 차는 0.01 − 0.001 = 0.009이고, 두 숫자의 차가 1씩 커질 때마다 0.009씩 커집니다.</li><li>0.018은 0.009를 2번 더한 수이므로 ㉯ − ㉮ = 2입니다.</li><li>0.47보다 작으면서 가장 큰 수가 되려면 소수 첫째 자리 숫자는 4이고, 소수 둘째 자리 숫자 ㉮는 6 이하여야 합니다. ㉮ = 6일 때 ㉯ = 6 + 2 = 8이 되어 알맞습니다.</li><li>따라서 처음 수는 0.468입니다(확인: 0.486 − 0.468 = 0.018).</li></ol>"
   },
   {
    "prompt": "<p>0.83보다 작은 소수 세 자리 수가 있습니다. 이 수의 소수 둘째 자리와 소수 셋째 자리 숫자를 바꾼 수는 처음 수보다 0.036만큼 더 큽니다. 처음의 소수 세 자리 수가 될 수 있는 수 중에서 가장 큰 수를 구하세요.</p>",
    "answer": "0.826",
    "solution": "<ol><li>처음 수의 소수 둘째 자리 숫자를 ㉮, 소수 셋째 자리 숫자를 ㉯라고 하면, 바꾼 수가 더 크므로 ㉯ &gt; ㉮입니다.</li><li>두 숫자의 차가 1이면 바꾼 수와 처음 수의 차는 0.01 − 0.001 = 0.009이고, 두 숫자의 차가 1씩 커질 때마다 0.009씩 커집니다.</li><li>0.036은 0.009를 4번 더한 수이므로 ㉯ − ㉮ = 4입니다.</li><li>0.83보다 작으면서 가장 큰 수가 되려면 소수 첫째 자리 숫자는 8이고, 소수 둘째 자리 숫자 ㉮는 2 이하여야 합니다. ㉮ = 2일 때 ㉯ = 2 + 4 = 6이 되어 알맞습니다.</li><li>따라서 처음 수는 0.826입니다(확인: 0.862 − 0.826 = 0.036).</li></ol>"
   },
   {
    "prompt": "<p>0.64보다 작은 소수 세 자리 수가 있습니다. 이 수의 소수 둘째 자리와 소수 셋째 자리 숫자를 바꾼 수는 처음 수보다 0.027만큼 더 큽니다. 처음의 소수 세 자리 수가 될 수 있는 수 중에서 가장 큰 수를 구하세요.</p>",
    "answer": "0.636",
    "solution": "<ol><li>처음 수의 소수 둘째 자리 숫자를 ㉮, 소수 셋째 자리 숫자를 ㉯라고 하면, 바꾼 수가 더 크므로 ㉯ &gt; ㉮입니다.</li><li>두 숫자의 차가 1이면 바꾼 수와 처음 수의 차는 0.01 − 0.001 = 0.009이고, 두 숫자의 차가 1씩 커질 때마다 0.009씩 커집니다.</li><li>0.027은 0.009를 3번 더한 수이므로 ㉯ − ㉮ = 3입니다.</li><li>0.64보다 작으면서 가장 큰 수가 되려면 소수 첫째 자리 숫자는 6이고, 소수 둘째 자리 숫자 ㉮는 3 이하여야 합니다. ㉮ = 3일 때 ㉯ = 3 + 3 = 6이 되어 알맞습니다.</li><li>따라서 처음 수는 0.636입니다(확인: 0.663 − 0.636 = 0.027).</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);
