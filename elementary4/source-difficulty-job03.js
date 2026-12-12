// 2026-12-02 쉬움·어려움 문항 묶음 job03(4-1 실력 큰 수·평면도형의 이동 + 심화 각도·곱셈과 나눗셈) — 답은 scratchpad diff-job03/verify.py로 독립 검산.
(function (root) {
  "use strict";
  const P = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  Object.assign(P, {
    "4-1s-u1-t15": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"0\"><p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 7□3□2054</li><li>㉡ 52□0□6718</li><li>㉢ 53□0□5214</li></ul></div>",
          "answer": "㉢, ㉡, ㉠",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"0\"><ol><li>㉠은 8자리 수이고 ㉡, ㉢은 9자리 수이므로 ㉠이 가장 작습니다.</li><li>㉢과 ㉡은 높은 자리부터 53과 52이므로 ㉢이 더 큽니다.</li><li>큰 수부터 쓰면 ㉢, ㉡, ㉠입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"1\"><p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 4□1□87520</li><li>㉡ 61□4□95731</li><li>㉢ 60□5□02684</li></ul></div>",
          "answer": "㉡, ㉢, ㉠",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"1\"><ol><li>㉠은 9자리 수이고 ㉡, ㉢은 10자리 수이므로 ㉠이 가장 작습니다.</li><li>㉡과 ㉢은 높은 자리부터 61과 60이므로 ㉡이 더 큽니다.</li><li>큰 수부터 쓰면 ㉡, ㉢, ㉠입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"2\"><p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 28□4□1706</li><li>㉡ 3□8□5071</li><li>㉢ 29□0□6315</li></ul></div>",
          "answer": "㉢, ㉠, ㉡",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"2\"><ol><li>㉡은 8자리 수이고 ㉠, ㉢은 9자리 수이므로 ㉡이 가장 작습니다.</li><li>㉢과 ㉠은 높은 자리부터 29과 28이므로 ㉢이 더 큽니다.</li><li>큰 수부터 쓰면 ㉢, ㉠, ㉡입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"0\"><p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 6204□3□17852</li><li>㉡ 6205□0□48631</li><li>㉢ 5□8□4631297</li><li>㉣ 6203□1□98450</li></ul></div>",
          "answer": "㉡, ㉠, ㉣, ㉢",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"0\"><ol><li>㉢은 11자리 수이고 ㉠, ㉡, ㉣은 12자리 수이므로 ㉢이 가장 작습니다.</li><li>㉡과 ㉠은 높은 자리부터 6205과 6204이므로 ㉡이 더 큽니다.</li><li>㉠과 ㉣은 높은 자리부터 6204과 6203이므로 ㉠이 더 큽니다.</li><li>큰 수부터 쓰면 ㉡, ㉠, ㉣, ㉢입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"1\"><p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 9372□5□408163</li><li>㉡ 93718□60405□2</li><li>㉢ 93716□90017□0</li><li>㉣ 8□7□65432109</li></ul></div>",
          "answer": "㉠, ㉡, ㉢, ㉣",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"1\"><ol><li>㉣은 12자리 수이고 ㉠, ㉡, ㉢은 13자리 수이므로 ㉣이 가장 작습니다.</li><li>㉠과 ㉡은 높은 자리부터 9372과 9371이므로 ㉠이 더 큽니다.</li><li>㉡과 ㉢은 높은 자리부터 93718과 93716이므로 ㉡이 더 큽니다.</li><li>큰 수부터 쓰면 ㉠, ㉡, ㉢, ㉣입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"2\"><p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 3150□7□08265</li><li>㉡ 3149□0□19473</li><li>㉢ 3151□4□082651</li><li>㉣ 4□0□92153687</li></ul></div>",
          "answer": "㉢, ㉣, ㉠, ㉡",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-example-2-3\" data-pool-index=\"2\"><ol><li>㉠, ㉡, ㉣은 12자리 수이고 ㉢은 13자리 수이므로 ㉠, ㉡, ㉣이 나머지보다 작습니다.</li><li>㉣과 ㉠은 높은 자리부터 4과 3이므로 ㉣이 더 큽니다.</li><li>㉠과 ㉡은 높은 자리부터 315과 314이므로 ㉠이 더 큽니다.</li><li>큰 수부터 쓰면 ㉢, ㉣, ㉠, ㉡입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t19": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"0\"><p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 세 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 83<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>2051</li><li>㉡ 81<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>0<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>7396</li><li>㉢ 5<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>7<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>1408</li></ul></div>",
          "answer": "㉢, ㉡, ㉠",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"0\"><ol><li>㉢은 8자리 수이고 나머지는 9자리 수이므로 ㉢이 가장 작습니다.</li><li>㉡이 가장 클 때는 819097396이고, ㉠이 가장 작을 때는 830402051이므로 ㉡&lt;㉠입니다.</li><li>작은 수부터 쓰면 ㉢, ㉡, ㉠입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"1\"><p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 세 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 29<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>7<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4106</li><li>㉡ 3<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>5<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>0814</li><li>㉢ 28<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>60715</li></ul></div>",
          "answer": "㉡, ㉢, ㉠",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"1\"><ol><li>㉡은 8자리 수이고 나머지는 9자리 수이므로 ㉡이 가장 작습니다.</li><li>㉢이 가장 클 때는 289960715이고, ㉠이 가장 작을 때는 290704106이므로 ㉢&lt;㉠입니다.</li><li>작은 수부터 쓰면 ㉡, ㉢, ㉠입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"2\"><p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 세 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 7<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>1<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>806</li><li>㉡ 65<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>2<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4903</li><li>㉢ 64<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>0<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>7918</li></ul></div>",
          "answer": "㉠, ㉢, ㉡",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"2\"><ol><li>㉠은 7자리 수이고 나머지는 9자리 수이므로 ㉠이 가장 작습니다.</li><li>㉢이 가장 클 때는 649097918이고, ㉡이 가장 작을 때는 650204903이므로 ㉢&lt;㉡입니다.</li><li>작은 수부터 쓰면 ㉠, ㉢, ㉡입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"0\"><p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 다섯 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 44483<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>5291<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li><li>㉡ 65<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>80524<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li><li>㉢ 444857<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>661<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li><li>㉣ 26<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>45567<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li><li>㉤ 44486<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>04<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>55</li></ul></div>",
          "answer": "㉣, ㉡, ㉠, ㉢, ㉤",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"0\"><ol><li>㉡, ㉣은 10자리 수이고 나머지는 11자리 수이므로 ㉡, ㉣이 나머지보다 작습니다.</li><li>㉣이 가장 클 때는 2699455679이고, ㉡이 가장 작을 때는 6500805240이므로 ㉣&lt;㉡입니다.</li><li>㉠이 가장 클 때는 44483952919이고, ㉢이 가장 작을 때는 44485706610이므로 ㉠&lt;㉢입니다.</li><li>㉢이 가장 클 때는 44485796619이고, ㉤이 가장 작을 때는 44486004055이므로 ㉢&lt;㉤입니다.</li><li>작은 수부터 쓰면 ㉣, ㉡, ㉠, ㉢, ㉤입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"1\"><p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 다섯 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 549869<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>80<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>1</li><li>㉡ 54987<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>9<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>958</li><li>㉢ 3910<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>1923<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li><li>㉣ 54980120<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>8</li><li>㉤ 1649037<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>6<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li></ul></div>",
          "answer": "㉤, ㉢, ㉣, ㉠, ㉡",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"1\"><ol><li>㉢, ㉤은 10자리 수이고 나머지는 11자리 수이므로 ㉢, ㉤이 나머지보다 작습니다.</li><li>㉤이 가장 클 때는 1649037969이고, ㉢이 가장 작을 때는 3910019230이므로 ㉤&lt;㉢입니다.</li><li>㉣이 가장 클 때는 54980120998이고, ㉠이 가장 작을 때는 54986908001이므로 ㉣&lt;㉠입니다.</li><li>㉠이 가장 클 때는 54986998091이고, ㉡이 가장 작을 때는 54987090958이므로 ㉠&lt;㉡입니다.</li><li>작은 수부터 쓰면 ㉤, ㉢, ㉣, ㉠, ㉡입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"2\"><p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 다섯 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 725564<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>7<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>8</li><li>㉡ 441941<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>1</li><li>㉢ 72557873<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>2</li><li>㉣ 3<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>615351<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>5</li><li>㉤ 72550<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>1811<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li></ul></div>",
          "answer": "㉣, ㉡, ㉤, ㉠, ㉢",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e2-mission-3\" data-pool-index=\"2\"><ol><li>㉡, ㉣은 10자리 수이고 나머지는 11자리 수이므로 ㉡, ㉣이 나머지보다 작습니다.</li><li>㉣이 가장 클 때는 3961535195이고, ㉡이 가장 작을 때는 4419410401이므로 ㉣&lt;㉡입니다.</li><li>㉤이 가장 클 때는 72550918119이고, ㉠이 가장 작을 때는 72556407008이므로 ㉤&lt;㉠입니다.</li><li>㉠이 가장 클 때는 72556497998이고, ㉢이 가장 작을 때는 72557873002이므로 ㉠&lt;㉢입니다.</li><li>작은 수부터 쓰면 ㉣, ㉡, ㉤, ㉠, ㉢입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t26": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"0\"><p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 2번 뛰어 세어 1조 2000억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>3조 1400억</b><span aria-hidden=\"true\">—</span><b>3조 1100억</b><span aria-hidden=\"true\">—</span><b>3조 800억</b><span aria-hidden=\"true\">—</span><b>3조 500억</b></div></div>",
          "answer": "1조 2600억",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"0\"><ol><li>3조 1400억, 3조 1100억, 3조 800억, …이므로 300억씩 작아지는 뛰어 세기입니다.</li><li>1조 2000억에서 거꾸로 300억씩 2번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>1조 2000억+300억×2=1조 2600억입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"1\"><p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 3번 뛰어 세어 2조 8000억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>5조 2500억</b><span aria-hidden=\"true\">—</span><b>5조 2250억</b><span aria-hidden=\"true\">—</span><b>5조 2000억</b><span aria-hidden=\"true\">—</span><b>5조 1750억</b></div></div>",
          "answer": "2조 8750억",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"1\"><ol><li>5조 2500억, 5조 2250억, 5조 2000억, …이므로 250억씩 작아지는 뛰어 세기입니다.</li><li>2조 8000억에서 거꾸로 250억씩 3번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>2조 8000억+250억×3=2조 8750억입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"2\"><p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 2번 뛰어 세어 4조 1600억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>7조 6000억</b><span aria-hidden=\"true\">—</span><b>7조 5600억</b><span aria-hidden=\"true\">—</span><b>7조 5200억</b><span aria-hidden=\"true\">—</span><b>7조 4800억</b></div></div>",
          "answer": "4조 2400억",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"2\"><ol><li>7조 6000억, 7조 5600억, 7조 5200억, …이므로 400억씩 작아지는 뛰어 세기입니다.</li><li>4조 1600억에서 거꾸로 400억씩 2번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>4조 1600억+400억×2=4조 2400억입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"0\"><p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 7번 뛰어 세어 4조 1500억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>9조 8200억</b><span aria-hidden=\"true\">—</span><b>9조 6900억</b><span aria-hidden=\"true\">—</span><b>9조 5600억</b><span aria-hidden=\"true\">—</span><b>9조 4300억</b><span aria-hidden=\"true\">—</span><b>9조 3000억</b></div></div>",
          "answer": "5조 600억",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"0\"><ol><li>9조 8200억, 9조 6900억, 9조 5600억, …이므로 1300억씩 작아지는 뛰어 세기입니다.</li><li>4조 1500억에서 거꾸로 1300억씩 7번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>4조 1500억+1300억×7=5조 600억입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"1\"><p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 6번 뛰어 세어 5조 300억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>1조 2400억</b><span aria-hidden=\"true\">—</span><b>1조 4100억</b><span aria-hidden=\"true\">—</span><b>1조 5800억</b><span aria-hidden=\"true\">—</span><b>1조 7500억</b><span aria-hidden=\"true\">—</span><b>1조 9200억</b></div></div>",
          "answer": "4조 100억",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"1\"><ol><li>1조 2400억, 1조 4100억, 1조 5800억, …이므로 1700억씩 커지는 뛰어 세기입니다.</li><li>5조 300억에서 거꾸로 1700억씩 6번 작아지게 뛰어 세면 어떤 수가 됩니다.</li><li>5조 300억-1700억×6=4조 100억입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"2\"><p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 8번 뛰어 세어 2조 5400억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>8조 3000억</b><span aria-hidden=\"true\">—</span><b>8조 2050억</b><span aria-hidden=\"true\">—</span><b>8조 1100억</b><span aria-hidden=\"true\">—</span><b>8조 150억</b><span aria-hidden=\"true\">—</span><b>7조 9200억</b></div></div>",
          "answer": "3조 3000억",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-3\" data-pool-index=\"2\"><ol><li>8조 3000억, 8조 2050억, 8조 1100억, …이므로 950억씩 작아지는 뛰어 세기입니다.</li><li>2조 5400억에서 거꾸로 950억씩 8번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>2조 5400억+950억×8=3조 3000억입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t27": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"0\"><p>다음과 같이 뛰어 세었을 때 50만에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>120000</b><span aria-hidden=\"true\">—</span><b>150000</b><span aria-hidden=\"true\">—</span><b>180000</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "510000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"0\"><ol><li>30000씩 뛰어 센 것입니다.</li><li>500000 바로 앞의 수는 480000, 바로 뒤의 수는 510000입니다.</li><li>500000과의 차는 각각 20000, 10000이므로 가장 가까운 수는 510000입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"1\"><p>다음과 같이 뛰어 세었을 때 70만에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>90000</b><span aria-hidden=\"true\">—</span><b>130000</b><span aria-hidden=\"true\">—</span><b>170000</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "690000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"1\"><ol><li>40000씩 뛰어 센 것입니다.</li><li>700000 바로 앞의 수는 690000, 바로 뒤의 수는 730000입니다.</li><li>700000과의 차는 각각 10000, 30000이므로 가장 가까운 수는 690000입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"2\"><p>다음과 같이 뛰어 세었을 때 100만에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>50000</b><span aria-hidden=\"true\">—</span><b>110000</b><span aria-hidden=\"true\">—</span><b>170000</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "1010000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"2\"><ol><li>60000씩 뛰어 센 것입니다.</li><li>1000000 바로 앞의 수는 950000, 바로 뒤의 수는 1010000입니다.</li><li>1000000과의 차는 각각 50000, 10000이므로 가장 가까운 수는 1010000입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"0\"><p>다음과 같이 뛰어 세었을 때 2억에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>36000000</b><span aria-hidden=\"true\">—</span><b>40500000</b><span aria-hidden=\"true\">—</span><b>45000000</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "198000000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"0\"><ol><li>4500000씩 뛰어 센 것입니다.</li><li>200000000 바로 앞의 수는 198000000, 바로 뒤의 수는 202500000입니다.</li><li>200000000과의 차는 각각 2000000, 2500000이므로 가장 가까운 수는 198000000입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"1\"><p>다음과 같이 뛰어 세었을 때 9억에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>125000000</b><span aria-hidden=\"true\">—</span><b>160000000</b><span aria-hidden=\"true\">—</span><b>195000000</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "895000000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"1\"><ol><li>35000000씩 뛰어 센 것입니다.</li><li>900000000 바로 앞의 수는 895000000, 바로 뒤의 수는 930000000입니다.</li><li>900000000과의 차는 각각 5000000, 30000000이므로 가장 가까운 수는 895000000입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"2\"><p>다음과 같이 뛰어 세었을 때 3억에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>48000000</b><span aria-hidden=\"true\">—</span><b>54500000</b><span aria-hidden=\"true\">—</span><b>61000000</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "301500000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-example-3-4\" data-pool-index=\"2\"><ol><li>6500000씩 뛰어 센 것입니다.</li><li>300000000 바로 앞의 수는 295000000, 바로 뒤의 수는 301500000입니다.</li><li>300000000과의 차는 각각 5000000, 1500000이므로 가장 가까운 수는 301500000입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t29": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"0\"><p>어떤 수에서 천씩 5번 뛰어서 센 다음 다시 백씩 3번 뛰어서 센 수는 28450이다. 어떤 수를 구하세요.</p></div>",
          "answer": "23150",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"0\"><ol><li>천씩 5번 뛰어 세면 5000만큼, 백씩 3번 뛰어 세면 300만큼 커집니다.</li><li>어떤 수는 28450-300-5000=23150입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"1\"><p>어떤 수에서 만씩 4번 뛰어서 센 다음 다시 천씩 6번 뛰어서 센 수는 85200이다. 어떤 수를 구하세요.</p></div>",
          "answer": "39200",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"1\"><ol><li>만씩 4번 뛰어 세면 40000만큼, 천씩 6번 뛰어 세면 6000만큼 커집니다.</li><li>어떤 수는 85200-6000-40000=39200입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"2\"><p>어떤 수에서 백씩 7번 뛰어서 센 다음 다시 십씩 4번 뛰어서 센 수는 9530이다. 어떤 수를 구하세요.</p></div>",
          "answer": "8790",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"2\"><ol><li>백씩 7번 뛰어 세면 700만큼, 십씩 4번 뛰어 세면 40만큼 커집니다.</li><li>어떤 수는 9530-40-700=8790입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"0\"><p>어떤 수에서 100만씩 3번 뛰어서 센 다음 다시 10만씩 6번 뛰어서 센 다음 다시 만씩 4번 뛰어서 센 수는 73520000이다. 어떤 수를 구하세요.</p></div>",
          "answer": "69880000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"0\"><ol><li>100만씩 3번 뛰어 세면 3000000만큼, 10만씩 6번 뛰어 세면 600000만큼, 만씩 4번 뛰어 세면 40000만큼 커집니다.</li><li>어떤 수는 73520000-40000-600000-3000000=69880000입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"1\"><p>어떤 수에서 1000만씩 2번 뛰어서 센 다음 다시 100만씩 5번 뛰어서 센 다음 다시 10만씩 3번 뛰어서 센 수는 98340000이다. 어떤 수를 구하세요.</p></div>",
          "answer": "73040000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"1\"><ol><li>1000만씩 2번 뛰어 세면 20000000만큼, 100만씩 5번 뛰어 세면 5000000만큼, 10만씩 3번 뛰어 세면 300000만큼 커집니다.</li><li>어떤 수는 98340000-300000-5000000-20000000=73040000입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"2\"><p>어떤 수에서 10만씩 8번 뛰어서 센 다음 다시 만씩 7번 뛰어서 센 다음 다시 천씩 9번 뛰어서 센 수는 6309000이다. 어떤 수를 구하세요.</p></div>",
          "answer": "5430000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-2\" data-pool-index=\"2\"><ol><li>10만씩 8번 뛰어 세면 800000만큼, 만씩 7번 뛰어 세면 70000만큼, 천씩 9번 뛰어 세면 9000만큼 커집니다.</li><li>어떤 수는 6309000-9000-70000-800000=5430000입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t3": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"0\"><p>847236에서 십만의 자리 수가 나타내는 값과 십의 자리 수의 차를 구하세요.</p></div>",
          "answer": "799997",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"0\"><ol><li>847236에서 십만의 자리 수가 나타내는 값은 800000입니다.</li><li>십의 자리 수는 3입니다.</li><li>차는 800000-3=799997입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"1\"><p>50913에서 만의 자리 수가 나타내는 값과 백의 자리 수의 차를 구하세요.</p></div>",
          "answer": "49991",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"1\"><ol><li>50913에서 만의 자리 수가 나타내는 값은 50000입니다.</li><li>백의 자리 수는 9입니다.</li><li>차는 50000-9=49991입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"2\"><p>692085에서 십만의 자리 수가 나타내는 값과 일의 자리 수의 차를 구하세요.</p></div>",
          "answer": "599995",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"2\"><ol><li>692085에서 십만의 자리 수가 나타내는 값은 600000입니다.</li><li>일의 자리 수는 5입니다.</li><li>차는 600000-5=599995입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"0\"><p>38650479215에서 백억의 자리 수가 나타내는 값과 만의 자리 수의 차를 구하세요.</p></div>",
          "answer": "29999999993",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"0\"><ol><li>38650479215에서 백억의 자리 수가 나타내는 값은 30000000000입니다.</li><li>만의 자리 수는 7입니다.</li><li>차는 30000000000-7=29999999993입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"1\"><p>72405968130에서 백억의 자리 수가 나타내는 값과 십만의 자리 수의 차를 구하세요.</p></div>",
          "answer": "69999999991",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"1\"><ol><li>72405968130에서 백억의 자리 수가 나타내는 값은 70000000000입니다.</li><li>십만의 자리 수는 9입니다.</li><li>차는 70000000000-9=69999999991입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"2\"><p>9164832507에서 십억의 자리 수가 나타내는 값과 천의 자리 수의 차를 구하세요.</p></div>",
          "answer": "8999999998",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-2\" data-pool-index=\"2\"><ol><li>9164832507에서 십억의 자리 수가 나타내는 값은 9000000000입니다.</li><li>천의 자리 수는 2입니다.</li><li>차는 9000000000-2=8999999998입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t30": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"0\"><p>어떤 수에서 200만씩 2번 커진 수와 100만씩 3번 작아진 수의 차는 얼마인가요?</p></div>",
          "answer": "700만",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"0\"><ol><li>커진 수는 어떤 수보다 400만 크고, 작아진 수는 어떤 수보다 300만 작습니다.</li><li>두 수의 차는 400만+300만=700만입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"1\"><p>어떤 수에서 300만씩 3번 커진 수와 200만씩 2번 작아진 수의 차는 얼마인가요?</p></div>",
          "answer": "1300만",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"1\"><ol><li>커진 수는 어떤 수보다 900만 크고, 작아진 수는 어떤 수보다 400만 작습니다.</li><li>두 수의 차는 900만+400만=1300만입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"2\"><p>어떤 수에서 500만씩 2번 커진 수와 200만씩 2번 작아진 수의 차는 얼마인가요?</p></div>",
          "answer": "1400만",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"2\"><ol><li>커진 수는 어떤 수보다 1000만 크고, 작아진 수는 어떤 수보다 400만 작습니다.</li><li>두 수의 차는 1000만+400만=1400만입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"0\"><p>어떤 수에서 3억씩 4번 커진 수와 7000만씩 6번 작아진 수의 차는 얼마인가요?</p></div>",
          "answer": "16억 2000만",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"0\"><ol><li>커진 수는 어떤 수보다 12억 크고, 작아진 수는 어떤 수보다 4억 2000만 작습니다.</li><li>두 수의 차는 12억+4억 2000만=16억 2000만입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"1\"><p>어떤 수에서 6000만씩 9번 커진 수와 2억 5000만씩 3번 작아진 수의 차는 얼마인가요?</p></div>",
          "answer": "12억 9000만",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"1\"><ol><li>커진 수는 어떤 수보다 5억 4000만 크고, 작아진 수는 어떤 수보다 7억 5000만 작습니다.</li><li>두 수의 차는 5억 4000만+7억 5000만=12억 9000만입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"2\"><p>어떤 수에서 1억 2500만씩 6번 커진 수와 8000만씩 7번 작아진 수의 차는 얼마인가요?</p></div>",
          "answer": "13억 1000만",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-3\" data-pool-index=\"2\"><ol><li>커진 수는 어떤 수보다 7억 5000만 크고, 작아진 수는 어떤 수보다 5억 6000만 작습니다.</li><li>두 수의 차는 7억 5000만+5억 6000만=13억 1000만입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t32": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"0\"><p>다음과 같이 뛰어 세었을 때 5000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>1000</b><span aria-hidden=\"true\">—</span><b>1700</b><span aria-hidden=\"true\">—</span><b>2400</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "5200",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"0\"><ol><li>700씩 뛰어 센 것입니다.</li><li>5000 바로 앞의 수는 4500, 바로 뒤의 수는 5200입니다.</li><li>5000과의 차는 각각 500, 200이므로 가장 가까운 수는 5200입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"1\"><p>다음과 같이 뛰어 세었을 때 8000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>2500</b><span aria-hidden=\"true\">—</span><b>3100</b><span aria-hidden=\"true\">—</span><b>3700</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "7900",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"1\"><ol><li>600씩 뛰어 센 것입니다.</li><li>8000 바로 앞의 수는 7900, 바로 뒤의 수는 8500입니다.</li><li>8000과의 차는 각각 100, 500이므로 가장 가까운 수는 7900입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"2\"><p>다음과 같이 뛰어 세었을 때 6000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>3000</b><span aria-hidden=\"true\">—</span><b>3450</b><span aria-hidden=\"true\">—</span><b>3900</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "6150",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"2\"><ol><li>450씩 뛰어 센 것입니다.</li><li>6000 바로 앞의 수는 5700, 바로 뒤의 수는 6150입니다.</li><li>6000과의 차는 각각 300, 150이므로 가장 가까운 수는 6150입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"0\"><p>다음과 같이 뛰어 세었을 때 500000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>126000</b><span aria-hidden=\"true\">—</span><b>140500</b><span aria-hidden=\"true\">—</span><b>155000</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "503000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"0\"><ol><li>14500씩 뛰어 센 것입니다.</li><li>500000 바로 앞의 수는 488500, 바로 뒤의 수는 503000입니다.</li><li>500000과의 차는 각각 11500, 3000이므로 가장 가까운 수는 503000입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"1\"><p>다음과 같이 뛰어 세었을 때 800000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>205000</b><span aria-hidden=\"true\">—</span><b>228500</b><span aria-hidden=\"true\">—</span><b>252000</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "792500",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"1\"><ol><li>23500씩 뛰어 센 것입니다.</li><li>800000 바로 앞의 수는 792500, 바로 뒤의 수는 816000입니다.</li><li>800000과의 차는 각각 7500, 16000이므로 가장 가까운 수는 792500입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"2\"><p>다음과 같이 뛰어 세었을 때 600000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>310000</b><span aria-hidden=\"true\">—</span><b>328400</b><span aria-hidden=\"true\">—</span><b>346800</b><span aria-hidden=\"true\">—</span><b>…</b></div></div>",
          "answer": "604400",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-5\" data-pool-index=\"2\"><ol><li>18400씩 뛰어 센 것입니다.</li><li>600000 바로 앞의 수는 586000, 바로 뒤의 수는 604400입니다.</li><li>600000과의 차는 각각 14000, 4400이므로 가장 가까운 수는 604400입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t33": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"0\"><p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 20번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">3250, 3260, 3360, 3370, 3470, …</div></div>",
          "answer": "4250",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"0\"><ol><li>10, 100씩 번갈아 커지는 규칙입니다.</li><li>20번째 수까지는 19번 뛰어 세므로 10씩 10번, 100씩 9번 커집니다.</li><li>3250+10×10+100×9=4250입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"1\"><p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 30번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">12400, 12500, 13500, 13600, 14600, …</div></div>",
          "answer": "27900",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"1\"><ol><li>100, 1000씩 번갈아 커지는 규칙입니다.</li><li>30번째 수까지는 29번 뛰어 세므로 100씩 15번, 1000씩 14번 커집니다.</li><li>12400+100×15+1000×14=27900입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"2\"><p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 16번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">50300, 50320, 50520, 50540, 50740, …</div></div>",
          "answer": "51860",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"2\"><ol><li>20, 200씩 번갈아 커지는 규칙입니다.</li><li>16번째 수까지는 15번 뛰어 세므로 20씩 8번, 200씩 7번 커집니다.</li><li>50300+20×8+200×7=51860입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"0\"><p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 400번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">2475300, 2478300, 2528300, 2531300, 2581300, …</div></div>",
          "answer": "13025300",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"0\"><ol><li>3000, 50000씩 번갈아 커지는 규칙입니다.</li><li>400번째 수까지는 399번 뛰어 세므로 3000씩 200번, 50000씩 199번 커집니다.</li><li>2475300+3000×200+50000×199=13025300입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"1\"><p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 300번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">8140500, 8143000, 8183000, 8185500, 8225500, …</div></div>",
          "answer": "14475500",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"1\"><ol><li>2500, 40000씩 번갈아 커지는 규칙입니다.</li><li>300번째 수까지는 299번 뛰어 세므로 2500씩 150번, 40000씩 149번 커집니다.</li><li>8140500+2500×150+40000×149=14475500입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"2\"><p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 250번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">615200, 615900, 705900, 706600, 796600, …</div></div>",
          "answer": "11862700",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e3-mission-6\" data-pool-index=\"2\"><ol><li>700, 90000씩 번갈아 커지는 규칙입니다.</li><li>250번째 수까지는 249번 뛰어 세므로 700씩 125번, 90000씩 124번 커집니다.</li><li>615200+700×125+90000×124=11862700입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t36": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"0\"><p>어느 공원의 입장료가 어른은 3000원, 어린이는 1500원이다. 한 달 동안 입장객 수는 어른이 100명이고 어린이가 200명이다. 이 공원의 한 달 동안의 입장료가 모두 660000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p></div>",
          "answer": "40명",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"0\"><ol><li>지금 입장료는 3000×100+1500×200=600000(원)입니다.</li><li>모자라는 돈은 660000-600000=60000(원)입니다.</li><li>60000÷1500=40이므로 어린이가 40명 더 입장해야 합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"1\"><p>어느 공원의 입장료가 어른은 2400원, 어린이는 1200원이다. 한 달 동안 입장객 수는 어른이 300명이고 어린이가 500명이다. 이 공원의 한 달 동안의 입장료가 모두 1380000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p></div>",
          "answer": "50명",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"1\"><ol><li>지금 입장료는 2400×300+1200×500=1320000(원)입니다.</li><li>모자라는 돈은 1380000-1320000=60000(원)입니다.</li><li>60000÷1200=50이므로 어린이가 50명 더 입장해야 합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"2\"><p>어느 공원의 입장료가 어른은 4000원, 어린이는 2000원이다. 한 달 동안 입장객 수는 어른이 200명이고 어린이가 400명이다. 이 공원의 한 달 동안의 입장료가 모두 1650000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p></div>",
          "answer": "25명",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"2\"><ol><li>지금 입장료는 4000×200+2000×400=1600000(원)입니다.</li><li>모자라는 돈은 1650000-1600000=50000(원)입니다.</li><li>50000÷2000=25이므로 어린이가 25명 더 입장해야 합니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"0\"><p>어느 공원의 입장료가 어른은 8000원, 청소년은 6000원, 어린이는 3000원이다. 한 달 동안 입장객 수는 어른이 10000명, 청소년이 20000명이고 어린이가 50000명이다. 이 공원의 한 달 동안의 입장료가 모두 350360000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p></div>",
          "answer": "120명",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"0\"><ol><li>지금 입장료는 8000×10000+6000×20000+3000×50000=350000000(원)입니다.</li><li>모자라는 돈은 350360000-350000000=360000(원)입니다.</li><li>360000÷3000=120이므로 어린이가 120명 더 입장해야 합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"1\"><p>어느 공원의 입장료가 어른은 9500원, 청소년은 7500원, 어린이는 4500원이다. 한 달 동안 입장객 수는 어른이 30000명, 청소년이 40000명이고 어린이가 60000명이다. 이 공원의 한 달 동안의 입장료가 모두 856125000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p></div>",
          "answer": "250명",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"1\"><ol><li>지금 입장료는 9500×30000+7500×40000+4500×60000=855000000(원)입니다.</li><li>모자라는 돈은 856125000-855000000=1125000(원)입니다.</li><li>1125000÷4500=250이므로 어린이가 250명 더 입장해야 합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"2\"><p>어느 공원의 입장료가 어른은 7200원, 청소년은 5400원, 어린이는 2700원이다. 한 달 동안 입장객 수는 어른이 20000명, 청소년이 30000명이고 어린이가 80000명이다. 이 공원의 한 달 동안의 입장료가 모두 522405000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p></div>",
          "answer": "150명",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-2\" data-pool-index=\"2\"><ol><li>지금 입장료는 7200×20000+5400×30000+2700×80000=522000000(원)입니다.</li><li>모자라는 돈은 522405000-522000000=405000(원)입니다.</li><li>405000÷2700=150이므로 어린이가 150명 더 입장해야 합니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t37": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"0\"><p>어머니께서는 은행에서 88000원을 만 원짜리 지폐와 천 원짜리 지폐로 찾으려고 한다. 두 지폐의 수를 같게 찾으려면 만 원짜리 지폐와 천 원짜리 지폐를 각각 몇 장씩 찾아야 하나요?</p></div>",
          "answer": "각각 8장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"0\"><ol><li>만 원짜리 1장과 천 원짜리 1장을 한 묶음으로 하면 한 묶음은 10000+1000=11000(원)입니다.</li><li>88000÷11000=8이므로 각각 8장씩 찾아야 합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"1\"><p>어머니께서는 은행에서 550000원을 10만 원짜리 수표와 만 원짜리 지폐로 찾으려고 한다. 수표와 지폐의 수를 같게 찾으려면 10만 원짜리 수표와 만 원짜리 지폐를 각각 몇 장씩 찾아야 하나요?</p></div>",
          "answer": "각각 5장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"1\"><ol><li>10만 원짜리 1장과 만 원짜리 1장을 한 묶음으로 하면 한 묶음은 100000+10000=110000(원)입니다.</li><li>550000÷110000=5이므로 각각 5장씩 찾아야 합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"2\"><p>어머니께서는 은행에서 420000원을 5만 원짜리 지폐와 만 원짜리 지폐로 찾으려고 한다. 두 지폐의 수를 같게 찾으려면 5만 원짜리 지폐와 만 원짜리 지폐를 각각 몇 장씩 찾아야 하나요?</p></div>",
          "answer": "각각 7장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"2\"><ol><li>5만 원짜리 1장과 만 원짜리 1장을 한 묶음으로 하면 한 묶음은 50000+10000=60000(원)입니다.</li><li>420000÷60000=7이므로 각각 7장씩 찾아야 합니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"0\"><p>어머니께서는 은행에서 1920000원을 10만 원짜리 수표, 5만 원짜리 지폐, 만 원짜리 지폐로 찾으려고 한다. 세 종류의 수를 같게 찾으려면 각각 몇 장씩 찾아야 하나요?</p></div>",
          "answer": "각각 12장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"0\"><ol><li>10만 원짜리 1장, 5만 원짜리 1장, 만 원짜리 1장을 한 묶음으로 하면 한 묶음은 100000+50000+10000=160000(원)입니다.</li><li>1920000÷160000=12이므로 각각 12장씩 찾아야 합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"1\"><p>어머니께서는 은행에서 2170000원을 10만 원짜리 수표, 5만 원짜리 지폐, 오천 원짜리 지폐로 찾으려고 한다. 세 종류의 수를 같게 찾으려면 각각 몇 장씩 찾아야 하나요?</p></div>",
          "answer": "각각 14장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"1\"><ol><li>10만 원짜리 1장, 5만 원짜리 1장, 오천 원짜리 1장을 한 묶음으로 하면 한 묶음은 100000+50000+5000=155000(원)입니다.</li><li>2170000÷155000=14이므로 각각 14장씩 찾아야 합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"2\"><p>어머니께서는 은행에서 2070000원을 10만 원짜리 수표, 만 원짜리 지폐, 오천 원짜리 지폐로 찾으려고 한다. 세 종류의 수를 같게 찾으려면 각각 몇 장씩 찾아야 하나요?</p></div>",
          "answer": "각각 18장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-example-4-3\" data-pool-index=\"2\"><ol><li>10만 원짜리 1장, 만 원짜리 1장, 오천 원짜리 1장을 한 묶음으로 하면 한 묶음은 100000+10000+5000=115000(원)입니다.</li><li>2070000÷115000=18이므로 각각 18장씩 찾아야 합니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t39": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"0\"><p>은행에 예금한 860만 원을 백만 원짜리와 십만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 백만 원짜리와 십만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p></div>",
          "answer": "백만 원짜리 8장, 십만 원짜리 6장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"0\"><ol><li>수표의 수를 가장 적게 하려면 백만 원짜리 수표를 될 수 있는 대로 많이 받아야 합니다.</li><li>860만 원은 백만 원이 8개, 십만 원이 6개인 수입니다.</li><li>따라서 백만 원짜리 8장, 십만 원짜리 6장을 받습니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"1\"><p>은행에 예금한 730만 원을 백만 원짜리와 십만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 백만 원짜리와 십만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p></div>",
          "answer": "백만 원짜리 7장, 십만 원짜리 3장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"1\"><ol><li>수표의 수를 가장 적게 하려면 백만 원짜리 수표를 될 수 있는 대로 많이 받아야 합니다.</li><li>730만 원은 백만 원이 7개, 십만 원이 3개인 수입니다.</li><li>따라서 백만 원짜리 7장, 십만 원짜리 3장을 받습니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"2\"><p>은행에 예금한 940만 원을 백만 원짜리와 십만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 백만 원짜리와 십만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p></div>",
          "answer": "백만 원짜리 9장, 십만 원짜리 4장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"2\"><ol><li>수표의 수를 가장 적게 하려면 백만 원짜리 수표를 될 수 있는 대로 많이 받아야 합니다.</li><li>940만 원은 백만 원이 9개, 십만 원이 4개인 수입니다.</li><li>따라서 백만 원짜리 9장, 십만 원짜리 4장을 받습니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"0\"><p>은행에 예금한 1억 2540만 원을 천만 원짜리, 백만 원짜리, 십만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 천만 원짜리, 백만 원짜리, 십만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p></div>",
          "answer": "천만 원짜리 12장, 백만 원짜리 5장, 십만 원짜리 4장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"0\"><ol><li>수표의 수를 가장 적게 하려면 큰 금액의 수표부터 될 수 있는 대로 많이 받아야 합니다.</li><li>1억 2540만 원은 천만 원이 12개, 백만 원이 5개, 십만 원이 4개인 수입니다.</li><li>따라서 천만 원짜리 12장, 백만 원짜리 5장, 십만 원짜리 4장을 받습니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"1\"><p>은행에 예금한 2억 3720만 원을 천만 원짜리, 백만 원짜리, 십만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 천만 원짜리, 백만 원짜리, 십만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p></div>",
          "answer": "천만 원짜리 23장, 백만 원짜리 7장, 십만 원짜리 2장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"1\"><ol><li>수표의 수를 가장 적게 하려면 큰 금액의 수표부터 될 수 있는 대로 많이 받아야 합니다.</li><li>2억 3720만 원은 천만 원이 23개, 백만 원이 7개, 십만 원이 2개인 수입니다.</li><li>따라서 천만 원짜리 23장, 백만 원짜리 7장, 십만 원짜리 2장을 받습니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"2\"><p>은행에 예금한 4억 1360만 원을 천만 원짜리, 백만 원짜리, 십만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 천만 원짜리, 백만 원짜리, 십만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p></div>",
          "answer": "천만 원짜리 41장, 백만 원짜리 3장, 십만 원짜리 6장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-1\" data-pool-index=\"2\"><ol><li>수표의 수를 가장 적게 하려면 큰 금액의 수표부터 될 수 있는 대로 많이 받아야 합니다.</li><li>4억 1360만 원은 천만 원이 41개, 백만 원이 3개, 십만 원이 6개인 수입니다.</li><li>따라서 천만 원짜리 41장, 백만 원짜리 3장, 십만 원짜리 6장을 받습니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t4": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"0\"><p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>2600</th><td></td><td></td><td></td><td></td></tr><tr><th>7만 4500</th><td></td><td></td><td></td><td></td></tr></tbody></table></div>",
          "answer": "(2600) 26만, 260만, 260, 26 · (7만 4500) 745만, 7450만, 7450, 745",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"0\"><ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>2600의 100배는 26만, 1000배는 260만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 260, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 26입니다.</li><li>7만 4500의 100배는 745만, 1000배는 7450만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 7450, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 745입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"1\"><p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>4만 1200</th><td></td><td></td><td></td><td></td></tr><tr><th>640만</th><td></td><td></td><td></td><td></td></tr></tbody></table></div>",
          "answer": "(4만 1200) 412만, 4120만, 4120, 412 · (640만) 6억 4000만, 64억, 64만, 6만 4000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"1\"><ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>4만 1200의 100배는 412만, 1000배는 4120만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 4120, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 412입니다.</li><li>640만의 100배는 6억 4000만, 1000배는 64억입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 64만, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 6만 4000입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"2\"><p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>3만 9000</th><td></td><td></td><td></td><td></td></tr><tr><th>872만</th><td></td><td></td><td></td><td></td></tr></tbody></table></div>",
          "answer": "(3만 9000) 390만, 3900만, 3900, 390 · (872만) 8억 7200만, 87억 2000만, 87만 2000, 8만 7200",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"2\"><ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>3만 9000의 100배는 390만, 1000배는 3900만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 3900, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 390입니다.</li><li>872만의 100배는 8억 7200만, 1000배는 87억 2000만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 87만 2000, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 8만 7200입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"0\"><p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>6억 400만 5000</th><td></td><td></td><td></td><td></td></tr><tr><th>9조 250억</th><td></td><td></td><td></td><td></td></tr><tr><th>17억 60만</th><td></td><td></td><td></td><td></td></tr></tbody></table></div>",
          "answer": "(6억 400만 5000) 604억 50만, 6040억 500만, 6040만 500, 604만 50 · (9조 250억) 902조 5000억, 9025조, 9025억, 902억 5000만 · (17억 60만) 1700억 6000만, 1조 7006억, 1억 7006만, 1700만 6000",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"0\"><ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>6억 400만 5000의 100배는 604억 50만, 1000배는 6040억 500만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 6040만 500, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 604만 50입니다.</li><li>9조 250억의 100배는 902조 5000억, 1000배는 9025조입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 9025억, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 902억 5000만입니다.</li><li>17억 60만의 100배는 1700억 6000만, 1000배는 1조 7006억입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 1억 7006만, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 1700만 6000입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"1\"><p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>3억 75만</th><td></td><td></td><td></td><td></td></tr><tr><th>2조 81억 4만</th><td></td><td></td><td></td><td></td></tr><tr><th>48억 900만</th><td></td><td></td><td></td><td></td></tr></tbody></table></div>",
          "answer": "(3억 75만) 300억 7500만, 3007억 5000만, 3007만 5000, 300만 7500 · (2조 81억 4만) 200조 8100억 400만, 2008조 1000억 4000만, 2008억 1000만 4000, 200억 8100만 400 · (48억 900만) 4809억, 4조 8090억, 4억 8090만, 4809만",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"1\"><ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>3억 75만의 100배는 300억 7500만, 1000배는 3007억 5000만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 3007만 5000, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 300만 7500입니다.</li><li>2조 81억 4만의 100배는 200조 8100억 400만, 1000배는 2008조 1000억 4000만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 2008억 1000만 4000, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 200억 8100만 400입니다.</li><li>48억 900만의 100배는 4809억, 1000배는 4조 8090억입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 4억 8090만, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 4809만입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"2\"><p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>5조 30억</th><td></td><td></td><td></td><td></td></tr><tr><th>64억 200</th><td></td><td></td><td></td><td></td></tr><tr><th>7억 50만 3000</th><td></td><td></td><td></td><td></td></tr></tbody></table></div>",
          "answer": "(5조 30억) 500조 3000억, 5003조, 5003억, 500억 3000만 · (64억 200) 6400억 2만, 6조 4000억 20만, 6억 4000만 20, 6400만 2 · (7억 50만 3000) 700억 5030만, 7005억 300만, 7005만 300, 700만 5030",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-example-1-3\" data-pool-index=\"2\"><ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>5조 30억의 100배는 500조 3000억, 1000배는 5003조입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 5003억, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 500억 3000만입니다.</li><li>64억 200의 100배는 6400억 2만, 1000배는 6조 4000억 20만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 6억 4000만 20, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 6400만 2입니다.</li><li>7억 50만 3000의 100배는 700억 5030만, 1000배는 7005억 300만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 7005만 300, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 700만 5030입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t42": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"0\"><p>구세군 단체의 자선냄비 모금액이 84000원이다. 이 금액을 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐는 최소 몇 장인가요?</p></div>",
          "answer": "12장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"0\"><ol><li>지폐 수를 가장 적게 하려면 큰 지폐부터 될 수 있는 대로 많이 바꿉니다.</li><li>84000원은 만 원짜리 8장, 오천 원짜리 0장, 천 원짜리 4장으로 바꿀 수 있습니다.</li><li>지폐는 최소 8+0+4=12(장)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"1\"><p>구세군 단체의 자선냄비 모금액이 63000원이다. 이 금액을 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐는 최소 몇 장인가요?</p></div>",
          "answer": "9장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"1\"><ol><li>지폐 수를 가장 적게 하려면 큰 지폐부터 될 수 있는 대로 많이 바꿉니다.</li><li>63000원은 만 원짜리 6장, 오천 원짜리 0장, 천 원짜리 3장으로 바꿀 수 있습니다.</li><li>지폐는 최소 6+0+3=9(장)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"2\"><p>구세군 단체의 자선냄비 모금액이 47000원이다. 이 금액을 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐는 최소 몇 장인가요?</p></div>",
          "answer": "7장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"2\"><ol><li>지폐 수를 가장 적게 하려면 큰 지폐부터 될 수 있는 대로 많이 바꿉니다.</li><li>47000원은 만 원짜리 4장, 오천 원짜리 1장, 천 원짜리 2장으로 바꿀 수 있습니다.</li><li>지폐는 최소 4+1+2=7(장)입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"0\"><p>구세군 단체의 자선냄비 모금액이 12736000원이다. 이 금액을 십만 원짜리 수표와 오만 원, 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐와 수표는 최소 몇 장인가요?</p></div>",
          "answer": "132장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"0\"><ol><li>장수를 가장 적게 하려면 큰 돈부터 될 수 있는 대로 많이 바꿉니다.</li><li>12736000원은 십만 원짜리 127장, 오만 원짜리 0장, 만 원짜리 3장, 오천 원짜리 1장, 천 원짜리 1장으로 바꿀 수 있습니다.</li><li>지폐와 수표는 최소 127+0+3+1+1=132(장)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"1\"><p>구세군 단체의 자선냄비 모금액이 9283000원이다. 이 금액을 십만 원짜리 수표와 오만 원, 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐와 수표는 최소 몇 장인가요?</p></div>",
          "answer": "99장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"1\"><ol><li>장수를 가장 적게 하려면 큰 돈부터 될 수 있는 대로 많이 바꿉니다.</li><li>9283000원은 십만 원짜리 92장, 오만 원짜리 1장, 만 원짜리 3장, 오천 원짜리 0장, 천 원짜리 3장으로 바꿀 수 있습니다.</li><li>지폐와 수표는 최소 92+1+3+0+3=99(장)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"2\"><p>구세군 단체의 자선냄비 모금액이 15849000원이다. 이 금액을 십만 원짜리 수표와 오만 원, 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐와 수표는 최소 몇 장인가요?</p></div>",
          "answer": "167장",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-4\" data-pool-index=\"2\"><ol><li>장수를 가장 적게 하려면 큰 돈부터 될 수 있는 대로 많이 바꿉니다.</li><li>15849000원은 십만 원짜리 158장, 오만 원짜리 0장, 만 원짜리 4장, 오천 원짜리 1장, 천 원짜리 4장으로 바꿀 수 있습니다.</li><li>지폐와 수표는 최소 158+0+4+1+4=167(장)입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t44": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"0\"><p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>만 원짜리 38장</li><li>오천 원짜리 60장</li><li>천 원짜리 2475장</li></ul></div>",
          "answer": "3155000원",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"0\"><ol><li>만 원짜리는 380000원, 오천 원짜리는 300000원, 천 원짜리는 2475000원입니다.</li><li>모두 380000+300000+2475000=3155000(원)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"1\"><p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>만 원짜리 64장</li><li>오천 원짜리 45장</li><li>천 원짜리 3280장</li></ul></div>",
          "answer": "4145000원",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"1\"><ol><li>만 원짜리는 640000원, 오천 원짜리는 225000원, 천 원짜리는 3280000원입니다.</li><li>모두 640000+225000+3280000=4145000(원)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"2\"><p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>만 원짜리 27장</li><li>오천 원짜리 90장</li><li>천 원짜리 1636장</li></ul></div>",
          "answer": "2356000원",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"2\"><ol><li>만 원짜리는 270000원, 오천 원짜리는 450000원, 천 원짜리는 1636000원입니다.</li><li>모두 270000+450000+1636000=2356000(원)입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"0\"><p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>오만 원짜리 72장</li><li>만 원짜리 355장</li><li>오천 원짜리 248장</li><li>천 원짜리 6970장</li><li>오백 원짜리 430개</li><li>백 원짜리 28560개</li></ul></div>",
          "answer": "18431000원",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"0\"><ol><li>오만 원짜리는 3600000원, 만 원짜리는 3550000원, 오천 원짜리는 1240000원입니다.</li><li>천 원짜리는 6970000원, 오백 원짜리는 215000원, 백 원짜리는 2856000원입니다.</li><li>모두 3600000+3550000+1240000+6970000+215000+2856000=18431000(원)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"1\"><p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>오만 원짜리 135장</li><li>만 원짜리 208장</li><li>오천 원짜리 370장</li><li>천 원짜리 4725장</li><li>오백 원짜리 846개</li><li>백 원짜리 15390개</li></ul></div>",
          "answer": "17367000원",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"1\"><ol><li>오만 원짜리는 6750000원, 만 원짜리는 2080000원, 오천 원짜리는 1850000원입니다.</li><li>천 원짜리는 4725000원, 오백 원짜리는 423000원, 백 원짜리는 1539000원입니다.</li><li>모두 6750000+2080000+1850000+4725000+423000+1539000=17367000(원)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"2\"><p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>오만 원짜리 96장</li><li>만 원짜리 421장</li><li>오천 원짜리 153장</li><li>천 원짜리 8206장</li><li>오백 원짜리 712개</li><li>백 원짜리 39420개</li></ul></div>",
          "answer": "22279000원",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e4-mission-6\" data-pool-index=\"2\"><ol><li>오만 원짜리는 4800000원, 만 원짜리는 4210000원, 오천 원짜리는 765000원입니다.</li><li>천 원짜리는 8206000원, 오백 원짜리는 356000원, 백 원짜리는 3942000원입니다.</li><li>모두 4800000+4210000+765000+8206000+356000+3942000=22279000(원)입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t46": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"0\"><p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 8자리 자연수이다.</li><li>㉡ 십만의 자리 수는 5, 백의 자리 수는 2이다.</li><li>㉢ 십만의 자리 수와 백만의 자리 수의 합은 12이다.</li></ul></div>",
          "answer": "17503246",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"0\"><ol><li>㉡, ㉢에서 십만의 자리 수는 5, 백의 자리 수는 2, 백만의 자리 수는 12-5=7입니다.</li><li>남은 숫자 0, 1, 3, 4, 6, 8, 9 중에서 천만의 자리에는 0이 올 수 없으므로 1을 넣습니다.</li><li>남은 0, 3, 4, 6, 8, 9를 만, 천, 십, 일의 자리에 작은 수부터 넣으면 17503246입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"1\"><p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 8자리 자연수이다.</li><li>㉡ 십만의 자리 수는 4, 만의 자리 수는 1이다.</li><li>㉢ 천의 자리 수는 일의 자리 수의 2배이다.</li></ul></div>",
          "answer": "20416573",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"1\"><ol><li>㉡에서 십만의 자리 수는 4, 만의 자리 수는 1입니다.</li><li>㉢에서 (천, 일)은 (2, 1), (4, 2), (6, 3), (8, 4) 중 하나인데 1, 4는 이미 썼으므로 천의 자리 수는 6, 일의 자리 수는 3입니다.</li><li>남은 숫자 0, 2, 5, 7, 8, 9 중에서 천만의 자리에는 0이 올 수 없으므로 2를 넣습니다.</li><li>남은 0, 5, 7, 8, 9를 백만, 백, 십의 자리에 작은 수부터 넣으면 20416573입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"2\"><p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 8자리 자연수이다.</li><li>㉡ 백만의 자리 수는 4, 십만의 자리 수는 3이다.</li><li>㉢ 백의 자리 수는 십의 자리 수의 2배이다.</li></ul></div>",
          "answer": "54306217",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"2\"><ol><li>㉡에서 백만의 자리 수는 4, 십만의 자리 수는 3입니다.</li><li>㉢에서 (백, 십)은 (2, 1), (4, 2), (6, 3), (8, 4) 중 하나인데 3, 4는 이미 썼으므로 백의 자리 수는 2, 십의 자리 수는 1입니다.</li><li>남은 숫자 0, 5, 6, 7, 8, 9 중에서 천만의 자리에는 0이 올 수 없으므로 5를 넣습니다.</li><li>남은 0, 6, 7, 8, 9를 만, 천, 일의 자리에 작은 수부터 넣으면 54306217입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"0\"><p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.</li><li>㉡ 백만의 자리 수는 6, 천의 자리 수는 2이다.</li><li>㉢ 천의 자리 수와 십만의 자리 수의 합은 5이다.</li><li>㉣ 일의 자리 수는 억의 자리 수의 4배이다.</li><li>㉤ 만의 자리 수는 십의 자리 수보다 4 큰 수이다.</li></ul></div>",
          "answer": "7106392854",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"0\"><ol><li>㉡, ㉢에서 백만의 자리 수는 6, 천의 자리 수는 2, 십만의 자리 수는 5-2=3입니다.</li><li>㉣에서 (일, 억)은 (4, 1), (8, 2) 중 하나인데 2는 이미 썼으므로 일의 자리 수는 4, 억의 자리 수는 1입니다.</li><li>㉤에서 (만, 십)은 (4, 0), (5, 1), (6, 2), (7, 3), (8, 4), (9, 5) 중 하나인데 1, 2, 3, 4, 6은 이미 썼으므로 만의 자리 수는 9, 십의 자리 수는 5입니다.</li><li>남은 숫자 0, 7, 8 중에서 십억의 자리에는 0이 올 수 없으므로 7을 넣습니다.</li><li>남은 0, 8을 천만, 백의 자리에 작은 수부터 넣으면 7106392854입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"1\"><p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.</li><li>㉡ 만의 자리 수는 6, 십의 자리 수는 9이다.</li><li>㉢ 십의 자리 수와 백만의 자리 수의 합은 9이다.</li><li>㉣ 천만의 자리 수는 억의 자리 수의 3배이다.</li><li>㉤ 일의 자리 수는 천의 자리 수보다 6 큰 수이다.</li></ul></div>",
          "answer": "4130562798",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"1\"><ol><li>㉡, ㉢에서 만의 자리 수는 6, 십의 자리 수는 9, 백만의 자리 수는 9-9=0입니다.</li><li>㉣에서 (천만, 억)은 (3, 1), (6, 2), (9, 3) 중 하나인데 6, 9는 이미 썼으므로 천만의 자리 수는 3, 억의 자리 수는 1입니다.</li><li>㉤에서 (일, 천)은 (6, 0), (7, 1), (8, 2), (9, 3) 중 하나인데 0, 1, 3, 6, 9는 이미 썼으므로 일의 자리 수는 8, 천의 자리 수는 2입니다.</li><li>남은 숫자 4, 5, 7을 십억, 십만, 백의 자리에 작은 수부터 넣으면 4130562798입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"2\"><p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.</li><li>㉡ 억의 자리 수는 4, 천의 자리 수는 3이다.</li><li>㉢ 천의 자리 수와 십의 자리 수의 합은 9이다.</li><li>㉣ 백만의 자리 수는 백의 자리 수의 4배이다.</li><li>㉤ 만의 자리 수는 일의 자리 수보다 6 큰 수이다.</li></ul></div>",
          "answer": "5408973261",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-example-5-1\" data-pool-index=\"2\"><ol><li>㉡, ㉢에서 억의 자리 수는 4, 천의 자리 수는 3, 십의 자리 수는 9-3=6입니다.</li><li>㉣에서 (백만, 백)은 (4, 1), (8, 2) 중 하나인데 4는 이미 썼으므로 백만의 자리 수는 8, 백의 자리 수는 2입니다.</li><li>㉤에서 (만, 일)은 (6, 0), (7, 1), (8, 2), (9, 3) 중 하나인데 2, 3, 6, 8은 이미 썼으므로 만의 자리 수는 7, 일의 자리 수는 1입니다.</li><li>남은 숫자 0, 5, 9 중에서 십억의 자리에는 0이 올 수 없으므로 5를 넣습니다.</li><li>남은 0, 9를 천만, 십만의 자리에 작은 수부터 넣으면 5408973261입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t50": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"0\"><p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 4, 5, 3, 0, 2, 1을 한 번씩 사용하여 만든 여섯 자리 자연수이다.</li><li>㉡ 210000보다 크고 220000보다 작다.</li><li>㉢ 일의 자리 수는 5이다.</li><li>㉣ 십의 자리 수는 백의 자리 수보다 3 큰 수이다.</li></ul></div>",
          "answer": "214035",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"0\"><ol><li>㉡에서 높은 두 자리는 2, 1입니다.</li><li>㉢에서 일의 자리 수는 5이고, 남은 숫자는 0, 3, 4입니다.</li><li>㉣에서 남은 숫자 중 차가 3인 두 수는 0과 3이므로 십의 자리 수는 3, 백의 자리 수는 0이고, 천의 자리 수는 4입니다.</li><li>구하는 수는 214035입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"1\"><p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 4, 9, 6, 1, 5, 3을 한 번씩 사용하여 만든 여섯 자리 자연수이다.</li><li>㉡ 340000보다 크고 350000보다 작다.</li><li>㉢ 백의 자리 수는 5이다.</li><li>㉣ 일의 자리 수는 천의 자리 수보다 5 큰 수이다.</li></ul></div>",
          "answer": "341596",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"1\"><ol><li>㉡에서 높은 두 자리는 3, 4입니다.</li><li>㉢에서 백의 자리 수는 5이고, 남은 숫자는 1, 6, 9입니다.</li><li>㉣에서 남은 숫자 중 차가 5인 두 수는 1과 6이므로 일의 자리 수는 6, 천의 자리 수는 1이고, 십의 자리 수는 9입니다.</li><li>구하는 수는 341596입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"2\"><p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 6, 7, 9, 5, 2, 0을 한 번씩 사용하여 만든 여섯 자리 자연수이다.</li><li>㉡ 520000보다 크고 530000보다 작다.</li><li>㉢ 천의 자리 수는 6이다.</li><li>㉣ 백의 자리 수는 십의 자리 수보다 9 큰 수이다.</li></ul></div>",
          "answer": "526907",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"2\"><ol><li>㉡에서 높은 두 자리는 5, 2입니다.</li><li>㉢에서 천의 자리 수는 6이고, 남은 숫자는 0, 7, 9입니다.</li><li>㉣에서 남은 숫자 중 차가 9인 두 수는 0과 9이므로 백의 자리 수는 9, 십의 자리 수는 0이고, 일의 자리 수는 7입니다.</li><li>구하는 수는 526907입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"0\"><p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 6, 9, 5, 7, 0, 4, 1, 3을 한 번씩 사용하여 만든 여덟 자리 자연수이다.</li><li>㉡ 35600000보다 크고 35700000보다 작다.</li><li>㉢ 천의 자리 수는 7이다.</li><li>㉣ 일의 자리 수는 백의 자리 수보다 9 큰 수이다.</li><li>㉤ 십의 자리 수는 만의 자리 수의 4배이다.</li></ul></div>",
          "answer": "35617049",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"0\"><ol><li>㉡에서 높은 세 자리는 3, 5, 6입니다.</li><li>㉢에서 천의 자리 수는 7이고, 남은 숫자는 0, 1, 4, 9입니다.</li><li>㉣에서 남은 숫자 중 차가 9인 두 수는 0과 9이므로 일의 자리 수는 9, 백의 자리 수는 0입니다. 남은 숫자는 1, 4입니다.</li><li>㉤에서 십의 자리 수는 만의 자리 수의 4배이므로 십의 자리 수는 4, 만의 자리 수는 1입니다.</li><li>구하는 수는 35617049입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"1\"><p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 0, 5, 6, 4, 2, 7, 3, 1을 한 번씩 사용하여 만든 여덟 자리 자연수이다.</li><li>㉡ 74500000보다 크고 74600000보다 작다.</li><li>㉢ 백의 자리 수는 0이다.</li><li>㉣ 일의 자리 수는 십의 자리 수보다 4 큰 수이다.</li><li>㉤ 천의 자리 수는 만의 자리 수의 3배이다.</li></ul></div>",
          "answer": "74513026",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"1\"><ol><li>㉡에서 높은 세 자리는 7, 4, 5입니다.</li><li>㉢에서 백의 자리 수는 0이고, 남은 숫자는 1, 2, 3, 6입니다.</li><li>㉣에서 남은 숫자 중 차가 4인 두 수는 2와 6이므로 일의 자리 수는 6, 십의 자리 수는 2입니다. 남은 숫자는 1, 3입니다.</li><li>㉤에서 천의 자리 수는 만의 자리 수의 3배이므로 천의 자리 수는 3, 만의 자리 수는 1입니다.</li><li>구하는 수는 74513026입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"2\"><p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 9, 6, 4, 8, 3, 2, 1, 5를 한 번씩 사용하여 만든 여덟 자리 자연수이다.</li><li>㉡ 26800000보다 크고 26900000보다 작다.</li><li>㉢ 일의 자리 수는 4이다.</li><li>㉣ 천의 자리 수는 백의 자리 수보다 6 큰 수이다.</li><li>㉤ 만의 자리 수는 십의 자리 수의 5배이다.</li></ul></div>",
          "answer": "26859314",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-1\" data-pool-index=\"2\"><ol><li>㉡에서 높은 세 자리는 2, 6, 8입니다.</li><li>㉢에서 일의 자리 수는 4이고, 남은 숫자는 1, 3, 5, 9입니다.</li><li>㉣에서 남은 숫자 중 차가 6인 두 수는 3과 9이므로 천의 자리 수는 9, 백의 자리 수는 3입니다. 남은 숫자는 1, 5입니다.</li><li>㉤에서 만의 자리 수는 십의 자리 수의 5배이므로 만의 자리 수는 5, 십의 자리 수는 1입니다.</li><li>구하는 수는 26859314입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t51": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"0\"><p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 6자리 자연수이다.</li><li>㉡ 십만의 자리 수는 백의 자리 수의 4배이다.</li></ul></div>",
          "answer": "897265",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"0\"><ol><li>㉡에서 (십만, 백)은 (4, 1) 또는 (8, 2)이고, 가장 크게 하려면 십만의 자리 수는 8, 백의 자리 수는 2입니다.</li><li>남은 숫자 0, 1, 3, 4, 5, 6, 7, 9를 만, 천, 십, 일의 자리에 큰 수부터 넣습니다.</li><li>가장 큰 수는 897265입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"1\"><p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 6자리 자연수이다.</li><li>㉡ 십만의 자리 수와 십의 자리 수의 합은 7이다.</li></ul></div>",
          "answer": "798605",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"1\"><ol><li>㉡에서 십만의 자리에 넣을 수 있는 가장 큰 수는 7이고, 이때 십의 자리 수는 7-7=0입니다.</li><li>남은 숫자 1, 2, 3, 4, 5, 6, 8, 9를 만, 천, 백, 일의 자리에 큰 수부터 넣습니다.</li><li>가장 큰 수는 798605입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"2\"><p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 6자리 자연수이다.</li><li>㉡ 만의 자리 수는 십만의 자리 수보다 5 큰 수이다.</li></ul></div>",
          "answer": "498765",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"2\"><ol><li>㉡에서 만의 자리 수는 십만의 자리 수보다 5 큰 수이므로 십만의 자리에 넣을 수 있는 가장 큰 수는 4이고, 이때 만의 자리 수는 4+5=9입니다.</li><li>남은 숫자 0, 1, 2, 3, 5, 6, 7, 8을 천, 백, 십, 일의 자리에 큰 수부터 넣습니다.</li><li>가장 큰 수는 498765입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"0\"><p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 10자리 자연수이다.</li><li>㉡ 십억의 자리 수는 백의 자리 수의 3배이다.</li><li>㉢ 억의 자리 수와 만의 자리 수의 합은 8이다.</li><li>㉣ 천만의 자리 수는 일의 자리 수보다 4 큰 수이다.</li></ul></div>",
          "answer": "9867504312",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"0\"><ol><li>㉡에서 (십억, 백)은 (3, 1), (6, 2), (9, 3)이고, 가장 크게 하려면 십억의 자리 수는 9, 백의 자리 수는 3입니다.</li><li>㉢에서 억의 자리에 가장 큰 8을 넣으면 만의 자리 수는 8-8=0입니다.</li><li>㉣에서 천만의 자리 수는 일의 자리 수보다 4 큰 수이므로 천만의 자리에 넣을 수 있는 가장 큰 수는 6이고, 이때 일의 자리 수는 6-4=2입니다.</li><li>남은 숫자 1, 4, 5, 7을 백만, 십만, 천, 십의 자리에 큰 수부터 넣습니다.</li><li>가장 큰 수는 9867504312입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"1\"><p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 10자리 자연수이다.</li><li>㉡ 십억의 자리 수는 천의 자리 수의 2배이다.</li><li>㉢ 억의 자리 수와 십의 자리 수의 합은 7이다.</li><li>㉣ 천만의 자리 수는 일의 자리 수보다 5 큰 수이다.</li></ul></div>",
          "answer": "8769534201",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"1\"><ol><li>㉡에서 (십억, 천)은 (2, 1), (4, 2), (6, 3), (8, 4)이고, 가장 크게 하려면 십억의 자리 수는 8, 천의 자리 수는 4입니다.</li><li>㉢에서 억의 자리에 넣을 수 있는 가장 큰 수는 7이고, 이때 십의 자리 수는 7-7=0입니다.</li><li>㉣에서 천만의 자리 수는 일의 자리 수보다 5 큰 수이므로 천만의 자리에 넣을 수 있는 가장 큰 수는 6이고, 이때 일의 자리 수는 6-5=1입니다.</li><li>남은 숫자 2, 3, 5, 9를 백만, 십만, 만, 백의 자리에 큰 수부터 넣습니다.</li><li>가장 큰 수는 8769534201입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"2\"><p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 10자리 자연수이다.</li><li>㉡ 십억의 자리 수는 일의 자리 수의 3배이다.</li><li>㉢ 억의 자리 수와 십만의 자리 수의 합은 10이다.</li><li>㉣ 백의 자리 수는 천만의 자리 수보다 6 큰 수이다.</li></ul></div>",
          "answer": "9816254703",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-2\" data-pool-index=\"2\"><ol><li>㉡에서 (십억, 일)은 (3, 1), (6, 2), (9, 3)이고, 가장 크게 하려면 십억의 자리 수는 9, 일의 자리 수는 3입니다.</li><li>㉢에서 억의 자리에 가장 큰 8을 넣으면 십만의 자리 수는 10-8=2입니다.</li><li>㉣에서 백의 자리 수는 천만의 자리 수보다 6 큰 수이므로 천만의 자리에 넣을 수 있는 가장 큰 수는 1이고, 이때 백의 자리 수는 1+6=7입니다.</li><li>남은 숫자 0, 4, 5, 6을 백만, 만, 천, 십의 자리에 큰 수부터 넣습니다.</li><li>가장 큰 수는 9816254703입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t52": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"0\"><p>다음을 만족시키는 다섯 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 69042이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 3개의 위치를 바꾼 수는 06924이다.</li></ul></div>",
          "answer": "69024",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"0\"><ol><li>(2)에서 바꾸지 않은 두 자리는 (1)에서 맞바꾼 자리이므로 처음 수와 06924에서 그 두 자리 숫자는 같습니다.</li><li>69042와 06924를 비교하면 십의 자리 4와 2, 일의 자리 2와 4가 서로 맞바뀌어 있습니다. 그러므로 처음 수의 십의 자리는 2, 일의 자리는 4입니다.</li><li>나머지 만, 천, 백의 자리는 (1)에서 바꾸지 않았으므로 69042와 같은 6, 9, 0입니다.</li><li>처음 수는 69024입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"1\"><p>다음을 만족시키는 다섯 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 78234이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 3개의 위치를 바꾼 수는 34872이다.</li></ul></div>",
          "answer": "38274",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"1\"><ol><li>(2)에서 바꾸지 않은 두 자리는 (1)에서 맞바꾼 자리이므로 처음 수와 34872에서 그 두 자리 숫자는 같습니다.</li><li>78234와 34872를 비교하면 만의 자리 7과 3, 십의 자리 3과 7이 서로 맞바뀌어 있습니다. 그러므로 처음 수의 만의 자리는 3, 십의 자리는 7입니다.</li><li>나머지 천, 백, 일의 자리는 (1)에서 바꾸지 않았으므로 78234와 같은 8, 2, 4입니다.</li><li>처음 수는 38274입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"2\"><p>다음을 만족시키는 다섯 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 35149이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 3개의 위치를 바꾼 수는 14953이다.</li></ul></div>",
          "answer": "34159",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"2\"><ol><li>(2)에서 바꾸지 않은 두 자리는 (1)에서 맞바꾼 자리이므로 처음 수와 14953에서 그 두 자리 숫자는 같습니다.</li><li>35149와 14953을 비교하면 천의 자리 5와 4, 십의 자리 4와 5가 서로 맞바뀌어 있습니다. 그러므로 처음 수의 천의 자리는 4, 십의 자리는 5입니다.</li><li>나머지 만, 백, 일의 자리는 (1)에서 바꾸지 않았으므로 35149와 같은 3, 1, 9입니다.</li><li>처음 수는 34159입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"0\"><p>다음을 만족시키는 일곱 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 2145307이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 5개의 위치를 바꾼 수는 4370251이다.</li></ul></div>",
          "answer": "2140357",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"0\"><ol><li>(2)에서 바꾸지 않은 두 자리는 (1)에서 맞바꾼 자리이므로 처음 수와 4370251에서 그 두 자리 숫자는 같습니다.</li><li>2145307과 4370251을 비교하면 천의 자리 5와 0, 십의 자리 0과 5가 서로 맞바뀌어 있습니다. 그러므로 처음 수의 천의 자리는 0, 십의 자리는 5입니다.</li><li>나머지 백만, 십만, 만, 백, 일의 자리는 (1)에서 바꾸지 않았으므로 2145307과 같은 2, 1, 4, 3, 7입니다.</li><li>처음 수는 2140357입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"1\"><p>다음을 만족시키는 일곱 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 9450786이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 5개의 위치를 바꾼 수는 8576940이다.</li></ul></div>",
          "answer": "9456780",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"1\"><ol><li>(2)에서 바꾸지 않은 두 자리는 (1)에서 맞바꾼 자리이므로 처음 수와 8576940에서 그 두 자리 숫자는 같습니다.</li><li>9450786과 8576940을 비교하면 천의 자리 0과 6, 일의 자리 6과 0이 서로 맞바뀌어 있습니다. 그러므로 처음 수의 천의 자리는 6, 일의 자리는 0입니다.</li><li>나머지 백만, 십만, 만, 백, 십의 자리는 (1)에서 바꾸지 않았으므로 9450786과 같은 9, 4, 5, 7, 8입니다.</li><li>처음 수는 9456780입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"2\"><p>다음을 만족시키는 일곱 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 3461705이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 5개의 위치를 바꾼 수는 1530674이다.</li></ul></div>",
          "answer": "3561704",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-3\" data-pool-index=\"2\"><ol><li>(2)에서 바꾸지 않은 두 자리는 (1)에서 맞바꾼 자리이므로 처음 수와 1530674에서 그 두 자리 숫자는 같습니다.</li><li>3461705와 1530674를 비교하면 십만의 자리 4와 5, 일의 자리 5와 4가 서로 맞바뀌어 있습니다. 그러므로 처음 수의 십만의 자리는 5, 일의 자리는 4입니다.</li><li>나머지 백만, 만, 천, 백, 십의 자리는 (1)에서 바꾸지 않았으므로 3461705와 같은 3, 6, 1, 7, 0입니다.</li><li>처음 수는 3561704입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t53": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"0\"><p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 1개 있는 5자리 수이다.</li><li>· 천의 자리 수와 백의 자리 수의 합은 나머지 자리 수의 합과 같다.</li></ul></div>",
          "answer": "10311",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"0\"><ol><li>가장 작은 수를 만들려면 만의 자리에 1, 그다음 높은 자리에 0을 1개 넣습니다(천의 자리).</li><li>남은 백, 십, 일의 자리는 0이 아닙니다. 천의 자리가 0이므로 합은 (백의 자리 수)이고, 나머지 자리 수의 합은 1+(십의 자리 수)+(일의 자리 수)입니다.</li><li>십, 일의 자리를 가장 작은 1, 1로 하면 백의 자리 수는 1+1+1=3입니다.</li><li>가장 작은 수는 10311입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"1\"><p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 1개 있는 5자리 수이다.</li><li>· 천의 자리 수와 십의 자리 수의 합은 나머지 자리 수의 합과 같다.</li></ul></div>",
          "answer": "10131",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"1\"><ol><li>가장 작은 수를 만들려면 만의 자리에 1, 그다음 높은 자리에 0을 1개 넣습니다(천의 자리).</li><li>남은 백, 십, 일의 자리는 0이 아닙니다. 천의 자리가 0이므로 합은 (십의 자리 수)이고, 나머지 자리 수의 합은 1+(백의 자리 수)+(일의 자리 수)입니다.</li><li>백, 일의 자리를 가장 작은 1, 1로 하면 십의 자리 수는 1+1+1=3입니다.</li><li>가장 작은 수는 10131입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"2\"><p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 1개 있는 5자리 수이다.</li><li>· 만의 자리 수와 십의 자리 수의 합은 나머지 자리 수의 합과 같다.</li></ul></div>",
          "answer": "10111",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"2\"><ol><li>가장 작은 수를 만들려면 만의 자리에 1, 그다음 높은 자리에 0을 1개 넣습니다(천의 자리).</li><li>남은 백, 십, 일의 자리는 0이 아닙니다. 1+(십의 자리 수)가 (백의 자리 수)+(일의 자리 수)와 같아야 합니다.</li><li>백, 일의 자리를 가장 작은 1, 1로 하면 십의 자리 수는 1입니다.</li><li>가장 작은 수는 10111입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"0\"><p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 3개 있는 8자리 수이다.</li><li>· 십만의 자리 수와 백의 자리 수의 합은 나머지 자리 수의 합과 같다.</li><li>· 일의 자리 수는 십의 자리 수보다 2 큰 수이다.</li></ul></div>",
          "answer": "10001613",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"0\"><ol><li>가장 작은 수를 만들려면 천만의 자리에 1, 그다음 높은 자리부터 0을 3개 넣습니다(백만, 십만, 만의 자리).</li><li>남은 천, 백, 십, 일의 자리는 0이 아닙니다. 십만의 자리가 0이므로 합은 (백의 자리 수)이고, 나머지 자리 수의 합은 1+(천의 자리 수)+(십의 자리 수)+(일의 자리 수)입니다.</li><li>일의 자리 수는 십의 자리 수보다 2 큰 수이므로 천, 십의 자리를 가장 작은 1, 1로 하면 일의 자리 수는 3이고 백의 자리 수는 1+1+1+3=6입니다.</li><li>가장 작은 수는 10001613입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"1\"><p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 3개 있는 8자리 수이다.</li><li>· 만의 자리 수와 백의 자리 수의 합은 나머지 자리 수의 합과 같다.</li><li>· 일의 자리 수는 십의 자리 수보다 1 큰 수이다.</li></ul></div>",
          "answer": "10001512",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"1\"><ol><li>가장 작은 수를 만들려면 천만의 자리에 1, 그다음 높은 자리부터 0을 3개 넣습니다(백만, 십만, 만의 자리).</li><li>남은 천, 백, 십, 일의 자리는 0이 아닙니다. 만의 자리가 0이므로 합은 (백의 자리 수)이고, 나머지 자리 수의 합은 1+(천의 자리 수)+(십의 자리 수)+(일의 자리 수)입니다.</li><li>일의 자리 수는 십의 자리 수보다 1 큰 수이므로 천, 십의 자리를 가장 작은 1, 1로 하면 일의 자리 수는 2이고 백의 자리 수는 1+1+1+2=5입니다.</li><li>가장 작은 수는 10001512입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"2\"><p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 3개 있는 8자리 수이다.</li><li>· 백만의 자리 수와 천의 자리 수의 합은 나머지 자리 수의 합과 같다.</li><li>· 일의 자리 수는 십의 자리 수의 2배이다.</li></ul></div>",
          "answer": "10005112",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e5-mission-4\" data-pool-index=\"2\"><ol><li>가장 작은 수를 만들려면 천만의 자리에 1, 그다음 높은 자리부터 0을 3개 넣습니다(백만, 십만, 만의 자리).</li><li>남은 천, 백, 십, 일의 자리는 0이 아닙니다. 백만의 자리가 0이므로 합은 (천의 자리 수)이고, 나머지 자리 수의 합은 1+(백의 자리 수)+(십의 자리 수)+(일의 자리 수)입니다.</li><li>일의 자리 수는 십의 자리 수의 2배이므로 백, 십의 자리를 가장 작은 1, 1로 하면 일의 자리 수는 2이고 천의 자리 수는 1+1+1+2=5입니다.</li><li>가장 작은 수는 10005112입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t57": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"0\"><p>0에서 6까지 숫자를 한 번씩만 사용하여 만들 수 있는 7자리 자연수 중에서 550만에 가장 가까운 수를 구하세요.</p></div>",
          "answer": "5463210",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"0\"><ol><li>550만보다 큰 수 중 가장 가까운 수는 5601234입니다. 550만과의 차는 101234입니다.</li><li>550만보다 작은 수 중 가장 가까운 수는 5463210입니다. 550만과의 차는 36790입니다.</li><li>차가 더 작은 5463210이 550만에 가장 가까운 수입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"1\"><p>0에서 5까지 숫자를 한 번씩만 사용하여 만들 수 있는 6자리 자연수 중에서 22만에 가장 가까운 수를 구하세요.</p></div>",
          "answer": "215430",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"1\"><ol><li>22만보다 큰 수 중 가장 가까운 수는 230145입니다. 22만과의 차는 10145입니다.</li><li>22만보다 작은 수 중 가장 가까운 수는 215430입니다. 22만과의 차는 4570입니다.</li><li>차가 더 작은 215430이 22만에 가장 가까운 수입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"2\"><p>0에서 7까지 숫자를 한 번씩만 사용하여 만들 수 있는 8자리 자연수 중에서 6000만에 가장 가까운 수를 구하세요.</p></div>",
          "answer": "60123457",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"2\"><ol><li>6000만보다 큰 수 중 가장 가까운 수는 60123457입니다. 6000만과의 차는 123457입니다.</li><li>6000만보다 작은 수 중 가장 가까운 수는 57643210입니다. 6000만과의 차는 2356790입니다.</li><li>차가 더 작은 60123457이 6000만에 가장 가까운 수입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"0\"><p>0에서 9까지 숫자를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 55억에 가장 가까운 수를 구하세요.</p></div>",
          "answer": "5498763210",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"0\"><ol><li>55억보다 큰 수 중 가장 가까운 수는 5601234789입니다. 55억과의 차는 101234789입니다.</li><li>55억보다 작은 수 중 가장 가까운 수는 5498763210입니다. 55억과의 차는 1236790입니다.</li><li>차가 더 작은 5498763210이 55억에 가장 가까운 수입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"1\"><p>0에서 9까지 숫자를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 35억 6000만에 가장 가까운 수를 구하세요.</p></div>",
          "answer": "3560124789",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"1\"><ol><li>35억 6000만보다 큰 수 중 가장 가까운 수는 3560124789입니다. 35억 6000만과의 차는 124789입니다.</li><li>35억 6000만보다 작은 수 중 가장 가까운 수는 3549876210입니다. 35억 6000만과의 차는 10123790입니다.</li><li>차가 더 작은 3560124789가 35억 6000만에 가장 가까운 수입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"2\"><p>0에서 9까지 숫자를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 80억 8000만에 가장 가까운 수를 구하세요.</p></div>",
          "answer": "8079654321",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-1\" data-pool-index=\"2\"><ol><li>80억 8000만보다 큰 수 중 가장 가까운 수는 8091234567입니다. 80억 8000만과의 차는 11234567입니다.</li><li>80억 8000만보다 작은 수 중 가장 가까운 수는 8079654321입니다. 80억 8000만과의 차는 345679입니다.</li><li>차가 더 작은 8079654321이 80억 8000만에 가장 가까운 수입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t59": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"0\"><p><span class=\"number-card\">46</span>, <span class=\"number-card\">71</span>의 수 카드를 이어 붙여서 만든 4자리의 자연수 중에서 4500 보다 크고 6000 보다 작은 수는 모두 몇 개인가요?</p></div>",
          "answer": "1개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"0\"><ol><li>4500보다 크고 6000보다 작으려면 맨 앞 카드는 46뿐입니다.</li><li>맨 앞 카드를 정하면 나머지 카드 1장을 놓는 방법은 1가지입니다.</li><li>모두 1×1=1(개)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"1\"><p><span class=\"number-card\">25</span>, <span class=\"number-card\">67</span>, <span class=\"number-card\">34</span>의 수 카드를 이어 붙여서 만든 6자리의 자연수 중에서 20만 보다 크고 50만 보다 작은 수는 모두 몇 개인가요?</p></div>",
          "answer": "4개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"1\"><ol><li>20만보다 크고 50만보다 작으려면 맨 앞 카드가 25, 34 중 하나여야 합니다.</li><li>맨 앞 카드를 정하면 나머지 카드 2장을 늘어놓는 방법은 2×1=2(가지)입니다.</li><li>모두 2×2=4(개)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"2\"><p><span class=\"number-card\">18</span>, <span class=\"number-card\">43</span>, <span class=\"number-card\">72</span>의 수 카드를 이어 붙여서 만든 6자리의 자연수 중에서 15만 보다 크고 40만 보다 작은 수는 모두 몇 개인가요?</p></div>",
          "answer": "2개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"2\"><ol><li>15만보다 크고 40만보다 작으려면 맨 앞 카드는 18뿐입니다.</li><li>맨 앞 카드를 정하면 나머지 카드 2장을 늘어놓는 방법은 2×1=2(가지)입니다.</li><li>모두 1×2=2(개)입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"0\"><p><span class=\"number-card\">35</span>, <span class=\"number-card\">48</span>, <span class=\"number-card\">52</span>, <span class=\"number-card\">19</span>, <span class=\"number-card\">74</span>의 수 카드를 이어 붙여서 만든 10자리의 자연수 중에서 30억 보다 크고 60억 보다 작은 수는 모두 몇 개인가요?</p></div>",
          "answer": "72개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"0\"><ol><li>30억보다 크고 60억보다 작으려면 맨 앞 카드가 35, 48, 52 중 하나여야 합니다.</li><li>맨 앞 카드를 정하면 나머지 카드 4장을 늘어놓는 방법은 4×3×2×1=24(가지)입니다.</li><li>모두 3×24=72(개)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"1\"><p><span class=\"number-card\">26</span>, <span class=\"number-card\">83</span>, <span class=\"number-card\">47</span>, <span class=\"number-card\">61</span>, <span class=\"number-card\">95</span>의 수 카드를 이어 붙여서 만든 10자리의 자연수 중에서 20억 보다 크고 60억 보다 작은 수는 모두 몇 개인가요?</p></div>",
          "answer": "48개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"1\"><ol><li>20억보다 크고 60억보다 작으려면 맨 앞 카드가 26, 47 중 하나여야 합니다.</li><li>맨 앞 카드를 정하면 나머지 카드 4장을 늘어놓는 방법은 4×3×2×1=24(가지)입니다.</li><li>모두 2×24=48(개)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"2\"><p><span class=\"number-card\">72</span>, <span class=\"number-card\">36</span>, <span class=\"number-card\">58</span>, <span class=\"number-card\">24</span>, <span class=\"number-card\">91</span>의 수 카드를 이어 붙여서 만든 10자리의 자연수 중에서 20억 보다 크고 80억 보다 작은 수는 모두 몇 개인가요?</p></div>",
          "answer": "96개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-3\" data-pool-index=\"2\"><ol><li>20억보다 크고 80억보다 작으려면 맨 앞 카드가 24, 36, 58, 72 중 하나여야 합니다.</li><li>맨 앞 카드를 정하면 나머지 카드 4장을 늘어놓는 방법은 4×3×2×1=24(가지)입니다.</li><li>모두 4×24=96(개)입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t6": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"0\"><p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">250307600</div></div>",
          "answer": "이억 오천삼십만 칠천육백",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"0\"><ol><li>일의 자리부터 네 자리씩 끊으면 2 | 5030 | 7600이고, 왼쪽부터 억, 만, 일의 묶음입니다.</li><li>즉 2억 5030만 7600입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 2억 → 이억, 5030만 → 오천삼십만</li><li>이어서 7600 → 칠천육백</li><li>따라서 이억 오천삼십만 칠천육백이라고 읽습니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"1\"><p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">708415200</div></div>",
          "answer": "칠억 팔백사십일만 오천이백",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"1\"><ol><li>일의 자리부터 네 자리씩 끊으면 7 | 0841 | 5200이고, 왼쪽부터 억, 만, 일의 묶음입니다.</li><li>즉 7억 841만 5200입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 7억 → 칠억, 841만 → 팔백사십일만</li><li>이어서 5200 → 오천이백</li><li>따라서 칠억 팔백사십일만 오천이백이라고 읽습니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"2\"><p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">3045012800</div></div>",
          "answer": "삼십억 사천오백일만 이천팔백",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"2\"><ol><li>일의 자리부터 네 자리씩 끊으면 30 | 4501 | 2800이고, 왼쪽부터 억, 만, 일의 묶음입니다.</li><li>즉 30억 4501만 2800입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 30억 → 삼십억, 4501만 → 사천오백일만</li><li>이어서 2800 → 이천팔백</li><li>따라서 삼십억 사천오백일만 이천팔백이라고 읽습니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"0\"><p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">9407300560012000</div></div>",
          "answer": "구천사백칠조 삼천오억 육천일만 이천",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"0\"><ol><li>일의 자리부터 네 자리씩 끊으면 9407 | 3005 | 6001 | 2000이고, 왼쪽부터 조, 억, 만, 일의 묶음입니다.</li><li>즉 9407조 3005억 6001만 2000입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 9407조 → 구천사백칠조, 3005억 → 삼천오억</li><li>이어서 6001만 → 육천일만, 2000 → 이천</li><li>따라서 구천사백칠조 삼천오억 육천일만 이천이라고 읽습니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"1\"><p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">2058730040906008</div></div>",
          "answer": "이천오십팔조 칠천삼백억 사천구십만 육천팔",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"1\"><ol><li>일의 자리부터 네 자리씩 끊으면 2058 | 7300 | 4090 | 6008이고, 왼쪽부터 조, 억, 만, 일의 묶음입니다.</li><li>즉 2058조 7300억 4090만 6008입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 2058조 → 이천오십팔조, 7300억 → 칠천삼백억</li><li>이어서 4090만 → 사천구십만, 6008 → 육천팔</li><li>따라서 이천오십팔조 칠천삼백억 사천구십만 육천팔이라고 읽습니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"2\"><p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">6012000803500700</div></div>",
          "answer": "육천십이조 팔억 삼백오십만 칠백",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-1\" data-pool-index=\"2\"><ol><li>일의 자리부터 네 자리씩 끊으면 6012 | 0008 | 0350 | 0700이고, 왼쪽부터 조, 억, 만, 일의 묶음입니다.</li><li>즉 6012조 8억 350만 700입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 6012조 → 육천십이조, 8억 → 팔억</li><li>이어서 350만 → 삼백오십만, 700 → 칠백</li><li>따라서 육천십이조 팔억 삼백오십만 칠백이라고 읽습니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t60": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"0\"><p>서로 다른 3장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 2번까지 사용하여 여섯 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 373923이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 4, 뒤집힌 카드, 0\"><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\" style=\"background:#9aa7b1;border-color:#6b7b88\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">0</span></div></div>",
          "answer": "774400",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"0\"><ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(4 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=7일 때 가장 큰 수는 774400, 가장 작은 수는 400477이고 차는 774400-400477=373923입니다.</li><li>다른 숫자는 차가 373923이 되지 않으므로 가장 큰 수는 774400입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"1\"><p>서로 다른 3장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 2번까지 사용하여 여섯 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 461934이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 6, 뒤집힌 카드, 0\"><span class=\"source41-number-card\">6</span><span class=\"source41-number-card\" style=\"background:#9aa7b1;border-color:#6b7b88\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">0</span></div></div>",
          "answer": "662200",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"1\"><ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(6 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=2일 때 가장 큰 수는 662200, 가장 작은 수는 200266이고 차는 662200-200266=461934입니다.</li><li>다른 숫자는 차가 461934가 되지 않으므로 가장 큰 수는 662200입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"2\"><p>서로 다른 3장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 2번까지 사용하여 여섯 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 384912이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 뒤집힌 카드, 8, 0\"><span class=\"source41-number-card\" style=\"background:#9aa7b1;border-color:#6b7b88\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">8</span><span class=\"source41-number-card\">0</span></div></div>",
          "answer": "885500",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"2\"><ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(8 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=5일 때 가장 큰 수는 885500, 가장 작은 수는 500588이고 차는 885500-500588=384912입니다.</li><li>다른 숫자는 차가 384912가 되지 않으므로 가장 큰 수는 885500입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"0\"><p>서로 다른 4장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 2번까지 사용하여 여덟 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 58626612이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 3, 6, 0, 뒤집힌 카드\"><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\">6</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\" style=\"background:#9aa7b1;border-color:#6b7b88\" aria-label=\"뒤집힌 카드\"></span></div></div>",
          "answer": "88663300",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"0\"><ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(3, 6 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=8일 때 가장 큰 수는 88663300, 가장 작은 수는 30036688이고 차는 88663300-30036688=58626612입니다.</li><li>다른 숫자는 차가 58626612가 되지 않으므로 가장 큰 수는 88663300입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"1\"><p>서로 다른 4장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 2번까지 사용하여 여덟 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 79526601이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 5, 뒤집힌 카드, 2, 0\"><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\" style=\"background:#9aa7b1;border-color:#6b7b88\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">0</span></div></div>",
          "answer": "99552200",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"1\"><ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(5, 2 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=9일 때 가장 큰 수는 99552200, 가장 작은 수는 20025599이고 차는 99552200-20025599=79526601입니다.</li><li>다른 숫자는 차가 79526601이 되지 않으므로 가장 큰 수는 99552200입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"2\"><p>서로 다른 4장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 2번까지 사용하여 여덟 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 37617723이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 7, 4, 뒤집힌 카드, 0\"><span class=\"source41-number-card\">7</span><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\" style=\"background:#9aa7b1;border-color:#6b7b88\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">0</span></div></div>",
          "answer": "77664400",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-example-6-4\" data-pool-index=\"2\"><ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(7, 4 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=6일 때 가장 큰 수는 77664400, 가장 작은 수는 40046677이고 차는 77664400-40046677=37617723입니다.</li><li>다른 숫자는 차가 37617723이 되지 않으므로 가장 큰 수는 77664400입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t61": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"0\"><p><span class=\"number-card\">1</span>, <span class=\"number-card\">3</span>, <span class=\"number-card\">5</span>, <span class=\"number-card\">8</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 만의 자리 수가 5, 십의 자리 수가 3인 가장 큰 여섯 자리의 자연수를 구하세요.</p></div>",
          "answer": "858533",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"0\"><ol><li>만의 자리에 5, 십의 자리에 3을 놓습니다.</li><li>남은 카드는 1, 1, 3, 5, 8, 8입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 십만 8, 천 8, 백 5, 일 3입니다.</li><li>가장 큰 수는 858533입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"1\"><p><span class=\"number-card\">0</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">4</span>, <span class=\"number-card\">7</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 천의 자리 수가 4, 일의 자리 수가 2인 가장 큰 여섯 자리의 자연수를 구하세요.</p></div>",
          "answer": "774422",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"1\"><ol><li>천의 자리에 4, 일의 자리에 2를 놓습니다.</li><li>남은 카드는 0, 0, 2, 4, 7, 7입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 십만 7, 만 7, 백 4, 십 2입니다.</li><li>가장 큰 수는 774422입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"2\"><p><span class=\"number-card\">2</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">9</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 십만의 자리 수가 7, 백의 자리 수가 2인 가장 큰 여섯 자리의 자연수를 구하세요.</p></div>",
          "answer": "799276",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"2\"><ol><li>십만의 자리에 7, 백의 자리에 2를 놓습니다.</li><li>남은 카드는 2, 6, 6, 7, 9, 9입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 만 9, 천 9, 십 7, 일 6입니다.</li><li>가장 큰 수는 799276입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"0\"><p><span class=\"number-card\">0</span>, <span class=\"number-card\">3</span>, <span class=\"number-card\">4</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">9</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 백만의 자리 수가 4, 천의 자리 수가 9, 일의 자리 수가 3인 가장 큰 아홉 자리의 자연수를 구하세요.</p></div>",
          "answer": "974749303",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"0\"><ol><li>백만의 자리에 4, 천의 자리에 9, 일의 자리에 3을 놓습니다.</li><li>남은 카드는 0, 0, 3, 4, 7, 7, 9입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 억 9, 천만 7, 십만 7, 만 4, 백 3, 십 0입니다.</li><li>가장 큰 수는 974749303입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"1\"><p><span class=\"number-card\">1</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">5</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">8</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 천만의 자리 수가 5, 만의 자리 수가 8, 십의 자리 수가 1인 가장 큰 아홉 자리의 자연수를 구하세요.</p></div>",
          "answer": "856685212",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"1\"><ol><li>천만의 자리에 5, 만의 자리에 8, 십의 자리에 1을 놓습니다.</li><li>남은 카드는 1, 2, 2, 5, 6, 6, 8입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 억 8, 백만 6, 십만 6, 천 5, 백 2, 일 2입니다.</li><li>가장 큰 수는 856685212입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"2\"><p><span class=\"number-card\">0</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">3</span>, <span class=\"number-card\">5</span>, <span class=\"number-card\">8</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 십만의 자리 수가 5, 백의 자리 수가 8, 일의 자리 수가 0인 가장 큰 아홉 자리의 자연수를 구하세요.</p></div>",
          "answer": "853532820",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-1\" data-pool-index=\"2\"><ol><li>십만의 자리에 5, 백의 자리에 8, 일의 자리에 0을 놓습니다.</li><li>남은 카드는 0, 2, 2, 3, 3, 5, 8입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 억 8, 천만 5, 백만 3, 만 3, 천 2, 십 2입니다.</li><li>가장 큰 수는 853532820입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t62": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"0\"><p>다음의 수 카드를 한 번씩만 사용하여 만든 다섯 자리 자연수 중에서 이만 칠백삼십오보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 3, 0, 7, 5, 2\"><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">7</span><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\">2</span></div></div>",
          "answer": "4개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"0\"><ol><li>이만 칠백삼십오를 수로 나타내면 20735입니다.</li><li>20735보다 작은 수를 작은 수부터 찾으면 20357, 20375, 20537, 20573입니다.</li><li>모두 4개입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"1\"><p>다음의 수 카드를 한 번씩만 사용하여 만든 다섯 자리 자연수 중에서 일만 사천육십팔보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 6, 1, 0, 4, 8\"><span class=\"source41-number-card\">6</span><span class=\"source41-number-card\">1</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\">8</span></div></div>",
          "answer": "6개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"1\"><ol><li>일만 사천육십팔을 수로 나타내면 14068입니다.</li><li>14068보다 작은 수를 작은 수부터 찾으면 10468, 10486, 10648, 10684, 10846, 10864입니다.</li><li>모두 6개입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"2\"><p>다음의 수 카드를 한 번씩만 사용하여 만든 다섯 자리 자연수 중에서 이만 오백구십삼보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 9, 0, 2, 5, 3\"><span class=\"source41-number-card\">9</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\">3</span></div></div>",
          "answer": "3개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"2\"><ol><li>이만 오백구십삼을 수로 나타내면 20593입니다.</li><li>20593보다 작은 수를 작은 수부터 찾으면 20359, 20395, 20539입니다.</li><li>모두 3개입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"0\"><p>다음의 수 카드를 한 번씩만 사용하여 만든 여섯 자리 자연수 중에서 삼십만 칠천사백구십육보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 4, 7, 0, 3, 9, 6\"><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\">7</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\">9</span><span class=\"source41-number-card\">6</span></div></div>",
          "answer": "13개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"0\"><ol><li>삼십만 칠천사백구십육을 수로 나타내면 307496입니다.</li><li>307496보다 작은 수를 작은 수부터 찾으면 304679, 304697, 304769, 304796, 304967, 304976, 306479, 306497, 306749, 306794, 306947, 306974, 307469입니다.</li><li>모두 13개입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"1\"><p>다음의 수 카드를 한 번씩만 사용하여 만든 여섯 자리 자연수 중에서 십만 칠천팔백이십오보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 5, 8, 1, 0, 2, 7\"><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\">8</span><span class=\"source41-number-card\">1</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">7</span></div></div>",
          "answer": "16개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"1\"><ol><li>십만 칠천팔백이십오를 수로 나타내면 107825입니다.</li><li>107825보다 작은 수를 작은 수부터 찾으면 102578, 102587, 102758, 102785, 102857, 102875, 105278, 105287, 105728, 105782, 105827, 105872, 107258, 107285, 107528, 107582입니다.</li><li>모두 16개입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"2\"><p>다음의 수 카드를 한 번씩만 사용하여 만든 여섯 자리 자연수 중에서 이십만 구천사백팔십육보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 6, 2, 9, 0, 4, 8\"><span class=\"source41-number-card\">6</span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">9</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\">8</span></div></div>",
          "answer": "19개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-2\" data-pool-index=\"2\"><ol><li>이십만 구천사백팔십육을 수로 나타내면 209486입니다.</li><li>209486보다 작은 수를 작은 수부터 찾으면 204689, 204698, 204869, 204896, 204968, 204986, 206489, 206498, 206849, 206894, 206948, 206984, 208469, 208496, 208649, 208694, 208946, 208964, 209468입니다.</li><li>모두 19개입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t63": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"0\"><p><span class=\"number-card\">3</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">9</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 두 번째 큰 수와 두 번째 작은 수의 합을 구하세요.</p></div>",
          "answer": "129699999",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"0\"><ol><li>큰 수부터 쓰면 99663300, 99663030, …이므로 두 번째 큰 수는 99663030입니다.</li><li>작은 수부터 쓰면 30036699, 30036969, …이므로 두 번째 작은 수는 30036969입니다.</li><li>두 수의 합은 99663030+30036969=129699999입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"1\"><p><span class=\"number-card\">5</span>, <span class=\"number-card\">1</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">2</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 세 번째 큰 수와 두 번째 작은 수의 합을 구하세요.</p></div>",
          "answer": "88777869",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"1\"><ol><li>큰 수부터 쓰면 77552211, 77552121, 77552112, …이므로 세 번째 큰 수는 77552112입니다.</li><li>작은 수부터 쓰면 11225577, 11225757, …이므로 두 번째 작은 수는 11225757입니다.</li><li>두 수의 합은 77552112+11225757=88777869입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"2\"><p><span class=\"number-card\">8</span>, <span class=\"number-card\">4</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">6</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 두 번째 큰 수와 세 번째 작은 수의 합을 구하세요.</p></div>",
          "answer": "128710926",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"2\"><ol><li>큰 수부터 쓰면 88664400, 88664040, …이므로 두 번째 큰 수는 88664040입니다.</li><li>작은 수부터 쓰면 40046688, 40046868, 40046886, …이므로 세 번째 작은 수는 40046886입니다.</li><li>두 수의 합은 88664040+40046886=128710926입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"0\"><p><span class=\"number-card\">5</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">8</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">6</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 네 번째 큰 수와 다섯 번째 작은 수의 합을 구하세요.</p></div>",
          "answer": "108691156",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"0\"><ol><li>큰 수부터 쓰면 88665522, 88665520, 88665502, 88665500, …이므로 네 번째 큰 수는 88665500입니다.</li><li>작은 수부터 쓰면 20025566, 20025568, 20025586, 20025588, 20025656, …이므로 다섯 번째 작은 수는 20025656입니다.</li><li>두 수의 합은 88665500+20025656=108691156입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"1\"><p><span class=\"number-card\">3</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">9</span>, <span class=\"number-card\">4</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 다섯 번째 큰 수와 네 번째 작은 수의 합을 구하세요.</p></div>",
          "answer": "129808842",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"1\"><ol><li>큰 수부터 쓰면 99774433, 99774430, 99774403, 99774400, 99774343, …이므로 다섯 번째 큰 수는 99774343입니다.</li><li>작은 수부터 쓰면 30034477, 30034479, 30034497, 30034499, …이므로 네 번째 작은 수는 30034499입니다.</li><li>두 수의 합은 99774343+30034499=129808842입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"2\"><p><span class=\"number-card\">6</span>, <span class=\"number-card\">1</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">8</span>, <span class=\"number-card\">2</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 세 번째 큰 수와 여섯 번째 작은 수의 합을 구하세요.</p></div>",
          "answer": "98674829",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-3\" data-pool-index=\"2\"><ol><li>큰 수부터 쓰면 88662211, 88662210, 88662201, …이므로 세 번째 큰 수는 88662201입니다.</li><li>작은 수부터 쓰면 10012266, 10012268, 10012286, 10012288, 10012626, 10012628, …이므로 여섯 번째 작은 수는 10012628입니다.</li><li>두 수의 합은 88662201+10012628=98674829입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t65": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"0\"><p>다음 3장의 수 카드를 2번씩 사용하여 만들 수 있는 여섯 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 373923이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 4, 0, ?\"><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card is-blank\">?</span></div></div>",
          "answer": "7",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"0\"><ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=7일 때 가장 큰 수는 774400, 가장 작은 수는 400477이고 차는 774400-400477=373923입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 7입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"1\"><p>다음 3장의 수 카드를 2번씩 사용하여 만들 수 있는 여섯 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 769923이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 2, 6, ?\"><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">6</span><span class=\"source41-number-card is-blank\">?</span></div></div>",
          "answer": "9",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"1\"><ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=9일 때 가장 큰 수는 996622, 가장 작은 수는 226699이고 차는 996622-226699=769923입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 9입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"2\"><p>다음 3장의 수 카드를 2번씩 사용하여 만들 수 있는 여섯 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 252945이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 3, 0, ?\"><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card is-blank\">?</span></div></div>",
          "answer": "5",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"2\"><ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=5일 때 가장 큰 수는 553300, 가장 작은 수는 300355이고 차는 553300-300355=252945입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 5입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"0\"><p>다음 5장의 수 카드를 2번씩 사용하여 만들 수 있는 열 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 6984994401이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 3, 0, 8, 5, ?\"><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">8</span><span class=\"source41-number-card\">5</span><span class=\"source41-number-card is-blank\">?</span></div></div>",
          "answer": "9",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"0\"><ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=9일 때 가장 큰 수는 9988553300, 가장 작은 수는 3003558899이고 차는 9988553300-3003558899=6984994401입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 9입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"1\"><p>다음 5장의 수 카드를 2번씩 사용하여 만들 수 있는 열 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 5763995523이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 6, 0, 2, 4, ?\"><span class=\"source41-number-card\">6</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">4</span><span class=\"source41-number-card is-blank\">?</span></div></div>",
          "answer": "7",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"1\"><ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=7일 때 가장 큰 수는 7766442200, 가장 작은 수는 2002446677이고 차는 7766442200-2002446677=5763995523입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 7입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"2\"><p>다음 5장의 수 카드를 2번씩 사용하여 만들 수 있는 열 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 7853995512이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 1, 5, 0, 3, ?\"><span class=\"source41-number-card\">1</span><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">3</span><span class=\"source41-number-card is-blank\">?</span></div></div>",
          "answer": "8",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e6-mission-5\" data-pool-index=\"2\"><ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=8일 때 가장 큰 수는 8855331100, 가장 작은 수는 1001335588이고 차는 8855331100-1001335588=7853995512입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 8입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t7": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"0\"><p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">이억 오천삼십만 사백</div></div>",
          "answer": "5개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"0\"><ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>이억 → 2, 오천삼십만 → 5030</li><li>사백 → 0400</li><li>묶음을 차례로 붙여 쓰면 250300400입니다.</li><li>묶음마다 0의 개수를 세어 더하면 0 + 2 + 3 = 5(개)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"1\"><p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">사십일억 육백만 이백</div></div>",
          "answer": "6개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"1\"><ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>사십일억 → 41, 육백만 → 0600</li><li>이백 → 0200</li><li>묶음을 차례로 붙여 쓰면 4106000200입니다.</li><li>묶음마다 0의 개수를 세어 더하면 0 + 3 + 3 = 6(개)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"2\"><p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">삼십억 구십만</div></div>",
          "answer": "8개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"2\"><ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>삼십억 → 30, 구십만 → 0090</li><li>말하지 않은 일 묶음 → 0000</li><li>묶음을 차례로 붙여 쓰면 3000900000입니다.</li><li>묶음마다 0의 개수를 세어 더하면 1 + 3 + 4 = 8(개)입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"0\"><p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">팔천오조 이십억 삼백만 오</div></div>",
          "answer": "11개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"0\"><ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>팔천오조 → 8005, 이십억 → 0020</li><li>삼백만 → 0300, 오 → 0005</li><li>묶음을 차례로 붙여 쓰면 8005002003000005입니다.</li><li>묶음마다 0의 개수를 세어 더하면 2 + 3 + 3 + 3 = 11(개)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"1\"><p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">삼천이십조 칠천억 사천구십만 육백</div></div>",
          "answer": "10개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"1\"><ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>삼천이십조 → 3020, 칠천억 → 7000</li><li>사천구십만 → 4090, 육백 → 0600</li><li>묶음을 차례로 붙여 쓰면 3020700040900600입니다.</li><li>묶음마다 0의 개수를 세어 더하면 2 + 3 + 2 + 3 = 10(개)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"2\"><p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">칠천육십조 삼백팔억 이천오만 팔</div></div>",
          "answer": "9개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-2\" data-pool-index=\"2\"><ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>칠천육십조 → 7060, 삼백팔억 → 0308</li><li>이천오만 → 2005, 팔 → 0008</li><li>묶음을 차례로 붙여 쓰면 7060030820050008입니다.</li><li>묶음마다 0의 개수를 세어 더하면 2 + 2 + 2 + 3 = 9(개)입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u1-t9": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"0\"><p>다음에서 ㉠을 10배 한 수에서 숫자 5가 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 한 수에서 숫자 1이 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 오만 삼천이백칠십일</li><li>㉡ 일만 사천이백칠십</li></ul></div>",
          "answer": "500배",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"0\"><ol><li>㉠은 53271이고 10배 하면 532710입니다. 숫자 5는 500000을 나타냅니다.</li><li>㉡은 14270이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 1427입니다. 숫자 1은 1000을 나타냅니다.</li><li>500000÷1000=500이므로 500배입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"1\"><p>다음에서 ㉠을 10배 한 수에서 숫자 4가 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 한 수에서 숫자 2가 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 사만 구천삼백팔십</li><li>㉡ 구만 이천육백오십</li></ul></div>",
          "answer": "2000배",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"1\"><ol><li>㉠은 49380이고 10배 하면 493800입니다. 숫자 4는 400000을 나타냅니다.</li><li>㉡은 92650이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 9265입니다. 숫자 2는 200을 나타냅니다.</li><li>400000÷200=2000이므로 2000배입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"2\"><p>다음에서 ㉠을 10배 한 수에서 숫자 3이 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 한 수에서 숫자 1이 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 삼만 팔천이백칠십사</li><li>㉡ 칠만 천육십</li></ul></div>",
          "answer": "3000배",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"2\"><ol><li>㉠은 38274이고 10배 하면 382740입니다. 숫자 3은 300000을 나타냅니다.</li><li>㉡은 71060이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 7106입니다. 숫자 1은 100을 나타냅니다.</li><li>300000÷100=3000이므로 3000배입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"0\"><p>다음에서 ㉠을 1000배 한 수에서 숫자 6이 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 한 수에서 숫자 3이 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 육천구백이만 사천삼백오십일</li><li>㉡ 칠억 오천삼백사십일만 이천팔백</li></ul></div>",
          "answer": "2000000배",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"0\"><ol><li>㉠은 69024351이고 1000배 하면 69024351000입니다. 숫자 6은 60000000000을 나타냅니다.</li><li>㉡은 753412800이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 7534128입니다. 숫자 3은 30000을 나타냅니다.</li><li>60000000000÷30000=2000000이므로 2000000배입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"1\"><p>다음에서 ㉠을 1000배 한 수에서 숫자 5가 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 한 수에서 숫자 1이 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 오천육백팔십사만 천칠백구십</li><li>㉡ 삼억 이백칠십일만 오천육백</li></ul></div>",
          "answer": "500000000배",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"1\"><ol><li>㉠은 56841790이고 1000배 하면 56841790000입니다. 숫자 5는 50000000000을 나타냅니다.</li><li>㉡은 302715600이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 3027156입니다. 숫자 1은 100을 나타냅니다.</li><li>50000000000÷100=500000000이므로 500000000배입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"2\"><p>다음에서 ㉠을 1000배 한 수에서 숫자 4가 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 한 수에서 숫자 2가 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 이백사십구만 육천팔십칠</li><li>㉡ 팔천이백사십만 오천육백</li></ul></div>",
          "answer": "20000배",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u1-e1-mission-4\" data-pool-index=\"2\"><ol><li>㉠은 2496087이고 1000배 하면 2496087000입니다. 숫자 4는 400000000을 나타냅니다.</li><li>㉡은 82405600이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 824056입니다. 숫자 2는 20000을 나타냅니다.</li><li>400000000÷20000=20000이므로 20000배입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u4-t22": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"0\"><p>처음 도형을 <svg data-rot=\"90,1\" viewBox=\"0 0 26 26\" style=\"width:1.7em;height:1.7em;vertical-align:middle;display:inline-block\" role=\"img\" aria-label=\"시계 방향으로 90° 돌리기 기호\"><line x1=\"13\" y1=\"13\" x2=\"13\" y2=\"3.64\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><line x1=\"13\" y1=\"13\" x2=\"22.36\" y2=\"13\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><path d=\"M 13 3.64 A 9.36 9.36 0 0 1 22.36 13\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><polygon points=\"22.36,14.5 19.36,8 25.36,8\" style=\"fill:#222\"/></svg>(90°)만큼 3번 돌린 뒤 위쪽으로 2번 뒤집은 도형은, 처음 도형을 시계 반대 방향으로 □만큼 돌린 도형과 같다. □ 안에 들어갈 수 있는 각도 중에서 가장 작은 각도를 쓰세요.</p></div>",
          "answer": "90°",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"0\"><ol><li>돌리기 기호는 시계 방향으로 90°만큼 돌리는 것을 나타냅니다. 3번 돌리면 90×3=270(°)를 돌린 것입니다.</li><li>270°=360°×0+270°이고 360°를 돌리면 제자리이므로 시계 방향으로 270°만큼 돌린 것과 같습니다.</li><li>같은 방향으로 2번 뒤집으면 처음 모양이 되므로 위쪽으로 2번 뒤집으면 제자리입니다.</li><li>시계 방향으로 270°만큼 돌린 것은 시계 반대 방향으로 90°만큼 돌린 것과 같으므로 □ 안에 들어갈 수 있는 가장 작은 각도는 90°입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"1\"><p>처음 도형을 <svg data-rot=\"180,0\" viewBox=\"0 0 26 26\" style=\"width:1.7em;height:1.7em;vertical-align:middle;display:inline-block\" role=\"img\" aria-label=\"시계 반대 방향으로 180° 돌리기 기호\"><line x1=\"13\" y1=\"13\" x2=\"13\" y2=\"3.64\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><line x1=\"13\" y1=\"13\" x2=\"13\" y2=\"22.36\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><path d=\"M 13 3.64 A 9.36 9.36 0 0 0 13 22.36\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><polygon points=\"14.5,22.36 8,25.36 8,19.36\" style=\"fill:#222\"/></svg>(180°)만큼 3번 돌린 뒤 왼쪽으로 4번 뒤집은 도형은, 처음 도형을 시계 방향으로 □만큼 돌린 도형과 같다. □ 안에 들어갈 수 있는 각도 중에서 가장 작은 각도를 쓰세요.</p></div>",
          "answer": "180°",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"1\"><ol><li>돌리기 기호는 시계 반대 방향으로 180°만큼 돌리는 것을 나타냅니다. 3번 돌리면 180×3=540(°)를 돌린 것입니다.</li><li>540°=360°×1+180°이고 360°를 돌리면 제자리이므로 시계 반대 방향으로 180°만큼 돌린 것과 같습니다.</li><li>같은 방향으로 2번 뒤집으면 처음 모양이 되므로 왼쪽으로 4번 뒤집으면 제자리입니다.</li><li>시계 반대 방향으로 180°만큼 돌린 것은 시계 방향으로 180°만큼 돌린 것과 같으므로 □ 안에 들어갈 수 있는 가장 작은 각도는 180°입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"2\"><p>처음 도형을 <svg data-rot=\"90,0\" viewBox=\"0 0 26 26\" style=\"width:1.7em;height:1.7em;vertical-align:middle;display:inline-block\" role=\"img\" aria-label=\"시계 반대 방향으로 90° 돌리기 기호\"><line x1=\"13\" y1=\"13\" x2=\"13\" y2=\"3.64\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><line x1=\"13\" y1=\"13\" x2=\"3.64\" y2=\"13\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><path d=\"M 13 3.64 A 9.36 9.36 0 0 0 3.64 13\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><polygon points=\"3.64,14.5 0.64,8 6.64,8\" style=\"fill:#222\"/></svg>(90°)만큼 3번 돌린 뒤 오른쪽으로 2번 뒤집은 도형은, 처음 도형을 시계 반대 방향으로 □만큼 돌린 도형과 같다. □ 안에 들어갈 수 있는 각도 중에서 가장 작은 각도를 쓰세요.</p></div>",
          "answer": "270°",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"2\"><ol><li>돌리기 기호는 시계 반대 방향으로 90°만큼 돌리는 것을 나타냅니다. 3번 돌리면 90×3=270(°)를 돌린 것입니다.</li><li>270°=360°×0+270°이고 360°를 돌리면 제자리이므로 시계 반대 방향으로 270°만큼 돌린 것과 같습니다.</li><li>같은 방향으로 2번 뒤집으면 처음 모양이 되므로 오른쪽으로 2번 뒤집으면 제자리입니다.</li><li>따라서 □ 안에 들어갈 수 있는 가장 작은 각도는 270°입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"0\"><p>처음 도형을 <svg data-rot=\"270,1\" viewBox=\"0 0 26 26\" style=\"width:1.7em;height:1.7em;vertical-align:middle;display:inline-block\" role=\"img\" aria-label=\"시계 방향으로 270° 돌리기 기호\"><line x1=\"13\" y1=\"13\" x2=\"13\" y2=\"3.64\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><line x1=\"13\" y1=\"13\" x2=\"3.64\" y2=\"13\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><path d=\"M 13 3.64 A 9.36 9.36 0 1 1 3.64 13\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><polygon points=\"3.64,11.5 6.64,18 0.64,18\" style=\"fill:#222\"/></svg>(270°)만큼 11번 돌린 뒤 아래쪽으로 12번 뒤집은 도형은, 처음 도형을 시계 반대 방향으로 □만큼 돌린 도형과 같다. □ 안에 들어갈 수 있는 각도 중에서 가장 작은 각도를 쓰세요.</p></div>",
          "answer": "270°",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"0\"><ol><li>돌리기 기호는 시계 방향으로 270°만큼 돌리는 것을 나타냅니다. 11번 돌리면 270×11=2970(°)를 돌린 것입니다.</li><li>2970°=360°×8+90°이고 360°를 돌리면 제자리이므로 시계 방향으로 90°만큼 돌린 것과 같습니다.</li><li>같은 방향으로 2번 뒤집으면 처음 모양이 되므로 아래쪽으로 12번 뒤집으면 제자리입니다.</li><li>시계 방향으로 90°만큼 돌린 것은 시계 반대 방향으로 270°만큼 돌린 것과 같으므로 □ 안에 들어갈 수 있는 가장 작은 각도는 270°입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"1\"><p>처음 도형을 <svg data-rot=\"90,0\" viewBox=\"0 0 26 26\" style=\"width:1.7em;height:1.7em;vertical-align:middle;display:inline-block\" role=\"img\" aria-label=\"시계 반대 방향으로 90° 돌리기 기호\"><line x1=\"13\" y1=\"13\" x2=\"13\" y2=\"3.64\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><line x1=\"13\" y1=\"13\" x2=\"3.64\" y2=\"13\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><path d=\"M 13 3.64 A 9.36 9.36 0 0 0 3.64 13\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><polygon points=\"3.64,14.5 0.64,8 6.64,8\" style=\"fill:#222\"/></svg>(90°)만큼 13번 돌린 뒤 위쪽으로 8번 뒤집은 도형은, 처음 도형을 시계 반대 방향으로 □만큼 돌린 도형과 같다. □ 안에 들어갈 수 있는 각도 중에서 가장 작은 각도를 쓰세요.</p></div>",
          "answer": "90°",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"1\"><ol><li>돌리기 기호는 시계 반대 방향으로 90°만큼 돌리는 것을 나타냅니다. 13번 돌리면 90×13=1170(°)를 돌린 것입니다.</li><li>1170°=360°×3+90°이고 360°를 돌리면 제자리이므로 시계 반대 방향으로 90°만큼 돌린 것과 같습니다.</li><li>같은 방향으로 2번 뒤집으면 처음 모양이 되므로 위쪽으로 8번 뒤집으면 제자리입니다.</li><li>따라서 □ 안에 들어갈 수 있는 가장 작은 각도는 90°입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"2\"><p>처음 도형을 <svg data-rot=\"180,1\" viewBox=\"0 0 26 26\" style=\"width:1.7em;height:1.7em;vertical-align:middle;display:inline-block\" role=\"img\" aria-label=\"시계 방향으로 180° 돌리기 기호\"><line x1=\"13\" y1=\"13\" x2=\"13\" y2=\"3.64\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><line x1=\"13\" y1=\"13\" x2=\"13\" y2=\"22.36\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:2 1.5\"/><path d=\"M 13 3.64 A 9.36 9.36 0 0 1 13 22.36\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><polygon points=\"11.5,22.36 18,19.36 18,25.36\" style=\"fill:#222\"/></svg>(180°)만큼 15번 돌린 뒤 왼쪽으로 10번 뒤집은 도형은, 처음 도형을 시계 방향으로 □만큼 돌린 도형과 같다. □ 안에 들어갈 수 있는 각도 중에서 가장 작은 각도를 쓰세요.</p></div>",
          "answer": "180°",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e2-mission-6\" data-pool-index=\"2\"><ol><li>돌리기 기호는 시계 방향으로 180°만큼 돌리는 것을 나타냅니다. 15번 돌리면 180×15=2700(°)를 돌린 것입니다.</li><li>2700°=360°×7+180°이고 360°를 돌리면 제자리이므로 시계 방향으로 180°만큼 돌린 것과 같습니다.</li><li>같은 방향으로 2번 뒤집으면 처음 모양이 되므로 왼쪽으로 10번 뒤집으면 제자리입니다.</li><li>따라서 □ 안에 들어갈 수 있는 가장 작은 각도는 180°입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u4-t34": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"0\"><p>다음과 같은 수 카드가 한 장씩 있다. 이 수 카드 중에서 3장을 골라 한 번씩만 사용하여 만든 세 자리 수를 ㉠이라 하고, ㉠을 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수를 ㉡이라 한다. ㉠과 ㉡의 차가 가장 작을 때의 차를 구하여라.(단, ㉠&gt;㉡)</p><svg viewBox=\"0 0 166 56\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 4장\" data-cards=\"1689\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"21\" y1=\"12\" x2=\"21\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"12\" x2=\"52\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"52\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"28\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "72",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"0\"><ol><li>180°만큼 돌리면 1, 8은 그대로이고 6은 9로, 9는 6으로 바뀝니다. 또 수 전체를 돌리므로 숫자의 순서가 거꾸로 됩니다.</li><li>㉠과 ㉡의 차가 작으려면 백의 자리 숫자가 같거나 차가 작아야 합니다. 여러 경우를 만들어 비교합니다.</li><li>㉠이 968일 때 ㉡은 896이고 차는 968-896=72이며, 이보다 차가 작은 경우는 없습니다.</li><li>따라서 가장 작은 차는 72입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"1\"><p>다음과 같은 수 카드가 한 장씩 있다. 이 수 카드 중에서 3장을 골라 한 번씩만 사용하여 만든 세 자리 수를 ㉠이라 하고, ㉠을 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수를 ㉡이라 한다. ㉠과 ㉡의 차가 가장 작을 때의 차를 구하여라.(단, ㉠&gt;㉡)</p><svg viewBox=\"0 0 166 56\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 4장\" data-cards=\"2569\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"12\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"12\" x2=\"52\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"28\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "96",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"1\"><ol><li>180°만큼 돌리면 2, 5은 그대로이고 6은 9로, 9는 6으로 바뀝니다. 또 수 전체를 돌리므로 숫자의 순서가 거꾸로 됩니다.</li><li>㉠과 ㉡의 차가 작으려면 백의 자리 숫자가 같거나 차가 작아야 합니다. 여러 경우를 만들어 비교합니다.</li><li>㉠이 625일 때 ㉡은 529이고 차는 625-529=96이며, 이보다 차가 작은 경우는 없습니다.</li><li>따라서 가장 작은 차는 96입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"2\"><p>다음과 같은 수 카드가 한 장씩 있다. 이 수 카드 중에서 3장을 골라 한 번씩만 사용하여 만든 세 자리 수를 ㉠이라 하고, ㉠을 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수를 ㉡이라 한다. ㉠과 ㉡의 차가 가장 작을 때의 차를 구하여라.(단, ㉠&gt;㉡)</p><svg viewBox=\"0 0 166 56\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 4장\" data-cards=\"1289\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"21\" y1=\"12\" x2=\"21\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"52\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "99",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"2\"><ol><li>180°만큼 돌리면 1, 2, 8은 그대로이고 6은 9로, 9는 6으로 바뀝니다. 또 수 전체를 돌리므로 숫자의 순서가 거꾸로 됩니다.</li><li>㉠과 ㉡의 차가 작으려면 백의 자리 숫자가 같거나 차가 작아야 합니다. 여러 경우를 만들어 비교합니다.</li><li>㉠이 281일 때 ㉡은 182이고 차는 281-182=99이며, 이보다 차가 작은 경우는 없습니다.</li><li>따라서 가장 작은 차는 99입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"0\"><p>다음과 같은 수 카드가 한 장씩 있다. 이 수 카드 중에서 4장을 골라 한 번씩만 사용하여 만든 네 자리 수를 ㉠이라 하고, ㉠을 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수를 ㉡이라 한다. ㉠과 ㉡의 차가 가장 작을 때의 차를 구하여라.(단, ㉠&gt;㉡)</p><svg viewBox=\"0 0 246 56\" style=\"width:100%;max-width:250px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 6장\" data-cards=\"125689\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"21\" y1=\"12\" x2=\"21\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"52\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"132\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"166\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"172\" y1=\"12\" x2=\"190\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"12\" x2=\"172\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"12\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"172\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"28\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"44\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"206\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"212\" y1=\"12\" x2=\"230\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"212\" y1=\"12\" x2=\"212\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"230\" y1=\"12\" x2=\"230\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"212\" y1=\"28\" x2=\"230\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"230\" y1=\"28\" x2=\"230\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"212\" y1=\"44\" x2=\"230\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "90",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"0\"><ol><li>180°만큼 돌리면 1, 2, 5, 8은 그대로이고 6은 9로, 9는 6으로 바뀝니다. 또 수 전체를 돌리므로 숫자의 순서가 거꾸로 됩니다.</li><li>㉠과 ㉡의 차가 작으려면 천의 자리 숫자가 같거나 차가 작아야 합니다. 여러 경우를 만들어 비교합니다.</li><li>㉠이 6219일 때 ㉡은 6129이고 차는 6219-6129=90이며, 이보다 차가 작은 경우는 없습니다.</li><li>따라서 가장 작은 차는 90입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"1\"><p>다음과 같은 수 카드가 한 장씩 있다. 이 수 카드 중에서 4장을 골라 한 번씩만 사용하여 만든 네 자리 수를 ㉠이라 하고, ㉠을 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수를 ㉡이라 한다. ㉠과 ㉡의 차가 가장 작을 때의 차를 구하여라.(단, ㉠&gt;㉡)</p><svg viewBox=\"0 0 246 56\" style=\"width:100%;max-width:250px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 6장\" data-cards=\"025689\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"12\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"28\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"52\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"132\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"166\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"172\" y1=\"12\" x2=\"190\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"12\" x2=\"172\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"12\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"172\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"28\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"44\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"206\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"212\" y1=\"12\" x2=\"230\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"212\" y1=\"12\" x2=\"212\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"230\" y1=\"12\" x2=\"230\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"212\" y1=\"28\" x2=\"230\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"230\" y1=\"28\" x2=\"230\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"212\" y1=\"44\" x2=\"230\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "162",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"1\"><ol><li>180°만큼 돌리면 0, 2, 5, 8은 그대로이고 6은 9로, 9는 6으로 바뀝니다. 또 수 전체를 돌리므로 숫자의 순서가 거꾸로 됩니다.</li><li>㉠과 ㉡의 차가 작으려면 천의 자리 숫자가 같거나 차가 작아야 합니다. 여러 경우를 만들어 비교합니다.</li><li>㉠이 9068일 때 ㉡은 8906이고 차는 9068-8906=162이며, 이보다 차가 작은 경우는 없습니다.</li><li>따라서 가장 작은 차는 162입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"2\"><p>다음과 같은 수 카드가 한 장씩 있다. 이 수 카드 중에서 4장을 골라 한 번씩만 사용하여 만든 네 자리 수를 ㉠이라 하고, ㉠을 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수를 ㉡이라 한다. ㉠과 ㉡의 차가 가장 작을 때의 차를 구하여라.(단, ㉠&gt;㉡)</p><svg viewBox=\"0 0 246 56\" style=\"width:100%;max-width:250px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 6장\" data-cards=\"012589\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"12\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"28\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"61\" y1=\"12\" x2=\"61\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"166\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"172\" y1=\"12\" x2=\"190\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"12\" x2=\"172\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"12\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"172\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"28\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"44\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"206\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"212\" y1=\"12\" x2=\"230\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"212\" y1=\"12\" x2=\"212\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"230\" y1=\"12\" x2=\"230\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"212\" y1=\"28\" x2=\"230\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"230\" y1=\"28\" x2=\"230\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"212\" y1=\"44\" x2=\"230\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "279",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-exploration\" data-pool-index=\"2\"><ol><li>180°만큼 돌리면 0, 1, 2, 5, 8은 그대로이고 6은 9로, 9는 6으로 바뀝니다. 또 수 전체를 돌리므로 숫자의 순서가 거꾸로 됩니다.</li><li>㉠과 ㉡의 차가 작으려면 천의 자리 숫자가 같거나 차가 작아야 합니다. 여러 경우를 만들어 비교합니다.</li><li>㉠이 2081일 때 ㉡은 1802이고 차는 2081-1802=279이며, 이보다 차가 작은 경우는 없습니다.</li><li>따라서 가장 작은 차는 279입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u4-t40": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"0\"><p>4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 세 자리 수를 만들려고 한다. 이때 만들 수 있는 가장 큰 세 자리 수와 가장 작은 세 자리 수를 아래쪽으로 뒤집었을 때 만들어지는 두 수의 차를 구하세요.</p><svg viewBox=\"0 0 166 56\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 4장\" data-cards=\"2081\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"12\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"12\" x2=\"52\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"52\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"28\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"141\" y1=\"12\" x2=\"141\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "746",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"0\"><ol><li>만들 수 있는 가장 큰 세 자리 수는 821, 가장 작은 세 자리 수는 102입니다.</li><li>아래쪽으로 뒤집으면 숫자의 순서는 그대로이고, 0, 1, 3, 8은 그대로, 2는 5로, 5는 2로 바뀝니다.</li><li>821을 뒤집으면 851, 102를 뒤집으면 105이므로 차는 851-105=746입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"1\"><p>4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 세 자리 수를 만들려고 한다. 이때 만들 수 있는 가장 큰 세 자리 수와 가장 작은 세 자리 수를 아래쪽으로 뒤집었을 때 만들어지는 두 수의 차를 구하세요.</p><svg viewBox=\"0 0 166 56\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 4장\" data-cards=\"5310\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"28\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"28\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"101\" y1=\"12\" x2=\"101\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"132\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "128",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"1\"><ol><li>만들 수 있는 가장 큰 세 자리 수는 531, 가장 작은 세 자리 수는 103입니다.</li><li>아래쪽으로 뒤집으면 숫자의 순서는 그대로이고, 0, 1, 3, 8은 그대로, 2는 5로, 5는 2로 바뀝니다.</li><li>531을 뒤집으면 231, 103을 뒤집으면 103이므로 차는 231-103=128입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"2\"><p>4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 세 자리 수를 만들려고 한다. 이때 만들 수 있는 가장 큰 세 자리 수와 가장 작은 세 자리 수를 아래쪽으로 뒤집었을 때 만들어지는 두 수의 차를 구하세요.</p><svg viewBox=\"0 0 166 56\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 4장\" data-cards=\"2853\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"12\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"12\" x2=\"52\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"52\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"28\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "291",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"2\"><ol><li>만들 수 있는 가장 큰 세 자리 수는 853, 가장 작은 세 자리 수는 235입니다.</li><li>아래쪽으로 뒤집으면 숫자의 순서는 그대로이고, 0, 1, 3, 8은 그대로, 2는 5로, 5는 2로 바뀝니다.</li><li>853을 뒤집으면 823, 235를 뒤집으면 532이므로 차는 823-532=291입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"0\"><p>5장의 수 카드 중에서 4장을 골라 한 번씩만 사용하여 네 자리 수를 만들려고 한다. 이때 만들 수 있는 가장 큰 네 자리 수와 가장 작은 네 자리 수를 아래쪽으로 뒤집었을 때 만들어지는 두 수의 차를 구하세요.</p><svg viewBox=\"0 0 206 56\" style=\"width:100%;max-width:210px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 5장\" data-cards=\"20813\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"12\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"12\" x2=\"52\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"52\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"28\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"141\" y1=\"12\" x2=\"141\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"166\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"172\" y1=\"12\" x2=\"190\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"12\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"28\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"44\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "7298",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"0\"><ol><li>만들 수 있는 가장 큰 네 자리 수는 8321, 가장 작은 네 자리 수는 1023입니다.</li><li>아래쪽으로 뒤집으면 숫자의 순서는 그대로이고, 0, 1, 3, 8은 그대로, 2는 5로, 5는 2로 바뀝니다.</li><li>8321을 뒤집으면 8351, 1023을 뒤집으면 1053이므로 차는 8351-1053=7298입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"1\"><p>5장의 수 카드 중에서 4장을 골라 한 번씩만 사용하여 네 자리 수를 만들려고 한다. 이때 만들 수 있는 가장 큰 네 자리 수와 가장 작은 네 자리 수를 아래쪽으로 뒤집었을 때 만들어지는 두 수의 차를 구하세요.</p><svg viewBox=\"0 0 206 56\" style=\"width:100%;max-width:210px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 5장\" data-cards=\"15803\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"21\" y1=\"12\" x2=\"21\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"12\" x2=\"52\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"28\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"132\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"166\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"172\" y1=\"12\" x2=\"190\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"12\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"28\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"44\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "7199",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"1\"><ol><li>만들 수 있는 가장 큰 네 자리 수는 8531, 가장 작은 네 자리 수는 1035입니다.</li><li>아래쪽으로 뒤집으면 숫자의 순서는 그대로이고, 0, 1, 3, 8은 그대로, 2는 5로, 5는 2로 바뀝니다.</li><li>8531을 뒤집으면 8231, 1035를 뒤집으면 1032이므로 차는 8231-1032=7199입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"2\"><p>5장의 수 카드 중에서 4장을 골라 한 번씩만 사용하여 네 자리 수를 만들려고 한다. 이때 만들 수 있는 가장 큰 네 자리 수와 가장 작은 네 자리 수를 아래쪽으로 뒤집었을 때 만들어지는 두 수의 차를 구하세요.</p><svg viewBox=\"0 0 206 56\" style=\"width:100%;max-width:210px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 5장\" data-cards=\"23058\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"12\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"28\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"166\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"172\" y1=\"12\" x2=\"190\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"12\" x2=\"172\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"12\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"172\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"28\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"44\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "3203",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-2\" data-pool-index=\"2\"><ol><li>만들 수 있는 가장 큰 네 자리 수는 8532, 가장 작은 네 자리 수는 2035입니다.</li><li>아래쪽으로 뒤집으면 숫자의 순서는 그대로이고, 0, 1, 3, 8은 그대로, 2는 5로, 5는 2로 바뀝니다.</li><li>8532를 뒤집으면 8235, 2035를 뒤집으면 5032이므로 차는 8235-5032=3203입니다.</li></ol></div>"
        }
      ]
    },
    "4-1s-u4-t41": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"0\"><p>다음 수 카드 중에서 2장을 골라 한 번씩만 사용하여 두 번째로 큰 두 자리 수를 만들었다. 이 두 자리 수를 시계 반대 방향으로 180°만큼 돌렸을 때 만들어지는 수를 구하여라. (단, 수 카드는 한 장씩 돌리지 않는다.)</p><svg viewBox=\"0 0 166 56\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 4장\" data-cards=\"2168\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"12\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"61\" y1=\"12\" x2=\"61\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"132\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "28",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"0\"><ol><li>가장 큰 두 자리 수는 86, 두 번째로 큰 두 자리 수는 82입니다.</li><li>두 자리 수 전체를 180°만큼 돌리면 숫자의 순서가 거꾸로 되고, 6은 9로, 9는 6으로 바뀌며 1, 2, 5, 8은 그대로입니다.</li><li>82를 돌리면 28이 됩니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"1\"><p>다음 수 카드 중에서 2장을 골라 한 번씩만 사용하여 두 번째로 큰 두 자리 수를 만들었다. 이 두 자리 수를 시계 반대 방향으로 180°만큼 돌렸을 때 만들어지는 수를 구하여라. (단, 수 카드는 한 장씩 돌리지 않는다.)</p><svg viewBox=\"0 0 166 56\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 4장\" data-cards=\"5918\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"28\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"12\" x2=\"52\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"28\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"101\" y1=\"12\" x2=\"101\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"132\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "56",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"1\"><ol><li>가장 큰 두 자리 수는 98, 두 번째로 큰 두 자리 수는 95입니다.</li><li>두 자리 수 전체를 180°만큼 돌리면 숫자의 순서가 거꾸로 되고, 6은 9로, 9는 6으로 바뀌며 1, 2, 5, 8은 그대로입니다.</li><li>95를 돌리면 56이 됩니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"2\"><p>다음 수 카드 중에서 2장을 골라 한 번씩만 사용하여 두 번째로 큰 두 자리 수를 만들었다. 이 두 자리 수를 시계 반대 방향으로 180°만큼 돌렸을 때 만들어지는 수를 구하여라. (단, 수 카드는 한 장씩 돌리지 않는다.)</p><svg viewBox=\"0 0 166 56\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 4장\" data-cards=\"6285\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"28\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"52\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "58",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"2\"><ol><li>가장 큰 두 자리 수는 86, 두 번째로 큰 두 자리 수는 85입니다.</li><li>두 자리 수 전체를 180°만큼 돌리면 숫자의 순서가 거꾸로 되고, 6은 9로, 9는 6으로 바뀌며 1, 2, 5, 8은 그대로입니다.</li><li>85를 돌리면 58이 됩니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"0\"><p>다음 수 카드 중에서 4장을 골라 한 번씩만 사용하여 두 번째로 큰 네 자리 수를 만들었다. 이 네 자리 수를 시계 반대 방향으로 180°만큼 돌렸을 때 만들어지는 수를 구하여라. (단, 수 카드는 한 장씩 돌리지 않는다.)</p><svg viewBox=\"0 0 206 56\" style=\"width:100%;max-width:210px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 5장\" data-cards=\"21689\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"12\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"61\" y1=\"12\" x2=\"61\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"132\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"166\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"172\" y1=\"12\" x2=\"190\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"12\" x2=\"172\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"12\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"28\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"44\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "1986",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"0\"><ol><li>가장 큰 네 자리 수는 9862, 두 번째로 큰 네 자리 수는 9861입니다.</li><li>네 자리 수 전체를 180°만큼 돌리면 숫자의 순서가 거꾸로 되고, 6은 9로, 9는 6으로 바뀌며 1, 2, 5, 8은 그대로입니다.</li><li>9861을 돌리면 1986이 됩니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"1\"><p>다음 수 카드 중에서 4장을 골라 한 번씩만 사용하여 두 번째로 큰 네 자리 수를 만들었다. 이 네 자리 수를 시계 반대 방향으로 180°만큼 돌렸을 때 만들어지는 수를 구하여라. (단, 수 카드는 한 장씩 돌리지 않는다.)</p><svg viewBox=\"0 0 206 56\" style=\"width:100%;max-width:210px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 5장\" data-cards=\"59182\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"28\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"12\" x2=\"52\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"28\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"101\" y1=\"12\" x2=\"101\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"132\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"166\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"172\" y1=\"12\" x2=\"190\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"190\" y1=\"12\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"190\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"28\" x2=\"172\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"172\" y1=\"44\" x2=\"190\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "1586",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"1\"><ol><li>가장 큰 네 자리 수는 9852, 두 번째로 큰 네 자리 수는 9851입니다.</li><li>네 자리 수 전체를 180°만큼 돌리면 숫자의 순서가 거꾸로 되고, 6은 9로, 9는 6으로 바뀌며 1, 2, 5, 8은 그대로입니다.</li><li>9851을 돌리면 1586이 됩니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"2\"><p>다음 수 카드 중에서 4장을 골라 한 번씩만 사용하여 두 번째로 큰 네 자리 수를 만들었다. 이 네 자리 수를 시계 반대 방향으로 180°만큼 돌렸을 때 만들어지는 수를 구하여라. (단, 수 카드는 한 장씩 돌리지 않는다.)</p><svg viewBox=\"0 0 206 56\" style=\"width:100%;max-width:210px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"디지털 숫자 카드 5장\" data-cards=\"62851\"><rect x=\"6\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"12\" y1=\"12\" x2=\"30\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"30\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"28\" x2=\"12\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"30\" y1=\"28\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"12\" y1=\"44\" x2=\"30\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"46\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"52\" y1=\"12\" x2=\"70\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"70\" y1=\"12\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"70\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"28\" x2=\"52\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"52\" y1=\"44\" x2=\"70\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"86\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"92\" y1=\"12\" x2=\"110\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"12\" x2=\"92\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"110\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"28\" x2=\"92\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"92\" y1=\"44\" x2=\"110\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"126\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"132\" y1=\"12\" x2=\"150\" y2=\"12\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"12\" x2=\"132\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"28\" x2=\"150\" y2=\"28\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><line x1=\"132\" y1=\"44\" x2=\"150\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/><rect x=\"166\" y=\"6\" width=\"30\" height=\"44\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><line x1=\"181\" y1=\"12\" x2=\"181\" y2=\"44\" style=\"stroke:#222;stroke-width:4.2px;stroke-linecap:square\"/></svg></div>",
          "answer": "1598",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1s-u4-e4-mission-3\" data-pool-index=\"2\"><ol><li>가장 큰 네 자리 수는 8652, 두 번째로 큰 네 자리 수는 8651입니다.</li><li>네 자리 수 전체를 180°만큼 돌리면 숫자의 순서가 거꾸로 되고, 6은 9로, 9는 6으로 바뀌며 1, 2, 5, 8은 그대로입니다.</li><li>8651을 돌리면 1598이 됩니다.</li></ol></div>"
        }
      ]
    },
    "4-1-u2-t6-5": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"0\"><p>시계의 짧은바늘(시침)이 숫자 2와 3 사이에 있고, 긴바늘(분침)은 시계의 숫자 하나를 정확히 가리키고 있습니다. 두 바늘이 이루는 작은 쪽의 각도가 50°일 때, 시각은 몇 시 몇 분인지 구하세요.</p></div>",
          "answer": "2시 20분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"0\"><ol><li>긴바늘이 숫자를 가리키므로 시각은 2시 5분, 2시 10분, …, 2시 55분 중 하나입니다.</li><li>짧은바늘은 60분 동안 숫자 한 칸(30°)을 움직이므로 10분에 5°씩 움직입니다. 따라서 짧은바늘은 숫자 2에서 30°보다 적게 움직여 있습니다.</li><li>두 바늘 사이의 각도는 (숫자 2와 긴바늘 사이의 칸 수)×30°에서 짧은바늘이 움직인 각도를 빼거나 더한 값입니다.</li><li>50°는 30°×1=30°보다 20° 크고, 30°×2=60°보다 10° 작습니다.</li><li>60°보다 10° 작은 경우: 긴바늘은 숫자 2에서 시계 방향으로 2칸 떨어진 숫자 4를 가리키고(20분), 짧은바늘은 숫자 2에서 10°만큼 움직여 있어야 합니다. 20분 동안 짧은바늘은 10° 움직이므로 알맞습니다.</li><li>30°보다 20° 큰 경우: 긴바늘은 숫자 2에서 시계 반대 방향으로 1칸 떨어진 숫자 1을 가리키고(5분), 짧은바늘이 20°만큼 움직여 있어야 합니다. 그런데 5분 동안 짧은바늘은 20°보다 적게 움직이므로 알맞지 않습니다.</li><li>따라서 시각은 2시 20분입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"1\"><p>시계의 짧은바늘(시침)이 숫자 4와 5 사이에 있고, 긴바늘(분침)은 시계의 숫자 하나를 정확히 가리키고 있습니다. 두 바늘이 이루는 작은 쪽의 각도가 45°일 때, 시각은 몇 시 몇 분인지 구하세요.</p></div>",
          "answer": "4시 30분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"1\"><ol><li>긴바늘이 숫자를 가리키므로 시각은 4시 5분, 4시 10분, …, 4시 55분 중 하나입니다.</li><li>짧은바늘은 60분 동안 숫자 한 칸(30°)을 움직이므로 10분에 5°씩 움직입니다. 따라서 짧은바늘은 숫자 4에서 30°보다 적게 움직여 있습니다.</li><li>두 바늘 사이의 각도는 (숫자 4와 긴바늘 사이의 칸 수)×30°에서 짧은바늘이 움직인 각도를 빼거나 더한 값입니다.</li><li>45°는 30°×1=30°보다 15° 크고, 30°×2=60°보다 15° 작습니다.</li><li>60°보다 15° 작은 경우: 긴바늘은 숫자 4에서 시계 방향으로 2칸 떨어진 숫자 6을 가리키고(30분), 짧은바늘은 숫자 4에서 15°만큼 움직여 있어야 합니다. 30분 동안 짧은바늘은 15° 움직이므로 알맞습니다.</li><li>30°보다 15° 큰 경우: 긴바늘은 숫자 4에서 시계 반대 방향으로 1칸 떨어진 숫자 3을 가리키고(15분), 짧은바늘이 15°만큼 움직여 있어야 합니다. 그런데 15분 동안 짧은바늘은 15°보다 적게 움직이므로 알맞지 않습니다.</li><li>따라서 시각은 4시 30분입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"2\"><p>시계의 짧은바늘(시침)이 숫자 5와 6 사이에 있고, 긴바늘(분침)은 시계의 숫자 하나를 정확히 가리키고 있습니다. 두 바늘이 이루는 작은 쪽의 각도가 40°일 때, 시각은 몇 시 몇 분인지 구하세요.</p></div>",
          "answer": "5시 20분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"2\"><ol><li>긴바늘이 숫자를 가리키므로 시각은 5시 5분, 5시 10분, …, 5시 55분 중 하나입니다.</li><li>짧은바늘은 60분 동안 숫자 한 칸(30°)을 움직이므로 10분에 5°씩 움직입니다. 따라서 짧은바늘은 숫자 5에서 30°보다 적게 움직여 있습니다.</li><li>두 바늘 사이의 각도는 (숫자 5와 긴바늘 사이의 칸 수)×30°에서 짧은바늘이 움직인 각도를 빼거나 더한 값입니다.</li><li>40°는 30°×1=30°보다 10° 크고, 30°×2=60°보다 20° 작습니다.</li><li>60°보다 20° 작은 경우: 긴바늘은 숫자 5에서 시계 방향으로 2칸 떨어진 숫자 7을 가리키고(35분), 짧은바늘이 20°만큼 움직여 있어야 합니다. 그런데 35분 동안 짧은바늘은 20°보다 적게 움직이므로 알맞지 않습니다.</li><li>30°보다 10° 큰 경우: 긴바늘은 숫자 5에서 시계 반대 방향으로 1칸 떨어진 숫자 4를 가리키고(20분), 짧은바늘은 숫자 5에서 10°만큼 움직여 있어야 합니다. 20분 동안 짧은바늘은 10° 움직이므로 알맞습니다.</li><li>따라서 시각은 5시 20분입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"0\"><p>시계의 짧은바늘(시침)이 숫자 9와 10 사이에 있고, 긴바늘(분침)은 시계의 숫자 하나를 정확히 가리키고 있습니다. 두 바늘이 이루는 작은 쪽의 각도가 160°일 때, 시각은 몇 시 몇 분인지 구하세요.</p></div>",
          "answer": "9시 20분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"0\"><ol><li>긴바늘이 숫자를 가리키므로 시각은 9시 5분, 9시 10분, …, 9시 55분 중 하나입니다.</li><li>짧은바늘은 60분 동안 숫자 한 칸(30°)을 움직이므로 10분에 5°씩 움직입니다. 따라서 짧은바늘은 숫자 9에서 30°보다 적게 움직여 있습니다.</li><li>두 바늘 사이의 각도는 (숫자 9와 긴바늘 사이의 칸 수)×30°에서 짧은바늘이 움직인 각도를 빼거나 더한 값입니다.</li><li>160°는 30°×5=150°보다 10° 크고, 30°×6=180°보다 20° 작습니다.</li><li>180°보다 20° 작은 경우: 긴바늘은 숫자 9에서 시계 방향으로 6칸 떨어진 숫자 3을 가리키고(15분), 짧은바늘이 20°만큼 움직여 있어야 합니다. 그런데 15분 동안 짧은바늘은 20°보다 적게 움직이므로 알맞지 않습니다.</li><li>150°보다 10° 큰 경우: 긴바늘은 숫자 9에서 시계 반대 방향으로 5칸 떨어진 숫자 4를 가리키고(20분), 짧은바늘은 숫자 9에서 10°만큼 움직여 있어야 합니다. 20분 동안 짧은바늘은 10° 움직이므로 알맞습니다.</li><li>따라서 시각은 9시 20분입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"1\"><p>시계의 짧은바늘(시침)이 숫자 1과 2 사이에 있고, 긴바늘(분침)은 시계의 숫자 하나를 정확히 가리키고 있습니다. 두 바늘이 이루는 작은 쪽의 각도가 170°일 때, 시각은 몇 시 몇 분인지 구하세요.</p></div>",
          "answer": "1시 40분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"1\"><ol><li>긴바늘이 숫자를 가리키므로 시각은 1시 5분, 1시 10분, …, 1시 55분 중 하나입니다.</li><li>짧은바늘은 60분 동안 숫자 한 칸(30°)을 움직이므로 10분에 5°씩 움직입니다. 따라서 짧은바늘은 숫자 1에서 30°보다 적게 움직여 있습니다.</li><li>두 바늘 사이의 각도는 (숫자 1과 긴바늘 사이의 칸 수)×30°에서 짧은바늘이 움직인 각도를 빼거나 더한 값입니다.</li><li>170°는 30°×5=150°보다 20° 크고, 30°×6=180°보다 10° 작습니다.</li><li>180°보다 10° 작은 경우: 긴바늘은 숫자 1에서 시계 방향으로 6칸 떨어진 숫자 7을 가리키고(35분), 짧은바늘이 10°만큼 움직여 있어야 합니다. 그런데 35분 동안 짧은바늘은 10°보다 많이 움직이므로 알맞지 않습니다.</li><li>150°보다 20° 큰 경우: 긴바늘은 숫자 1에서 시계 반대 방향으로 5칸 떨어진 숫자 8을 가리키고(40분), 짧은바늘은 숫자 1에서 20°만큼 움직여 있어야 합니다. 40분 동안 짧은바늘은 20° 움직이므로 알맞습니다.</li><li>따라서 시각은 1시 40분입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"2\"><p>시계의 짧은바늘(시침)이 숫자 11과 12 사이에 있고, 긴바늘(분침)은 시계의 숫자 하나를 정확히 가리키고 있습니다. 두 바늘이 이루는 작은 쪽의 각도가 165°일 때, 시각은 몇 시 몇 분인지 구하세요.</p></div>",
          "answer": "11시 30분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u2-e6-example-6-4\" data-pool-index=\"2\"><ol><li>긴바늘이 숫자를 가리키므로 시각은 11시 5분, 11시 10분, …, 11시 55분 중 하나입니다.</li><li>짧은바늘은 60분 동안 숫자 한 칸(30°)을 움직이므로 10분에 5°씩 움직입니다. 따라서 짧은바늘은 숫자 11에서 30°보다 적게 움직여 있습니다.</li><li>두 바늘 사이의 각도는 (숫자 11과 긴바늘 사이의 칸 수)×30°에서 짧은바늘이 움직인 각도를 빼거나 더한 값입니다.</li><li>165°는 30°×5=150°보다 15° 크고, 30°×6=180°보다 15° 작습니다.</li><li>180°보다 15° 작은 경우: 긴바늘은 숫자 11에서 시계 방향으로 6칸 떨어진 숫자 5를 가리키고(25분), 짧은바늘이 15°만큼 움직여 있어야 합니다. 그런데 25분 동안 짧은바늘은 15°보다 적게 움직이므로 알맞지 않습니다.</li><li>150°보다 15° 큰 경우: 긴바늘은 숫자 11에서 시계 반대 방향으로 5칸 떨어진 숫자 6을 가리키고(30분), 짧은바늘은 숫자 11에서 15°만큼 움직여 있어야 합니다. 30분 동안 짧은바늘은 15° 움직이므로 알맞습니다.</li><li>따라서 시각은 11시 30분입니다.</li></ol></div>"
        }
      ]
    },
    "4-1-u3-t5-3": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"0\"><p>14로 나누었을 때 몫과 나머지의 합이 가장 큰 세 자리 자연수를 구하세요.</p></div>",
          "answer": "993",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"0\"><ol><li>14로 나눈 나머지는 0부터 13까지 될 수 있습니다.</li><li>가장 큰 세 자리 수 999를 14로 나누면 999÷14=71…5이므로 몫은 71보다 클 수 없고, 몫이 71일 때 합은 많아야 71+5=76입니다.</li><li>나머지를 가장 큰 13로 하면 14×□+13이 999 이하가 되는 가장 큰 □는 70이고, 이때 합은 70+13=83입니다.</li><li>몫이 70 이하이면 합은 70+13=83보다 클 수 없으므로, 구하는 수는 14×70+13=993입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"1\"><p>12로 나누었을 때 몫과 나머지의 합이 가장 큰 세 자리 자연수를 구하세요.</p></div>",
          "answer": "995",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"1\"><ol><li>12로 나눈 나머지는 0부터 11까지 될 수 있습니다.</li><li>가장 큰 세 자리 수 999를 12로 나누면 999÷12=83…3이므로 몫은 83보다 클 수 없고, 몫이 83일 때 합은 많아야 83+3=86입니다.</li><li>나머지를 가장 큰 11로 하면 12×□+11이 999 이하가 되는 가장 큰 □는 82이고, 이때 합은 82+11=93입니다.</li><li>몫이 82 이하이면 합은 82+11=93보다 클 수 없으므로, 구하는 수는 12×82+11=995입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"2\"><p>15로 나누었을 때 몫과 나머지의 합이 가장 큰 세 자리 자연수를 구하세요.</p></div>",
          "answer": "989",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"2\"><ol><li>15로 나눈 나머지는 0부터 14까지 될 수 있습니다.</li><li>가장 큰 세 자리 수 999를 15로 나누면 999÷15=66…9이므로 몫은 66보다 클 수 없고, 몫이 66일 때 합은 많아야 66+9=75입니다.</li><li>나머지를 가장 큰 14로 하면 15×□+14이 999 이하가 되는 가장 큰 □는 65이고, 이때 합은 65+14=79입니다.</li><li>몫이 65 이하이면 합은 65+14=79보다 클 수 없으므로, 구하는 수는 15×65+14=989입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"0\"><p>47로 나누었을 때 몫과 나머지의 합이 가장 큰 네 자리 자연수를 구하세요.</p></div>",
          "answer": "9963",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"0\"><ol><li>47로 나눈 나머지는 0부터 46까지 될 수 있습니다.</li><li>가장 큰 네 자리 수 9999를 47로 나누면 9999÷47=212…35이므로 몫은 212보다 클 수 없고, 몫이 212일 때 합은 많아야 212+35=247입니다.</li><li>나머지를 가장 큰 46로 하면 47×□+46이 9999 이하가 되는 가장 큰 □는 211이고, 이때 합은 211+46=257입니다.</li><li>몫이 211 이하이면 합은 211+46=257보다 클 수 없으므로, 구하는 수는 47×211+46=9963입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"1\"><p>56로 나누었을 때 몫과 나머지의 합이 가장 큰 네 자리 자연수를 구하세요.</p></div>",
          "answer": "9967",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"1\"><ol><li>56로 나눈 나머지는 0부터 55까지 될 수 있습니다.</li><li>가장 큰 네 자리 수 9999를 56로 나누면 9999÷56=178…31이므로 몫은 178보다 클 수 없고, 몫이 178일 때 합은 많아야 178+31=209입니다.</li><li>나머지를 가장 큰 55로 하면 56×□+55이 9999 이하가 되는 가장 큰 □는 177이고, 이때 합은 177+55=232입니다.</li><li>몫이 177 이하이면 합은 177+55=232보다 클 수 없으므로, 구하는 수는 56×177+55=9967입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"2\"><p>63로 나누었을 때 몫과 나머지의 합이 가장 큰 네 자리 자연수를 구하세요.</p></div>",
          "answer": "9953",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-1-u3-e5-example-5-2\" data-pool-index=\"2\"><ol><li>63로 나눈 나머지는 0부터 62까지 될 수 있습니다.</li><li>가장 큰 네 자리 수 9999를 63로 나누면 9999÷63=158…45이므로 몫은 158보다 클 수 없고, 몫이 158일 때 합은 많아야 158+45=203입니다.</li><li>나머지를 가장 큰 62로 하면 63×□+62이 9999 이하가 되는 가장 큰 □는 157이고, 이때 합은 157+62=219입니다.</li><li>몫이 157 이하이면 합은 157+62=219보다 클 수 없으므로, 구하는 수는 63×157+62=9953입니다.</li></ol></div>"
        }
      ]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
