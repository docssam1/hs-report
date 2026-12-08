// 2026-11-29: 4-1 실력 교재 검증 3문항(u1). 키는 실력 원문 id(4-1s-…). pool[0]은 원문(2026 답지에서 바뀐 문항은 바뀐 문제), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// u1(큰 수) 30항목. 답은 scratchpad poolwork-u1/verify.py로 완전 탐색·직접 계산해 대조했다. Mission 3(큰 수의 크기 비교)은 2026 답지 '문제 교체' 판(■로 가려진 수).
(function (root) {
  "use strict";
  const POOLS = {
 "4-1s-u1-e1-example-1-2": {
  "key": "silryeok41U1E1Example12",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>68239706에서 천만의 자리 수가 나타내는 값과 백의 자리 수의 차를 구하세요.</p>",
    "answer": "59999993",
    "solution": "<ol><li>68239706에서 천만의 자리 수가 나타내는 값은 60000000입니다.</li><li>백의 자리 수는 7입니다.</li><li>차는 60000000-7=59999993입니다.</li></ol>"
   },
   {
    "prompt": "<p>53718462에서 백만의 자리 수가 나타내는 값과 천의 자리 수의 차를 구하세요.</p>",
    "answer": "2999992",
    "solution": "<ol><li>53718462에서 백만의 자리 수가 나타내는 값은 3000000입니다.</li><li>천의 자리 수는 8입니다.</li><li>차는 3000000-8=2999992입니다.</li></ol>"
   },
   {
    "prompt": "<p>73560928에서 천만의 자리 수가 나타내는 값과 백의 자리 수의 차를 구하세요.</p>",
    "answer": "69999991",
    "solution": "<ol><li>73560928에서 천만의 자리 수가 나타내는 값은 70000000입니다.</li><li>백의 자리 수는 9입니다.</li><li>차는 70000000-9=69999991입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e1-example-1-3": {
  "key": "silryeok41U1E1Example13",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>3만 7500</th><td></td><td></td><td></td><td></td></tr><tr><th>25억 350만</th><td></td><td></td><td></td><td></td></tr></tbody></table>",
    "answer": "(3만 7500) 375만, 3750만, 3750, 375 · (25억 350만) 2503억 5000만, 2조 5035억, 2억 5035만, 2503만 5000",
    "solution": "<ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>3만 7500의 100배는 375만, 1000배는 3750만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 3750, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 375입니다.</li><li>25억 350만의 100배는 2503억 5000만, 1000배는 2조 5035억입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 2억 5035만, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 2503만 5000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>4만 2600</th><td></td><td></td><td></td><td></td></tr><tr><th>31억 70만</th><td></td><td></td><td></td><td></td></tr></tbody></table>",
    "answer": "(4만 2600) 426만, 4260만, 4260, 426 · (31억 70만) 3100억 7000만, 3조 1007억, 3억 1007만, 3100만 7000",
    "solution": "<ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>4만 2600의 100배는 426만, 1000배는 4260만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 4260, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 426입니다.</li><li>31억 70만의 100배는 3100억 7000만, 1000배는 3조 1007억입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 3억 1007만, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 3100만 7000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>5만 8300</th><td></td><td></td><td></td><td></td></tr><tr><th>17억 920만</th><td></td><td></td><td></td><td></td></tr></tbody></table>",
    "answer": "(5만 8300) 583만, 5830만, 5830, 583 · (17억 920만) 1709억 2000만, 1조 7092억, 1억 7092만, 1709만 2000",
    "solution": "<ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>5만 8300의 100배는 583만, 1000배는 5830만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 5830, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 583입니다.</li><li>17억 920만의 100배는 1709억 2000만, 1000배는 1조 7092억입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 1억 7092만, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 1709만 2000입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e1-mission-1": {
  "key": "silryeok41U1E1Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">3500675801300</div>",
    "answer": "삼조 오천육억 칠천오백팔십만 천삼백",
    "solution": "<ol><li>일의 자리부터 네 자리씩 끊으면 3 | 5006 | 7580 | 1300이고, 왼쪽부터 조, 억, 만, 일의 묶음입니다.</li><li>즉 3조 5006억 7580만 1300입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 3조 → 삼조, 5006억 → 오천육억</li><li>이어서 7580만 → 칠천오백팔십만, 1300 → 천삼백</li><li>따라서 삼조 오천육억 칠천오백팔십만 천삼백이라고 읽습니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">4070926300508</div>",
    "answer": "사조 칠백구억 이천육백삼십만 오백팔",
    "solution": "<ol><li>일의 자리부터 네 자리씩 끊으면 4 | 0709 | 2630 | 0508이고, 왼쪽부터 조, 억, 만, 일의 묶음입니다.</li><li>즉 4조 709억 2630만 508입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 4조 → 사조, 709억 → 칠백구억</li><li>이어서 2630만 → 이천육백삼십만, 508 → 오백팔</li><li>따라서 사조 칠백구억 이천육백삼십만 오백팔이라고 읽습니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">6203018450070</div>",
    "answer": "육조 이천삼십억 천팔백사십오만 칠십",
    "solution": "<ol><li>일의 자리부터 네 자리씩 끊으면 6 | 2030 | 1845 | 0070이고, 왼쪽부터 조, 억, 만, 일의 묶음입니다.</li><li>즉 6조 2030억 1845만 70입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 6조 → 육조, 2030억 → 이천삼십억</li><li>이어서 1845만 → 천팔백사십오만, 70 → 칠십</li><li>따라서 육조 이천삼십억 천팔백사십오만 칠십이라고 읽습니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e1-mission-2": {
  "key": "silryeok41U1E1Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">사천오백칠조 삼십이억 육백구십만 이</div>",
    "answer": "8개",
    "solution": "<ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>사천오백칠조 → 4507, 삼십이억 → 0032</li><li>육백구십만 → 0690, 이 → 0002</li><li>묶음을 차례로 붙여 쓰면 4507003206900002입니다.</li><li>묶음마다 0의 개수를 세어 더하면 1 + 2 + 2 + 3 = 8(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">삼천이십조 칠백억 오만 사십</div>",
    "answer": "11개",
    "solution": "<ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>삼천이십조 → 3020, 칠백억 → 0700</li><li>오만 → 0005, 사십 → 0040</li><li>묶음을 차례로 붙여 쓰면 3020070000050040입니다.</li><li>묶음마다 0의 개수를 세어 더하면 2 + 3 + 3 + 3 = 11(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">구천십이조 오십억 칠백만 삼백육</div>",
    "answer": "9개",
    "solution": "<ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>구천십이조 → 9012, 오십억 → 0050</li><li>칠백만 → 0700, 삼백육 → 0306</li><li>묶음을 차례로 붙여 쓰면 9012005007000306입니다.</li><li>묶음마다 0의 개수를 세어 더하면 1 + 3 + 3 + 2 = 9(개)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e1-mission-4": {
  "key": "silryeok41U1E1Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음에서 ㉠을 1000배 한 수에서 숫자 8이 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 한 수에서 숫자 2가 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 구십팔만 칠천육백오십사</li><li>㉡ 사백삼십이만 오천</li></ul>",
    "answer": "400000배",
    "solution": "<ol><li>㉠은 987654이고 1000배 하면 987654000입니다. 숫자 8은 80000000을 나타냅니다.</li><li>㉡은 4325000이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 43250입니다. 숫자 2는 200을 나타냅니다.</li><li>80000000÷200=400000이므로 400000배입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음에서 ㉠을 1000배 한 수에서 숫자 7이 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 한 수에서 숫자 1이 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 이십칠만 오천삼백팔십구</li><li>㉡ 육백사십일만 이천</li></ul>",
    "answer": "700000배",
    "solution": "<ol><li>㉠은 275389이고 1000배 하면 275389000입니다. 숫자 7은 70000000을 나타냅니다.</li><li>㉡은 6412000이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 64120입니다. 숫자 1은 100을 나타냅니다.</li><li>70000000÷100=700000이므로 700000배입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음에서 ㉠을 1000배 한 수에서 숫자 6이 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 한 수에서 숫자 3이 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 사십육만 팔천이백칠십오</li><li>㉡ 구백칠십삼만 오천</li></ul>",
    "answer": "200000배",
    "solution": "<ol><li>㉠은 468275이고 1000배 하면 468275000입니다. 숫자 6은 60000000을 나타냅니다.</li><li>㉡은 9735000이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 97350입니다. 숫자 3은 300을 나타냅니다.</li><li>60000000÷300=200000이므로 200000배입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e2-example-2-3": {
  "key": "silryeok41U1E2Example23",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 35□1□867768</li><li>㉡ 3561□5531481</li><li>㉢ 3560□6253462</li></ul>",
    "answer": "㉡, ㉢, ㉠",
    "solution": "<ol><li>㉠은 11자리 수이고 ㉡, ㉢은 12자리 수이므로 ㉠이 가장 작습니다.</li><li>㉡과 ㉢은 높은 자리부터 3561과 3560이므로 ㉡이 더 큽니다.</li><li>큰 수부터 쓰면 ㉡, ㉢, ㉠입니다.</li></ol>"
   },
   {
    "prompt": "<p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 5207□8□61349</li><li>㉡ 5□9□3172048</li><li>㉢ 5210□4□87562</li></ul>",
    "answer": "㉢, ㉠, ㉡",
    "solution": "<ol><li>㉡은 11자리 수이고 ㉠, ㉢은 12자리 수이므로 ㉡이 가장 작습니다.</li><li>㉠과 ㉢은 높은 자리부터 5207과 5210이므로 ㉢이 더 큽니다.</li><li>큰 수부터 쓰면 ㉢, ㉠, ㉡입니다.</li></ol>"
   },
   {
    "prompt": "<p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 8□4□0675213</li><li>㉡ 9□05□318726</li><li>㉢ 7□6□28413590</li></ul>",
    "answer": "㉢, ㉡, ㉠",
    "solution": "<ol><li>㉢은 12자리 수이고 ㉠, ㉡은 11자리 수이므로 ㉢이 가장 큽니다.</li><li>㉠과 ㉡은 가장 높은 자리 숫자가 8과 9이므로 ㉡이 더 큽니다.</li><li>큰 수부터 쓰면 ㉢, ㉡, ㉠입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e2-mission-3": {
  "key": "silryeok41U1E2Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 네 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 79<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>46<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>2006<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li><li>㉡ 798<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>53<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>0<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li><li>㉢ 7<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>010<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>0000</li><li>㉣ 7901<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>993<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4</li></ul>",
    "answer": "㉡, ㉢, ㉣, ㉠",
    "solution": "<ol><li>㉡은 10자리 수이고 나머지는 11자리 수이므로 ㉡이 가장 작습니다.</li><li>㉢이 가장 클 때는 79010990000이고, ㉣이 가장 작을 때는 79010993004이므로 ㉢&lt;㉣입니다.</li><li>㉣이 가장 클 때는 79019993994이고, ㉠이 가장 작을 때는 79046020060이므로 ㉣&lt;㉠입니다.</li><li>작은 수부터 쓰면 ㉡, ㉢, ㉣, ㉠입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 네 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 4<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>720<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>1500</li><li>㉡ 498<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>25<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>17</li><li>㉢ 4972<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>995<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>6</li><li>㉣ 486<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>17<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>9<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>3</li></ul>",
    "answer": "㉣, ㉠, ㉢, ㉡",
    "solution": "<ol><li>㉣은 10자리 수이고 나머지는 11자리 수이므로 ㉣이 가장 작습니다.</li><li>㉠이 가장 클 때는 49720991500이고, ㉢이 가장 작을 때는 49720995006이므로 ㉠&lt;㉢입니다.</li><li>㉢이 가장 클 때는 49729995996이고, ㉡이 가장 작을 때는 49802504017이므로 ㉢&lt;㉡입니다.</li><li>작은 수부터 쓰면 ㉣, ㉠, ㉢, ㉡입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 네 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 693<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>0<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>152</li><li>㉡ 6<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>2150<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>00</li><li>㉢ 692151<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4</li><li>㉣ 9<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>8<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>217</li></ul>",
    "answer": "㉣, ㉡, ㉢, ㉠",
    "solution": "<ol><li>㉣은 9자리 수이고 나머지는 10자리 수이므로 ㉣이 가장 작습니다.</li><li>㉡이 가장 클 때는 6921509900이고, ㉢이 가장 작을 때는 6921510004이므로 ㉡&lt;㉢입니다.</li><li>㉢이 가장 클 때는 6921519994이고, ㉠이 가장 작을 때는 6930000152이므로 ㉢&lt;㉠입니다.</li><li>작은 수부터 쓰면 ㉣, ㉡, ㉢, ㉠입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-example-3-3": {
  "key": "silryeok41U1E3Example33",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 4번 뛰어 세어 6조 100억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>10조 2400억</b><span aria-hidden=\"true\">—</span><b>10조 1200억</b><span aria-hidden=\"true\">—</span><b>10조</b><span aria-hidden=\"true\">—</span><b>9조 8800억</b><span aria-hidden=\"true\">—</span><b>9조 7600억</b></div>",
    "answer": "6조 4900억",
    "solution": "<ol><li>10조 2400억, 10조 1200억, 10조, …이므로 1200억씩 작아지는 뛰어 세기입니다.</li><li>6조 100억에서 거꾸로 1200억씩 4번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>6조 100억+1200억×4=6조 4900억입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 5번 뛰어 세어 3조 2000억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>8조 3500억</b><span aria-hidden=\"true\">—</span><b>8조 2000억</b><span aria-hidden=\"true\">—</span><b>8조 500억</b><span aria-hidden=\"true\">—</span><b>7조 9000억</b><span aria-hidden=\"true\">—</span><b>7조 7500억</b></div>",
    "answer": "3조 9500억",
    "solution": "<ol><li>8조 3500억, 8조 2000억, 8조 500억, …이므로 1500억씩 작아지는 뛰어 세기입니다.</li><li>3조 2000억에서 거꾸로 1500억씩 5번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>3조 2000억+1500억×5=3조 9500억입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 3번 뛰어 세어 2조 4300억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>5조 900억</b><span aria-hidden=\"true\">—</span><b>4조 9800억</b><span aria-hidden=\"true\">—</span><b>4조 8700억</b><span aria-hidden=\"true\">—</span><b>4조 7600억</b><span aria-hidden=\"true\">—</span><b>4조 6500억</b></div>",
    "answer": "2조 7600억",
    "solution": "<ol><li>5조 900억, 4조 9800억, 4조 8700억, …이므로 1100억씩 작아지는 뛰어 세기입니다.</li><li>2조 4300억에서 거꾸로 1100억씩 3번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>2조 4300억+1100억×3=2조 7600억입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-example-3-4": {
  "key": "silryeok41U1E3Example34",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 1000만에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>8000000</b><span aria-hidden=\"true\">—</span><b>8300000</b><span aria-hidden=\"true\">—</span><b>8600000</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "10100000",
    "solution": "<ol><li>300000씩 뛰어 센 것입니다.</li><li>10000000 바로 앞의 수는 9800000, 바로 뒤의 수는 10100000입니다.</li><li>10000000과의 차는 각각 200000, 100000이므로 가장 가까운 수는 10100000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 500만에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>3000000</b><span aria-hidden=\"true\">—</span><b>3700000</b><span aria-hidden=\"true\">—</span><b>4400000</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "5100000",
    "solution": "<ol><li>700000씩 뛰어 센 것입니다.</li><li>5000000 바로 앞의 수는 4400000, 바로 뒤의 수는 5100000입니다.</li><li>5000000과의 차는 각각 600000, 100000이므로 가장 가까운 수는 5100000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 1500만에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>12000000</b><span aria-hidden=\"true\">—</span><b>12450000</b><span aria-hidden=\"true\">—</span><b>12900000</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "15150000",
    "solution": "<ol><li>450000씩 뛰어 센 것입니다.</li><li>15000000 바로 앞의 수는 14700000, 바로 뒤의 수는 15150000입니다.</li><li>15000000과의 차는 각각 300000, 150000이므로 가장 가까운 수는 15150000입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-mission-5": {
  "key": "silryeok41U1E3Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 70000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>47000</b><span aria-hidden=\"true\">—</span><b>50500</b><span aria-hidden=\"true\">—</span><b>54000</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "71500",
    "solution": "<ol><li>3500씩 뛰어 센 것입니다.</li><li>70000 바로 앞의 수는 68000, 바로 뒤의 수는 71500입니다.</li><li>70000과의 차는 각각 2000, 1500이므로 가장 가까운 수는 71500입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 60000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>23000</b><span aria-hidden=\"true\">—</span><b>27500</b><span aria-hidden=\"true\">—</span><b>32000</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "59000",
    "solution": "<ol><li>4500씩 뛰어 센 것입니다.</li><li>60000 바로 앞의 수는 59000, 바로 뒤의 수는 63500입니다.</li><li>60000과의 차는 각각 1000, 3500이므로 가장 가까운 수는 59000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 100000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>81000</b><span aria-hidden=\"true\">—</span><b>83800</b><span aria-hidden=\"true\">—</span><b>86600</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "100600",
    "solution": "<ol><li>2800씩 뛰어 센 것입니다.</li><li>100000 바로 앞의 수는 97800, 바로 뒤의 수는 100600입니다.</li><li>100000과의 차는 각각 2200, 600이므로 가장 가까운 수는 100600입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-mission-2": {
  "key": "silryeok41U1E3Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 수에서 100만씩 5번 뛰어서 센 다음 다시 만씩 3번 뛰어서 센 수는 8250000이다. 어떤 수를 구하세요.</p>",
    "answer": "3220000",
    "solution": "<ol><li>100만씩 5번 뛰어 세면 5000000만큼, 만씩 3번 뛰어 세면 30000만큼 커집니다.</li><li>어떤 수는 8250000-30000-5000000=3220000입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 10만씩 4번 뛰어서 센 다음 다시 천씩 6번 뛰어서 센 수는 7342000이다. 어떤 수를 구하세요.</p>",
    "answer": "6936000",
    "solution": "<ol><li>10만씩 4번 뛰어 세면 400000만큼, 천씩 6번 뛰어 세면 6000만큼 커집니다.</li><li>어떤 수는 7342000-6000-400000=6936000입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 1000만씩 3번 뛰어서 센 다음 다시 10만씩 7번 뛰어서 센 수는 52800000이다. 어떤 수를 구하세요.</p>",
    "answer": "22100000",
    "solution": "<ol><li>1000만씩 3번 뛰어 세면 30000000만큼, 10만씩 7번 뛰어 세면 700000만큼 커집니다.</li><li>어떤 수는 52800000-700000-30000000=22100000입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-mission-3": {
  "key": "silryeok41U1E3Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 수에서 500만씩 3번 커진 수와 300만씩 3번 작아진 수의 차는 얼마인가요?</p>",
    "answer": "2400만",
    "solution": "<ol><li>커진 수는 어떤 수보다 1500만 크고, 작아진 수는 어떤 수보다 900만 작습니다.</li><li>두 수의 차는 1500만+900만=2400만입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 400만씩 5번 커진 수와 200만씩 4번 작아진 수의 차는 얼마인가요?</p>",
    "answer": "2800만",
    "solution": "<ol><li>커진 수는 어떤 수보다 2000만 크고, 작아진 수는 어떤 수보다 800만 작습니다.</li><li>두 수의 차는 2000만+800만=2800만입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 3억씩 2번 커진 수와 7000만씩 3번 작아진 수의 차는 얼마인가요?</p>",
    "answer": "8억 1000만",
    "solution": "<ol><li>커진 수는 어떤 수보다 6억 크고, 작아진 수는 어떤 수보다 2억 1000만 작습니다.</li><li>두 수의 차는 6억+2억 1000만=8억 1000만입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-mission-6": {
  "key": "silryeok41U1E3Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 100번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">542750, 543750, 553750, 554750, 564750, …</div>",
    "answer": "1082750",
    "solution": "<ol><li>1000, 10000씩 번갈아 커지는 규칙입니다.</li><li>100번째 수까지는 99번 뛰어 세므로 1000씩 50번, 10000씩 49번 커집니다.</li><li>542750+1000×50+10000×49=1082750입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 50번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">315400, 315600, 317600, 317800, 319800, …</div>",
    "answer": "368400",
    "solution": "<ol><li>200, 2000씩 번갈아 커지는 규칙입니다.</li><li>50번째 수까지는 49번 뛰어 세므로 200씩 25번, 2000씩 24번 커집니다.</li><li>315400+200×25+2000×24=368400입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 80번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">270380, 270880, 275880, 276380, 281380, …</div>",
    "answer": "485380",
    "solution": "<ol><li>500, 5000씩 번갈아 커지는 규칙입니다.</li><li>80번째 수까지는 79번 뛰어 세므로 500씩 40번, 5000씩 39번 커집니다.</li><li>270380+500×40+5000×39=485380입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e4-example-4-2": {
  "key": "silryeok41U1E4Example42",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어느 공원의 입장료가 어른은 7800원, 어린이는 3900원이다. 한 달 동안 입장객 수는 어른이 10000명이고 어린이가 100000명이다. 이 공원의 한 달 동안의 입장료가 모두 468390000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p>",
    "answer": "100명",
    "solution": "<ol><li>지금 입장료는 7800×10000+3900×100000=468000000(원)입니다.</li><li>모자라는 돈은 468390000-468000000=390000(원)입니다.</li><li>390000÷3900=100이므로 어린이가 100명 더 입장해야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 공원의 입장료가 어른은 6500원, 어린이는 3200원이다. 한 달 동안 입장객 수는 어른이 20000명이고 어린이가 50000명이다. 이 공원의 한 달 동안의 입장료가 모두 290480000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p>",
    "answer": "150명",
    "solution": "<ol><li>지금 입장료는 6500×20000+3200×50000=290000000(원)입니다.</li><li>모자라는 돈은 290480000-290000000=480000(원)입니다.</li><li>480000÷3200=150이므로 어린이가 150명 더 입장해야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 공원의 입장료가 어른은 9200원, 어린이는 4600원이다. 한 달 동안 입장객 수는 어른이 30000명이고 어린이가 80000명이다. 이 공원의 한 달 동안의 입장료가 모두 644920000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p>",
    "answer": "200명",
    "solution": "<ol><li>지금 입장료는 9200×30000+4600×80000=644000000(원)입니다.</li><li>모자라는 돈은 644920000-644000000=920000(원)입니다.</li><li>920000÷4600=200이므로 어린이가 200명 더 입장해야 합니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e4-example-4-3": {
  "key": "silryeok41U1E4Example43",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어머니께서는 은행에서 1760000원을 10만 원짜리 수표와 만 원짜리 지폐로 찾으려고 한다. 수표와 지폐의 수를 같게 찾으려면 10만 원짜리 수표와 만 원짜리 지폐를 각각 몇 장씩 찾아야 하나요?</p>",
    "answer": "각각 16장",
    "solution": "<ol><li>10만 원짜리 1장과 만 원짜리 1장을 한 묶음으로 하면 한 묶음은 100000+10000=110000(원)입니다.</li><li>1760000÷110000=16이므로 각각 16장씩 찾아야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>어머니께서는 은행에서 2970000원을 10만 원짜리 수표와 만 원짜리 지폐로 찾으려고 한다. 수표와 지폐의 수를 같게 찾으려면 10만 원짜리 수표와 만 원짜리 지폐를 각각 몇 장씩 찾아야 하나요?</p>",
    "answer": "각각 27장",
    "solution": "<ol><li>10만 원짜리 1장과 만 원짜리 1장을 한 묶음으로 하면 한 묶음은 100000+10000=110000(원)입니다.</li><li>2970000÷110000=27이므로 각각 27장씩 찾아야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>어머니께서는 은행에서 528000원을 만 원짜리 지폐와 천 원짜리 지폐로 찾으려고 한다. 두 지폐의 수를 같게 찾으려면 만 원짜리 지폐와 천 원짜리 지폐를 각각 몇 장씩 찾아야 하나요?</p>",
    "answer": "각각 48장",
    "solution": "<ol><li>만 원짜리 1장과 천 원짜리 1장을 한 묶음으로 하면 한 묶음은 10000+1000=11000(원)입니다.</li><li>528000÷11000=48이므로 각각 48장씩 찾아야 합니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e4-mission-1": {
  "key": "silryeok41U1E4Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>은행에 예금한 5280만 원을 백만 원짜리와 십만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 백만 원짜리와 십만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p>",
    "answer": "백만 원짜리 52장, 십만 원짜리 8장",
    "solution": "<ol><li>수표의 수를 가장 적게 하려면 백만 원짜리 수표를 될 수 있는 대로 많이 받아야 합니다.</li><li>5280만 원은 백만 원이 52개, 십만 원이 8개인 수입니다.</li><li>따라서 백만 원짜리 52장, 십만 원짜리 8장을 받습니다.</li></ol>"
   },
   {
    "prompt": "<p>은행에 예금한 3470만 원을 백만 원짜리와 십만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 백만 원짜리와 십만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p>",
    "answer": "백만 원짜리 34장, 십만 원짜리 7장",
    "solution": "<ol><li>수표의 수를 가장 적게 하려면 백만 원짜리 수표를 될 수 있는 대로 많이 받아야 합니다.</li><li>3470만 원은 백만 원이 34개, 십만 원이 7개인 수입니다.</li><li>따라서 백만 원짜리 34장, 십만 원짜리 7장을 받습니다.</li></ol>"
   },
   {
    "prompt": "<p>은행에 예금한 6억 2300만 원을 천만 원짜리와 백만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 천만 원짜리와 백만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p>",
    "answer": "천만 원짜리 62장, 백만 원짜리 3장",
    "solution": "<ol><li>수표의 수를 가장 적게 하려면 천만 원짜리 수표를 될 수 있는 대로 많이 받아야 합니다.</li><li>6억 2300만 원은 천만 원이 62개, 백만 원이 3개인 수입니다.</li><li>따라서 천만 원짜리 62장, 백만 원짜리 3장을 받습니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e4-mission-4": {
  "key": "silryeok41U1E4Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>구세군 단체의 자선냄비 모금액이 3787000원이다. 이 금액을 오만 원, 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐는 최소 몇 장인가요?</p>",
    "answer": "81장",
    "solution": "<ol><li>지폐 수를 가장 적게 하려면 큰 지폐부터 될 수 있는 대로 많이 바꿉니다.</li><li>3787000원은 오만 원짜리 75장, 만 원짜리 3장, 오천 원짜리 1장, 천 원짜리 2장으로 바꿀 수 있습니다.</li><li>지폐는 최소 75+3+1+2=81(장)입니다.</li></ol>"
   },
   {
    "prompt": "<p>구세군 단체의 자선냄비 모금액이 2946000원이다. 이 금액을 오만 원, 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐는 최소 몇 장인가요?</p>",
    "answer": "64장",
    "solution": "<ol><li>지폐 수를 가장 적게 하려면 큰 지폐부터 될 수 있는 대로 많이 바꿉니다.</li><li>2946000원은 오만 원짜리 58장, 만 원짜리 4장, 오천 원짜리 1장, 천 원짜리 1장으로 바꿀 수 있습니다.</li><li>지폐는 최소 58+4+1+1=64(장)입니다.</li></ol>"
   },
   {
    "prompt": "<p>구세군 단체의 자선냄비 모금액이 4173000원이다. 이 금액을 오만 원, 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐는 최소 몇 장인가요?</p>",
    "answer": "88장",
    "solution": "<ol><li>지폐 수를 가장 적게 하려면 큰 지폐부터 될 수 있는 대로 많이 바꿉니다.</li><li>4173000원은 오만 원짜리 83장, 만 원짜리 2장, 오천 원짜리 0장, 천 원짜리 3장으로 바꿀 수 있습니다.</li><li>지폐는 최소 83+2+0+3=88(장)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e4-mission-6": {
  "key": "silryeok41U1E4Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>만 원짜리 59장</li><li>오천 원짜리 80장</li><li>천 원짜리 5483장</li><li>오백 원짜리 200개</li><li>백 원짜리 54860개</li></ul>",
    "answer": "12059000원",
    "solution": "<ol><li>만 원짜리는 590000원, 오천 원짜리는 400000원, 천 원짜리는 5483000원입니다.</li><li>오백 원짜리는 100000원, 백 원짜리는 5486000원입니다.</li><li>모두 590000+400000+5483000+100000+5486000=12059000(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>만 원짜리 73장</li><li>오천 원짜리 64장</li><li>천 원짜리 4927장</li><li>오백 원짜리 380개</li><li>백 원짜리 36150개</li></ul>",
    "answer": "9782000원",
    "solution": "<ol><li>만 원짜리는 730000원, 오천 원짜리는 320000원, 천 원짜리는 4927000원입니다.</li><li>오백 원짜리는 190000원, 백 원짜리는 3615000원입니다.</li><li>모두 730000+320000+4927000+190000+3615000=9782000(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>만 원짜리 46장</li><li>오천 원짜리 125장</li><li>천 원짜리 6318장</li><li>오백 원짜리 540개</li><li>백 원짜리 48270개</li></ul>",
    "answer": "12500000원",
    "solution": "<ol><li>만 원짜리는 460000원, 오천 원짜리는 625000원, 천 원짜리는 6318000원입니다.</li><li>오백 원짜리는 270000원, 백 원짜리는 4827000원입니다.</li><li>모두 460000+625000+6318000+270000+4827000=12500000(원)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e5-example-5-1": {
  "key": "silryeok41U1E5Example51",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.</li><li>㉡ 천만의 자리 수는 4, 만의 자리 수는 7이다.</li><li>㉢ 천만의 자리 수와 십의 자리 수의 합은 9이다.</li><li>㉣ 억의 자리 수는 백의 자리 수의 4배이다.</li></ul>",
    "answer": "1840376259",
    "solution": "<ol><li>㉡, ㉢에서 천만의 자리 수는 4, 만의 자리 수는 7, 십의 자리 수는 9-4=5입니다.</li><li>㉣에서 (억, 백)은 (4, 1) 또는 (8, 2)인데 4는 이미 썼으므로 억의 자리 수는 8, 백의 자리 수는 2입니다.</li><li>남은 숫자 0, 1, 3, 6, 9를 십억, 백만, 십만, 천, 일의 자리에 작은 수부터 넣되 십억의 자리에는 0이 올 수 없으므로 1을 넣습니다.</li><li>가장 작은 수는 1840376259입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.</li><li>㉡ 천만의 자리 수는 3, 만의 자리 수는 6이다.</li><li>㉢ 천만의 자리 수와 십의 자리 수의 합은 8이다.</li><li>㉣ 억의 자리 수는 백의 자리 수의 2배이다.</li></ul>",
    "answer": "1430768259",
    "solution": "<ol><li>㉡, ㉢에서 천만의 자리 수는 3, 만의 자리 수는 6, 십의 자리 수는 8-3=5입니다.</li><li>㉣에서 (억, 백)은 (2, 1), (4, 2), (8, 4) 중 하나입니다(6은 이미 썼으므로 (6, 3)은 안 됩니다).</li><li>가장 작게 하려면 십억의 자리에 1을 넣어야 하므로 (억, 백)은 (4, 2) 또는 (8, 4)이고, 억의 자리가 작은 (4, 2)를 고릅니다.</li><li>남은 숫자 0, 7, 8, 9를 백만, 십만, 천, 일의 자리에 작은 수부터 넣으면 1430768259입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.</li><li>㉡ 천만의 자리 수는 2, 만의 자리 수는 9이다.</li><li>㉢ 천만의 자리 수와 십의 자리 수의 합은 7이다.</li><li>㉣ 억의 자리 수는 백의 자리 수의 3배이다.</li></ul>",
    "answer": "4320697158",
    "solution": "<ol><li>㉡, ㉢에서 천만의 자리 수는 2, 만의 자리 수는 9, 십의 자리 수는 7-2=5입니다.</li><li>㉣에서 (억, 백)은 (3, 1), (6, 2), (9, 3) 중 하나인데 2와 9는 이미 썼으므로 억의 자리 수는 3, 백의 자리 수는 1입니다.</li><li>남은 숫자 0, 4, 6, 7, 8 중에서 십억의 자리에는 0이 올 수 없으므로 4를 넣습니다.</li><li>남은 0, 6, 7, 8을 백만, 십만, 천, 일의 자리에 작은 수부터 넣으면 4320697158입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e5-mission-1": {
  "key": "silryeok41U1E5Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 6, 0, 3, 5, 2, 8, 1을 한 번씩 사용하여 만든 일곱 자리 자연수이다.</li><li>㉡ 6850000보다 크고 6860000보다 작다.</li><li>㉢ 백의 자리 수는 1이다.</li><li>㉣ 일의 자리 수는 십의 자리 수보다 3 큰 수이다.</li></ul>",
    "answer": "6852103",
    "solution": "<ol><li>㉡에서 높은 세 자리는 6, 8, 5입니다.</li><li>㉢에서 백의 자리 수는 1이고, 남은 숫자는 0, 2, 3입니다.</li><li>㉣에서 십의 자리 수와 일의 자리 수는 0과 3이고, 천의 자리 수는 2입니다.</li><li>구하는 수는 6852103입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 7, 1, 4, 9, 0, 5, 3을 한 번씩 사용하여 만든 일곱 자리 자연수이다.</li><li>㉡ 7490000보다 크고 7500000보다 작다.</li><li>㉢ 백의 자리 수는 5이다.</li><li>㉣ 일의 자리 수는 십의 자리 수보다 3 큰 수이다.</li></ul>",
    "answer": "7491503",
    "solution": "<ol><li>㉡에서 높은 세 자리는 7, 4, 9입니다.</li><li>㉢에서 백의 자리 수는 5이고, 남은 숫자는 0, 1, 3입니다.</li><li>㉣에서 십의 자리 수와 일의 자리 수는 0과 3이고, 천의 자리 수는 1입니다.</li><li>구하는 수는 7491503입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 4, 8, 2, 6, 0, 9, 7을 한 번씩 사용하여 만든 일곱 자리 자연수이다.</li><li>㉡ 2860000보다 크고 2870000보다 작다.</li><li>㉢ 백의 자리 수는 0이다.</li><li>㉣ 일의 자리 수는 십의 자리 수보다 5 큰 수이다.</li></ul>",
    "answer": "2867049",
    "solution": "<ol><li>㉡에서 높은 세 자리는 2, 8, 6입니다.</li><li>㉢에서 백의 자리 수는 0이고, 남은 숫자는 4, 7, 9입니다.</li><li>㉣에서 십의 자리 수와 일의 자리 수는 4와 9이고, 천의 자리 수는 7입니다.</li><li>구하는 수는 2867049입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e5-mission-2": {
  "key": "silryeok41U1E5Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 8자리 자연수이다.</li><li>㉡ 천만의 자리 수는 만의 자리 수의 4배이다.</li><li>㉢ 백만의 자리 수와 천의 자리 수의 합은 10이다.</li></ul>",
    "answer": "89721654",
    "solution": "<ol><li>㉡에서 (천만, 만)은 (4, 1) 또는 (8, 2)이고, 가장 크게 하려면 천만의 자리 수는 8, 만의 자리 수는 2입니다.</li><li>㉢에서 백만의 자리에 가장 큰 9를 넣으면 천의 자리 수는 1입니다.</li><li>남은 숫자 3, 4, 5, 6, 7을 십만, 백, 십, 일의 자리에 큰 수부터 넣습니다.</li><li>가장 큰 수는 89721654입니다.</li></ol>"
   },
   {
    "prompt": "<p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 8자리 자연수이다.</li><li>㉡ 천만의 자리 수는 만의 자리 수의 3배이다.</li><li>㉢ 십만의 자리 수와 백의 자리 수의 합은 9이다.</li></ul>",
    "answer": "98736254",
    "solution": "<ol><li>㉡에서 (천만, 만)은 (3, 1), (6, 2), (9, 3)이고, 가장 크게 하려면 천만의 자리 수는 9, 만의 자리 수는 3입니다.</li><li>백만의 자리에는 남은 수 중 가장 큰 8을 넣습니다.</li><li>㉢에서 십만과 백의 자리 수의 합이 9이므로 십만의 자리를 가장 크게 하면 7과 2입니다.</li><li>남은 숫자 0, 1, 4, 5, 6을 천, 십, 일의 자리에 큰 수부터 넣으면 98736254입니다.</li></ol>"
   },
   {
    "prompt": "<p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 8자리 자연수이다.</li><li>㉡ 천만의 자리 수는 천의 자리 수의 2배이다.</li><li>㉢ 백만의 자리 수와 십의 자리 수의 합은 11이다.</li></ul>",
    "answer": "89764523",
    "solution": "<ol><li>㉡에서 천만의 자리 수는 천의 자리 수의 2배이므로 천만의 자리 수는 가장 큰 8, 천의 자리 수는 4입니다.</li><li>㉢에서 백만의 자리에 가장 큰 9를 넣으면 십의 자리 수는 2입니다.</li><li>남은 숫자 0, 1, 3, 5, 6, 7을 십만, 만, 백, 일의 자리에 큰 수부터 넣습니다.</li><li>가장 큰 수는 89764523입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e5-mission-3": {
  "key": "silryeok41U1E5Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 만족시키는 다섯 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 48573이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 3개의 위치를 바꾼 수는 73845이다.</li></ul>",
    "answer": "78543",
    "solution": "<ol><li>(2)에서 바꾸지 않은 두 자리는 (1)에서 맞바꾼 자리이므로 처음 수와 73845에서 그 두 자리 숫자는 같습니다.</li><li>48573과 73845를 비교하면 만의 자리 4와 7, 십의 자리 7과 4가 서로 맞바뀌어 있습니다. 그러므로 처음 수의 만의 자리는 7, 십의 자리는 4입니다.</li><li>나머지 천, 백, 일의 자리는 (1)에서 바꾸지 않았으므로 48573과 같은 8, 5, 3입니다.</li><li>처음 수는 78543입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 만족시키는 다섯 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 13867이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 3개의 위치를 바꾼 수는 68713이다.</li></ul>",
    "answer": "63817",
    "solution": "<ol><li>(2)에서 바꾸지 않은 두 자리는 (1)에서 맞바꾼 자리이므로 처음 수와 68713에서 (1)에서 맞바꾼 두 자리 숫자는 같습니다.</li><li>13867과 68713을 비교하면 만의 자리 1과 6, 십의 자리 6과 1이 서로 맞바뀌어 있습니다. 그러므로 처음 수의 만의 자리는 6, 십의 자리는 1입니다.</li><li>나머지 천, 백, 일의 자리는 13867과 같은 3, 8, 7입니다.</li><li>처음 수는 63817입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 만족시키는 다섯 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 92514이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 3개의 위치를 바꾼 수는 54921이다.</li></ul>",
    "answer": "52914",
    "solution": "<ol><li>처음 수와 54921에서 (1)에서 맞바꾼 두 자리 숫자는 같습니다.</li><li>92514와 54921을 비교하면 만의 자리 9와 5, 백의 자리 5와 9가 서로 맞바뀌어 있습니다. 그러므로 처음 수의 만의 자리는 5, 백의 자리는 9입니다.</li><li>나머지 천, 십, 일의 자리는 92514와 같은 2, 1, 4입니다.</li><li>처음 수는 52914입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e5-mission-4": {
  "key": "silryeok41U1E5Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 2개 있는 6자리 수이다.</li><li>· 십만의 자리 수와 백의 자리 수의 합은 나머지 자리 수의 합과 같다.</li></ul>",
    "answer": "100111",
    "solution": "<ol><li>가장 작은 수를 만들려면 십만의 자리에 1, 그다음 높은 자리부터 0을 2개 넣습니다(만, 천의 자리).</li><li>남은 백, 십, 일의 자리는 0이 아닙니다. 십만과 백의 자리 수의 합(1+백)이 십과 일의 자리 수의 합과 같아야 합니다.</li><li>백의 자리를 가장 작은 1로 하면 합은 2이고, 십과 일의 자리는 1, 1입니다.</li><li>가장 작은 수는 100111입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 3개 있는 7자리 수이다.</li><li>· 백만의 자리 수와 십의 자리 수의 합은 나머지 자리 수의 합과 같다.</li></ul>",
    "answer": "1000111",
    "solution": "<ol><li>가장 작은 수를 만들려면 백만의 자리에 1, 그다음 높은 자리부터 0을 3개 넣습니다(십만, 만, 천의 자리).</li><li>남은 백, 십, 일의 자리는 0이 아닙니다. 1+(십의 자리 수)가 (백의 자리 수)+(일의 자리 수)와 같아야 합니다.</li><li>백의 자리를 가장 작은 1로 하면 십의 자리와 일의 자리 수가 같아야 하므로 가장 작게 1, 1입니다.</li><li>가장 작은 수는 1000111입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 1개 있는 6자리 수이다.</li><li>· 십만의 자리 수와 십의 자리 수의 합은 나머지 자리 수의 합과 같다.</li></ul>",
    "answer": "101121",
    "solution": "<ol><li>가장 작은 수를 만들려면 십만의 자리에 1, 만의 자리에 0을 넣습니다.</li><li>남은 천, 백, 십, 일의 자리는 0이 아닙니다. 1+(십의 자리 수)가 (천)+(백)+(일)의 자리 수의 합과 같아야 합니다.</li><li>천, 백의 자리를 가장 작은 1, 1로 하면 1+(십)=2+(일)이므로 십의 자리는 일의 자리보다 1 큽니다. 일의 자리를 가장 작은 1로 하면 십의 자리는 2입니다.</li><li>가장 작은 수는 101121입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-example-6-1": {
  "key": "silryeok41U1E6Example61",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>0에서 9까지 숫자를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 50억에 가장 가까운 수를 구하세요.</p>",
    "answer": "5012346789",
    "solution": "<ol><li>50억보다 큰 수 중 가장 가까운 수는 5로 시작하고 나머지를 작은 수부터 쓴 5012346789입니다. 50억과의 차는 12346789입니다.</li><li>50억보다 작은 수 중 가장 가까운 수는 4로 시작하고 나머지를 큰 수부터 쓴 4987653210입니다. 50억과의 차는 12346790입니다.</li><li>차가 더 작은 5012346789가 50억에 가장 가까운 수입니다.</li></ol>"
   },
   {
    "prompt": "<p>0에서 9까지 숫자를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 30억에 가장 가까운 수를 구하세요.</p>",
    "answer": "2987654310",
    "solution": "<ol><li>30억보다 큰 수 중 가장 가까운 수는 3012456789입니다. 30억과의 차는 12456789입니다.</li><li>30억보다 작은 수 중 가장 가까운 수는 2로 시작하고 나머지를 큰 수부터 쓴 2987654310입니다. 30억과의 차는 12345690입니다.</li><li>차가 더 작은 2987654310이 30억에 가장 가까운 수입니다.</li></ol>"
   },
   {
    "prompt": "<p>0에서 9까지 숫자를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 70억에 가장 가까운 수를 구하세요.</p>",
    "answer": "7012345689",
    "solution": "<ol><li>70억보다 큰 수 중 가장 가까운 수는 7012345689입니다. 70억과의 차는 12345689입니다.</li><li>70억보다 작은 수 중 가장 가까운 수는 6987543210입니다. 70억과의 차는 12456790입니다.</li><li>차가 더 작은 7012345689가 70억에 가장 가까운 수입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-example-6-3": {
  "key": "silryeok41U1E6Example63",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"number-card\">25</span>, <span class=\"number-card\">67</span>, <span class=\"number-card\">71</span>, <span class=\"number-card\">34</span>의 수 카드를 이어 붙여서 만든 8자리의 자연수 중에서 2천만 보다 크고 5천만 보다 작은 수는 모두 몇 개인가요?</p>",
    "answer": "12개",
    "solution": "<ol><li>2천만보다 크고 5천만보다 작으려면 맨 앞 카드가 25, 34 중 하나여야 합니다.</li><li>맨 앞 카드를 정하면 나머지 카드 3장을 늘어놓는 방법은 3×2×1=6(가지)입니다.</li><li>모두 2×6=12(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">48</span>, <span class=\"number-card\">13</span>, <span class=\"number-card\">92</span>, <span class=\"number-card\">56</span>의 수 카드를 이어 붙여서 만든 8자리의 자연수 중에서 4천만 보다 크고 9천만 보다 작은 수는 모두 몇 개인가요?</p>",
    "answer": "12개",
    "solution": "<ol><li>4천만보다 크고 9천만보다 작으려면 맨 앞 카드가 48, 56 중 하나여야 합니다.</li><li>맨 앞 카드를 정하면 나머지 카드 3장을 늘어놓는 방법은 3×2×1=6(가지)입니다.</li><li>모두 2×6=12(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">52</span>, <span class=\"number-card\">19</span>, <span class=\"number-card\">74</span>, <span class=\"number-card\">38</span>의 수 카드를 이어 붙여서 만든 8자리의 자연수 중에서 3천만 보다 크고 8천만 보다 작은 수는 모두 몇 개인가요?</p>",
    "answer": "18개",
    "solution": "<ol><li>3천만보다 크고 8천만보다 작으려면 맨 앞 카드가 38, 52, 74 중 하나여야 합니다.</li><li>맨 앞 카드를 정하면 나머지 카드 3장을 늘어놓는 방법은 3×2×1=6(가지)입니다.</li><li>모두 3×6=18(개)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-example-6-4": {
  "key": "silryeok41U1E6Example64",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>서로 다른 3장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 3번까지 사용하여 여덟 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 38849912이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 5, 뒤집힌 카드, 0\"><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\" style=\"background:#a4a4a4;border-color:#787878\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">0</span></div>",
    "answer": "88855500",
    "solution": "<ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(5 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=8일 때 가장 큰 수는 88855500, 가장 작은 수는 50005588이고 차는 88855500-50005588=38849912입니다.</li><li>다른 숫자는 차가 38849912가 되지 않으므로 가장 큰 수는 88855500입니다.</li></ol>"
   },
   {
    "prompt": "<p>서로 다른 3장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 3번까지 사용하여 여덟 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 47729923이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 3, 뒤집힌 카드, 0\"><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\" style=\"background:#a4a4a4;border-color:#787878\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">0</span></div>",
    "answer": "77733300",
    "solution": "<ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(3 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=7일 때 가장 큰 수는 77733300, 가장 작은 수는 30003377이고 차는 77733300-30003377=47729923입니다.</li><li>다른 숫자는 차가 47729923이 되지 않으므로 가장 큰 수는 77733300입니다.</li></ol>"
   },
   {
    "prompt": "<p>서로 다른 3장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 3번까지 사용하여 여덟 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 59939901이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 9, 뒤집힌 카드, 0\"><span class=\"source41-number-card\">9</span><span class=\"source41-number-card\" style=\"background:#a4a4a4;border-color:#787878\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">0</span></div>",
    "answer": "99944400",
    "solution": "<ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(9 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=4일 때 가장 큰 수는 99944400, 가장 작은 수는 40004499이고 차는 99944400-40004499=59939901입니다.</li><li>다른 숫자는 차가 59939901이 되지 않으므로 가장 큰 수는 99944400입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-mission-1": {
  "key": "silryeok41U1E6Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"number-card\">0</span>, <span class=\"number-card\">3</span>, <span class=\"number-card\">4</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">9</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 십만 자리의 수가 4, 백의 자리 수가 9인 가장 큰 일곱 자리의 자연수를 구하세요.</p>",
    "answer": "9477943",
    "solution": "<ol><li>십만의 자리에 4, 백의 자리에 9를 놓습니다.</li><li>남은 카드는 0, 0, 3, 3, 4, 7, 7, 9입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 백만 9, 만 7, 천 7, 십 4, 일 3입니다.</li><li>가장 큰 수는 9477943입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">1</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">5</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">8</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 십만 자리의 수가 6, 백의 자리 수가 8인 가장 큰 일곱 자리의 자연수를 구하세요.</p>",
    "answer": "8665852",
    "solution": "<ol><li>십만의 자리에 6, 백의 자리에 8을 놓습니다.</li><li>남은 카드는 1, 1, 2, 2, 5, 5, 6, 8입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 백만 8, 만 6, 천 5, 십 5, 일 2입니다.</li><li>가장 큰 수는 8665852입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">0</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">3</span>, <span class=\"number-card\">5</span>, <span class=\"number-card\">8</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 만 자리의 수가 5, 십의 자리 수가 8인 가장 큰 일곱 자리의 자연수를 구하세요.</p>",
    "answer": "8553382",
    "solution": "<ol><li>만의 자리에 5, 십의 자리에 8을 놓습니다.</li><li>남은 카드는 0, 0, 2, 2, 3, 3, 5, 8입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 백만 8, 십만 5, 천 3, 백 3, 일 2입니다.</li><li>가장 큰 수는 8553382입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-mission-2": {
  "key": "silryeok41U1E6Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음의 수 카드를 한 번씩만 사용하여 만든 여섯 자리 자연수 중에서 삼십만 사천구백칠십육보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 4, 7, 0, 3, 9, 6\"><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\">7</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\">9</span><span class=\"source41-number-card\">6</span></div>",
    "answer": "5개",
    "solution": "<ol><li>삼십만 사천구백칠십육을 수로 나타내면 304976입니다.</li><li>304976보다 작은 수를 작은 수부터 찾으면 304679, 304697, 304769, 304796, 304967입니다.</li><li>모두 5개입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음의 수 카드를 한 번씩만 사용하여 만든 여섯 자리 자연수 중에서 십만 이천팔백오십칠보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 5, 8, 1, 0, 2, 7\"><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\">8</span><span class=\"source41-number-card\">1</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">7</span></div>",
    "answer": "4개",
    "solution": "<ol><li>십만 이천팔백오십칠을 수로 나타내면 102857입니다.</li><li>102857보다 작은 수를 작은 수부터 찾으면 102578, 102587, 102758, 102785입니다.</li><li>모두 4개입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음의 수 카드를 한 번씩만 사용하여 만든 여섯 자리 자연수 중에서 이십만 육천구백사십팔보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 6, 2, 9, 0, 4, 8\"><span class=\"source41-number-card\">6</span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">9</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\">8</span></div>",
    "answer": "10개",
    "solution": "<ol><li>이십만 육천구백사십팔을 수로 나타내면 206948입니다.</li><li>206948보다 작은 수를 작은 수부터 찾으면 204689, 204698, 204869, 204896, 204968, 204986, 206489, 206498, 206849, 206894입니다.</li><li>모두 10개입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-mission-3": {
  "key": "silryeok41U1E6Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"number-card\">5</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">8</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">1</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 세 번째 큰 수와 네 번째 작은 수의 합을 구하세요.</p>",
    "answer": "98677785",
    "solution": "<ol><li>큰 수부터 쓰면 88665522, 88665521, 88665520, …이므로 세 번째 큰 수는 88665520입니다.</li><li>작은 수부터 쓰면 10012255, 10012256, 10012258, 10012265, …이므로 네 번째 작은 수는 10012265입니다.</li><li>두 수의 합은 88665520+10012265=98677785입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">3</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">9</span>, <span class=\"number-card\">4</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 세 번째 큰 수와 네 번째 작은 수의 합을 구하세요.</p>",
    "answer": "129808902",
    "solution": "<ol><li>큰 수부터 쓰면 99774433, 99774430, 99774403, …이므로 세 번째 큰 수는 99774403입니다.</li><li>작은 수부터 쓰면 30034477, 30034479, 30034497, 30034499, …이므로 네 번째 작은 수는 30034499입니다.</li><li>두 수의 합은 99774403+30034499=129808902입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">1</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">8</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">4</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 두 번째 큰 수와 세 번째 작은 수의 합을 구하세요.</p>",
    "answer": "98676669",
    "solution": "<ol><li>큰 수부터 쓰면 88664422, 88664421, …이므로 두 번째 큰 수는 88664421입니다.</li><li>작은 수부터 쓰면 10012244, 10012246, 10012248, …이므로 세 번째 작은 수는 10012248입니다.</li><li>두 수의 합은 88664421+10012248=98676669입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-mission-5": {
  "key": "silryeok41U1E6Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 4장의 수 카드를 2번씩 사용하여 만들 수 있는 여덟 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 67535523이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 5, 1, 0, ?\"><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\">1</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card is-blank\">?</span></div>",
    "answer": "7",
    "solution": "<ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=7일 때 가장 큰 수는 77551100, 가장 작은 수는 10015577이고 차는 77551100-10015577=67535523입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 7입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 4장의 수 카드를 2번씩 사용하여 만들 수 있는 여덟 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 79417701이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 4, 2, 0, ?\"><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card is-blank\">?</span></div>",
    "answer": "9",
    "solution": "<ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=9일 때 가장 큰 수는 99442200, 가장 작은 수는 20024499이고 차는 99442200-20024499=79417701입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 9입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 4장의 수 카드를 2번씩 사용하여 만들 수 있는 여덟 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 56317734이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 6, 3, 0, ?\"><span class=\"source41-number-card\">6</span><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card is-blank\">?</span></div>",
    "answer": "1",
    "solution": "<ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=1일 때 가장 큰 수는 66331100, 가장 작은 수는 10013366이고 차는 66331100-10013366=56317734입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 1입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_41_POOLS = Object.assign(root.HSE_SILRYEOK_41_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);
