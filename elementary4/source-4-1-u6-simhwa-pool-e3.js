// 2026-11-30: 심화 4-1 6단원 개념탐구 3 원문 검증 3문항. 키는 심화 원문 id(4-1-u6-e3-…). pool[0]은 심화 책 원문, pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, label, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-u6-simhwa.js가 심화 유형에 끼운다.
// 예제 3-4(4-1-u6-e3-example-3-4)는 현재 생성기(8열 배열표의 3×3칸 합)가 심화 원문과 같은 구조라 넣지 않음(keep).
// scratchpad work-e3/build.py로 만들고 verify.py로 답을 독립 계산(완전 탐색)했다.
// 2026-11-30: Mission 3 배열표는 원본(67쪽)처럼 1~3행 전체, 4행 앞 세 수, 줄임표, 마지막 완성 행의 끝 네 수만 보인다(답·풀이 그대로).
(function (root) {
  "use strict";
  const POOLS = {
 "4-1-u6-e3-exploration": {
  "key": "simhwa41U6E3Exploration",
  "label": "일정하게 커지는 수를 처음부터 몇 번째 수까지 더하기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같이 규칙적으로 나열한 자연수가 있습니다. 처음 수부터 32번째 수까지의 합을 구하세요.</p><p style=\"text-align:center\">8, 15, 22, 29, …</p>",
    "answer": "3728",
    "solution": "<ol><li>수는 8부터 7씩 커집니다.</li><li>32번째 수는 8+7×31=225입니다.</li><li>처음 수와 32번째 수, 둘째 수와 31번째 수, …를 짝지으면 한 쌍의 합은 8+225=233로 같고, 이런 쌍이 32÷2=16쌍입니다.</li><li>합은 233×16=3728입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 규칙적으로 나열한 자연수가 있습니다. 처음 수부터 28번째 수까지의 합을 구하세요.</p><p style=\"text-align:center\">5, 11, 17, 23, …</p>",
    "answer": "2408",
    "solution": "<ol><li>수는 5부터 6씩 커집니다.</li><li>28번째 수는 5+6×27=167입니다.</li><li>처음 수와 28번째 수, 둘째 수와 27번째 수, …를 짝지으면 한 쌍의 합은 5+167=172로 같고, 이런 쌍이 28÷2=14쌍입니다.</li><li>합은 172×14=2408입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 규칙적으로 나열한 자연수가 있습니다. 처음 수부터 40번째 수까지의 합을 구하세요.</p><p style=\"text-align:center\">9, 13, 17, 21, …</p>",
    "answer": "3480",
    "solution": "<ol><li>수는 9부터 4씩 커집니다.</li><li>40번째 수는 9+4×39=165입니다.</li><li>처음 수와 40번째 수, 둘째 수와 39번째 수, …를 짝지으면 한 쌍의 합은 9+165=174로 같고, 이런 쌍이 40÷2=20쌍입니다.</li><li>합은 174×20=3480입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-example-3-1": {
  "key": "simhwa41U6E3Example31",
  "label": "1부터 연속한 홀수의 합에서 가장 큰 홀수 찾기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>1부터 시작하여 연속되는 홀수 1, 3, 5, 7, …이 있습니다. 이들의 합이 529일 때 가장 큰 홀수는 무엇인가요?</p>",
    "answer": "45",
    "solution": "<ol><li>1=1×1, 1+3=4=2×2, 1+3+5=9=3×3, 1+3+5+7=16=4×4이므로 1부터 연속한 홀수 □개의 합은 □×□입니다.</li><li>529=23×23이므로 홀수 23개를 더한 것입니다.</li><li>23번째 홀수는 2×23−1=45입니다.</li></ol>"
   },
   {
    "prompt": "<p>1부터 시작하여 연속되는 홀수 1, 3, 5, 7, …이 있습니다. 이들의 합이 441일 때 가장 큰 홀수는 무엇인가요?</p>",
    "answer": "41",
    "solution": "<ol><li>1=1×1, 1+3=4=2×2, 1+3+5=9=3×3, 1+3+5+7=16=4×4이므로 1부터 연속한 홀수 □개의 합은 □×□입니다.</li><li>441=21×21이므로 홀수 21개를 더한 것입니다.</li><li>21번째 홀수는 2×21−1=41입니다.</li></ol>"
   },
   {
    "prompt": "<p>1부터 시작하여 연속되는 홀수 1, 3, 5, 7, …이 있습니다. 이들의 합이 676일 때 가장 큰 홀수는 무엇인가요?</p>",
    "answer": "51",
    "solution": "<ol><li>1=1×1, 1+3=4=2×2, 1+3+5=9=3×3, 1+3+5+7=16=4×4이므로 1부터 연속한 홀수 □개의 합은 □×□입니다.</li><li>676=26×26이므로 홀수 26개를 더한 것입니다.</li><li>26번째 홀수는 2×26−1=51입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-example-3-2": {
  "key": "simhwa41U6E3Example32",
  "label": "차가 홀수씩 커지는 수에서 몇 번째 수와 순서 찾기",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>일정한 규칙에 따라 다음과 같이 수를 나열하고 있습니다.</p><p style=\"text-align:center\">3, 6, 11, 18, 27, 38, …</p><ol class=\"source-subquestions\"><li>100번째 수는 무엇인가요?</li><li>486은 몇 번째 수인가요?</li></ol>",
    "answer": "(1) 10002 / (2) 22번째",
    "solution": "<ol><li>이웃한 두 수의 차가 3, 5, 7, 9, 11, …로 홀수가 차례로 커집니다.</li><li>그래서 □번째 수는 2에 1부터 연속한 홀수 □개의 합(□×□)을 더한 수, 곧 □×□+2입니다. (1×1+2=3, 2×2+2=6, 3×3+2=11)</li><li>(1) 100번째 수는 100×100+2=10002입니다.</li><li>(2) 486−2=484=22×22이므로 486은 22번째 수입니다.</li></ol>"
   },
   {
    "prompt": "<p>일정한 규칙에 따라 다음과 같이 수를 나열하고 있습니다.</p><p style=\"text-align:center\">6, 9, 14, 21, 30, 41, …</p><ol class=\"source-subquestions\"><li>100번째 수는 무엇인가요?</li><li>581은 몇 번째 수인가요?</li></ol>",
    "answer": "(1) 10005 / (2) 24번째",
    "solution": "<ol><li>이웃한 두 수의 차가 3, 5, 7, 9, 11, …로 홀수가 차례로 커집니다.</li><li>그래서 □번째 수는 5에 1부터 연속한 홀수 □개의 합(□×□)을 더한 수, 곧 □×□+5입니다. (1×1+5=6, 2×2+5=9, 3×3+5=14)</li><li>(1) 100번째 수는 100×100+5=10005입니다.</li><li>(2) 581−5=576=24×24이므로 581은 24번째 수입니다.</li></ol>"
   },
   {
    "prompt": "<p>일정한 규칙에 따라 다음과 같이 수를 나열하고 있습니다.</p><p style=\"text-align:center\">2, 5, 10, 17, 26, 37, …</p><ol class=\"source-subquestions\"><li>50번째 수는 무엇인가요?</li><li>785는 몇 번째 수인가요?</li></ol>",
    "answer": "(1) 2501 / (2) 28번째",
    "solution": "<ol><li>이웃한 두 수의 차가 3, 5, 7, 9, 11, …로 홀수가 차례로 커집니다.</li><li>그래서 □번째 수는 1에 1부터 연속한 홀수 □개의 합(□×□)을 더한 수, 곧 □×□+1입니다. (1×1+1=2, 2×2+1=5, 3×3+1=10)</li><li>(1) 50번째 수는 50×50+1=2501입니다.</li><li>(2) 785−1=784=28×28이므로 785는 28번째 수입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-example-3-3": {
  "key": "simhwa41U6E3Example33",
  "label": "2개 이상의 연속한 자연수의 합으로 나타내는 방법 수",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>56을 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "1가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 56이 되는지 확인하면 다음 경우만 됩니다.</li><li>5+6+…+11=56 (7개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 1가지입니다.</li></ol>"
   },
   {
    "prompt": "<p>45를 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "5가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 45가 되는지 확인하면 다음 경우만 됩니다.</li><li>22+23=45 (2개)입니다.</li><li>14+15+16=45 (3개)입니다.</li><li>7+8+9+10+11=45 (5개)입니다.</li><li>5+6+…+10=45 (6개)입니다.</li><li>1+2+…+9=45 (9개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 5가지입니다.</li></ol>"
   },
   {
    "prompt": "<p>60을 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "3가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 60이 되는지 확인하면 다음 경우만 됩니다.</li><li>19+20+21=60 (3개)입니다.</li><li>10+11+12+13+14=60 (5개)입니다.</li><li>4+5+…+11=60 (8개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 3가지입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-2": {
  "key": "simhwa41U6E3Mission2",
  "label": "2개 이상의 연속한 자연수의 합으로 나타내는 방법 수",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>108을 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "3가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 108이 되는지 확인하면 다음 경우만 됩니다.</li><li>35+36+37=108 (3개)입니다.</li><li>10+11+…+17=108 (8개)입니다.</li><li>8+9+…+16=108 (9개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 3가지입니다.</li></ol>"
   },
   {
    "prompt": "<p>90을 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "5가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 90이 되는지 확인하면 다음 경우만 됩니다.</li><li>29+30+31=90 (3개)입니다.</li><li>21+22+23+24=90 (4개)입니다.</li><li>16+17+18+19+20=90 (5개)입니다.</li><li>6+7+…+14=90 (9개)입니다.</li><li>2+3+…+13=90 (12개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 5가지입니다.</li></ol>"
   },
   {
    "prompt": "<p>72를 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "2가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 72가 되는지 확인하면 다음 경우만 됩니다.</li><li>23+24+25=72 (3개)입니다.</li><li>4+5+…+12=72 (9개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 2가지입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-1": {
  "key": "simhwa41U6E3Mission1",
  "label": "일정하게 커지는 수를 처음부터 끝까지 모두 더하기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같이 23부터 153까지 규칙적으로 나열한 수들이 있습니다. 이 수들을 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">23, 28, 33, …, 153</p>",
    "answer": "2376",
    "solution": "<ol><li>수는 23부터 5씩 커지므로 수의 개수는 (153−23)÷5+1=27개입니다.</li><li>처음 수와 마지막 수, 둘째 수와 끝에서 둘째 수, …를 짝지으면 한 쌍의 합은 23+153=176로 모두 같습니다.</li><li>합은 176×27÷2=2376입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 17부터 155까지 규칙적으로 나열한 수들이 있습니다. 이 수들을 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">17, 23, 29, …, 155</p>",
    "answer": "2064",
    "solution": "<ol><li>수는 17부터 6씩 커지므로 수의 개수는 (155−17)÷6+1=24개입니다.</li><li>처음 수와 마지막 수, 둘째 수와 끝에서 둘째 수, …를 짝지으면 한 쌍의 합은 17+155=172로 모두 같습니다.</li><li>합은 172×24÷2=2064입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 14부터 142까지 규칙적으로 나열한 수들이 있습니다. 이 수들을 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">14, 18, 22, …, 142</p>",
    "answer": "2574",
    "solution": "<ol><li>수는 14부터 4씩 커지므로 수의 개수는 (142−14)÷4+1=33개입니다.</li><li>처음 수와 마지막 수, 둘째 수와 끝에서 둘째 수, …를 짝지으면 한 쌍의 합은 14+142=156로 모두 같습니다.</li><li>합은 156×33÷2=2574입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-3": {
  "key": "simhwa41U6E3Mission3",
  "label": "수 배열표의 직사각형 묶음 합으로 가장 큰 수 찾기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>1부터 100까지 자연수를 다음 표와 같이 배열한 후 그림과 같이 직사각형 모양 안에 들어 있는 6개의 수를 더하면 그 합은 81입니다. 이와 같은 방법으로 또 다른 직사각형 모양 안에 들어 있는 6개의 수를 더했을 때 그 합이 429이라면 6개의 수 중에서 가장 큰 수는 무엇인가요?</p><svg viewBox=\"0 0 296 160\" style=\"width:100%;max-width:316px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"1부터 100까지 자연수를 한 줄에 7개씩 배열한 표와 가로 3칸, 세로 2칸 직사각형 묶음\"><rect x=\"1\" y=\"1\" width=\"294\" height=\"158\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"28.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">1</text><text x=\"68.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">2</text><text x=\"108.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">3</text><text x=\"148.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">4</text><text x=\"188.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">5</text><text x=\"228.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">6</text><text x=\"268.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">7</text><text x=\"28.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">8</text><text x=\"68.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">9</text><text x=\"108.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">10</text><text x=\"148.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">11</text><text x=\"188.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">12</text><text x=\"228.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">13</text><text x=\"268.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">14</text><text x=\"28.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">15</text><text x=\"68.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">16</text><text x=\"108.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">17</text><text x=\"148.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">18</text><text x=\"188.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">19</text><text x=\"228.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">20</text><text x=\"268.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">21</text><text x=\"28.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">22</text><text x=\"68.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">23</text><text x=\"108.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">24</text><text x=\"148.0\" y=\"116.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"68.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"148.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95</text><text x=\"188.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">96</text><text x=\"228.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">97</text><text x=\"268.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">98</text><rect x=\"51\" y=\"33\" width=\"114\" height=\"46\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\" stroke-dasharray=\"4 3\"/></svg>",
    "answer": "76",
    "solution": "<ol><li>한 줄에 7개씩 있으므로 바로 아래 수는 7만큼 큽니다. 직사각형 안의 가장 작은 수를 □라 하면 6개의 수는 □, □+1, □+2, □+7, □+8, □+9입니다.</li><li>6개의 수의 합은 □×6+27입니다. (그림: 9×6+27=81)</li><li>□×6+27=429에서 □×6=402, □=67입니다.</li><li>6개의 수는 67, 68, 69, 74, 75, 76이므로 가장 큰 수는 76입니다.</li></ol>"
   },
   {
    "prompt": "<p>1부터 100까지 자연수를 다음 표와 같이 배열한 후 그림과 같이 직사각형 모양 안에 들어 있는 6개의 수를 더하면 그 합은 57입니다. 이와 같은 방법으로 또 다른 직사각형 모양 안에 들어 있는 6개의 수를 더했을 때 그 합이 501이라면 6개의 수 중에서 가장 큰 수는 무엇인가요?</p><svg viewBox=\"0 0 296 160\" style=\"width:100%;max-width:316px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"1부터 100까지 자연수를 한 줄에 7개씩 배열한 표와 가로 2칸, 세로 3칸 직사각형 묶음\"><rect x=\"1\" y=\"1\" width=\"294\" height=\"158\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"28.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">1</text><text x=\"68.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">2</text><text x=\"108.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">3</text><text x=\"148.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">4</text><text x=\"188.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">5</text><text x=\"228.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">6</text><text x=\"268.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">7</text><text x=\"28.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">8</text><text x=\"68.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">9</text><text x=\"108.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">10</text><text x=\"148.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">11</text><text x=\"188.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">12</text><text x=\"228.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">13</text><text x=\"268.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">14</text><text x=\"28.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">15</text><text x=\"68.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">16</text><text x=\"108.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">17</text><text x=\"148.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">18</text><text x=\"188.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">19</text><text x=\"228.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">20</text><text x=\"268.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">21</text><text x=\"28.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">22</text><text x=\"68.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">23</text><text x=\"108.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">24</text><text x=\"148.0\" y=\"116.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"68.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"148.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95</text><text x=\"188.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">96</text><text x=\"228.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">97</text><text x=\"268.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">98</text><rect x=\"51\" y=\"9\" width=\"74\" height=\"70\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\" stroke-dasharray=\"4 3\"/></svg>",
    "answer": "91",
    "solution": "<ol><li>한 줄에 7개씩 있으므로 바로 아래 수는 7만큼 큽니다. 직사각형 안의 가장 작은 수를 □라 하면 6개의 수는 □, □+1, □+7, □+8, □+14, □+15입니다.</li><li>6개의 수의 합은 □×6+45입니다. (그림: 2×6+45=57)</li><li>□×6+45=501에서 □×6=456, □=76입니다.</li><li>6개의 수는 76, 77, 83, 84, 90, 91이므로 가장 큰 수는 91입니다.</li></ol>"
   },
   {
    "prompt": "<p>1부터 100까지 자연수를 다음 표와 같이 배열한 후 그림과 같이 직사각형 모양 안에 들어 있는 6개의 수를 더하면 그 합은 90입니다. 이와 같은 방법으로 또 다른 직사각형 모양 안에 들어 있는 6개의 수를 더했을 때 그 합이 498이라면 6개의 수 중에서 가장 큰 수는 무엇인가요?</p><svg viewBox=\"0 0 336 160\" style=\"width:100%;max-width:356px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"1부터 100까지 자연수를 한 줄에 8개씩 배열한 표와 가로 3칸, 세로 2칸 직사각형 묶음\"><rect x=\"1\" y=\"1\" width=\"334\" height=\"158\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"28.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">1</text><text x=\"68.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">2</text><text x=\"108.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">3</text><text x=\"148.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">4</text><text x=\"188.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">5</text><text x=\"228.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">6</text><text x=\"268.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">7</text><text x=\"308.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">8</text><text x=\"28.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">9</text><text x=\"68.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">10</text><text x=\"108.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">11</text><text x=\"148.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">12</text><text x=\"188.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">13</text><text x=\"228.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">14</text><text x=\"268.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">15</text><text x=\"308.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">16</text><text x=\"28.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">17</text><text x=\"68.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">18</text><text x=\"108.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">19</text><text x=\"148.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">20</text><text x=\"188.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">21</text><text x=\"228.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">22</text><text x=\"268.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">23</text><text x=\"308.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">24</text><text x=\"28.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">25</text><text x=\"68.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">26</text><text x=\"108.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">27</text><text x=\"148.0\" y=\"116.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"68.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"188.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">93</text><text x=\"228.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">94</text><text x=\"268.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95</text><text x=\"308.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">96</text><rect x=\"51\" y=\"33\" width=\"114\" height=\"46\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\" stroke-dasharray=\"4 3\"/></svg>",
    "answer": "88",
    "solution": "<ol><li>한 줄에 8개씩 있으므로 바로 아래 수는 8만큼 큽니다. 직사각형 안의 가장 작은 수를 □라 하면 6개의 수는 □, □+1, □+2, □+8, □+9, □+10입니다.</li><li>6개의 수의 합은 □×6+30입니다. (그림: 10×6+30=90)</li><li>□×6+30=498에서 □×6=468, □=78입니다.</li><li>6개의 수는 78, 79, 80, 86, 87, 88이므로 가장 큰 수는 88입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-4": {
  "key": "simhwa41U6E3Mission4",
  "label": "며칠 동안의 날짜 합으로 몇 주 후의 날짜 구하기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>달력에서 어떤 주의 화요일부터 토요일까지 5일 동안의 날짜의 합이 45이었습니다. 이 주의 월요일부터 3주 후의 날짜는 며칠인가요?</p>",
    "answer": "27일",
    "solution": "<ol><li>화요일의 날짜를 □라 하면 5일 동안의 날짜는 □, □+1, …, □+4이고 합은 □×5+10입니다.</li><li>□×5=45−10=35이므로 □=7입니다. (7+8+9+10+11=45)</li><li>이 주의 월요일은 6일입니다.</li><li>3주 후는 21일 뒤이므로 6+21=27(일)입니다.</li></ol>"
   },
   {
    "prompt": "<p>달력에서 어떤 주의 목요일부터 토요일까지 3일 동안의 날짜의 합이 36이었습니다. 이 주의 월요일부터 2주 후의 날짜는 며칠인가요?</p>",
    "answer": "22일",
    "solution": "<ol><li>목요일의 날짜를 □라 하면 3일 동안의 날짜는 □, □+1, …, □+2이고 합은 □×3+3입니다.</li><li>□×3=36−3=33이므로 □=11입니다. (11+12+13=36)</li><li>이 주의 월요일은 8일입니다.</li><li>2주 후는 14일 뒤이므로 8+14=22(일)입니다.</li></ol>"
   },
   {
    "prompt": "<p>달력에서 어떤 주의 월요일부터 목요일까지 4일 동안의 날짜의 합이 34이었습니다. 이 주의 금요일부터 2주 후의 날짜는 며칠인가요?</p>",
    "answer": "25일",
    "solution": "<ol><li>월요일의 날짜를 □라 하면 4일 동안의 날짜는 □, □+1, …, □+3이고 합은 □×4+6입니다.</li><li>□×4=34−6=28이므로 □=7입니다. (7+8+9+10=34)</li><li>이 주의 금요일은 11일입니다.</li><li>2주 후는 14일 뒤이므로 11+14=25(일)입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-5": {
  "key": "simhwa41U6E3Mission5",
  "label": "묶어 나열한 수에서 몇 번째 묶음의 합 구하기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>홀수를 다음과 같이 묶어 나열하였습니다. 10번째 묶음 속에 들어 있는 수를 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">(1), (3, 5), (7, 9, 11), (13, 15, 17, 19), …</p>",
    "answer": "1000",
    "solution": "<ol><li>□번째 묶음에는 수가 □개 들어 있으므로 9번째 묶음까지 수는 1+2+…+9=45개입니다.</li><li>10번째 묶음은 46번째 홀수인 91부터 10개, 곧 91, 93, …, 109입니다.</li><li>처음 수와 마지막 수를 짝지으면 91+109=200이므로 합은 200×10÷2=1000입니다.</li></ol>"
   },
   {
    "prompt": "<p>홀수를 다음과 같이 묶어 나열하였습니다. 8번째 묶음 속에 들어 있는 수를 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">(1), (3, 5), (7, 9, 11), (13, 15, 17, 19), …</p>",
    "answer": "512",
    "solution": "<ol><li>□번째 묶음에는 수가 □개 들어 있으므로 7번째 묶음까지 수는 1+2+…+7=28개입니다.</li><li>8번째 묶음은 29번째 홀수인 57부터 8개, 곧 57, 59, …, 71입니다.</li><li>처음 수와 마지막 수를 짝지으면 57+71=128이므로 합은 128×8÷2=512입니다.</li></ol>"
   },
   {
    "prompt": "<p>짝수를 다음과 같이 묶어 나열하였습니다. 9번째 묶음 속에 들어 있는 수를 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">(2), (4, 6), (8, 10, 12), (14, 16, 18, 20), …</p>",
    "answer": "738",
    "solution": "<ol><li>□번째 묶음에는 수가 □개 들어 있으므로 8번째 묶음까지 수는 1+2+…+8=36개입니다.</li><li>9번째 묶음은 37번째 짝수인 74부터 9개, 곧 74, 76, …, 90입니다.</li><li>처음 수와 마지막 수를 짝지으면 74+90=164이므로 합은 164×9÷2=738입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-6": {
  "key": "simhwa41U6E3Mission6",
  "label": "이웃한 세 수의 합이 같은 십자 칸에서 수 찾기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 그림과 같이 가로, 세로 각각 12개의 네모 칸이 있고, 칸마다 모두 숫자가 하나씩 들어 있습니다. 가로줄에서 서로 이웃한 어느 세 수의 합도 20이고, 세로줄에서 서로 이웃한 어느 세 수의 합도 21입니다. 이때 색칠된 칸에 들어갈 수를 구하세요.</p><svg viewBox=\"0 0 324 324\" style=\"width:100%;max-width:364px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"가로 12칸과 세로 12칸이 한 칸에서 겹친 십자 모양, 색칠된 칸 하나\"><rect x=\"6\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"19.0\" y=\"201.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">5</text><rect x=\"32\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"58\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"110\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"136\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"162\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"188\" y=\"188\" width=\"26\" height=\"26\" fill=\"#c8c8c8\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"240\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"266\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"292\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"6\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"227.0\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">3</text><rect x=\"214\" y=\"32\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"58\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"84\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"136\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"162\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"214\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"240\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"266\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"292\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"227.0\" y=\"305.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">8</text></svg>",
    "answer": "5",
    "solution": "<ol><li>이웃한 세 칸의 합이 늘 같으므로 ㉮+㉯+㉰=㉯+㉰+㉱에서 ㉮=㉱입니다. 곧 세 칸마다 같은 수가 되풀이됩니다.</li><li>세로줄(위에서부터): 1번째 칸 3, 12번째 칸 8이므로 세 수가 3, 10, 8의 순서로 되풀이됩니다. 겹치는 칸은 세로줄의 8번째 칸이므로 10입니다.</li><li>가로줄(왼쪽부터): 1번째 칸 5이고 겹치는 칸(가로줄의 9번째 칸)이 10이므로, 세 수가 5, 5, 10의 순서로 되풀이됩니다.</li><li>색칠된 칸은 가로줄의 8번째 칸이므로 5입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같이 가로, 세로 각각 12개의 네모 칸이 있고, 칸마다 모두 숫자가 하나씩 들어 있습니다. 가로줄에서 서로 이웃한 어느 세 수의 합도 18이고, 세로줄에서 서로 이웃한 어느 세 수의 합도 17입니다. 이때 색칠된 칸에 들어갈 수를 구하세요.</p><svg viewBox=\"0 0 324 324\" style=\"width:100%;max-width:364px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"가로 12칸과 세로 12칸이 한 칸에서 겹친 십자 모양, 색칠된 칸 하나\"><rect x=\"6\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"19.0\" y=\"201.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">4</text><rect x=\"32\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"58\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"110\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"136\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"162\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"188\" y=\"188\" width=\"26\" height=\"26\" fill=\"#c8c8c8\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"240\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"266\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"292\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"6\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"227.0\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">2</text><rect x=\"214\" y=\"32\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"58\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"84\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"136\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"162\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"214\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"240\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"266\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"292\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"227.0\" y=\"305.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">9</text></svg>",
    "answer": "8",
    "solution": "<ol><li>이웃한 세 칸의 합이 늘 같으므로 ㉮+㉯+㉰=㉯+㉰+㉱에서 ㉮=㉱입니다. 곧 세 칸마다 같은 수가 되풀이됩니다.</li><li>세로줄(위에서부터): 1번째 칸 2, 12번째 칸 9이므로 세 수가 2, 6, 9의 순서로 되풀이됩니다. 겹치는 칸은 세로줄의 8번째 칸이므로 6입니다.</li><li>가로줄(왼쪽부터): 1번째 칸 4이고 겹치는 칸(가로줄의 9번째 칸)이 6이므로, 세 수가 4, 8, 6의 순서로 되풀이됩니다.</li><li>색칠된 칸은 가로줄의 8번째 칸이므로 8입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같이 가로, 세로 각각 12개의 네모 칸이 있고, 칸마다 모두 숫자가 하나씩 들어 있습니다. 가로줄에서 서로 이웃한 어느 세 수의 합도 22이고, 세로줄에서 서로 이웃한 어느 세 수의 합도 19입니다. 이때 색칠된 칸에 들어갈 수를 구하세요.</p><svg viewBox=\"0 0 324 324\" style=\"width:100%;max-width:364px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"가로 12칸과 세로 12칸이 한 칸에서 겹친 십자 모양, 색칠된 칸 하나\"><rect x=\"6\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"32\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"58\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"110\" y=\"110\" width=\"26\" height=\"26\" fill=\"#c8c8c8\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"136\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"162\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"188\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"240\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"266\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"292\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"305.0\" y=\"123.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">7</text><rect x=\"84\" y=\"6\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"97.0\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">4</text><rect x=\"84\" y=\"32\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"58\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"84\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"136\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"162\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"214\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"240\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"266\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"292\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"97.0\" y=\"305.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">6</text></svg>",
    "answer": "6",
    "solution": "<ol><li>이웃한 세 칸의 합이 늘 같으므로 ㉮+㉯+㉰=㉯+㉰+㉱에서 ㉮=㉱입니다. 곧 세 칸마다 같은 수가 되풀이됩니다.</li><li>세로줄(위에서부터): 1번째 칸 4, 12번째 칸 6이므로 세 수가 4, 9, 6의 순서로 되풀이됩니다. 겹치는 칸은 세로줄의 5번째 칸이므로 9입니다.</li><li>가로줄(왼쪽부터): 12번째 칸 7이고 겹치는 칸(가로줄의 4번째 칸)이 9이므로, 세 수가 9, 6, 7의 순서로 되풀이됩니다.</li><li>색칠된 칸은 가로줄의 5번째 칸이므로 6입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SIMHWA41_U6_POOLS = Object.assign(root.HSE_SIMHWA41_U6_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);
