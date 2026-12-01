// 편입·승급 자료실 사본: 4학년 항목만 둔다(원본의 6-1 항목 1개는 뺐다).
// 2026-11-30: 실력 교재에서 재구성(sourceReconstructed)으로 두었던 항목 중 원본을 600dpi로 다시 읽어 원문으로 확정한 3문항.
// pool[0]은 원문 그대로(문장·그림·묻는 것), pool[1]·[2]는 같은 구조·다른 수/그림. 형식은 실력 3문항과 같다(source-4-1-silryeok.js가 고정 3문항으로 낸다).
// 4-1s-u2-e1-example-1-2(4-1 실력 PDF 18쪽, 180° 회전 스캔): 오른쪽 위 꼭짓점의 표시는 점선과 오른쪽 변 사이의 직각 표시 — 두 짧은 선이 꼭짓점에서 같은 거리, 서로 약 87°, 각각 오른쪽 변·점선과 나란함.
// 6-1s-u2-e4-mission-5(6-1 실력 PDF 15쪽 ⑤): 겨냥도의 선 = 꼭대기→(보이는 왼쪽 옆면)→밑면 모서리 한가운데→(밑면, 점선)→뒤쪽 모서리 한가운데→(보이지 않는 옆면, 점선)→꼭대기. 전개도 밑면 선분 위치·6-1 실력 답(손글씨) 15쪽 그림과 일치.
// 답 검증: scratchpad last2/verify.py(예각 최대일 때 둔각 수 무작위 탐색, 전개도 접기 이름 붙이기).
(function (root) {
  "use strict";
  const POOLS = {
 "4-1s-u2-e1-example-1-2": {
  "key": "silryeok41U2E1Example12",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>오른쪽 그림에서 찾을 수 있는 예각의 개수가 최대일 때 둔각의 개수는 몇 개인가요? (단, 각 ㄱ은 둔각입니다.)</p><svg viewBox=\"0 0 325 226\" style=\"width:100%;max-width:325px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"평행사변형의 오른쪽 위 꼭짓점에서 왼쪽 변에 수직인 점선과 여러 선분을 그은 그림, 왼쪽 아래 꼭짓점 ㄱ\"><g style=\"font-family:inherit;fill:#222\"><polygon points=\"14,14 254,17 311,200 71,197\" style=\"fill:#fff;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"254\" y1=\"17\" x2=\"36.1\" y2=\"84.9\" style=\"stroke:#222;stroke-width:1.3px;stroke-dasharray:4 3;stroke-linecap:round\"/><line x1=\"254\" y1=\"17\" x2=\"71\" y2=\"197\" style=\"stroke:#222;stroke-width:1.3px;stroke-linecap:round\"/><line x1=\"254\" y1=\"17\" x2=\"179\" y2=\"198.3\" style=\"stroke:#222;stroke-width:1.3px;stroke-linecap:round\"/><line x1=\"254\" y1=\"17\" x2=\"243.8\" y2=\"199.2\" style=\"stroke:#222;stroke-width:1.3px;stroke-linecap:round\"/><path d=\"M243.5 20.3L246.8 30.8L257.3 27.5\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"73\" y=\"211\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text></g></svg>",
    "answer": "4개",
    "solution": "<ol><li>각 ㄱ이 둔각이므로 평행사변형의 오른쪽 위 꼭짓점의 각(마주 보는 각)도 둔각이고, 왼쪽 위·오른쪽 아래 꼭짓점의 각은 예각입니다.</li><li>오른쪽 위 꼭짓점에서 그은 점선은 오른쪽 변과 직각을 이루고, 오른쪽 변과 왼쪽 변이 평행하므로 왼쪽 변과도 직각입니다. 그래서 점선과 왼쪽 변이 만나는 점의 두 각은 모두 직각입니다.</li><li>오른쪽 위 꼭짓점에서 생기는 각 중 꼭짓점 전체의 각은 둔각이고, 점선과 오른쪽 변 사이의 각은 직각입니다. 나머지 각은 모두 예각이 되도록 그릴 수 있습니다(둔각 1개).</li><li>꼭짓점 ㄱ에서는 각 ㄱ 전체가 둔각이고 선분으로 나뉜 두 각은 예각이 되도록 그릴 수 있습니다(둔각 1개). 아랫변 위의 두 점에서는 일직선을 나눈 두 각 중 하나가 예각이면 다른 하나는 둔각이므로 점마다 둔각이 1개씩입니다(둔각 2개).</li><li>따라서 예각이 가장 많을 때 둔각은 1+1+2=4(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>오른쪽 그림에서 찾을 수 있는 예각의 개수가 최대일 때 둔각의 개수는 몇 개인가요? (단, 각 ㄱ은 둔각입니다.)</p><svg viewBox=\"0 0 325 226\" style=\"width:100%;max-width:325px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"평행사변형의 오른쪽 위 꼭짓점에서 왼쪽 변에 수직인 점선과 여러 선분을 그은 그림, 왼쪽 아래 꼭짓점 ㄱ\"><g style=\"font-family:inherit;fill:#222\"><polygon points=\"14,14 254,17 311,200 71,197\" style=\"fill:#fff;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"254\" y1=\"17\" x2=\"36.1\" y2=\"84.9\" style=\"stroke:#222;stroke-width:1.3px;stroke-dasharray:4 3;stroke-linecap:round\"/><line x1=\"254\" y1=\"17\" x2=\"71\" y2=\"197\" style=\"stroke:#222;stroke-width:1.3px;stroke-linecap:round\"/><line x1=\"254\" y1=\"17\" x2=\"219.8\" y2=\"198.9\" style=\"stroke:#222;stroke-width:1.3px;stroke-linecap:round\"/><path d=\"M243.5 20.3L246.8 30.8L257.3 27.5\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"73\" y=\"211\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text></g></svg>",
    "answer": "3개",
    "solution": "<ol><li>각 ㄱ이 둔각이므로 평행사변형의 오른쪽 위 꼭짓점의 각(마주 보는 각)도 둔각이고, 왼쪽 위·오른쪽 아래 꼭짓점의 각은 예각입니다.</li><li>오른쪽 위 꼭짓점에서 그은 점선은 오른쪽 변과 직각을 이루고, 오른쪽 변과 왼쪽 변이 평행하므로 왼쪽 변과도 직각입니다. 그래서 점선과 왼쪽 변이 만나는 점의 두 각은 모두 직각입니다.</li><li>오른쪽 위 꼭짓점에서 생기는 각 중 꼭짓점 전체의 각은 둔각이고, 점선과 오른쪽 변 사이의 각은 직각입니다. 나머지 각은 모두 예각이 되도록 그릴 수 있습니다(둔각 1개).</li><li>꼭짓점 ㄱ에서는 각 ㄱ 전체가 둔각이고 선분으로 나뉜 두 각은 예각이 되도록 그릴 수 있습니다(둔각 1개). 아랫변 위의 한 점에서는 일직선을 나눈 두 각 중 하나가 예각이면 다른 하나는 둔각이므로 점마다 둔각이 1개씩입니다(둔각 1개).</li><li>따라서 예각이 가장 많을 때 둔각은 1+1+1=3(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>오른쪽 그림에서 찾을 수 있는 예각의 개수가 최대일 때 둔각의 개수는 몇 개인가요? (단, 각 ㄱ은 둔각입니다.)</p><svg viewBox=\"0 0 325 226\" style=\"width:100%;max-width:325px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"평행사변형의 오른쪽 위 꼭짓점에서 왼쪽 변에 수직인 점선과 여러 선분을 그은 그림, 왼쪽 아래 꼭짓점 ㄱ\"><g style=\"font-family:inherit;fill:#222\"><polygon points=\"14,14 254,17 311,200 71,197\" style=\"fill:#fff;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"254\" y1=\"17\" x2=\"36.1\" y2=\"84.9\" style=\"stroke:#222;stroke-width:1.3px;stroke-dasharray:4 3;stroke-linecap:round\"/><line x1=\"254\" y1=\"17\" x2=\"71\" y2=\"197\" style=\"stroke:#222;stroke-width:1.3px;stroke-linecap:round\"/><line x1=\"254\" y1=\"17\" x2=\"157.4\" y2=\"198.1\" style=\"stroke:#222;stroke-width:1.3px;stroke-linecap:round\"/><line x1=\"254\" y1=\"17\" x2=\"215\" y2=\"198.8\" style=\"stroke:#222;stroke-width:1.3px;stroke-linecap:round\"/><line x1=\"254\" y1=\"17\" x2=\"263\" y2=\"199.4\" style=\"stroke:#222;stroke-width:1.3px;stroke-linecap:round\"/><path d=\"M243.5 20.3L246.8 30.8L257.3 27.5\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"73\" y=\"211\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text></g></svg>",
    "answer": "5개",
    "solution": "<ol><li>각 ㄱ이 둔각이므로 평행사변형의 오른쪽 위 꼭짓점의 각(마주 보는 각)도 둔각이고, 왼쪽 위·오른쪽 아래 꼭짓점의 각은 예각입니다.</li><li>오른쪽 위 꼭짓점에서 그은 점선은 오른쪽 변과 직각을 이루고, 오른쪽 변과 왼쪽 변이 평행하므로 왼쪽 변과도 직각입니다. 그래서 점선과 왼쪽 변이 만나는 점의 두 각은 모두 직각입니다.</li><li>오른쪽 위 꼭짓점에서 생기는 각 중 꼭짓점 전체의 각은 둔각이고, 점선과 오른쪽 변 사이의 각은 직각입니다. 나머지 각은 모두 예각이 되도록 그릴 수 있습니다(둔각 1개).</li><li>꼭짓점 ㄱ에서는 각 ㄱ 전체가 둔각이고 선분으로 나뉜 두 각은 예각이 되도록 그릴 수 있습니다(둔각 1개). 아랫변 위의 세 점에서는 일직선을 나눈 두 각 중 하나가 예각이면 다른 하나는 둔각이므로 점마다 둔각이 1개씩입니다(둔각 3개).</li><li>따라서 예각이 가장 많을 때 둔각은 1+1+3=5(개)입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);
