// 2026-12-02 쉬움·어려움 문항 묶음 job08(4-2 심화 소수의 덧셈과 뺄셈 32유형) — 답은 scratchpad diff-job08/verify.py로 독립 검산.
(function (root) {
  "use strict";
  const P = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  Object.assign(P, {
    "4-2-u3-t1-10": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"0\"><p>수직선 위에 정사각형을 올려놓고, 수직선을 따라 시계 방향으로 굴려서 움직였습니다. 정사각형을 한 바퀴 반 굴렸을 때, 점 ㉠이 놓이는 곳의 수는 무엇인가요?</p><svg viewBox=\"0 0 540 114\" role=\"img\" aria-label=\"수직선 위에 놓인 정사각형과 점 ㉠\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:520px\"><line x1=\"18\" y1=\"82\" x2=\"524.0\" y2=\"82\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"24.0\" y1=\"78\" x2=\"24.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"24.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0</text><line x1=\"38.8\" y1=\"78\" x2=\"38.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"53.7\" y1=\"78\" x2=\"53.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"68.5\" y1=\"78\" x2=\"68.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"83.4\" y1=\"78\" x2=\"83.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"98.2\" y1=\"78\" x2=\"98.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"98.2\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.1</text><line x1=\"113.1\" y1=\"78\" x2=\"113.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"127.9\" y1=\"78\" x2=\"127.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"142.8\" y1=\"78\" x2=\"142.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"157.6\" y1=\"78\" x2=\"157.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"172.5\" y1=\"78\" x2=\"172.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"172.5\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.2</text><line x1=\"187.3\" y1=\"78\" x2=\"187.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"202.2\" y1=\"78\" x2=\"202.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"217.0\" y1=\"78\" x2=\"217.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"231.9\" y1=\"78\" x2=\"231.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"246.7\" y1=\"78\" x2=\"246.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"246.7\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.3</text><line x1=\"261.6\" y1=\"78\" x2=\"261.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"276.4\" y1=\"78\" x2=\"276.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"291.3\" y1=\"78\" x2=\"291.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"306.1\" y1=\"78\" x2=\"306.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"321.0\" y1=\"78\" x2=\"321.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"321.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.4</text><line x1=\"335.8\" y1=\"78\" x2=\"335.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"350.7\" y1=\"78\" x2=\"350.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"365.5\" y1=\"78\" x2=\"365.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"380.4\" y1=\"78\" x2=\"380.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"395.2\" y1=\"78\" x2=\"395.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"395.2\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.5</text><line x1=\"410.1\" y1=\"78\" x2=\"410.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"424.9\" y1=\"78\" x2=\"424.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"439.8\" y1=\"78\" x2=\"439.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"454.6\" y1=\"78\" x2=\"454.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"469.5\" y1=\"78\" x2=\"469.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"469.5\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.6</text><line x1=\"484.3\" y1=\"78\" x2=\"484.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"499.2\" y1=\"78\" x2=\"499.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"514.0\" y1=\"78\" x2=\"514.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><rect x=\"24\" y=\"22.6\" width=\"59.4\" height=\"59.4\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><circle cx=\"83.4\" cy=\"22.6\" r=\"3\" style=\"fill:#222\"/><text x=\"85.4\" y=\"14.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉠</text></svg></div>",
          "answer": "0.48",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"0\"><ol><li>작은 눈금 5칸이 0.1이므로 작은 눈금 한 칸은 0.02입니다. 정사각형의 한 변은 작은 눈금 4칸이므로 0.08입니다.</li><li>정사각형은 한 번(<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>바퀴) 구를 때마다 한 변의 길이 0.08만큼 오른쪽으로 갑니다. 한 바퀴는 4번 구르는 것이므로 한 바퀴 반은 6번 구르는 것입니다.</li><li>첫 번째로 구르면 점 ㉠은 수직선에 닿아 0.08 + 0.08 = 0.16에 놓이고, 두 번째로 구를 때는 이 점을 중심으로 돌기 때문에 그대로 0.16에 있습니다.</li><li>남은 4번은 한 바퀴입니다. 한 바퀴(4번)를 더 구를 때마다 점 ㉠은 다시 수직선 위에 놓이며, 0.08의 4배인 0.32만큼 오른쪽으로 옮겨 갑니다.</li><li>따라서 점 ㉠이 놓이는 곳은 0.16 + 0.32 = 0.48입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"1\"><p>수직선 위에 정사각형을 올려놓고, 수직선을 따라 시계 방향으로 굴려서 움직였습니다. 정사각형을 한 바퀴 반 굴렸을 때, 점 ㉠이 놓이는 곳의 수는 무엇인가요?</p><svg viewBox=\"0 0 540 114\" role=\"img\" aria-label=\"수직선 위에 놓인 정사각형과 점 ㉠\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:520px\"><line x1=\"18\" y1=\"82\" x2=\"524.0\" y2=\"82\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"24.0\" y1=\"78\" x2=\"24.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"24.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0</text><line x1=\"42.1\" y1=\"78\" x2=\"42.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"60.3\" y1=\"78\" x2=\"60.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"78.4\" y1=\"78\" x2=\"78.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"96.6\" y1=\"78\" x2=\"96.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"114.7\" y1=\"78\" x2=\"114.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"114.7\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.2</text><line x1=\"132.9\" y1=\"78\" x2=\"132.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"151.0\" y1=\"78\" x2=\"151.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"169.2\" y1=\"78\" x2=\"169.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"187.3\" y1=\"78\" x2=\"187.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"205.5\" y1=\"78\" x2=\"205.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"205.5\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.4</text><line x1=\"223.6\" y1=\"78\" x2=\"223.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"241.8\" y1=\"78\" x2=\"241.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"259.9\" y1=\"78\" x2=\"259.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"278.1\" y1=\"78\" x2=\"278.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"296.2\" y1=\"78\" x2=\"296.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"296.2\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.6</text><line x1=\"314.4\" y1=\"78\" x2=\"314.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"332.5\" y1=\"78\" x2=\"332.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"350.7\" y1=\"78\" x2=\"350.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"368.8\" y1=\"78\" x2=\"368.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"387.0\" y1=\"78\" x2=\"387.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"387.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.8</text><line x1=\"405.1\" y1=\"78\" x2=\"405.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"423.3\" y1=\"78\" x2=\"423.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"441.4\" y1=\"78\" x2=\"441.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"459.6\" y1=\"78\" x2=\"459.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"477.7\" y1=\"78\" x2=\"477.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"477.7\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1</text><line x1=\"495.9\" y1=\"78\" x2=\"495.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"514.0\" y1=\"78\" x2=\"514.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><rect x=\"24\" y=\"27.6\" width=\"54.4\" height=\"54.4\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><circle cx=\"78.4\" cy=\"27.6\" r=\"3\" style=\"fill:#222\"/><text x=\"80.4\" y=\"19.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉠</text></svg></div>",
          "answer": "0.72",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"1\"><ol><li>작은 눈금 5칸이 0.2이므로 작은 눈금 한 칸은 0.04입니다. 정사각형의 한 변은 작은 눈금 3칸이므로 0.12입니다.</li><li>정사각형은 한 번(<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>바퀴) 구를 때마다 한 변의 길이 0.12만큼 오른쪽으로 갑니다. 한 바퀴는 4번 구르는 것이므로 한 바퀴 반은 6번 구르는 것입니다.</li><li>첫 번째로 구르면 점 ㉠은 수직선에 닿아 0.12 + 0.12 = 0.24에 놓이고, 두 번째로 구를 때는 이 점을 중심으로 돌기 때문에 그대로 0.24에 있습니다.</li><li>남은 4번은 한 바퀴입니다. 한 바퀴(4번)를 더 구를 때마다 점 ㉠은 다시 수직선 위에 놓이며, 0.12의 4배인 0.48만큼 오른쪽으로 옮겨 갑니다.</li><li>따라서 점 ㉠이 놓이는 곳은 0.24 + 0.48 = 0.72입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"2\"><p>수직선 위에 정사각형을 올려놓고, 수직선을 따라 시계 방향으로 굴려서 움직였습니다. 정사각형을 한 바퀴 반 굴렸을 때, 점 ㉠이 놓이는 곳의 수는 무엇인가요?</p><svg viewBox=\"0 0 540 114\" role=\"img\" aria-label=\"수직선 위에 놓인 정사각형과 점 ㉠\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:520px\"><line x1=\"18\" y1=\"82\" x2=\"524.0\" y2=\"82\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"24.0\" y1=\"78\" x2=\"24.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"24.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0</text><line x1=\"47.3\" y1=\"78\" x2=\"47.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"70.7\" y1=\"78\" x2=\"70.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"94.0\" y1=\"78\" x2=\"94.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"117.3\" y1=\"78\" x2=\"117.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"140.7\" y1=\"78\" x2=\"140.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"140.7\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.25</text><line x1=\"164.0\" y1=\"78\" x2=\"164.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"187.3\" y1=\"78\" x2=\"187.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"210.7\" y1=\"78\" x2=\"210.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"234.0\" y1=\"78\" x2=\"234.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"257.3\" y1=\"78\" x2=\"257.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"257.3\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.5</text><line x1=\"280.7\" y1=\"78\" x2=\"280.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"304.0\" y1=\"78\" x2=\"304.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"327.3\" y1=\"78\" x2=\"327.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"350.7\" y1=\"78\" x2=\"350.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"374.0\" y1=\"78\" x2=\"374.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"374.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.75</text><line x1=\"397.3\" y1=\"78\" x2=\"397.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"420.7\" y1=\"78\" x2=\"420.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"444.0\" y1=\"78\" x2=\"444.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"467.3\" y1=\"78\" x2=\"467.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"490.7\" y1=\"78\" x2=\"490.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"490.7\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1</text><line x1=\"514.0\" y1=\"78\" x2=\"514.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><rect x=\"24\" y=\"35.3\" width=\"46.7\" height=\"46.7\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><circle cx=\"70.7\" cy=\"35.3\" r=\"3\" style=\"fill:#222\"/><text x=\"72.7\" y=\"27.3\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉠</text></svg></div>",
          "answer": "0.6",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"2\"><ol><li>작은 눈금 5칸이 0.25이므로 작은 눈금 한 칸은 0.05입니다. 정사각형의 한 변은 작은 눈금 2칸이므로 0.1입니다.</li><li>정사각형은 한 번(<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>바퀴) 구를 때마다 한 변의 길이 0.1만큼 오른쪽으로 갑니다. 한 바퀴는 4번 구르는 것이므로 한 바퀴 반은 6번 구르는 것입니다.</li><li>첫 번째로 구르면 점 ㉠은 수직선에 닿아 0.1 + 0.1 = 0.2에 놓이고, 두 번째로 구를 때는 이 점을 중심으로 돌기 때문에 그대로 0.2에 있습니다.</li><li>남은 4번은 한 바퀴입니다. 한 바퀴(4번)를 더 구를 때마다 점 ㉠은 다시 수직선 위에 놓이며, 0.1의 4배인 0.4만큼 오른쪽으로 옮겨 갑니다.</li><li>따라서 점 ㉠이 놓이는 곳은 0.2 + 0.4 = 0.6입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"0\"><p>수직선 위에 정사각형을 올려놓고, 수직선을 따라 시계 방향으로 굴려서 움직였습니다. 정사각형을 세 바퀴 반 굴렸을 때, 점 ㉠이 놓이는 곳의 수는 무엇인가요?</p><svg viewBox=\"0 0 540 114\" role=\"img\" aria-label=\"수직선 위에 놓인 정사각형과 점 ㉠\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:520px\"><line x1=\"18\" y1=\"82\" x2=\"524.0\" y2=\"82\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"24.0\" y1=\"78\" x2=\"24.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"24.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0</text><line x1=\"33.6\" y1=\"78\" x2=\"33.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"43.2\" y1=\"78\" x2=\"43.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"52.8\" y1=\"78\" x2=\"52.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"62.4\" y1=\"78\" x2=\"62.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"72.0\" y1=\"78\" x2=\"72.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"72.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.15</text><line x1=\"81.6\" y1=\"78\" x2=\"81.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"91.3\" y1=\"78\" x2=\"91.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"100.9\" y1=\"78\" x2=\"100.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"110.5\" y1=\"78\" x2=\"110.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"120.1\" y1=\"78\" x2=\"120.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"120.1\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.3</text><line x1=\"129.7\" y1=\"78\" x2=\"129.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"139.3\" y1=\"78\" x2=\"139.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"148.9\" y1=\"78\" x2=\"148.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"158.5\" y1=\"78\" x2=\"158.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"168.1\" y1=\"78\" x2=\"168.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"168.1\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.45</text><line x1=\"177.7\" y1=\"78\" x2=\"177.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"187.3\" y1=\"78\" x2=\"187.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"196.9\" y1=\"78\" x2=\"196.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"206.5\" y1=\"78\" x2=\"206.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"216.2\" y1=\"78\" x2=\"216.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"216.2\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.6</text><line x1=\"225.8\" y1=\"78\" x2=\"225.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"235.4\" y1=\"78\" x2=\"235.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"245.0\" y1=\"78\" x2=\"245.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"254.6\" y1=\"78\" x2=\"254.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"264.2\" y1=\"78\" x2=\"264.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"264.2\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.75</text><line x1=\"273.8\" y1=\"78\" x2=\"273.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"283.4\" y1=\"78\" x2=\"283.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"293.0\" y1=\"78\" x2=\"293.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"302.6\" y1=\"78\" x2=\"302.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"312.2\" y1=\"78\" x2=\"312.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"312.2\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.9</text><line x1=\"321.8\" y1=\"78\" x2=\"321.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"331.5\" y1=\"78\" x2=\"331.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"341.1\" y1=\"78\" x2=\"341.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"350.7\" y1=\"78\" x2=\"350.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"360.3\" y1=\"78\" x2=\"360.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"360.3\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.05</text><line x1=\"369.9\" y1=\"78\" x2=\"369.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"379.5\" y1=\"78\" x2=\"379.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"389.1\" y1=\"78\" x2=\"389.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"398.7\" y1=\"78\" x2=\"398.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"408.3\" y1=\"78\" x2=\"408.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"408.3\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.2</text><line x1=\"417.9\" y1=\"78\" x2=\"417.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"427.5\" y1=\"78\" x2=\"427.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"437.1\" y1=\"78\" x2=\"437.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"446.7\" y1=\"78\" x2=\"446.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"456.4\" y1=\"78\" x2=\"456.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"456.4\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.35</text><line x1=\"466.0\" y1=\"78\" x2=\"466.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"475.6\" y1=\"78\" x2=\"475.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"485.2\" y1=\"78\" x2=\"485.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"494.8\" y1=\"78\" x2=\"494.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"504.4\" y1=\"78\" x2=\"504.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"504.4\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.5</text><line x1=\"514.0\" y1=\"78\" x2=\"514.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><rect x=\"24\" y=\"53.2\" width=\"28.8\" height=\"28.8\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><circle cx=\"52.8\" cy=\"53.2\" r=\"3\" style=\"fill:#222\"/><text x=\"54.8\" y=\"45.2\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉠</text></svg></div>",
          "answer": "1.26",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"0\"><ol><li>작은 눈금 5칸이 0.15이므로 작은 눈금 한 칸은 0.03입니다. 정사각형의 한 변은 작은 눈금 3칸이므로 0.09입니다.</li><li>정사각형은 한 번(<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>바퀴) 구를 때마다 한 변의 길이 0.09만큼 오른쪽으로 갑니다. 한 바퀴는 4번 구르는 것이므로 세 바퀴 반은 14번 구르는 것입니다.</li><li>첫 번째로 구르면 점 ㉠은 수직선에 닿아 0.09 + 0.09 = 0.18에 놓이고, 두 번째로 구를 때는 이 점을 중심으로 돌기 때문에 그대로 0.18에 있습니다.</li><li>남은 12번은 세 바퀴입니다. 한 바퀴(4번)를 더 구를 때마다 점 ㉠은 다시 수직선 위에 놓이며, 0.09의 4배인 0.36만큼 오른쪽으로 옮겨 갑니다.</li><li>따라서 점 ㉠이 놓이는 곳은 0.18 + 0.36 + 0.36 + 0.36 = 1.26입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"1\"><p>수직선 위에 정사각형을 올려놓고, 수직선을 따라 시계 방향으로 굴려서 움직였습니다. 정사각형을 네 바퀴 반 굴렸을 때, 점 ㉠이 놓이는 곳의 수는 무엇인가요?</p><svg viewBox=\"0 0 540 114\" role=\"img\" aria-label=\"수직선 위에 놓인 정사각형과 점 ㉠\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:520px\"><line x1=\"18\" y1=\"82\" x2=\"524.0\" y2=\"82\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"24.0\" y1=\"78\" x2=\"24.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"24.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0</text><line x1=\"34.9\" y1=\"78\" x2=\"34.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"45.8\" y1=\"78\" x2=\"45.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"56.7\" y1=\"78\" x2=\"56.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"67.6\" y1=\"78\" x2=\"67.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"78.4\" y1=\"78\" x2=\"78.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"78.4\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.2</text><line x1=\"89.3\" y1=\"78\" x2=\"89.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"100.2\" y1=\"78\" x2=\"100.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"111.1\" y1=\"78\" x2=\"111.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"122.0\" y1=\"78\" x2=\"122.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"132.9\" y1=\"78\" x2=\"132.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"132.9\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.4</text><line x1=\"143.8\" y1=\"78\" x2=\"143.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"154.7\" y1=\"78\" x2=\"154.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"165.6\" y1=\"78\" x2=\"165.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"176.4\" y1=\"78\" x2=\"176.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"187.3\" y1=\"78\" x2=\"187.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"187.3\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.6</text><line x1=\"198.2\" y1=\"78\" x2=\"198.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"209.1\" y1=\"78\" x2=\"209.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"220.0\" y1=\"78\" x2=\"220.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"230.9\" y1=\"78\" x2=\"230.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"241.8\" y1=\"78\" x2=\"241.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"241.8\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.8</text><line x1=\"252.7\" y1=\"78\" x2=\"252.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"263.6\" y1=\"78\" x2=\"263.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"274.4\" y1=\"78\" x2=\"274.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"285.3\" y1=\"78\" x2=\"285.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"296.2\" y1=\"78\" x2=\"296.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"296.2\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1</text><line x1=\"307.1\" y1=\"78\" x2=\"307.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"318.0\" y1=\"78\" x2=\"318.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"328.9\" y1=\"78\" x2=\"328.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"339.8\" y1=\"78\" x2=\"339.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"350.7\" y1=\"78\" x2=\"350.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"350.7\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.2</text><line x1=\"361.6\" y1=\"78\" x2=\"361.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"372.4\" y1=\"78\" x2=\"372.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"383.3\" y1=\"78\" x2=\"383.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"394.2\" y1=\"78\" x2=\"394.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"405.1\" y1=\"78\" x2=\"405.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"405.1\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.4</text><line x1=\"416.0\" y1=\"78\" x2=\"416.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"426.9\" y1=\"78\" x2=\"426.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"437.8\" y1=\"78\" x2=\"437.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"448.7\" y1=\"78\" x2=\"448.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"459.6\" y1=\"78\" x2=\"459.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"459.6\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.6</text><line x1=\"470.4\" y1=\"78\" x2=\"470.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"481.3\" y1=\"78\" x2=\"481.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"492.2\" y1=\"78\" x2=\"492.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"503.1\" y1=\"78\" x2=\"503.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"514.0\" y1=\"78\" x2=\"514.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"514.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.8</text><rect x=\"24\" y=\"60.2\" width=\"21.8\" height=\"21.8\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><circle cx=\"45.8\" cy=\"60.2\" r=\"3\" style=\"fill:#222\"/><text x=\"47.8\" y=\"52.2\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉠</text></svg></div>",
          "answer": "1.44",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"1\"><ol><li>작은 눈금 5칸이 0.2이므로 작은 눈금 한 칸은 0.04입니다. 정사각형의 한 변은 작은 눈금 2칸이므로 0.08입니다.</li><li>정사각형은 한 번(<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>바퀴) 구를 때마다 한 변의 길이 0.08만큼 오른쪽으로 갑니다. 한 바퀴는 4번 구르는 것이므로 네 바퀴 반은 18번 구르는 것입니다.</li><li>첫 번째로 구르면 점 ㉠은 수직선에 닿아 0.08 + 0.08 = 0.16에 놓이고, 두 번째로 구를 때는 이 점을 중심으로 돌기 때문에 그대로 0.16에 있습니다.</li><li>남은 16번은 네 바퀴입니다. 한 바퀴(4번)를 더 구를 때마다 점 ㉠은 다시 수직선 위에 놓이며, 0.08의 4배인 0.32만큼 오른쪽으로 옮겨 갑니다.</li><li>따라서 점 ㉠이 놓이는 곳은 0.16 + 0.32 + 0.32 + 0.32 + 0.32 = 1.44입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"2\"><p>수직선 위에 정사각형을 올려놓고, 수직선을 따라 시계 방향으로 굴려서 움직였습니다. 정사각형을 다섯 바퀴 반 굴렸을 때, 점 ㉠이 놓이는 곳의 수는 무엇인가요?</p><svg viewBox=\"0 0 540 114\" role=\"img\" aria-label=\"수직선 위에 놓인 정사각형과 점 ㉠\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:520px\"><line x1=\"18\" y1=\"82\" x2=\"524.0\" y2=\"82\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"24.0\" y1=\"78\" x2=\"24.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"24.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0</text><line x1=\"33.2\" y1=\"78\" x2=\"33.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"42.5\" y1=\"78\" x2=\"42.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"51.7\" y1=\"78\" x2=\"51.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"61.0\" y1=\"78\" x2=\"61.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"70.2\" y1=\"78\" x2=\"70.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"70.2\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.25</text><line x1=\"79.5\" y1=\"78\" x2=\"79.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"88.7\" y1=\"78\" x2=\"88.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"98.0\" y1=\"78\" x2=\"98.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"107.2\" y1=\"78\" x2=\"107.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"116.5\" y1=\"78\" x2=\"116.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"116.5\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.5</text><line x1=\"125.7\" y1=\"78\" x2=\"125.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"134.9\" y1=\"78\" x2=\"134.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"144.2\" y1=\"78\" x2=\"144.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"153.4\" y1=\"78\" x2=\"153.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"162.7\" y1=\"78\" x2=\"162.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"162.7\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">0.75</text><line x1=\"171.9\" y1=\"78\" x2=\"171.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"181.2\" y1=\"78\" x2=\"181.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"190.4\" y1=\"78\" x2=\"190.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"199.7\" y1=\"78\" x2=\"199.7\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"208.9\" y1=\"78\" x2=\"208.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"208.9\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1</text><line x1=\"218.2\" y1=\"78\" x2=\"218.2\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"227.4\" y1=\"78\" x2=\"227.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"236.6\" y1=\"78\" x2=\"236.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"245.9\" y1=\"78\" x2=\"245.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"255.1\" y1=\"78\" x2=\"255.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"255.1\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.25</text><line x1=\"264.4\" y1=\"78\" x2=\"264.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"273.6\" y1=\"78\" x2=\"273.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"282.9\" y1=\"78\" x2=\"282.9\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"292.1\" y1=\"78\" x2=\"292.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"301.4\" y1=\"78\" x2=\"301.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"301.4\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.5</text><line x1=\"310.6\" y1=\"78\" x2=\"310.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"319.8\" y1=\"78\" x2=\"319.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"329.1\" y1=\"78\" x2=\"329.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"338.3\" y1=\"78\" x2=\"338.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"347.6\" y1=\"78\" x2=\"347.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"347.6\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">1.75</text><line x1=\"356.8\" y1=\"78\" x2=\"356.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"366.1\" y1=\"78\" x2=\"366.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"375.3\" y1=\"78\" x2=\"375.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"384.6\" y1=\"78\" x2=\"384.6\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"393.8\" y1=\"78\" x2=\"393.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"393.8\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2</text><line x1=\"403.1\" y1=\"78\" x2=\"403.1\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"412.3\" y1=\"78\" x2=\"412.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"421.5\" y1=\"78\" x2=\"421.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"430.8\" y1=\"78\" x2=\"430.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"440.0\" y1=\"78\" x2=\"440.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"440.0\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2.25</text><line x1=\"449.3\" y1=\"78\" x2=\"449.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"458.5\" y1=\"78\" x2=\"458.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"467.8\" y1=\"78\" x2=\"467.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"477.0\" y1=\"78\" x2=\"477.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"486.3\" y1=\"78\" x2=\"486.3\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><text x=\"486.3\" y=\"104\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2.5</text><line x1=\"495.5\" y1=\"78\" x2=\"495.5\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"504.8\" y1=\"78\" x2=\"504.8\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><line x1=\"514.0\" y1=\"78\" x2=\"514.0\" y2=\"86\" style=\"stroke:#222;stroke-width:1.2px\"/><rect x=\"24\" y=\"63.5\" width=\"18.5\" height=\"18.5\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><circle cx=\"42.5\" cy=\"63.5\" r=\"3\" style=\"fill:#222\"/><text x=\"44.5\" y=\"55.5\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉠</text></svg></div>",
          "answer": "2.2",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-3\" data-pool-index=\"2\"><ol><li>작은 눈금 5칸이 0.25이므로 작은 눈금 한 칸은 0.05입니다. 정사각형의 한 변은 작은 눈금 2칸이므로 0.1입니다.</li><li>정사각형은 한 번(<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>바퀴) 구를 때마다 한 변의 길이 0.1만큼 오른쪽으로 갑니다. 한 바퀴는 4번 구르는 것이므로 다섯 바퀴 반은 22번 구르는 것입니다.</li><li>첫 번째로 구르면 점 ㉠은 수직선에 닿아 0.1 + 0.1 = 0.2에 놓이고, 두 번째로 구를 때는 이 점을 중심으로 돌기 때문에 그대로 0.2에 있습니다.</li><li>남은 20번은 다섯 바퀴입니다. 한 바퀴(4번)를 더 구를 때마다 점 ㉠은 다시 수직선 위에 놓이며, 0.1의 4배인 0.4만큼 오른쪽으로 옮겨 갑니다.</li><li>따라서 점 ㉠이 놓이는 곳은 0.2 + 0.4 + 0.4 + 0.4 + 0.4 + 0.4 = 2.2입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t1-11": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"0\"><p>길이가 7 cm인 양초에 불을 붙이고 15분 뒤에 양초의 길이를 재었더니 5.6 cm가 되었습니다. 이 양초 하나가 모두 타는 데 몇 시간 몇 분이 걸릴까요?</p><p>※ 조건 보충: 양초는 처음부터 끝까지 같은 빠르기로 탑니다.</p></div>",
          "answer": "1시간 15분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"0\"><ol><li>15분 동안 탄 길이는 7 − 5.6 = 1.4 (cm)입니다.</li><li>1.4를 5번 더하면 7이므로, 양초가 모두 타는 데는 15분씩 5번인 75분이 걸립니다.</li><li>75분 = 1시간 15분입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"1\"><p>길이가 7.2 cm인 양초에 불을 붙이고 10분 뒤에 양초의 길이를 재었더니 6.3 cm가 되었습니다. 이 양초 하나가 모두 타는 데 몇 시간 몇 분이 걸릴까요?</p><p>※ 조건 보충: 양초는 처음부터 끝까지 같은 빠르기로 탑니다.</p></div>",
          "answer": "1시간 20분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"1\"><ol><li>10분 동안 탄 길이는 7.2 − 6.3 = 0.9 (cm)입니다.</li><li>0.9를 8번 더하면 7.2이므로, 양초가 모두 타는 데는 10분씩 8번인 80분이 걸립니다.</li><li>80분 = 1시간 20분입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"2\"><p>길이가 6.5 cm인 양초에 불을 붙이고 20분 뒤에 양초의 길이를 재었더니 5.2 cm가 되었습니다. 이 양초 하나가 모두 타는 데 몇 시간 몇 분이 걸릴까요?</p><p>※ 조건 보충: 양초는 처음부터 끝까지 같은 빠르기로 탑니다.</p></div>",
          "answer": "1시간 40분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"2\"><ol><li>20분 동안 탄 길이는 6.5 − 5.2 = 1.3 (cm)입니다.</li><li>1.3을 5번 더하면 6.5이므로, 양초가 모두 타는 데는 20분씩 5번인 100분이 걸립니다.</li><li>100분 = 1시간 40분입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"0\"><p>길이가 15.75 cm인 양초에 불을 붙이고 25분 뒤에 양초의 길이를 재었더니 12.6 cm가 되었습니다. 이 양초 하나가 모두 타는 데 몇 시간 몇 분이 걸릴까요?</p><p>※ 조건 보충: 양초는 처음부터 끝까지 같은 빠르기로 탑니다.</p></div>",
          "answer": "2시간 5분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"0\"><ol><li>25분 동안 탄 길이는 15.75 − 12.6 = 3.15 (cm)입니다.</li><li>3.15를 5번 더하면 15.75이므로, 양초가 모두 타는 데는 25분씩 5번인 125분이 걸립니다.</li><li>125분 = 2시간 5분입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"1\"><p>길이가 17.15 cm인 양초에 불을 붙이고 35분 뒤에 양초의 길이를 재었더니 14.7 cm가 되었습니다. 이 양초 하나가 모두 타는 데 몇 시간 몇 분이 걸릴까요?</p><p>※ 조건 보충: 양초는 처음부터 끝까지 같은 빠르기로 탑니다.</p></div>",
          "answer": "4시간 5분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"1\"><ol><li>35분 동안 탄 길이는 17.15 − 14.7 = 2.45 (cm)입니다.</li><li>2.45를 7번 더하면 17.15이므로, 양초가 모두 타는 데는 35분씩 7번인 245분이 걸립니다.</li><li>245분 = 4시간 5분입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"2\"><p>길이가 12.15 cm인 양초에 불을 붙이고 45분 뒤에 양초의 길이를 재었더니 10.8 cm가 되었습니다. 이 양초 하나가 모두 타는 데 몇 시간 몇 분이 걸릴까요?</p><p>※ 조건 보충: 양초는 처음부터 끝까지 같은 빠르기로 탑니다.</p></div>",
          "answer": "6시간 45분",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-4\" data-pool-index=\"2\"><ol><li>45분 동안 탄 길이는 12.15 − 10.8 = 1.35 (cm)입니다.</li><li>1.35를 9번 더하면 12.15이므로, 양초가 모두 타는 데는 45분씩 9번인 405분이 걸립니다.</li><li>405분 = 6시간 45분입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t1-3": {
      "easy": [
        {
          "prompt": "다음 소수 세 자리 수는 작은 수부터 차례로 쓴 것입니다. 0부터 9까지의 숫자 중 A, B에 알맞은 숫자의 합을 구하세요.<div class=\"sequence\">47.3A8, 47.30B</div>",
          "answer": "9",
          "solution": "앞의 수와 뒤의 수를 높은 자리부터 차례로 비교하면 A=0, B=9입니다. 따라서 합은 0+9=9입니다."
        },
        {
          "prompt": "다음 소수 세 자리 수는 작은 수부터 차례로 쓴 것입니다. 0부터 9까지의 숫자 중 A, B, C에 알맞은 숫자의 합을 구하세요.<div class=\"sequence\">48.3A8, 48.30B, 4C.172</div>",
          "answer": "18",
          "solution": "앞의 수와 뒤의 수를 높은 자리부터 차례로 비교하면 A=0, B=9, C=9입니다. 따라서 합은 0+9+9=18입니다."
        },
        {
          "prompt": "다음 소수 세 자리 수는 작은 수부터 차례로 쓴 것입니다. 0부터 9까지의 숫자 중 A, B, C, D에 알맞은 숫자의 합을 구하세요.<div class=\"sequence\">28.5A8, 28.50B, 2C.074, 2D.081</div>",
          "answer": "27",
          "solution": "앞의 수와 뒤의 수를 높은 자리부터 차례로 비교하면 A=0, B=9, C=9, D=9입니다. 따라서 합은 0+9+9+9=27입니다."
        }
      ],
      "hard": [
        {
          "prompt": "다음 소수 세 자리 수는 작은 수부터 차례로 쓴 것입니다. 0부터 9까지의 숫자 중 A, B, C, D, E, F에 알맞은 숫자의 합을 구하세요.<div class=\"sequence\">68.2A8, 68.20B, 6C.073, 6D.0E1, 6F.091</div>",
          "answer": "44",
          "solution": "앞의 수와 뒤의 수를 높은 자리부터 차례로 비교하면 A=0, B=9, C=9, D=9, E=8, F=9입니다. 따라서 합은 0+9+9+9+8+9=44입니다."
        },
        {
          "prompt": "다음 소수 세 자리 수는 작은 수부터 차례로 쓴 것입니다. 0부터 9까지의 숫자 중 A, B, C, D, E, F에 알맞은 숫자의 합을 구하세요.<div class=\"sequence\">38.4A8, 38.40B, 3C.053, 3D.0E1, 3F.071</div>",
          "answer": "42",
          "solution": "앞의 수와 뒤의 수를 높은 자리부터 차례로 비교하면 A=0, B=9, C=9, D=9, E=6, F=9입니다. 따라서 합은 0+9+9+9+6+9=42입니다."
        },
        {
          "prompt": "다음 소수 세 자리 수는 작은 수부터 차례로 쓴 것입니다. 0부터 9까지의 숫자 중 A, B, C, D, E, F에 알맞은 숫자의 합을 구하세요.<div class=\"sequence\">78.6A8, 78.60B, 7C.033, 7D.0E1, 7F.051</div>",
          "answer": "40",
          "solution": "앞의 수와 뒤의 수를 높은 자리부터 차례로 비교하면 A=0, B=9, C=9, D=9, E=4, F=9입니다. 따라서 합은 0+9+9+9+4+9=40입니다."
        }
      ]
    },
    "4-2-u3-t1-8": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"0\"><p>다음 □ 안에 알맞은 수를 써넣으세요.</p><p>(1) 3 kg 400 g = □ kg<br>(2) 5 km 600 m = □ km<br>(3) 2시간 30분 = □시간</p></div>",
          "answer": "(1) 3.4 (2) 5.6 (3) 2.5",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"0\"><ol><li>(1) 1 g = 0.001 kg이므로 400 g = 0.4 kg입니다. 따라서 3 kg 400 g = 3 + 0.4 = 3.4 (kg)입니다.</li><li>(2) 1 m = 0.001 km이므로 600 m = 0.6 km입니다. 따라서 5 km 600 m = 5 + 0.6 = 5.6 (km)입니다.</li><li>(3) 1시간 = 60분을 똑같이 2로 나눈 하나는 30분이고, 1을 똑같이 2로 나눈 하나는 0.5이므로 30분 = 0.5시간입니다.</li><li>2시간 30분 = 2 + 0.5 = 2.5 (시간)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"1\"><p>다음 □ 안에 알맞은 수를 써넣으세요.</p><p>(1) 6 kg 250 g = □ kg<br>(2) 2 km 900 m = □ km<br>(3) 1시간 15분 = □시간</p></div>",
          "answer": "(1) 6.25 (2) 2.9 (3) 1.25",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"1\"><ol><li>(1) 1 g = 0.001 kg이므로 250 g = 0.25 kg입니다. 따라서 6 kg 250 g = 6 + 0.25 = 6.25 (kg)입니다.</li><li>(2) 1 m = 0.001 km이므로 900 m = 0.9 km입니다. 따라서 2 km 900 m = 2 + 0.9 = 2.9 (km)입니다.</li><li>(3) 1시간 = 60분을 똑같이 4로 나눈 하나는 15분이고, 1을 똑같이 4로 나눈 하나는 0.25이므로 15분 = 0.25시간입니다.</li><li>1시간 15분 = 1 + 0.25 = 1.25 (시간)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"2\"><p>다음 □ 안에 알맞은 수를 써넣으세요.</p><p>(1) 9 kg 750 g = □ kg<br>(2) 4 km 800 m = □ km<br>(3) 6시간 45분 = □시간</p></div>",
          "answer": "(1) 9.75 (2) 4.8 (3) 6.75",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"2\"><ol><li>(1) 1 g = 0.001 kg이므로 750 g = 0.75 kg입니다. 따라서 9 kg 750 g = 9 + 0.75 = 9.75 (kg)입니다.</li><li>(2) 1 m = 0.001 km이므로 800 m = 0.8 km입니다. 따라서 4 km 800 m = 4 + 0.8 = 4.8 (km)입니다.</li><li>(3) 1시간 = 60분을 똑같이 4로 나눈 하나는 15분이고, 1을 똑같이 4로 나눈 하나는 0.25이므로 15분 = 0.25시간입니다.</li><li>45분은 15분을 3번 더한 시간이므로 0.75시간이고, 6시간 45분 = 6 + 0.75 = 6.75 (시간)입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"0\"><p>다음 □ 안에 알맞은 수를 써넣으세요.</p><p>(1) 12 kg 45 g = □ kg<br>(2) 8 km 6 m = □ km<br>(3) 4시간 51분 = □시간</p></div>",
          "answer": "(1) 12.045 (2) 8.006 (3) 4.85",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"0\"><ol><li>(1) 1 g = 0.001 kg이므로 45 g = 0.045 kg입니다. 따라서 12 kg 45 g = 12 + 0.045 = 12.045 (kg)입니다.</li><li>(2) 1 m = 0.001 km이므로 6 m = 0.006 km입니다. 따라서 8 km 6 m = 8 + 0.006 = 8.006 (km)입니다.</li><li>(3) 1시간 = 60분을 똑같이 20으로 나눈 하나는 3분이고, 1을 똑같이 20으로 나눈 하나는 0.05이므로 3분 = 0.05시간입니다.</li><li>51분은 3분을 17번 더한 시간이므로 0.85시간이고, 4시간 51분 = 4 + 0.85 = 4.85 (시간)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"1\"><p>다음 □ 안에 알맞은 수를 써넣으세요.</p><p>(1) 7 kg 305 g = □ kg<br>(2) 16 km 70 m = □ km<br>(3) 3시간 9분 = □시간</p></div>",
          "answer": "(1) 7.305 (2) 16.07 (3) 3.15",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"1\"><ol><li>(1) 1 g = 0.001 kg이므로 305 g = 0.305 kg입니다. 따라서 7 kg 305 g = 7 + 0.305 = 7.305 (kg)입니다.</li><li>(2) 1 m = 0.001 km이므로 70 m = 0.07 km입니다. 따라서 16 km 70 m = 16 + 0.07 = 16.07 (km)입니다.</li><li>(3) 1시간 = 60분을 똑같이 20으로 나눈 하나는 3분이고, 1을 똑같이 20으로 나눈 하나는 0.05이므로 3분 = 0.05시간입니다.</li><li>9분은 3분을 3번 더한 시간이므로 0.15시간이고, 3시간 9분 = 3 + 0.15 = 3.15 (시간)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"2\"><p>다음 □ 안에 알맞은 수를 써넣으세요.</p><p>(1) 31 kg 70 g = □ kg<br>(2) 5 km 3 m = □ km<br>(3) 2시간 27분 = □시간</p></div>",
          "answer": "(1) 31.07 (2) 5.003 (3) 2.45",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-1\" data-pool-index=\"2\"><ol><li>(1) 1 g = 0.001 kg이므로 70 g = 0.07 kg입니다. 따라서 31 kg 70 g = 31 + 0.07 = 31.07 (kg)입니다.</li><li>(2) 1 m = 0.001 km이므로 3 m = 0.003 km입니다. 따라서 5 km 3 m = 5 + 0.003 = 5.003 (km)입니다.</li><li>(3) 1시간 = 60분을 똑같이 20으로 나눈 하나는 3분이고, 1을 똑같이 20으로 나눈 하나는 0.05이므로 3분 = 0.05시간입니다.</li><li>27분은 3분을 9번 더한 시간이므로 0.45시간이고, 2시간 27분 = 2 + 0.45 = 2.45 (시간)입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t1-9": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"0\"><p>두 수 4.2와 4.5를 수직선에 나타내고, 두 수 사이를 10등분하였습니다. 두 수 사이에서 가장 작은 소수와 가장 큰 소수를 구하세요.</p><p>※ 조건 보충: 10등분한 눈금이 나타내는 소수 중에서 찾습니다. 4.2와 4.5는 넣지 않습니다.</p></div>",
          "answer": "4.23, 4.47",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"0\"><ol><li>두 수의 차는 4.5 − 4.2 = 0.3이고, 이것은 0.001이 300개인 수입니다.</li><li>10등분하면 한 칸의 크기는 0.001이 300÷10=30개인 수, 곧 0.03입니다.</li><li>가장 작은 소수는 4.2보다 한 칸 큰 4.2 + 0.03 = 4.23입니다.</li><li>가장 큰 소수는 4.5보다 한 칸 작은 4.5 − 0.03 = 4.47입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"1\"><p>두 수 6.1과 6.6을 수직선에 나타내고, 두 수 사이를 10등분하였습니다. 두 수 사이에서 가장 작은 소수와 가장 큰 소수를 구하세요.</p><p>※ 조건 보충: 10등분한 눈금이 나타내는 소수 중에서 찾습니다. 6.1과 6.6은 넣지 않습니다.</p></div>",
          "answer": "6.15, 6.55",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"1\"><ol><li>두 수의 차는 6.6 − 6.1 = 0.5이고, 이것은 0.001이 500개인 수입니다.</li><li>10등분하면 한 칸의 크기는 0.001이 500÷10=50개인 수, 곧 0.05입니다.</li><li>가장 작은 소수는 6.1보다 한 칸 큰 6.1 + 0.05 = 6.15입니다.</li><li>가장 큰 소수는 6.6보다 한 칸 작은 6.6 − 0.05 = 6.55입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"2\"><p>두 수 8.4와 8.8을 수직선에 나타내고, 두 수 사이를 10등분하였습니다. 두 수 사이에서 가장 작은 소수와 가장 큰 소수를 구하세요.</p><p>※ 조건 보충: 10등분한 눈금이 나타내는 소수 중에서 찾습니다. 8.4와 8.8은 넣지 않습니다.</p></div>",
          "answer": "8.44, 8.76",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"2\"><ol><li>두 수의 차는 8.8 − 8.4 = 0.4이고, 이것은 0.001이 400개인 수입니다.</li><li>10등분하면 한 칸의 크기는 0.001이 400÷10=40개인 수, 곧 0.04입니다.</li><li>가장 작은 소수는 8.4보다 한 칸 큰 8.4 + 0.04 = 8.44입니다.</li><li>가장 큰 소수는 8.8보다 한 칸 작은 8.8 − 0.04 = 8.76입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"0\"><p>두 수 5.25와 5.55를 수직선에 나타내고, 두 수 사이를 100등분하였습니다. 두 수 사이에서 가장 작은 소수와 가장 큰 소수를 구하세요.</p><p>※ 조건 보충: 100등분한 눈금이 나타내는 소수 중에서 찾습니다. 5.25와 5.55는 넣지 않습니다.</p></div>",
          "answer": "5.253, 5.547",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"0\"><ol><li>두 수의 차는 5.55 − 5.25 = 0.3이고, 이것은 0.001이 300개인 수입니다.</li><li>100등분하면 한 칸의 크기는 0.001이 300÷100=3개인 수, 곧 0.003입니다.</li><li>가장 작은 소수는 5.25보다 한 칸 큰 5.25 + 0.003 = 5.253입니다.</li><li>가장 큰 소수는 5.55보다 한 칸 작은 5.55 − 0.003 = 5.547입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"1\"><p>두 수 12.4와 12.9를 수직선에 나타내고, 두 수 사이를 250등분하였습니다. 두 수 사이에서 가장 작은 소수와 가장 큰 소수를 구하세요.</p><p>※ 조건 보충: 250등분한 눈금이 나타내는 소수 중에서 찾습니다. 12.4와 12.9는 넣지 않습니다.</p></div>",
          "answer": "12.402, 12.898",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"1\"><ol><li>두 수의 차는 12.9 − 12.4 = 0.5이고, 이것은 0.001이 500개인 수입니다.</li><li>250등분하면 한 칸의 크기는 0.001이 500÷250=2개인 수, 곧 0.002입니다.</li><li>가장 작은 소수는 12.4보다 한 칸 큰 12.4 + 0.002 = 12.402입니다.</li><li>가장 큰 소수는 12.9보다 한 칸 작은 12.9 − 0.002 = 12.898입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"2\"><p>두 수 3.5와 5를 수직선에 나타내고, 두 수 사이를 500등분하였습니다. 두 수 사이에서 가장 작은 소수와 가장 큰 소수를 구하세요.</p><p>※ 조건 보충: 500등분한 눈금이 나타내는 소수 중에서 찾습니다. 3.5와 5는 넣지 않습니다.</p></div>",
          "answer": "3.503, 4.997",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-1-example-2\" data-pool-index=\"2\"><ol><li>두 수의 차는 5 − 3.5 = 1.5이고, 이것은 0.001이 1500개인 수입니다.</li><li>500등분하면 한 칸의 크기는 0.001이 1500÷500=3개인 수, 곧 0.003입니다.</li><li>가장 작은 소수는 3.5보다 한 칸 큰 3.5 + 0.003 = 3.503입니다.</li><li>가장 큰 소수는 5보다 한 칸 작은 5 − 0.003 = 4.997입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t2-10": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"0\"><p>민성, 태준, 민아, 혜주 네 명이 직선으로 된 길 위에 같은 방향을 보고 서 있습니다. 네 명 사이의 거리를 조사한 것이 다음과 같을 때, 태준이와 민아 사이의 거리는 몇 km인가요?</p><ul><li>태준이는 민성이보다 0.74 km 앞에 있습니다.</li><li>민아는 혜주보다 0.52 km 앞에 있습니다.</li><li>혜주는 민성이보다 0.31 km 뒤에 있습니다.</li></ul></div>",
          "answer": "0.53 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"0\"><ol><li>혜주는 민성이보다 0.31 km 뒤에 있고, 민아는 혜주보다 0.52 km 앞에 있으므로 민아는 민성이보다 0.52 − 0.31 = 0.21 (km) 앞에 있습니다.</li><li>태준이는 민성이보다 0.74 km 앞에 있으므로 태준이와 민아 사이의 거리는 0.74 − 0.21 = 0.53 (km)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"1\"><p>민성, 태준, 민아, 혜주 네 명이 직선으로 된 길 위에 같은 방향을 보고 서 있습니다. 네 명 사이의 거리를 조사한 것이 다음과 같을 때, 태준이와 민아 사이의 거리는 몇 km인가요?</p><ul><li>태준이는 민성이보다 0.65 km 앞에 있습니다.</li><li>민아는 혜주보다 0.48 km 앞에 있습니다.</li><li>혜주는 민성이보다 0.27 km 뒤에 있습니다.</li></ul></div>",
          "answer": "0.44 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"1\"><ol><li>혜주는 민성이보다 0.27 km 뒤에 있고, 민아는 혜주보다 0.48 km 앞에 있으므로 민아는 민성이보다 0.48 − 0.27 = 0.21 (km) 앞에 있습니다.</li><li>태준이는 민성이보다 0.65 km 앞에 있으므로 태준이와 민아 사이의 거리는 0.65 − 0.21 = 0.44 (km)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"2\"><p>민성, 태준, 민아, 혜주 네 명이 직선으로 된 길 위에 같은 방향을 보고 서 있습니다. 네 명 사이의 거리를 조사한 것이 다음과 같을 때, 태준이와 민아 사이의 거리는 몇 km인가요?</p><ul><li>태준이는 민성이보다 0.9 km 앞에 있습니다.</li><li>민아는 혜주보다 0.57 km 앞에 있습니다.</li><li>혜주는 민성이보다 0.24 km 뒤에 있습니다.</li></ul></div>",
          "answer": "0.57 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"2\"><ol><li>혜주는 민성이보다 0.24 km 뒤에 있고, 민아는 혜주보다 0.57 km 앞에 있으므로 민아는 민성이보다 0.57 − 0.24 = 0.33 (km) 앞에 있습니다.</li><li>태준이는 민성이보다 0.9 km 앞에 있으므로 태준이와 민아 사이의 거리는 0.9 − 0.33 = 0.57 (km)입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"0\"><p>민성, 태준, 민아, 혜주 네 명이 직선으로 된 길 위에 같은 방향을 보고 서 있습니다. 네 명 사이의 거리를 조사한 것이 다음과 같을 때, 태준이와 민아 사이의 거리는 몇 km인가요?</p><ul><li>태준이는 민성이보다 1.246 km 앞에 있습니다.</li><li>민아는 혜주보다 408 m 앞에 있습니다.</li><li>혜주는 민성이보다 0.65 km 뒤에 있습니다.</li></ul></div>",
          "answer": "1.488 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"0\"><ol><li>1 m = 0.001 km이므로 408 m = 0.408 km입니다.</li><li>혜주는 민성이보다 0.65 km 뒤에 있고, 민아는 혜주보다 0.408 km 앞에 있으므로 민아는 민성이보다 0.65 − 0.408 = 0.242 (km) 뒤에 있습니다.</li><li>태준이는 민성이보다 1.246 km 앞에 있고 민아는 민성이보다 뒤에 있으므로 태준이와 민아 사이의 거리는 1.246 + 0.242 = 1.488 (km)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"1\"><p>민성, 태준, 민아, 혜주 네 명이 직선으로 된 길 위에 같은 방향을 보고 서 있습니다. 네 명 사이의 거리를 조사한 것이 다음과 같을 때, 태준이와 민아 사이의 거리는 몇 km인가요?</p><ul><li>태준이는 민성이보다 0.915 km 앞에 있습니다.</li><li>민아는 혜주보다 0.783 km 앞에 있습니다.</li><li>혜주는 민성이보다 428 m 뒤에 있습니다.</li></ul></div>",
          "answer": "0.56 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"1\"><ol><li>1 m = 0.001 km이므로 428 m = 0.428 km입니다.</li><li>혜주는 민성이보다 0.428 km 뒤에 있고, 민아는 혜주보다 0.783 km 앞에 있으므로 민아는 민성이보다 0.783 − 0.428 = 0.355 (km) 앞에 있습니다.</li><li>태준이는 민성이보다 0.915 km 앞에 있으므로 태준이와 민아 사이의 거리는 0.915 − 0.355 = 0.56 (km)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"2\"><p>민성, 태준, 민아, 혜주 네 명이 직선으로 된 길 위에 같은 방향을 보고 서 있습니다. 네 명 사이의 거리를 조사한 것이 다음과 같을 때, 태준이와 민아 사이의 거리는 몇 km인가요?</p><ul><li>태준이는 민성이보다 0.874 km 앞에 있습니다.</li><li>민아는 혜주보다 255 m 앞에 있습니다.</li><li>혜주는 민성이보다 0.4 km 뒤에 있습니다.</li></ul></div>",
          "answer": "1.019 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-3\" data-pool-index=\"2\"><ol><li>1 m = 0.001 km이므로 255 m = 0.255 km입니다.</li><li>혜주는 민성이보다 0.4 km 뒤에 있고, 민아는 혜주보다 0.255 km 앞에 있으므로 민아는 민성이보다 0.4 − 0.255 = 0.145 (km) 뒤에 있습니다.</li><li>태준이는 민성이보다 0.874 km 앞에 있고 민아는 민성이보다 뒤에 있으므로 태준이와 민아 사이의 거리는 0.874 + 0.145 = 1.019 (km)입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t2-11": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"0\"><p>다음과 같은 규칙에 따라 소수를 5개 늘어놓았습니다. 늘어놓은 소수 5개의 합을 구하세요.</p><p style=\"text-align:center\">0.3&emsp;0.6&emsp;0.9&emsp;1.2&emsp;…</p></div>",
          "answer": "4.5",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"0\"><ol><li>0.3부터 0.3씩 커지는 규칙이므로 늘어놓은 수는 0.3, 0.6, 0.9, 1.2, 1.5입니다.</li><li>첫째와 다섯째, 둘째와 넷째 수를 짝 지으면 각 짝의 합은 모두 1.8이고, 가운데 셋째 수 0.9가 남습니다.</li><li>1.8을 2번 더하면 3.6이므로 5개의 합은 3.6 + 0.9 = 4.5입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"1\"><p>다음과 같은 규칙에 따라 소수를 5개 늘어놓았습니다. 늘어놓은 소수 5개의 합을 구하세요.</p><p style=\"text-align:center\">0.15&emsp;0.3&emsp;0.45&emsp;0.6&emsp;…</p></div>",
          "answer": "2.25",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"1\"><ol><li>0.15부터 0.15씩 커지는 규칙이므로 늘어놓은 수는 0.15, 0.3, 0.45, 0.6, 0.75입니다.</li><li>첫째와 다섯째, 둘째와 넷째 수를 짝 지으면 각 짝의 합은 모두 0.9이고, 가운데 셋째 수 0.45가 남습니다.</li><li>0.9를 2번 더하면 1.8이므로 5개의 합은 1.8 + 0.45 = 2.25입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"2\"><p>다음과 같은 규칙에 따라 소수를 5개 늘어놓았습니다. 늘어놓은 소수 5개의 합을 구하세요.</p><p style=\"text-align:center\">1.4&emsp;2.8&emsp;4.2&emsp;5.6&emsp;…</p></div>",
          "answer": "21",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"2\"><ol><li>1.4부터 1.4씩 커지는 규칙이므로 늘어놓은 수는 1.4, 2.8, 4.2, 5.6, 7입니다.</li><li>첫째와 다섯째, 둘째와 넷째 수를 짝 지으면 각 짝의 합은 모두 8.4이고, 가운데 셋째 수 4.2가 남습니다.</li><li>8.4를 2번 더하면 16.8이므로 5개의 합은 16.8 + 4.2 = 21입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"0\"><p>다음과 같은 규칙에 따라 소수를 11개 늘어놓았습니다. 늘어놓은 소수 11개의 합을 구하세요.</p><p style=\"text-align:center\">0.37&emsp;0.74&emsp;1.11&emsp;1.48&emsp;…</p></div>",
          "answer": "24.42",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"0\"><ol><li>0.37부터 0.37씩 커지는 규칙이므로 늘어놓은 수는 0.37, 0.74, 1.11, 1.48, 1.85, 2.22, 2.59, 2.96, 3.33, 3.7, 4.07입니다.</li><li>첫째와 열한째, 둘째와 열째, 셋째와 아홉째, 넷째와 여덟째, 다섯째와 일곱째 수를 짝 지으면 각 짝의 합은 모두 4.44이고, 가운데 여섯째 수 2.22가 남습니다.</li><li>4.44를 5번 더하면 22.2이므로 11개의 합은 22.2 + 2.22 = 24.42입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"1\"><p>다음과 같은 규칙에 따라 소수를 13개 늘어놓았습니다. 늘어놓은 소수 13개의 합을 구하세요.</p><p style=\"text-align:center\">0.125&emsp;0.25&emsp;0.375&emsp;0.5&emsp;…</p></div>",
          "answer": "11.375",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"1\"><ol><li>0.125부터 0.125씩 커지는 규칙이므로 늘어놓은 수는 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1, 1.125, 1.25, 1.375, 1.5, 1.625입니다.</li><li>첫째와 열셋째, 둘째와 열두째, 셋째와 열한째, 넷째와 열째, 다섯째와 아홉째, 여섯째와 여덟째 수를 짝 지으면 각 짝의 합은 모두 1.75이고, 가운데 일곱째 수 0.875가 남습니다.</li><li>1.75를 6번 더하면 10.5이므로 13개의 합은 10.5 + 0.875 = 11.375입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"2\"><p>다음과 같은 규칙에 따라 소수를 11개 늘어놓았습니다. 늘어놓은 소수 11개의 합을 구하세요.</p><p style=\"text-align:center\">2.45&emsp;4.9&emsp;7.35&emsp;9.8&emsp;…</p></div>",
          "answer": "161.7",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-4\" data-pool-index=\"2\"><ol><li>2.45부터 2.45씩 커지는 규칙이므로 늘어놓은 수는 2.45, 4.9, 7.35, 9.8, 12.25, 14.7, 17.15, 19.6, 22.05, 24.5, 26.95입니다.</li><li>첫째와 열한째, 둘째와 열째, 셋째와 아홉째, 넷째와 여덟째, 다섯째와 일곱째 수를 짝 지으면 각 짝의 합은 모두 29.4이고, 가운데 여섯째 수 14.7이 남습니다.</li><li>29.4를 5번 더하면 147이므로 11개의 합은 147 + 14.7 = 161.7입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t2-2": {
      "easy": [
        {
          "prompt": "다음 계산 결과를 큰 수부터 차례로 기호를 쓰세요.<div class=\"sequence\">㉠ 8.45 - 3.26<br>㉡ 2.74 + 2.68<br>㉢ 6.90 - 1.35</div><span hidden data-decimal42-kind=\"calculation-order\" data-decimal42-values=\"%5B%5B845%2C-326%5D%2C%5B274%2C268%5D%2C%5B690%2C-135%5D%5D\" data-decimal42-expected=\"%E3%89%A2%2C%20%E3%89%A1%2C%20%E3%89%A0\"></span>",
          "answer": "㉢, ㉡, ㉠",
          "solution": "각 식을 소수점끼리 맞추어 계산하면 ㉠ 5.19, ㉡ 5.42, ㉢ 5.55이므로 큰 수부터 차례로 쓰면 ㉢, ㉡, ㉠입니다."
        },
        {
          "prompt": "다음 계산 결과를 큰 수부터 차례로 기호를 쓰세요.<div class=\"sequence\">㉠ 3.46 + 4.28<br>㉡ 9.12 - 1.60<br>㉢ 5.85 + 2.07</div><span hidden data-decimal42-kind=\"calculation-order\" data-decimal42-values=\"%5B%5B346%2C428%5D%2C%5B912%2C-160%5D%2C%5B585%2C207%5D%5D\" data-decimal42-expected=\"%E3%89%A2%2C%20%E3%89%A0%2C%20%E3%89%A1\"></span>",
          "answer": "㉢, ㉠, ㉡",
          "solution": "각 식을 소수점끼리 맞추어 계산하면 ㉠ 7.74, ㉡ 7.52, ㉢ 7.92이므로 큰 수부터 차례로 쓰면 ㉢, ㉠, ㉡입니다."
        },
        {
          "prompt": "다음 계산 결과를 큰 수부터 차례로 기호를 쓰세요.<div class=\"sequence\">㉠ 4.37 + 1.65<br>㉡ 9.50 - 3.28<br>㉢ 7.81 - 1.93</div><span hidden data-decimal42-kind=\"calculation-order\" data-decimal42-values=\"%5B%5B437%2C165%5D%2C%5B950%2C-328%5D%2C%5B781%2C-193%5D%5D\" data-decimal42-expected=\"%E3%89%A1%2C%20%E3%89%A0%2C%20%E3%89%A2\"></span>",
          "answer": "㉡, ㉠, ㉢",
          "solution": "각 식을 소수점끼리 맞추어 계산하면 ㉠ 6.02, ㉡ 6.22, ㉢ 5.88이므로 큰 수부터 차례로 쓰면 ㉡, ㉠, ㉢입니다."
        }
      ],
      "hard": [
        {
          "prompt": "다음 계산 결과를 큰 수부터 차례로 기호를 쓰세요.<div class=\"sequence\">㉠ 7.46 - 2.89 + 3.15<br>㉡ 4.38 + 3.76 - 1.92<br>㉢ 9.05 - 4.37 + 2.48<br>㉣ 2.64 + 5.78 - 0.95</div><span hidden data-decimal42-kind=\"calculation-order\" data-decimal42-values=\"%5B%5B746%2C-289%2C315%5D%2C%5B438%2C376%2C-192%5D%2C%5B905%2C-437%2C248%5D%2C%5B264%2C578%2C-95%5D%5D\" data-decimal42-expected=\"%E3%89%A0%2C%20%E3%89%A3%2C%20%E3%89%A2%2C%20%E3%89%A1\"></span>",
          "answer": "㉠, ㉣, ㉢, ㉡",
          "solution": "각 식을 소수점끼리 맞추어 계산하면 ㉠ 7.72, ㉡ 6.22, ㉢ 7.16, ㉣ 7.47이므로 큰 수부터 차례로 쓰면 ㉠, ㉣, ㉢, ㉡입니다."
        },
        {
          "prompt": "다음 계산 결과를 큰 수부터 차례로 기호를 쓰세요.<div class=\"sequence\">㉠ 6.12 + 2.85 - 3.74<br>㉡ 8.53 - 1.96 - 2.47<br>㉢ 3.75 - 1.18 + 4.02<br>㉣ 5.40 + 1.63 - 0.85</div><span hidden data-decimal42-kind=\"calculation-order\" data-decimal42-values=\"%5B%5B612%2C285%2C-374%5D%2C%5B853%2C-196%2C-247%5D%2C%5B375%2C-118%2C402%5D%2C%5B540%2C163%2C-85%5D%5D\" data-decimal42-expected=\"%E3%89%A2%2C%20%E3%89%A3%2C%20%E3%89%A0%2C%20%E3%89%A1\"></span>",
          "answer": "㉢, ㉣, ㉠, ㉡",
          "solution": "각 식을 소수점끼리 맞추어 계산하면 ㉠ 5.23, ㉡ 4.10, ㉢ 6.59, ㉣ 6.18이므로 큰 수부터 차례로 쓰면 ㉢, ㉣, ㉠, ㉡입니다."
        },
        {
          "prompt": "다음 계산 결과를 큰 수부터 차례로 기호를 쓰세요.<div class=\"sequence\">㉠ 9.20 - 3.68 + 1.54<br>㉡ 2.87 + 4.36 - 2.05<br>㉢ 7.48 - 3.17 - 0.96<br>㉣ 1.03 + 6.12 - 0.48<br>㉤ 5.64 - 1.39 + 2.21</div><span hidden data-decimal42-kind=\"calculation-order\" data-decimal42-values=\"%5B%5B920%2C-368%2C154%5D%2C%5B287%2C436%2C-205%5D%2C%5B748%2C-317%2C-96%5D%2C%5B103%2C612%2C-48%5D%2C%5B564%2C-139%2C221%5D%5D\" data-decimal42-expected=\"%E3%89%A0%2C%20%E3%89%A3%2C%20%E3%89%A4%2C%20%E3%89%A1%2C%20%E3%89%A2\"></span>",
          "answer": "㉠, ㉣, ㉤, ㉡, ㉢",
          "solution": "각 식을 소수점끼리 맞추어 계산하면 ㉠ 7.06, ㉡ 5.18, ㉢ 3.35, ㉣ 6.67, ㉤ 6.46이므로 큰 수부터 차례로 쓰면 ㉠, ㉣, ㉤, ㉡, ㉢입니다."
        }
      ]
    },
    "4-2-u3-t2-3": {
      "easy": [
        {
          "prompt": "두 소수에 대하여 가 △ 나 = 가 - 나 + 가로 약속합니다. 다음을 계산하세요.<div class=\"equation\">4.85 △ 1.37</div>",
          "answer": "8.33",
          "solution": "약속대로 계산하면 4.85△1.37=4.85-1.37+4.85=8.33입니다."
        },
        {
          "prompt": "두 소수에 대하여 가 △ 나 = 가 - 나 + 가로 약속합니다. 다음을 계산하세요.<div class=\"equation\">7.26 △ 3.48</div>",
          "answer": "11.04",
          "solution": "약속대로 계산하면 7.26△3.48=7.26-3.48+7.26=11.04입니다."
        },
        {
          "prompt": "두 소수에 대하여 가 △ 나 = 가 - 나 + 가로 약속합니다. 다음을 계산하세요.<div class=\"equation\">3.64 △ 1.25</div>",
          "answer": "6.03",
          "solution": "약속대로 계산하면 3.64△1.25=3.64-1.25+3.64=6.03입니다."
        }
      ],
      "hard": [
        {
          "prompt": "두 소수에 대하여 가 △ 나 = 가 - 나 + 가로 약속합니다. 다음을 계산하세요.<div class=\"equation\">((2.35 △ 0.84) △ 1.26) △ 2.07</div>",
          "answer": "10.85",
          "solution": "먼저 2.35△0.84=2.35-0.84+2.35=3.86입니다. 다음으로 3.86△1.26=3.86-1.26+3.86=6.46입니다. 마지막으로 6.46△2.07=6.46-2.07+6.46=10.85입니다."
        },
        {
          "prompt": "두 소수에 대하여 가 △ 나 = 가 - 나 + 가로 약속합니다. 다음을 계산하세요.<div class=\"equation\">(3.18 △ 1.42) △ (2.75 △ 0.96)</div>",
          "answer": "5.34",
          "solution": "먼저 3.18△1.42=3.18-1.42+3.18=4.94입니다. 그리고 2.75△0.96=2.75-0.96+2.75=4.54입니다. 마지막으로 4.94△4.54=4.94-4.54+4.94=5.34입니다."
        },
        {
          "prompt": "두 소수에 대하여 가 △ 나 = 가 - 나 + 가로 약속합니다. 다음을 계산하세요.<div class=\"equation\">4.25 △ (1.87 △ (3.64 △ 1.48))</div>",
          "answer": "10.56",
          "solution": "가장 안쪽부터 먼저 3.64△1.48=3.64-1.48+3.64=5.80입니다. 다음으로 1.87△5.80=1.87-5.80+1.87=-2.06입니다. 마지막으로 4.25△-2.06=4.25--2.06+4.25=10.56입니다."
        }
      ]
    },
    "4-2-u3-t2-4": {
      "easy": [
        {
          "prompt": "직선 위에서 현주는 기준점보다 1.45m 앞, 상민은 2.30m 앞에 있습니다. 윤영은 상민보다 0.70m 뒤에 있습니다. 현주와 상민 사이의 거리와 윤영과 현주 사이 거리의 차를 구하세요.<span hidden data-decimal42-kind=\"four-person-distance\" data-decimal42-values=\"%5B145%2C230%2C160%5D\" data-decimal42-expected=\"0.70\"></span>",
          "answer": "0.70",
          "solution": "현주-상민은 0.85m, 윤영-현주는 0.15m이므로 차는 0.70m입니다."
        },
        {
          "prompt": "직선 위에서 현주는 기준점보다 2.15m 앞, 상민은 2.95m 앞에 있습니다. 윤영은 상민보다 1.15m 뒤에 있습니다. 현주와 상민 사이의 거리와 윤영과 현주 사이 거리의 차를 구하세요.<span hidden data-decimal42-kind=\"four-person-distance\" data-decimal42-values=\"%5B215%2C295%2C180%5D\" data-decimal42-expected=\"0.45\"></span>",
          "answer": "0.45",
          "solution": "현주-상민은 0.80m, 윤영-현주는 0.35m이므로 차는 0.45m입니다."
        },
        {
          "prompt": "직선 위에서 현주는 기준점보다 1.80m 앞, 상민은 2.65m 앞에 있습니다. 윤영은 상민보다 1.20m 뒤에 있습니다. 현주와 상민 사이의 거리와 윤영과 현주 사이 거리의 차를 구하세요.<span hidden data-decimal42-kind=\"four-person-distance\" data-decimal42-values=\"%5B180%2C265%2C145%5D\" data-decimal42-expected=\"0.50\"></span>",
          "answer": "0.50",
          "solution": "현주-상민은 0.85m, 윤영-현주는 0.35m이므로 차는 0.50m입니다."
        }
      ],
      "hard": [
        {
          "prompt": "직선 위에서 현주는 기준점보다 2.68m 앞, 상민은 3.21m 앞에 있습니다. 윤영은 상민보다 1.33m 뒤에 있고, 다영이는 윤영보다 0.64m 앞에 있습니다. 현주와 상민 사이의 거리와 다영이와 현주 사이 거리의 차를 구하세요.",
          "answer": "0.37",
          "solution": "윤영은 기준점보다 3.21-1.33=1.88m 앞, 다영이는 기준점보다 1.88+0.64=2.52m 앞에 있습니다. 현주-상민은 0.53m, 다영-현주는 0.16m이므로 차는 0.37m입니다."
        },
        {
          "prompt": "직선 위에서 현주는 기준점보다 3.46m 앞, 상민은 4.12m 앞에 있습니다. 윤영은 상민보다 2.05m 뒤에 있고, 다영이는 윤영보다 0.95m 앞에 있습니다. 현주와 상민 사이의 거리와 다영이와 현주 사이 거리의 차를 구하세요.",
          "answer": "0.22",
          "solution": "윤영은 기준점보다 4.12-2.05=2.07m 앞, 다영이는 기준점보다 2.07+0.95=3.02m 앞에 있습니다. 현주-상민은 0.66m, 다영-현주는 0.44m이므로 차는 0.22m입니다."
        },
        {
          "prompt": "직선 위에서 현주는 기준점보다 2.95m 앞, 상민은 4.30m 앞에 있습니다. 윤영은 상민보다 3.15m 뒤에 있고, 다영이는 윤영보다 0.75m 뒤에 있습니다. 현주와 상민 사이의 거리와 다영이와 현주 사이 거리의 차를 구하세요.",
          "answer": "1.20",
          "solution": "윤영은 기준점보다 4.30-3.15=1.15m 앞, 다영이는 기준점보다 1.15-0.75=0.40m 앞에 있습니다. 현주-상민은 1.35m, 다영-현주는 2.55m이므로 차는 1.20m입니다."
        }
      ]
    },
    "4-2-u3-t2-6": {
      "easy": [
        {
          "prompt": "세 원 각각에 들어 있는 네 소수의 합은 모두 3.6입니다. 위쪽 원의 □에 알맞은 소수를 구하세요.<svg class=\"geometry-diagram decimal42-venn\" viewBox=\"0 0 260 190\" aria-label=\"세 원이 겹친 영역의 소수\"><circle cx=\"130\" cy=\"69\" r=\"58\"/><circle cx=\"87\" cy=\"120\" r=\"58\"/><circle cx=\"173\" cy=\"120\" r=\"58\"/><text x=\"126\" y=\"39\">□</text><text x=\"70\" y=\"139\">1.6</text><text x=\"183\" y=\"139\">1.8</text><text x=\"94\" y=\"79\">0.8</text><text x=\"159\" y=\"79\">0.6</text><text x=\"128\" y=\"151\">0.7</text><text x=\"126\" y=\"108\">0.5</text></svg>",
          "answer": "1.7",
          "solution": "위쪽 원에서 알려진 세 수의 합을 전체 합에서 빼면 □=3.6-0.8-0.6-0.5=1.7입니다."
        },
        {
          "prompt": "세 원 각각에 들어 있는 네 소수의 합은 모두 4.2입니다. 위쪽 원의 □에 알맞은 소수를 구하세요.<svg class=\"geometry-diagram decimal42-venn\" viewBox=\"0 0 260 190\" aria-label=\"세 원이 겹친 영역의 소수\"><circle cx=\"130\" cy=\"69\" r=\"58\"/><circle cx=\"87\" cy=\"120\" r=\"58\"/><circle cx=\"173\" cy=\"120\" r=\"58\"/><text x=\"126\" y=\"39\">□</text><text x=\"70\" y=\"139\">1.7</text><text x=\"183\" y=\"139\">1.9</text><text x=\"94\" y=\"79\">1.1</text><text x=\"159\" y=\"79\">0.9</text><text x=\"128\" y=\"151\">0.8</text><text x=\"126\" y=\"108\">0.6</text></svg>",
          "answer": "1.6",
          "solution": "위쪽 원에서 알려진 세 수의 합을 전체 합에서 빼면 □=4.2-1.1-0.9-0.6=1.6입니다."
        },
        {
          "prompt": "세 원 각각에 들어 있는 네 소수의 합은 모두 3.9입니다. 위쪽 원의 □에 알맞은 소수를 구하세요.<svg class=\"geometry-diagram decimal42-venn\" viewBox=\"0 0 260 190\" aria-label=\"세 원이 겹친 영역의 소수\"><circle cx=\"130\" cy=\"69\" r=\"58\"/><circle cx=\"87\" cy=\"120\" r=\"58\"/><circle cx=\"173\" cy=\"120\" r=\"58\"/><text x=\"126\" y=\"39\">□</text><text x=\"70\" y=\"139\">2.0</text><text x=\"183\" y=\"139\">1.3</text><text x=\"94\" y=\"79\">0.6</text><text x=\"159\" y=\"79\">1.3</text><text x=\"128\" y=\"151\">0.8</text><text x=\"126\" y=\"108\">0.5</text></svg>",
          "answer": "1.5",
          "solution": "위쪽 원에서 알려진 세 수의 합을 전체 합에서 빼면 □=3.9-0.6-1.3-0.5=1.5입니다."
        }
      ],
      "hard": [
        {
          "prompt": "세 원 각각에 들어 있는 네 소수의 합은 모두 5.27입니다. 위쪽 원의 □에 알맞은 소수를 구하세요.<svg class=\"geometry-diagram decimal42-venn\" viewBox=\"0 0 260 190\" aria-label=\"세 원이 겹친 영역의 소수\"><circle cx=\"130\" cy=\"69\" r=\"58\"/><circle cx=\"87\" cy=\"120\" r=\"58\"/><circle cx=\"173\" cy=\"120\" r=\"58\"/><text x=\"126\" y=\"39\">□</text><text x=\"70\" y=\"139\">2.02</text><text x=\"183\" y=\"139\">2.40</text><text x=\"94\" y=\"79\">1.36</text><text x=\"159\" y=\"79\">0.98</text><text x=\"128\" y=\"151\">0.84</text><text x=\"126\" y=\"108\">△</text></svg>",
          "answer": "1.88",
          "solution": "왼쪽 원에서 알려진 세 수의 합을 전체 합에서 빼면 △=5.27-2.02-1.36-0.84=1.05입니다. 위쪽 원에서 □=5.27-1.36-0.98-1.05=1.88입니다."
        },
        {
          "prompt": "세 원 각각에 들어 있는 네 소수의 합은 모두 4.86입니다. 위쪽 원의 □에 알맞은 소수를 구하세요.<svg class=\"geometry-diagram decimal42-venn\" viewBox=\"0 0 260 190\" aria-label=\"세 원이 겹친 영역의 소수\"><circle cx=\"130\" cy=\"69\" r=\"58\"/><circle cx=\"87\" cy=\"120\" r=\"58\"/><circle cx=\"173\" cy=\"120\" r=\"58\"/><text x=\"126\" y=\"39\">□</text><text x=\"70\" y=\"139\">1.96</text><text x=\"183\" y=\"139\">1.62</text><text x=\"94\" y=\"79\">0.93</text><text x=\"159\" y=\"79\">1.27</text><text x=\"128\" y=\"151\">1.15</text><text x=\"126\" y=\"108\">△</text></svg>",
          "answer": "1.84",
          "solution": "왼쪽 원에서 알려진 세 수의 합을 전체 합에서 빼면 △=4.86-1.96-0.93-1.15=0.82입니다. 위쪽 원에서 □=4.86-0.93-1.27-0.82=1.84입니다."
        },
        {
          "prompt": "세 원 각각에 들어 있는 네 소수의 합은 모두 6.04입니다. 위쪽 원의 □에 알맞은 소수를 구하세요.<svg class=\"geometry-diagram decimal42-venn\" viewBox=\"0 0 260 190\" aria-label=\"세 원이 겹친 영역의 소수\"><circle cx=\"130\" cy=\"69\" r=\"58\"/><circle cx=\"87\" cy=\"120\" r=\"58\"/><circle cx=\"173\" cy=\"120\" r=\"58\"/><text x=\"126\" y=\"39\">□</text><text x=\"70\" y=\"139\">2.33</text><text x=\"183\" y=\"139\">2.56</text><text x=\"94\" y=\"79\">1.42</text><text x=\"159\" y=\"79\">1.19</text><text x=\"128\" y=\"151\">1.33</text><text x=\"126\" y=\"108\">△</text></svg>",
          "answer": "2.47",
          "solution": "왼쪽 원에서 알려진 세 수의 합을 전체 합에서 빼면 △=6.04-2.33-1.42-1.33=0.96입니다. 위쪽 원에서 □=6.04-1.42-1.19-0.96=2.47입니다."
        }
      ]
    },
    "4-2-u3-t2-7": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"0\"><p>경희는 50 m를 6.8초에 달리고, 영진이는 25 m를 3.7초에 달립니다. 두 사람이 각각 이와 같은 빠르기로 100 m 달리기 시합을 한다면, 경희는 영진이보다 몇 초 더 빨리 도착할까요?</p></div>",
          "answer": "1.2초",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"0\"><ol><li>100 m는 50 m의 2배이므로 경희가 100 m를 달리는 데 걸리는 시간은 6.8 + 6.8 = 13.6 (초)입니다.</li><li>100 m는 25 m의 4배이므로 영진이가 100 m를 달리는 데 걸리는 시간은 3.7 + 3.7 + 3.7 + 3.7 = 14.8 (초)입니다.</li><li>따라서 경희는 영진이보다 14.8 − 13.6 = 1.2 (초) 더 빨리 도착합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"1\"><p>경희는 100 m를 15.7초에 달리고, 영진이는 50 m를 8.4초에 달립니다. 두 사람이 각각 이와 같은 빠르기로 100 m 달리기 시합을 한다면, 경희는 영진이보다 몇 초 더 빨리 도착할까요?</p></div>",
          "answer": "1.1초",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"1\"><ol><li>100 m는 100 m와 같으므로 경희가 100 m를 달리는 데 걸리는 시간은 15.7초입니다.</li><li>100 m는 50 m의 2배이므로 영진이가 100 m를 달리는 데 걸리는 시간은 8.4 + 8.4 = 16.8 (초)입니다.</li><li>따라서 경희는 영진이보다 16.8 − 15.7 = 1.1 (초) 더 빨리 도착합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"2\"><p>경희는 20 m를 3.4초에 달리고, 영진이는 10 m를 1.9초에 달립니다. 두 사람이 각각 이와 같은 빠르기로 40 m 달리기 시합을 한다면, 경희는 영진이보다 몇 초 더 빨리 도착할까요?</p></div>",
          "answer": "0.8초",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"2\"><ol><li>40 m는 20 m의 2배이므로 경희가 40 m를 달리는 데 걸리는 시간은 3.4 + 3.4 = 6.8 (초)입니다.</li><li>40 m는 10 m의 4배이므로 영진이가 40 m를 달리는 데 걸리는 시간은 1.9 + 1.9 + 1.9 + 1.9 = 7.6 (초)입니다.</li><li>따라서 경희는 영진이보다 7.6 − 6.8 = 0.8 (초) 더 빨리 도착합니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"0\"><p>경희는 60 m를 9.45초에 달리고, 영진이는 50 m를 8.2초에 달립니다. 두 사람이 각각 이와 같은 빠르기로 300 m 달리기 시합을 한다면, 경희는 영진이보다 몇 초 더 빨리 도착할까요?</p></div>",
          "answer": "1.95초",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"0\"><ol><li>300 m는 60 m의 5배이므로 경희가 300 m를 달리는 데 걸리는 시간은 9.45 + 9.45 + 9.45 + 9.45 + 9.45 = 47.25 (초)입니다.</li><li>300 m는 50 m의 6배이므로 영진이가 300 m를 달리는 데 걸리는 시간은 8.2 + 8.2 + 8.2 + 8.2 + 8.2 + 8.2 = 49.2 (초)입니다.</li><li>따라서 경희는 영진이보다 49.2 − 47.25 = 1.95 (초) 더 빨리 도착합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"1\"><p>경희는 40 m를 6.35초에 달리고, 영진이는 50 m를 8.15초에 달립니다. 두 사람이 각각 이와 같은 빠르기로 200 m 달리기 시합을 한다면, 경희는 영진이보다 몇 초 더 빨리 도착할까요?</p></div>",
          "answer": "0.85초",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"1\"><ol><li>200 m는 40 m의 5배이므로 경희가 200 m를 달리는 데 걸리는 시간은 6.35 + 6.35 + 6.35 + 6.35 + 6.35 = 31.75 (초)입니다.</li><li>200 m는 50 m의 4배이므로 영진이가 200 m를 달리는 데 걸리는 시간은 8.15 + 8.15 + 8.15 + 8.15 = 32.6 (초)입니다.</li><li>따라서 경희는 영진이보다 32.6 − 31.75 = 0.85 (초) 더 빨리 도착합니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"2\"><p>경희는 30 m를 4.95초에 달리고, 영진이는 60 m를 10.1초에 달립니다. 두 사람이 각각 이와 같은 빠르기로 180 m 달리기 시합을 한다면, 경희는 영진이보다 몇 초 더 빨리 도착할까요?</p></div>",
          "answer": "0.6초",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-exploration\" data-pool-index=\"2\"><ol><li>180 m는 30 m의 6배이므로 경희가 180 m를 달리는 데 걸리는 시간은 4.95 + 4.95 + 4.95 + 4.95 + 4.95 + 4.95 = 29.7 (초)입니다.</li><li>180 m는 60 m의 3배이므로 영진이가 180 m를 달리는 데 걸리는 시간은 10.1 + 10.1 + 10.1 = 30.3 (초)입니다.</li><li>따라서 경희는 영진이보다 30.3 − 29.7 = 0.6 (초) 더 빨리 도착합니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t2-8": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"0\"><p>㉠보다 크고 ㉡보다 작은 소수 한 자리 수는 모두 몇 개인가요?</p><p style=\"text-align:center\">㉠ = 5 − 2.37&emsp;&emsp;㉡ = 1.85 + 1.4</p></div>",
          "answer": "6개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"0\"><ol><li>㉠ = 5 − 2.37 = 2.63입니다.</li><li>㉡ = 1.85 + 1.4 = 3.25입니다.</li><li>2.63보다 크고 3.25보다 작은 소수 한 자리 수는 2.7, 2.8, 2.9, 3.0, 3.1, 3.2입니다.</li><li>따라서 모두 6개입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"1\"><p>㉠보다 크고 ㉡보다 작은 소수 한 자리 수는 모두 몇 개인가요?</p><p style=\"text-align:center\">㉠ = 7 − 3.58&emsp;&emsp;㉡ = 2.46 + 1.35</p></div>",
          "answer": "4개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"1\"><ol><li>㉠ = 7 − 3.58 = 3.42입니다.</li><li>㉡ = 2.46 + 1.35 = 3.81입니다.</li><li>3.42보다 크고 3.81보다 작은 소수 한 자리 수는 3.5, 3.6, 3.7, 3.8입니다.</li><li>따라서 모두 4개입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"2\"><p>㉠보다 크고 ㉡보다 작은 소수 한 자리 수는 모두 몇 개인가요?</p><p style=\"text-align:center\">㉠ = 9 − 4.65&emsp;&emsp;㉡ = 2.94 + 1.88</p></div>",
          "answer": "5개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"2\"><ol><li>㉠ = 9 − 4.65 = 4.35입니다.</li><li>㉡ = 2.94 + 1.88 = 4.82입니다.</li><li>4.35보다 크고 4.82보다 작은 소수 한 자리 수는 4.4, 4.5, 4.6, 4.7, 4.8입니다.</li><li>따라서 모두 5개입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"0\"><p>㉠보다 크고 ㉡보다 작은 소수 한 자리 수는 모두 몇 개인가요?</p><p style=\"text-align:center\">㉠ = 12 − 7.45 + 2.386&emsp;&emsp;㉡ = 3.6 + 9.254 − 4.87</p></div>",
          "answer": "10개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"0\"><ol><li>㉠ = 12 − 7.45 + 2.386 = 4.55 + 2.386 = 6.936입니다.</li><li>㉡ = 3.6 + 9.254 − 4.87 = 12.854 − 4.87 = 7.984입니다.</li><li>6.936보다 크고 7.984보다 작은 소수 한 자리 수는 7.0부터 7.9까지 0.1씩 커지는 수입니다. 7.0은 0.1이 70개, 7.9는 0.1이 79개인 수이므로 79 − 70 + 1 = 10(개)입니다.</li><li>따라서 모두 10개입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"1\"><p>㉠보다 크고 ㉡보다 작은 소수 한 자리 수는 모두 몇 개인가요?</p><p style=\"text-align:center\">㉠ = 15 − 8.72 + 3.405&emsp;&emsp;㉡ = 4.8 + 10.136 − 3.59</p></div>",
          "answer": "17개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"1\"><ol><li>㉠ = 15 − 8.72 + 3.405 = 6.28 + 3.405 = 9.685입니다.</li><li>㉡ = 4.8 + 10.136 − 3.59 = 14.936 − 3.59 = 11.346입니다.</li><li>9.685보다 크고 11.346보다 작은 소수 한 자리 수는 9.7부터 11.3까지 0.1씩 커지는 수입니다. 9.7은 0.1이 97개, 11.3은 0.1이 113개인 수이므로 113 − 97 + 1 = 17(개)입니다.</li><li>따라서 모두 17개입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"2\"><p>㉠보다 크고 ㉡보다 작은 소수 한 자리 수는 모두 몇 개인가요?</p><p style=\"text-align:center\">㉠ = 20 − 12.35 + 1.42&emsp;&emsp;㉡ = 3.7 + 8.64 − 2.84</p></div>",
          "answer": "4개",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-1\" data-pool-index=\"2\"><ol><li>㉠ = 20 − 12.35 + 1.42 = 7.65 + 1.42 = 9.07입니다.</li><li>㉡ = 3.7 + 8.64 − 2.84 = 12.34 − 2.84 = 9.5입니다.</li><li>9.07보다 크고 9.5보다 작은 소수 한 자리 수는 9.1, 9.2, 9.3, 9.4입니다.</li><li>따라서 모두 4개입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t2-9": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"0\"><p>종이에 물감이 묻어 계산식의 일부가 보이지 않습니다. 보이지 않는 부분(■)에 들어갈 수 있는 가장 작은 소수 두 자리 수를 구하세요.</p><p style=\"text-align:center\">8.75 &gt; 12.4 − ■</p></div>",
          "answer": "3.66",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"0\"><ol><li>8.75 &gt; 12.4 − ■입니다.</li><li>12.4 − ■ = 8.75가 되는 ■는 12.4 − 8.75 = 3.65입니다. ■가 3.65보다 커야 12.4 − ■가 8.75보다 작아집니다.</li><li>3.65보다 큰 소수 두 자리 수 중에서 가장 작은 수는 3.65 + 0.01 = 3.66입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"1\"><p>종이에 물감이 묻어 계산식의 일부가 보이지 않습니다. 보이지 않는 부분(■)에 들어갈 수 있는 가장 작은 소수 두 자리 수를 구하세요.</p><p style=\"text-align:center\">6.2 &gt; 10.05 − ■</p></div>",
          "answer": "3.86",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"1\"><ol><li>6.2 &gt; 10.05 − ■입니다.</li><li>10.05 − ■ = 6.2가 되는 ■는 10.05 − 6.2 = 3.85입니다. ■가 3.85보다 커야 10.05 − ■가 6.2보다 작아집니다.</li><li>3.85보다 큰 소수 두 자리 수 중에서 가장 작은 수는 3.85 + 0.01 = 3.86입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"2\"><p>종이에 물감이 묻어 계산식의 일부가 보이지 않습니다. 보이지 않는 부분(■)에 들어갈 수 있는 가장 작은 소수 두 자리 수를 구하세요.</p><p style=\"text-align:center\">14.3 &gt; 20.27 − ■</p></div>",
          "answer": "5.98",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"2\"><ol><li>14.3 &gt; 20.27 − ■입니다.</li><li>20.27 − ■ = 14.3이 되는 ■는 20.27 − 14.3 = 5.97입니다. ■가 5.97보다 커야 20.27 − ■가 14.3보다 작아집니다.</li><li>5.97보다 큰 소수 두 자리 수 중에서 가장 작은 수는 5.97 + 0.01 = 5.98입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"0\"><p>종이에 물감이 묻어 계산식의 일부가 보이지 않습니다. 보이지 않는 부분(■)에 들어갈 수 있는 가장 작은 소수 두 자리 수를 구하세요.</p><p style=\"text-align:center\">12.46 + 7.8 − 5.39 &gt; 21.5 − ■</p></div>",
          "answer": "6.64",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"0\"><ol><li>왼쪽을 계산하면 12.46 + 7.8 − 5.39 = 20.26 − 5.39 = 14.87이므로 14.87 &gt; 21.5 − ■입니다.</li><li>21.5 − ■ = 14.87이 되는 ■는 21.5 − 14.87 = 6.63입니다. ■가 6.63보다 커야 21.5 − ■가 14.87보다 작아집니다.</li><li>6.63보다 큰 소수 두 자리 수 중에서 가장 작은 수는 6.63 + 0.01 = 6.64입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"1\"><p>종이에 물감이 묻어 계산식의 일부가 보이지 않습니다. 보이지 않는 부분(■)에 들어갈 수 있는 가장 작은 소수 세 자리 수를 구하세요.</p><p style=\"text-align:center\">2.764 + 5.38 &gt; 11.2 − ■</p></div>",
          "answer": "3.057",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"1\"><ol><li>왼쪽을 계산하면 2.764 + 5.38 = 8.144이므로 8.144 &gt; 11.2 − ■입니다.</li><li>11.2 − ■ = 8.144가 되는 ■는 11.2 − 8.144 = 3.056입니다. ■가 3.056보다 커야 11.2 − ■가 8.144보다 작아집니다.</li><li>3.056보다 큰 소수 세 자리 수 중에서 가장 작은 수는 3.056 + 0.001 = 3.057입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"2\"><p>종이에 물감이 묻어 계산식의 일부가 보이지 않습니다. 보이지 않는 부분(■)에 들어갈 수 있는 가장 작은 소수 두 자리 수를 구하세요.</p><p style=\"text-align:center\">■ − 4.37 &gt; 2.8 + 1.45</p></div>",
          "answer": "8.63",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-2-example-2\" data-pool-index=\"2\"><ol><li>오른쪽을 계산하면 2.8 + 1.45 = 4.25이므로 ■ − 4.37 &gt; 4.25입니다.</li><li>■ − 4.37 = 4.25가 되는 ■는 4.25 + 4.37 = 8.62입니다. ■가 8.62보다 커야 ■ − 4.37이 4.25보다 커집니다.</li><li>8.62보다 큰 소수 두 자리 수 중에서 가장 작은 수는 8.62 + 0.01 = 8.63입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t3-10": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"0\"><p>다음은 한 직선 위에 있는 ㉮, ㉯, ㉰, ㉱, ㉲ 사이의 거리를 나타낸 표입니다. ㉱에서 ㉲까지의 거리는 몇 km인가요? (단, ㉮에서 ㉱까지의 거리는 2.03 km입니다.)</p><svg viewBox=\"0 0 302 184\" role=\"img\" aria-label=\"다섯 지점 사이의 거리표\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:320px\"><rect x=\"6\" y=\"6\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"26\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉮</text><rect x=\"6\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"64\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"56\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉯</text><rect x=\"6\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">1.46</text><rect x=\"64\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"151\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉰</text><rect x=\"6\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">2.03</text><rect x=\"64\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"180\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"209\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉱</text><rect x=\"6\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"64\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"151\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">1.07</text><rect x=\"180\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"238\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"267\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉲</text><text x=\"296\" y=\"176\" text-anchor=\"end\" style=\"font-size:13px;fill:#222\">(단위: km)</text></svg><p>※ 조건 보충: 다섯 지점은 직선 위에 ㉮, ㉯, ㉰, ㉱, ㉲의 순서로 놓여 있습니다.</p></div>",
          "answer": "0.5 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"0\"><ol><li>㉮에서 ㉰까지의 거리가 1.46 km이고 ㉮에서 ㉱까지의 거리가 2.03 km이므로 ㉰에서 ㉱까지의 거리는 2.03 − 1.46 = 0.57 (km)입니다.</li><li>표에서 ㉰에서 ㉲까지의 거리는 1.07 km이므로 ㉱에서 ㉲까지의 거리는 1.07 − 0.57 = 0.5 (km)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"1\"><p>다음은 한 직선 위에 있는 ㉮, ㉯, ㉰, ㉱, ㉲ 사이의 거리를 나타낸 표입니다. ㉱에서 ㉲까지의 거리는 몇 km인가요? (단, ㉮에서 ㉱까지의 거리는 2.15 km입니다.)</p><svg viewBox=\"0 0 302 184\" role=\"img\" aria-label=\"다섯 지점 사이의 거리표\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:320px\"><rect x=\"6\" y=\"6\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"26\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉮</text><rect x=\"6\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"64\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"56\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉯</text><rect x=\"6\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">1.38</text><rect x=\"64\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"151\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉰</text><rect x=\"6\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">2.15</text><rect x=\"64\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"180\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"209\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉱</text><rect x=\"6\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"64\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"151\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">1.29</text><rect x=\"180\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"238\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"267\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉲</text><text x=\"296\" y=\"176\" text-anchor=\"end\" style=\"font-size:13px;fill:#222\">(단위: km)</text></svg><p>※ 조건 보충: 다섯 지점은 직선 위에 ㉮, ㉯, ㉰, ㉱, ㉲의 순서로 놓여 있습니다.</p></div>",
          "answer": "0.52 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"1\"><ol><li>㉮에서 ㉰까지의 거리가 1.38 km이고 ㉮에서 ㉱까지의 거리가 2.15 km이므로 ㉰에서 ㉱까지의 거리는 2.15 − 1.38 = 0.77 (km)입니다.</li><li>표에서 ㉰에서 ㉲까지의 거리는 1.29 km이므로 ㉱에서 ㉲까지의 거리는 1.29 − 0.77 = 0.52 (km)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"2\"><p>다음은 한 직선 위에 있는 ㉮, ㉯, ㉰, ㉱, ㉲ 사이의 거리를 나타낸 표입니다. ㉱에서 ㉲까지의 거리는 몇 km인가요? (단, ㉮에서 ㉱까지의 거리는 2.34 km입니다.)</p><svg viewBox=\"0 0 302 184\" role=\"img\" aria-label=\"다섯 지점 사이의 거리표\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:320px\"><rect x=\"6\" y=\"6\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"26\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉮</text><rect x=\"6\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"64\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"56\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉯</text><rect x=\"6\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">1.52</text><rect x=\"64\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"151\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉰</text><rect x=\"6\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">2.34</text><rect x=\"64\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"180\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"209\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉱</text><rect x=\"6\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"64\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"151\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">1.45</text><rect x=\"180\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"238\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"267\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉲</text><text x=\"296\" y=\"176\" text-anchor=\"end\" style=\"font-size:13px;fill:#222\">(단위: km)</text></svg><p>※ 조건 보충: 다섯 지점은 직선 위에 ㉮, ㉯, ㉰, ㉱, ㉲의 순서로 놓여 있습니다.</p></div>",
          "answer": "0.63 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"2\"><ol><li>㉮에서 ㉰까지의 거리가 1.52 km이고 ㉮에서 ㉱까지의 거리가 2.34 km이므로 ㉰에서 ㉱까지의 거리는 2.34 − 1.52 = 0.82 (km)입니다.</li><li>표에서 ㉰에서 ㉲까지의 거리는 1.45 km이므로 ㉱에서 ㉲까지의 거리는 1.45 − 0.82 = 0.63 (km)입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"0\"><p>다음은 한 직선 위에 있는 ㉮, ㉯, ㉰, ㉱, ㉲ 사이의 거리를 나타낸 표입니다. ㉱에서 ㉲까지의 거리는 몇 km인가요? (단, ★은 ㉮에서 ㉰까지의 거리로 ★ = 0.85 + 0.74이고, ㉮에서 ㉱까지의 거리는 2.03 km입니다.)</p><svg viewBox=\"0 0 302 184\" role=\"img\" aria-label=\"다섯 지점 사이의 거리표\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:320px\"><rect x=\"6\" y=\"6\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"26\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉮</text><rect x=\"6\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"56\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">0.85</text><rect x=\"64\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"56\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉯</text><rect x=\"6\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">★</text><rect x=\"64\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">0.74</text><rect x=\"122\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"151\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉰</text><rect x=\"6\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">2.03</text><rect x=\"64\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"180\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"209\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉱</text><rect x=\"6\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"64\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">1.52</text><rect x=\"122\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"180\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"238\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"267\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉲</text><text x=\"296\" y=\"176\" text-anchor=\"end\" style=\"font-size:13px;fill:#222\">(단위: km)</text></svg><p>※ 조건 보충: 다섯 지점은 직선 위에 ㉮, ㉯, ㉰, ㉱, ㉲의 순서로 놓여 있습니다.</p></div>",
          "answer": "0.34 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"0\"><ol><li>★ = 0.85 + 0.74 = 1.59이므로 ㉮에서 ㉰까지의 거리는 1.59 km입니다.</li><li>㉮에서 ㉱까지의 거리가 2.03 km이므로 ㉰에서 ㉱까지의 거리는 2.03 − 1.59 = 0.44 (km)입니다.</li><li>㉯에서 ㉰까지의 거리가 0.74 km이므로 ㉯에서 ㉱까지의 거리는 0.74 + 0.44 = 1.18 (km)입니다.</li><li>표에서 ㉯에서 ㉲까지의 거리는 1.52 km이므로 ㉱에서 ㉲까지의 거리는 1.52 − 1.18 = 0.34 (km)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"1\"><p>다음은 한 직선 위에 있는 ㉮, ㉯, ㉰, ㉱, ㉲ 사이의 거리를 나타낸 표입니다. ㉱에서 ㉲까지의 거리는 몇 km인가요? (단, ★은 ㉮에서 ㉰까지의 거리로 ★ = 0.92 + 0.68이고, ㉮에서 ㉱까지의 거리는 2.11 km입니다.)</p><svg viewBox=\"0 0 302 184\" role=\"img\" aria-label=\"다섯 지점 사이의 거리표\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:320px\"><rect x=\"6\" y=\"6\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"26\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉮</text><rect x=\"6\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"56\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">0.92</text><rect x=\"64\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"56\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉯</text><rect x=\"6\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">★</text><rect x=\"64\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">0.68</text><rect x=\"122\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"151\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉰</text><rect x=\"6\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">2.11</text><rect x=\"64\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"180\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"209\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉱</text><rect x=\"6\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"64\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">1.64</text><rect x=\"122\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"180\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"238\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"267\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉲</text><text x=\"296\" y=\"176\" text-anchor=\"end\" style=\"font-size:13px;fill:#222\">(단위: km)</text></svg><p>※ 조건 보충: 다섯 지점은 직선 위에 ㉮, ㉯, ㉰, ㉱, ㉲의 순서로 놓여 있습니다.</p></div>",
          "answer": "0.45 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"1\"><ol><li>★ = 0.92 + 0.68 = 1.6이므로 ㉮에서 ㉰까지의 거리는 1.6 km입니다.</li><li>㉮에서 ㉱까지의 거리가 2.11 km이므로 ㉰에서 ㉱까지의 거리는 2.11 − 1.6 = 0.51 (km)입니다.</li><li>㉯에서 ㉰까지의 거리가 0.68 km이므로 ㉯에서 ㉱까지의 거리는 0.68 + 0.51 = 1.19 (km)입니다.</li><li>표에서 ㉯에서 ㉲까지의 거리는 1.64 km이므로 ㉱에서 ㉲까지의 거리는 1.64 − 1.19 = 0.45 (km)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"2\"><p>다음은 한 직선 위에 있는 ㉮, ㉯, ㉰, ㉱, ㉲ 사이의 거리를 나타낸 표입니다. ㉱에서 ㉲까지의 거리는 몇 km인가요? (단, ★은 ㉮에서 ㉰까지의 거리로 ★ = 0.76 + 0.89이고, ㉮에서 ㉱까지의 거리는 2.24 km입니다.)</p><svg viewBox=\"0 0 302 184\" role=\"img\" aria-label=\"다섯 지점 사이의 거리표\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:320px\"><rect x=\"6\" y=\"6\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"26\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉮</text><rect x=\"6\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"56\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">0.76</text><rect x=\"64\" y=\"36\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"56\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉯</text><rect x=\"6\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">★</text><rect x=\"64\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">0.89</text><rect x=\"122\" y=\"66\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"151\" y=\"86\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉰</text><rect x=\"6\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"35\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">2.24</text><rect x=\"64\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"122\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"180\" y=\"96\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"209\" y=\"116\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉱</text><rect x=\"6\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"64\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"93\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">1.71</text><rect x=\"122\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"180\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#fff;stroke:#222;stroke-width:1.2px\"/><rect x=\"238\" y=\"126\" width=\"58\" height=\"30\" style=\"fill:#d9d6cf;stroke:#222;stroke-width:1.2px\"/><text x=\"267\" y=\"146\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">㉲</text><text x=\"296\" y=\"176\" text-anchor=\"end\" style=\"font-size:13px;fill:#222\">(단위: km)</text></svg><p>※ 조건 보충: 다섯 지점은 직선 위에 ㉮, ㉯, ㉰, ㉱, ㉲의 순서로 놓여 있습니다.</p></div>",
          "answer": "0.23 km",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-3\" data-pool-index=\"2\"><ol><li>★ = 0.76 + 0.89 = 1.65이므로 ㉮에서 ㉰까지의 거리는 1.65 km입니다.</li><li>㉮에서 ㉱까지의 거리가 2.24 km이므로 ㉰에서 ㉱까지의 거리는 2.24 − 1.65 = 0.59 (km)입니다.</li><li>㉯에서 ㉰까지의 거리가 0.89 km이므로 ㉯에서 ㉱까지의 거리는 0.89 + 0.59 = 1.48 (km)입니다.</li><li>표에서 ㉯에서 ㉲까지의 거리는 1.71 km이므로 ㉱에서 ㉲까지의 거리는 1.71 − 1.48 = 0.23 (km)입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t3-11": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"0\"><p>길이가 서로 다른 막대 ㉮, ㉯, ㉰가 있습니다. ㉮ 막대와 ㉯ 막대의 길이의 합은 1.8 m이고, ㉯ 막대가 ㉮ 막대보다 0.6 m 더 깁니다. ㉰ 막대는 ㉯ 막대보다 0.5 m 더 깁니다. ㉰ 막대와 가장 짧은 막대의 길이의 차를 구하세요.</p></div>",
          "answer": "1.1 m",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"0\"><ol><li>㉮와 ㉯의 합이 1.8 m, 차가 0.6 m이므로 긴 쪽은 (1.8 + 0.6)의 반인 1.2 m, 짧은 쪽은 1.8 − 1.2 = 0.6 (m)입니다.</li><li>㉯ 막대가 ㉮ 막대보다 더 길어서 ㉯ = 1.2 m, ㉮ = 0.6 m입니다.</li><li>㉰는 ㉯보다 0.5 m 더 길어서 ㉰ = 1.2 + 0.5 = 1.7 (m)이고, 가장 짧은 막대는 ㉮입니다.</li><li>㉰와 ㉮의 길이의 차는 1.7 − 0.6 = 1.1 (m)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"1\"><p>길이가 서로 다른 막대 ㉮, ㉯, ㉰가 있습니다. ㉮ 막대와 ㉯ 막대의 길이의 합은 2 m이고, ㉯ 막대가 ㉮ 막대보다 0.8 m 더 깁니다. ㉰ 막대는 ㉯ 막대보다 0.9 m 더 깁니다. ㉰ 막대와 가장 짧은 막대의 길이의 차를 구하세요.</p></div>",
          "answer": "1.7 m",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"1\"><ol><li>㉮와 ㉯의 합이 2 m, 차가 0.8 m이므로 긴 쪽은 (2 + 0.8)의 반인 1.4 m, 짧은 쪽은 2 − 1.4 = 0.6 (m)입니다.</li><li>㉯ 막대가 ㉮ 막대보다 더 길어서 ㉯ = 1.4 m, ㉮ = 0.6 m입니다.</li><li>㉰는 ㉯보다 0.9 m 더 길어서 ㉰ = 1.4 + 0.9 = 2.3 (m)이고, 가장 짧은 막대는 ㉮입니다.</li><li>㉰와 ㉮의 길이의 차는 2.3 − 0.6 = 1.7 (m)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"2\"><p>길이가 서로 다른 막대 ㉮, ㉯, ㉰가 있습니다. ㉮ 막대와 ㉯ 막대의 길이의 합은 1.6 m이고, ㉯ 막대가 ㉮ 막대보다 0.4 m 더 깁니다. ㉰ 막대는 ㉯ 막대보다 0.8 m 더 깁니다. ㉰ 막대와 가장 짧은 막대의 길이의 차를 구하세요.</p></div>",
          "answer": "1.2 m",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"2\"><ol><li>㉮와 ㉯의 합이 1.6 m, 차가 0.4 m이므로 긴 쪽은 (1.6 + 0.4)의 반인 1 m, 짧은 쪽은 1.6 − 1 = 0.6 (m)입니다.</li><li>㉯ 막대가 ㉮ 막대보다 더 길어서 ㉯ = 1 m, ㉮ = 0.6 m입니다.</li><li>㉰는 ㉯보다 0.8 m 더 길어서 ㉰ = 1 + 0.8 = 1.8 (m)이고, 가장 짧은 막대는 ㉮입니다.</li><li>㉰와 ㉮의 길이의 차는 1.8 − 0.6 = 1.2 (m)입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"0\"><p>길이가 서로 다른 막대 ㉮, ㉯, ㉰가 있습니다. ㉮ 막대와 ㉯ 막대의 길이의 합은 2.93 m이고, ㉯ 막대와 ㉰ 막대의 길이의 차는 0.64 m이며, ㉯ 막대와 ㉮ 막대의 길이의 차는 1.37 m입니다. ㉰ 막대의 길이가 가장 길다고 할 때, ㉰ 막대와 가장 짧은 막대의 길이의 차를 구하세요.</p></div>",
          "answer": "2.01 m",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"0\"><ol><li>㉮와 ㉯의 합이 2.93 m, 차가 1.37 m이므로 긴 쪽은 (2.93 + 1.37)의 반인 2.15 m, 짧은 쪽은 2.93 − 2.15 = 0.78 (m)입니다.</li><li>㉰가 가장 길기 때문에 ㉰는 ㉯보다 0.64 m 깁니다.</li><li>㉯가 0.78 m이면 ㉰는 0.78 + 0.64 = 1.42 (m)가 되어 ㉮(2.15 m)보다 짧으므로 맞지 않습니다.</li><li>따라서 ㉯ = 2.15 m, ㉮ = 0.78 m, ㉰ = 2.15 + 0.64 = 2.79 (m)이고, 가장 짧은 막대는 ㉮입니다.</li><li>㉰와 ㉮의 길이의 차는 2.79 − 0.78 = 2.01 (m)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"1\"><p>길이가 서로 다른 막대 ㉮, ㉯, ㉰가 있습니다. ㉮ 막대와 ㉯ 막대의 길이의 합은 2.47 m이고, ㉮ 막대와 ㉰ 막대의 길이의 차는 0.95 m이며, ㉮ 막대와 ㉯ 막대의 길이의 차는 1.21 m입니다. ㉰ 막대의 길이가 가장 길다고 할 때, ㉰ 막대와 가장 짧은 막대의 길이의 차를 구하세요.</p></div>",
          "answer": "2.16 m",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"1\"><ol><li>㉮와 ㉯의 합이 2.47 m, 차가 1.21 m이므로 긴 쪽은 (2.47 + 1.21)의 반인 1.84 m, 짧은 쪽은 2.47 − 1.84 = 0.63 (m)입니다.</li><li>㉰가 가장 길기 때문에 ㉰는 ㉮보다 0.95 m 깁니다.</li><li>㉮가 0.63 m이면 ㉰는 0.63 + 0.95 = 1.58 (m)가 되어 ㉯(1.84 m)보다 짧으므로 맞지 않습니다.</li><li>따라서 ㉮ = 1.84 m, ㉯ = 0.63 m, ㉰ = 1.84 + 0.95 = 2.79 (m)이고, 가장 짧은 막대는 ㉯입니다.</li><li>㉰와 ㉯의 길이의 차는 2.79 − 0.63 = 2.16 (m)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"2\"><p>길이가 서로 다른 막대 ㉮, ㉯, ㉰가 있습니다. ㉮ 막대와 ㉯ 막대의 길이의 합은 2.13 m이고, ㉯ 막대와 ㉰ 막대의 길이의 차는 0.82 m이며, ㉯ 막대와 ㉮ 막대의 길이의 차는 1.23 m입니다. ㉰ 막대의 길이가 가장 길다고 할 때, ㉰ 막대와 가장 짧은 막대의 길이의 차를 구하세요.</p></div>",
          "answer": "2.05 m",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-4\" data-pool-index=\"2\"><ol><li>㉮와 ㉯의 합이 2.13 m, 차가 1.23 m이므로 긴 쪽은 (2.13 + 1.23)의 반인 1.68 m, 짧은 쪽은 2.13 − 1.68 = 0.45 (m)입니다.</li><li>㉰가 가장 길기 때문에 ㉰는 ㉯보다 0.82 m 깁니다.</li><li>㉯가 0.45 m이면 ㉰는 0.45 + 0.82 = 1.27 (m)가 되어 ㉮(1.68 m)보다 짧으므로 맞지 않습니다.</li><li>따라서 ㉯ = 1.68 m, ㉮ = 0.45 m, ㉰ = 1.68 + 0.82 = 2.5 (m)이고, 가장 짧은 막대는 ㉮입니다.</li><li>㉰와 ㉮의 길이의 차는 2.5 − 0.45 = 2.05 (m)입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t3-2": {
      "easy": [
        {
          "prompt": "3.4 + 5.7 + 2.8 + 4.6을 계산하면서 한 수의 소수점을 빠뜨렸더니 67.8이 되었습니다. 소수점을 빠뜨린 수를 구하세요.",
          "answer": "5.7",
          "solution": "소수점을 빠뜨리면 소수 한 자리 수는 10배, 소수 두 자리 수는 100배, 소수 세 자리 수는 1000배가 되어 합이 그 수의 9배, 99배, 999배만큼 커집니다. 바르게 계산한 합은 16.5이고 잘못된 합은 67.8이므로 차는 67.8 − 16.5 = 51.3입니다. 51.3 ÷ 9 = 5.7이고 5.7은 소수 한 자리 수이므로 소수점을 빠뜨린 수는 5.7입니다."
        },
        {
          "prompt": "6.2 + 4.9 + 3.5 + 7.3을 계산하면서 한 수의 소수점을 빠뜨렸더니 87.6이 되었습니다. 소수점을 빠뜨린 수를 구하세요.",
          "answer": "7.3",
          "solution": "소수점을 빠뜨리면 소수 한 자리 수는 10배, 소수 두 자리 수는 100배, 소수 세 자리 수는 1000배가 되어 합이 그 수의 9배, 99배, 999배만큼 커집니다. 바르게 계산한 합은 21.9이고 잘못된 합은 87.6이므로 차는 87.6 − 21.9 = 65.7입니다. 65.7 ÷ 9 = 7.3이고 7.3은 소수 한 자리 수이므로 소수점을 빠뜨린 수는 7.3입니다."
        },
        {
          "prompt": "2.6 + 8.3 + 4.7 + 3.9를 계산하면서 한 수의 소수점을 빠뜨렸더니 42.9가 되었습니다. 소수점을 빠뜨린 수를 구하세요.",
          "answer": "2.6",
          "solution": "소수점을 빠뜨리면 소수 한 자리 수는 10배, 소수 두 자리 수는 100배, 소수 세 자리 수는 1000배가 되어 합이 그 수의 9배, 99배, 999배만큼 커집니다. 바르게 계산한 합은 19.5이고 잘못된 합은 42.9이므로 차는 42.9 − 19.5 = 23.4입니다. 23.4 ÷ 9 = 2.6이고 2.6은 소수 한 자리 수이므로 소수점을 빠뜨린 수는 2.6입니다."
        }
      ],
      "hard": [
        {
          "prompt": "3.48 + 5.7 + 2.256 + 4.9 + 6.35를 계산하면서 한 수의 소수점을 빠뜨렸더니 2276.43이 되었습니다. 소수점을 빠뜨린 수를 구하세요.",
          "answer": "2.256",
          "solution": "소수점을 빠뜨리면 소수 한 자리 수는 10배, 소수 두 자리 수는 100배, 소수 세 자리 수는 1000배가 되어 합이 그 수의 9배, 99배, 999배만큼 커집니다. 바르게 계산한 합은 22.686이고 잘못된 합은 2276.43이므로 차는 2276.43 − 22.686 = 2253.744입니다. 2253.744 ÷ 999 = 2.256이고 2.256은 소수 세 자리 수이므로 소수점을 빠뜨린 수는 2.256입니다."
        },
        {
          "prompt": "8.25 + 3.6 + 4.07 + 6.9 + 5.138을 계산하면서 한 수의 소수점을 빠뜨렸더니 430.888이 되었습니다. 소수점을 빠뜨린 수를 구하세요.",
          "answer": "4.07",
          "solution": "소수점을 빠뜨리면 소수 한 자리 수는 10배, 소수 두 자리 수는 100배, 소수 세 자리 수는 1000배가 되어 합이 그 수의 9배, 99배, 999배만큼 커집니다. 바르게 계산한 합은 27.958이고 잘못된 합은 430.888이므로 차는 430.888 − 27.958 = 402.93입니다. 402.93 ÷ 99 = 4.07이고 4.07은 소수 두 자리 수이므로 소수점을 빠뜨린 수는 4.07입니다."
        },
        {
          "prompt": "7.4 + 2.85 + 6.123 + 3.5 + 4.96 + 5.8을 계산하면서 한 수의 소수점을 빠뜨렸더니 521.673이 되었습니다. 소수점을 빠뜨린 수를 구하세요.",
          "answer": "4.96",
          "solution": "소수점을 빠뜨리면 소수 한 자리 수는 10배, 소수 두 자리 수는 100배, 소수 세 자리 수는 1000배가 되어 합이 그 수의 9배, 99배, 999배만큼 커집니다. 바르게 계산한 합은 30.633이고 잘못된 합은 521.673이므로 차는 521.673 − 30.633 = 491.04입니다. 491.04 ÷ 99 = 4.96이고 4.96은 소수 두 자리 수이므로 소수점을 빠뜨린 수는 4.96입니다."
        }
      ]
    },
    "4-2-u3-t3-4": {
      "easy": [
        {
          "prompt": "합이 9.8이고 차가 2.4인 두 소수 중 큰 수의 10배를 구하세요.",
          "answer": "61",
          "solution": "큰 수는 (9.8+2.4)÷2=6.1입니다. 10배는 61입니다."
        },
        {
          "prompt": "합이 11.7이고 차가 2.9인 두 소수 중 큰 수의 10배를 구하세요.",
          "answer": "73",
          "solution": "큰 수는 (11.7+2.9)÷2=7.3입니다. 10배는 73입니다."
        },
        {
          "prompt": "합이 14.2이고 차가 4.6인 두 소수 중 큰 수의 10배를 구하세요.",
          "answer": "94",
          "solution": "큰 수는 (14.2+4.6)÷2=9.4입니다. 10배는 94입니다."
        }
      ],
      "hard": [
        {
          "prompt": "합이 9.283이고 차가 1.569인 두 소수 중 큰 수의 1000배를 구하세요.",
          "answer": "5426",
          "solution": "큰 수는 (9.283+1.569)÷2=5.426입니다. 1000배는 5426입니다."
        },
        {
          "prompt": "합이 14.393이고 차가 1.757인 두 소수 중 작은 수의 1000배를 구하세요.",
          "answer": "6318",
          "solution": "작은 수는 (14.393-1.757)÷2=6.318입니다. 1000배는 6318입니다."
        },
        {
          "prompt": "합이 12.846이고 차가 3.458인 두 소수 중 작은 수의 1000배를 구하세요.",
          "answer": "4694",
          "solution": "작은 수는 (12.846-3.458)÷2=4.694입니다. 1000배는 4694입니다."
        }
      ]
    },
    "4-2-u3-t3-5": {
      "easy": [
        {
          "prompt": "서로 다른 세 소수 가, 나, 다가 있습니다. 가+나=7.4, 나+다=9.6, 가+다=8.8일 때 가장 큰 소수를 구하세요.",
          "answer": "5.5",
          "solution": "세 합을 모두 더하면 7.4+9.6+8.8=25.8이고, 2로 나누면 세 수의 합 12.9입니다. 가=12.9-9.6=3.3, 나=12.9-8.8=4.1, 다=12.9-7.4=5.5이므로 가장 큰 수는 5.5입니다."
        },
        {
          "prompt": "서로 다른 세 소수 가, 나, 다가 있습니다. 가+나=6.9, 나+다=8.2, 가+다=6.5일 때 가장 큰 소수를 구하세요.",
          "answer": "4.3",
          "solution": "세 합을 모두 더하면 6.9+8.2+6.5=21.6이고, 2로 나누면 세 수의 합 10.8입니다. 가=10.8-8.2=2.6, 나=10.8-6.5=4.3, 다=10.8-6.9=3.9이므로 가장 큰 수는 4.3입니다."
        },
        {
          "prompt": "서로 다른 세 소수 가, 나, 다가 있습니다. 가+나=9.9, 나+다=8.6, 가+다=11.1일 때 가장 큰 소수를 구하세요.",
          "answer": "6.2",
          "solution": "세 합을 모두 더하면 9.9+8.6+11.1=29.6이고, 2로 나누면 세 수의 합 14.8입니다. 가=14.8-8.6=6.2, 나=14.8-11.1=3.7, 다=14.8-9.9=4.9이므로 가장 큰 수는 6.2입니다."
        }
      ],
      "hard": [
        {
          "prompt": "서로 다른 세 소수 가, 나, 다가 있습니다. 가+나=8.693, 나+다=9.814, 가+다=7.671일 때 가장 큰 소수를 구하세요.",
          "answer": "5.418",
          "solution": "세 합을 모두 더하면 8.693+9.814+7.671=26.178이고, 2로 나누면 세 수의 합 13.089입니다. 가=13.089-9.814=3.275, 나=13.089-7.671=5.418, 다=13.089-8.693=4.396이므로 가장 큰 수는 5.418입니다."
        },
        {
          "prompt": "서로 다른 세 소수 가, 나, 다가 있습니다. 가+나=10.095, 나+다=8.553, 가+다=12.970일 때 가장 큰 소수를 구하세요.",
          "answer": "7.256",
          "solution": "세 합을 모두 더하면 10.095+8.553+12.970=31.618이고, 2로 나누면 세 수의 합 15.809입니다. 가=15.809-8.553=7.256, 나=15.809-12.970=2.839, 다=15.809-10.095=5.714이므로 가장 큰 수는 7.256입니다."
        },
        {
          "prompt": "서로 다른 세 소수 가, 나, 다가 있습니다. 가+나=10.989, 나+다=10.297, 가+다=8.522일 때 가장 큰 소수를 구하세요.",
          "answer": "6.382",
          "solution": "세 합을 모두 더하면 10.989+10.297+8.522=29.808이고, 2로 나누면 세 수의 합 14.904입니다. 가=14.904-10.297=4.607, 나=14.904-8.522=6.382, 다=14.904-10.989=3.915이므로 가장 큰 수는 6.382입니다."
        }
      ]
    },
    "4-2-u3-t3-7": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"0\"><p>0부터 같은 수만큼씩 커지는 규칙으로 뛰어 세기를 하였습니다. 뛰어 센 수 중에서 이어지는 5개의 수를 골라 가장 작은 수와 가장 큰 수의 차를 구했더니 0.84였습니다. 0을 포함하여 작은 수부터 셀 때 10번째에 놓인 수를 구하세요.</p></div>",
          "answer": "1.89",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"0\"><ol><li>이어지는 5개의 수에서 가장 작은 수는 첫째 수, 가장 큰 수는 다섯째 수이므로 두 수의 차는 4번 뛴 만큼입니다.</li><li>0.84는 0.01이 84개인 수이고, 84÷4=21이므로 한 번에 뛰는 수는 0.21입니다.</li><li>0이 1번째 수이므로 10번째 수는 0에서 9번 뛴 수, 곧 0.21을 9번 더한 수입니다.</li><li>0.21을 10번 더하면 0.21의 10배인 2.1이므로, 9번 더한 수는 2.1 − 0.21 = 1.89입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"1\"><p>0부터 같은 수만큼씩 커지는 규칙으로 뛰어 세기를 하였습니다. 뛰어 센 수 중에서 이어지는 4개의 수를 골라 가장 작은 수와 가장 큰 수의 차를 구했더니 0.51이었습니다. 0을 포함하여 작은 수부터 셀 때 10번째에 놓인 수를 구하세요.</p></div>",
          "answer": "1.53",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"1\"><ol><li>이어지는 4개의 수에서 가장 작은 수는 첫째 수, 가장 큰 수는 넷째 수이므로 두 수의 차는 3번 뛴 만큼입니다.</li><li>0.51은 0.01이 51개인 수이고, 51÷3=17이므로 한 번에 뛰는 수는 0.17입니다.</li><li>0이 1번째 수이므로 10번째 수는 0에서 9번 뛴 수, 곧 0.17을 9번 더한 수입니다.</li><li>0.17을 10번 더하면 0.17의 10배인 1.7이므로, 9번 더한 수는 1.7 − 0.17 = 1.53입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"2\"><p>0부터 같은 수만큼씩 커지는 규칙으로 뛰어 세기를 하였습니다. 뛰어 센 수 중에서 이어지는 6개의 수를 골라 가장 작은 수와 둘째로 큰 수의 차를 구했더니 0.6이었습니다. 0을 포함하여 작은 수부터 셀 때 20번째에 놓인 수를 구하세요.</p></div>",
          "answer": "2.85",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"2\"><ol><li>이어지는 6개의 수에서 가장 작은 수는 첫째 수, 둘째로 큰 수는 다섯째 수이므로 두 수의 차는 4번 뛴 만큼입니다.</li><li>0.6은 0.01이 60개인 수이고, 60÷4=15이므로 한 번에 뛰는 수는 0.15입니다.</li><li>0이 1번째 수이므로 20번째 수는 0에서 19번 뛴 수, 곧 0.15를 19번 더한 수입니다.</li><li>0.15를 20번 더하면 0.15의 10배인 1.5의 2배인 3이므로, 19번 더한 수는 3 − 0.15 = 2.85입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"0\"><p>0부터 같은 수만큼씩 커지는 규칙으로 뛰어 세기를 하였습니다. 뛰어 센 수 중에서 이어지는 6개의 수를 골라 가장 작은 수와 둘째로 큰 수의 차를 구했더니 0.936이었습니다. 0을 포함하여 작은 수부터 셀 때 200번째에 놓인 수를 구하세요.</p></div>",
          "answer": "46.566",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"0\"><ol><li>이어지는 6개의 수에서 가장 작은 수는 첫째 수, 둘째로 큰 수는 다섯째 수이므로 두 수의 차는 4번 뛴 만큼입니다.</li><li>0.936은 0.001이 936개인 수이고, 936÷4=234이므로 한 번에 뛰는 수는 0.234입니다.</li><li>0이 1번째 수이므로 200번째 수는 0에서 199번 뛴 수, 곧 0.234를 199번 더한 수입니다.</li><li>0.234를 200번 더하면 0.234의 100배인 23.4의 2배인 46.8이므로, 199번 더한 수는 46.8 − 0.234 = 46.566입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"1\"><p>0부터 같은 수만큼씩 커지는 규칙으로 뛰어 세기를 하였습니다. 뛰어 센 수 중에서 이어지는 7개의 수를 골라 가장 작은 수와 둘째로 큰 수의 차를 구했더니 0.88이었습니다. 0을 포함하여 작은 수부터 셀 때 300번째에 놓인 수를 구하세요.</p></div>",
          "answer": "52.624",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"1\"><ol><li>이어지는 7개의 수에서 가장 작은 수는 첫째 수, 둘째로 큰 수는 여섯째 수이므로 두 수의 차는 5번 뛴 만큼입니다.</li><li>0.88은 0.001이 880개인 수이고, 880÷5=176이므로 한 번에 뛰는 수는 0.176입니다.</li><li>0이 1번째 수이므로 300번째 수는 0에서 299번 뛴 수, 곧 0.176을 299번 더한 수입니다.</li><li>0.176을 300번 더하면 0.176의 100배인 17.6의 3배인 52.8이므로, 299번 더한 수는 52.8 − 0.176 = 52.624입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"2\"><p>0부터 같은 수만큼씩 커지는 규칙으로 뛰어 세기를 하였습니다. 뛰어 센 수 중에서 이어지는 8개의 수를 골라 가장 작은 수와 셋째로 큰 수의 차를 구했더니 0.685였습니다. 0을 포함하여 작은 수부터 셀 때 500번째에 놓인 수를 구하세요.</p></div>",
          "answer": "68.363",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-exploration\" data-pool-index=\"2\"><ol><li>이어지는 8개의 수에서 가장 작은 수는 첫째 수, 셋째로 큰 수는 여섯째 수이므로 두 수의 차는 5번 뛴 만큼입니다.</li><li>0.685는 0.001이 685개인 수이고, 685÷5=137이므로 한 번에 뛰는 수는 0.137입니다.</li><li>0이 1번째 수이므로 500번째 수는 0에서 499번 뛴 수, 곧 0.137을 499번 더한 수입니다.</li><li>0.137을 500번 더하면 0.137의 100배인 13.7의 5배인 68.5이므로, 499번 더한 수는 68.5 − 0.137 = 68.363입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t3-8": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"0\"><p>지희, 정수, 승유의 몸무게를 재었더니 지희의 몸무게는 32.5 kg, 지희와 정수의 몸무게의 합은 71.2 kg, 정수와 승유의 몸무게의 합은 74.1 kg이었습니다. 가장 무거운 사람과 가장 가벼운 사람의 몸무게의 차는 몇 kg인지 구하세요.</p></div>",
          "answer": "6.2 kg",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"0\"><ol><li>정수의 몸무게는 71.2 − 32.5 = 38.7 (kg)입니다.</li><li>승유의 몸무게는 74.1 − 38.7 = 35.4 (kg)입니다.</li><li>가장 무거운 사람은 정수(38.7 kg), 가장 가벼운 사람은 지희(32.5 kg)이므로 몸무게의 차는 38.7 − 32.5 = 6.2 (kg)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"1\"><p>지희, 정수, 승유의 몸무게를 재었더니 지희의 몸무게는 40.6 kg, 지희와 정수의 몸무게의 합은 74.4 kg, 정수와 승유의 몸무게의 합은 70.3 kg이었습니다. 가장 무거운 사람과 가장 가벼운 사람의 몸무게의 차는 몇 kg인지 구하세요.</p></div>",
          "answer": "6.8 kg",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"1\"><ol><li>정수의 몸무게는 74.4 − 40.6 = 33.8 (kg)입니다.</li><li>승유의 몸무게는 70.3 − 33.8 = 36.5 (kg)입니다.</li><li>가장 무거운 사람은 지희(40.6 kg), 가장 가벼운 사람은 정수(33.8 kg)이므로 몸무게의 차는 40.6 − 33.8 = 6.8 (kg)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"2\"><p>지희, 정수, 승유의 몸무게를 재었더니 지희의 몸무게는 35.2 kg, 지희와 정수의 몸무게의 합은 73.1 kg, 정수와 승유의 몸무게의 합은 69.5 kg이었습니다. 가장 무거운 사람과 가장 가벼운 사람의 몸무게의 차는 몇 kg인지 구하세요.</p></div>",
          "answer": "6.3 kg",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"2\"><ol><li>정수의 몸무게는 73.1 − 35.2 = 37.9 (kg)입니다.</li><li>승유의 몸무게는 69.5 − 37.9 = 31.6 (kg)입니다.</li><li>가장 무거운 사람은 정수(37.9 kg), 가장 가벼운 사람은 승유(31.6 kg)이므로 몸무게의 차는 37.9 − 31.6 = 6.3 (kg)입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"0\"><p>지희, 정수, 승유의 몸무게를 재었더니 지희와 정수의 몸무게의 합은 83.8 kg, 정수와 승유의 몸무게의 합은 86.9 kg, 승유와 지희의 몸무게의 합은 80.3 kg이었습니다. 민호는 승유보다 6.1 kg 더 무겁습니다. 네 사람 중 가장 무거운 사람과 가장 가벼운 사람의 몸무게의 차는 몇 kg인지 구하세요.</p></div>",
          "answer": "9.2 kg",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"0\"><ol><li>세 합을 모두 더하면 83.8 + 86.9 + 80.3 = 251이고, 이것은 세 사람의 몸무게의 합의 2배이므로 지희, 정수, 승유의 몸무게의 합은 125.5 kg입니다.</li><li>지희는 125.5 − 86.9 = 38.6 (kg), 정수는 125.5 − 80.3 = 45.2 (kg), 승유는 125.5 − 83.8 = 41.7 (kg)입니다.</li><li>민호는 승유보다 6.1 kg 더 무거우므로 41.7 + 6.1 = 47.8 (kg)입니다.</li><li>가장 무거운 사람은 민호(47.8 kg), 가장 가벼운 사람은 지희(38.6 kg)이므로 몸무게의 차는 47.8 − 38.6 = 9.2 (kg)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"1\"><p>지희, 정수, 승유의 몸무게를 재었더니 지희와 정수의 몸무게의 합은 100.3 kg, 정수와 승유의 몸무게의 합은 103.2 kg, 승유와 지희의 몸무게의 합은 107.7 kg이었습니다. 민호는 승유보다 4.6 kg 더 가볍습니다. 네 사람 중 가장 무거운 사람과 가장 가벼운 사람의 몸무게의 차는 몇 kg인지 구하세요.</p></div>",
          "answer": "7.4 kg",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"1\"><ol><li>세 합을 모두 더하면 100.3 + 103.2 + 107.7 = 311.2이고, 이것은 세 사람의 몸무게의 합의 2배이므로 지희, 정수, 승유의 몸무게의 합은 155.6 kg입니다.</li><li>지희는 155.6 − 103.2 = 52.4 (kg), 정수는 155.6 − 107.7 = 47.9 (kg), 승유는 155.6 − 100.3 = 55.3 (kg)입니다.</li><li>민호는 승유보다 4.6 kg 더 가벼우므로 55.3 − 4.6 = 50.7 (kg)입니다.</li><li>가장 무거운 사람은 승유(55.3 kg), 가장 가벼운 사람은 정수(47.9 kg)이므로 몸무게의 차는 55.3 − 47.9 = 7.4 (kg)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"2\"><p>지희, 정수, 승유의 몸무게를 재었더니 지희와 정수의 몸무게의 합은 78.1 kg, 정수와 승유의 몸무게의 합은 80.8 kg, 승유와 지희의 몸무게의 합은 76.3 kg이었습니다. 민호는 정수보다 3.7 kg 더 무겁습니다. 네 사람 중 가장 무거운 사람과 가장 가벼운 사람의 몸무게의 차는 몇 kg인지 구하세요.</p></div>",
          "answer": "8.2 kg",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-1\" data-pool-index=\"2\"><ol><li>세 합을 모두 더하면 78.1 + 80.8 + 76.3 = 235.2이고, 이것은 세 사람의 몸무게의 합의 2배이므로 지희, 정수, 승유의 몸무게의 합은 117.6 kg입니다.</li><li>지희는 117.6 − 80.8 = 36.8 (kg), 정수는 117.6 − 76.3 = 41.3 (kg), 승유는 117.6 − 78.1 = 39.5 (kg)입니다.</li><li>민호는 정수보다 3.7 kg 더 무거우므로 41.3 + 3.7 = 45 (kg)입니다.</li><li>가장 무거운 사람은 민호(45 kg), 가장 가벼운 사람은 지희(36.8 kg)이므로 몸무게의 차는 45 − 36.8 = 8.2 (kg)입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t3-9": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"0\"><p>높이가 64.5 cm인 책상 위에 한 권의 두께가 1.35 cm인 책을 위로 4권 쌓았습니다. 바닥부터 가장 위에 놓인 책까지의 높이는 몇 cm인가요?</p></div>",
          "answer": "69.9 cm",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"0\"><ol><li>책 2권의 두께는 1.35 + 1.35 = 2.7 (cm)입니다.</li><li>4권은 2권의 2배이므로 책 4권의 두께는 2.7 + 2.7 = 5.4 (cm)입니다.</li><li>바닥부터 가장 위에 놓인 책까지의 높이는 64.5 + 5.4 = 69.9 (cm)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"1\"><p>높이가 70.3 cm인 책상 위에 한 권의 두께가 2.15 cm인 책을 위로 6권 쌓았습니다. 바닥부터 가장 위에 놓인 책까지의 높이는 몇 cm인가요?</p></div>",
          "answer": "83.2 cm",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"1\"><ol><li>책 2권의 두께는 2.15 + 2.15 = 4.3 (cm)입니다.</li><li>6권은 2권의 3배이므로 책 6권의 두께는 4.3 + 4.3 + 4.3 = 12.9 (cm)입니다.</li><li>바닥부터 가장 위에 놓인 책까지의 높이는 70.3 + 12.9 = 83.2 (cm)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"2\"><p>높이가 58.4 cm인 책상 위에 한 권의 두께가 0.75 cm인 책을 위로 8권 쌓았습니다. 바닥부터 가장 위에 놓인 책까지의 높이는 몇 cm인가요?</p></div>",
          "answer": "64.4 cm",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"2\"><ol><li>책 2권의 두께는 0.75 + 0.75 = 1.5 (cm)입니다.</li><li>8권은 2권의 4배이므로 책 8권의 두께는 1.5 + 1.5 + 1.5 + 1.5 = 6 (cm)입니다.</li><li>바닥부터 가장 위에 놓인 책까지의 높이는 58.4 + 6 = 64.4 (cm)입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"0\"><p>높이가 76.4 cm인 책상 위에 한 권의 두께가 2.35 cm인 책을 위로 30권 쌓고, 맨 위의 책 위에 높이가 12.8 cm인 화분을 올렸습니다. 바닥부터 화분의 맨 위까지의 높이는 몇 cm인가요?</p></div>",
          "answer": "159.7 cm",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"0\"><ol><li>책 3권의 두께는 2.35 + 2.35 + 2.35 = 7.05 (cm)입니다.</li><li>30권은 3권의 10배이므로 책 30권의 두께는 7.05의 10배인 70.5 cm입니다.</li><li>맨 위에 놓인 책까지의 높이는 76.4 + 70.5 = 146.9 (cm)이고, 여기에 화분의 높이 12.8 cm를 더하면 바닥부터 화분의 맨 위까지의 높이는 146.9 + 12.8 = 159.7 (cm)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"1\"><p>높이가 82.5 cm인 책상 위에 한 권의 두께가 1.65 cm인 책을 위로 40권 쌓고, 맨 위의 책 위에 높이가 9.35 cm인 상자를 올렸습니다. 바닥부터 상자의 맨 위까지의 높이는 몇 cm인가요?</p></div>",
          "answer": "157.85 cm",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"1\"><ol><li>책 4권의 두께는 1.65 + 1.65 + 1.65 + 1.65 = 6.6 (cm)입니다.</li><li>40권은 4권의 10배이므로 책 40권의 두께는 6.6의 10배인 66 cm입니다.</li><li>맨 위에 놓인 책까지의 높이는 82.5 + 66 = 148.5 (cm)이고, 여기에 상자의 높이 9.35 cm를 더하면 바닥부터 상자의 맨 위까지의 높이는 148.5 + 9.35 = 157.85 (cm)입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"2\"><p>높이가 71.8 cm인 책상 위에 한 권의 두께가 1.45 cm인 책을 위로 60권 쌓고, 맨 위의 책 위에 높이가 6.5 cm인 시계를 올렸습니다. 바닥부터 시계의 맨 위까지의 높이는 몇 cm인가요?</p></div>",
          "answer": "165.3 cm",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-3-example-2\" data-pool-index=\"2\"><ol><li>책 6권의 두께는 1.45 + 1.45 + 1.45 + 1.45 + 1.45 + 1.45 = 8.7 (cm)입니다.</li><li>60권은 6권의 10배이므로 책 60권의 두께는 8.7의 10배인 87 cm입니다.</li><li>맨 위에 놓인 책까지의 높이는 71.8 + 87 = 158.8 (cm)이고, 여기에 시계의 높이 6.5 cm를 더하면 바닥부터 시계의 맨 위까지의 높이는 158.8 + 6.5 = 165.3 (cm)입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t4": {
      "easy": [
        {
          "prompt": "각 자리 숫자가 서로 다른 두 자리 자연수 AB가 있습니다. AB의 1/10과 BA의 1/100을 더한 수가 5.44일 때 BA를 구하세요.",
          "answer": "74",
          "solution": "양변에 100을 곱하면 AB의 10배와 BA를 더한 수가 544입니다. 서로 다른 두 자리 숫자를 큰 자리부터 확인하면 A=4, B=7일 때 470 + 74 = 544이므로 AB=47, BA=74 한 가지로 정해집니다."
        },
        {
          "prompt": "각 자리 숫자가 서로 다른 두 자리 자연수 AB가 있습니다. AB의 1/10과 BA의 1/100을 더한 수가 3.82일 때 BA를 구하세요.",
          "answer": "92",
          "solution": "양변에 100을 곱하면 AB의 10배와 BA를 더한 수가 382입니다. 서로 다른 두 자리 숫자를 큰 자리부터 확인하면 A=2, B=9일 때 290 + 92 = 382이므로 AB=29, BA=92 한 가지로 정해집니다."
        },
        {
          "prompt": "각 자리 숫자가 서로 다른 두 자리 자연수 AB가 있습니다. AB의 1/10과 BA의 1/100을 더한 수가 6.26일 때 BA를 구하세요.",
          "answer": "16",
          "solution": "양변에 100을 곱하면 AB의 10배와 BA를 더한 수가 626입니다. 서로 다른 두 자리 숫자를 큰 자리부터 확인하면 A=6, B=1일 때 610 + 16 = 626이므로 AB=61, BA=16 한 가지로 정해집니다."
        }
      ],
      "hard": [
        {
          "prompt": "각 자리 숫자가 서로 다른 네 자리 자연수 ABCD가 있습니다. ABCD의 1/10에서 DCBA의 1/1000을 뺀 수가 295.308일 때 DCBA를 구하세요.",
          "answer": "1792",
          "solution": "양변에 1000을 곱하면 ABCD의 100배에서 DCBA를 뺀 수가 295308입니다. 서로 다른 네 자리 숫자를 큰 자리부터 확인하면 A=2, B=9, C=7, D=1일 때 297100 − 1792 = 295308이므로 ABCD=2971, DCBA=1792 한 가지로 정해집니다."
        },
        {
          "prompt": "각 자리 숫자가 서로 다른 네 자리 자연수 ABCD가 있습니다. ABCD의 1/10에서 DCBA의 1/1000을 뺀 수가 686.214일 때 DCBA를 구하세요.",
          "answer": "2986",
          "solution": "양변에 1000을 곱하면 ABCD의 100배에서 DCBA를 뺀 수가 686214입니다. 서로 다른 네 자리 숫자를 큰 자리부터 확인하면 A=6, B=8, C=9, D=2일 때 689200 − 2986 = 686214이므로 ABCD=6892, DCBA=2986 한 가지로 정해집니다."
        },
        {
          "prompt": "각 자리 숫자가 서로 다른 네 자리 자연수 ABCD가 있습니다. ABCD의 1/10에서 DCBA의 1/1000을 뺀 수가 426.276일 때 DCBA를 구하세요.",
          "answer": "1824",
          "solution": "양변에 1000을 곱하면 ABCD의 100배에서 DCBA를 뺀 수가 426276입니다. 서로 다른 네 자리 숫자를 큰 자리부터 확인하면 A=4, B=2, C=8, D=1일 때 428100 − 1824 = 426276이므로 ABCD=4281, DCBA=1824 한 가지로 정해집니다."
        }
      ]
    },
    "4-2-u3-t4-10": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"0\"><p>5장의 수 카드 중에서 4장을 뽑아 한 번씩 사용하여 소수 세 자리 수를 만들려고 합니다. 만들 수 있는 소수 세 자리 수 중에서 둘째로 큰 수와 둘째로 작은 수의 차를 구하세요.</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">0</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">2</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">5</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">6</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">9</span></p><p>※ 조건 보충: 소수 셋째 자리 숫자가 0인 수(예: 9.620)는 소수 두 자리 수와 같으므로 소수 세 자리 수로 보지 않습니다. 일의 자리 숫자가 0인 수(예: 0.256)는 소수 세 자리 수로 봅니다.</p></div>",
          "answer": "9.366",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"0\"><ol><li>큰 수부터 차례로 쓰면 9.652, 9.625입니다(9.650처럼 소수 셋째 자리 숫자가 0인 수는 빼고 셉니다). 둘째로 큰 수는 9.625입니다.</li><li>작은 수부터 차례로 쓰면 0.256, 0.259입니다. 둘째로 작은 수는 0.259입니다.</li><li>두 수의 차는 9.625 − 0.259 = 9.366입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"1\"><p>5장의 수 카드 중에서 4장을 뽑아 한 번씩 사용하여 소수 세 자리 수를 만들려고 합니다. 만들 수 있는 소수 세 자리 수 중에서 둘째로 큰 수와 둘째로 작은 수의 차를 구하세요.</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">0</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">3</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">4</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">7</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">8</span></p><p>※ 조건 보충: 소수 셋째 자리 숫자가 0인 수(예: 8.730)는 소수 두 자리 수와 같으므로 소수 세 자리 수로 보지 않습니다. 일의 자리 숫자가 0인 수(예: 0.347)는 소수 세 자리 수로 봅니다.</p></div>",
          "answer": "8.386",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"1\"><ol><li>큰 수부터 차례로 쓰면 8.743, 8.734입니다(8.740처럼 소수 셋째 자리 숫자가 0인 수는 빼고 셉니다). 둘째로 큰 수는 8.734입니다.</li><li>작은 수부터 차례로 쓰면 0.347, 0.348입니다. 둘째로 작은 수는 0.348입니다.</li><li>두 수의 차는 8.734 − 0.348 = 8.386입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"2\"><p>5장의 수 카드 중에서 4장을 뽑아 한 번씩 사용하여 소수 세 자리 수를 만들려고 합니다. 만들 수 있는 소수 세 자리 수 중에서 둘째로 큰 수와 둘째로 작은 수의 차를 구하세요.</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">0</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">1</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">5</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">8</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">9</span></p><p>※ 조건 보충: 소수 셋째 자리 숫자가 0인 수(예: 9.810)는 소수 두 자리 수와 같으므로 소수 세 자리 수로 보지 않습니다. 일의 자리 숫자가 0인 수(예: 0.158)는 소수 세 자리 수로 봅니다.</p></div>",
          "answer": "9.656",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"2\"><ol><li>큰 수부터 차례로 쓰면 9.851, 9.815입니다(9.850처럼 소수 셋째 자리 숫자가 0인 수는 빼고 셉니다). 둘째로 큰 수는 9.815입니다.</li><li>작은 수부터 차례로 쓰면 0.158, 0.159입니다. 둘째로 작은 수는 0.159입니다.</li><li>두 수의 차는 9.815 − 0.159 = 9.656입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"0\"><p>5장의 수 카드 중에서 4장을 뽑아 한 번씩 사용하여 소수 세 자리 수를 만들려고 합니다. 만들 수 있는 소수 세 자리 수 중에서 다섯째로 큰 수와 다섯째로 작은 수의 차를 구하세요.</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">0</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">2</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">4</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">7</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">9</span></p><p>※ 조건 보충: 소수 셋째 자리 숫자가 0인 수(예: 9.720)는 소수 두 자리 수와 같으므로 소수 세 자리 수로 보지 않습니다. 일의 자리 숫자가 0인 수(예: 0.247)는 소수 세 자리 수로 봅니다.</p></div>",
          "answer": "9.178",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"0\"><ol><li>큰 수부터 차례로 쓰면 9.742, 9.724, 9.704, 9.702, 9.472입니다(9.740, 9.720처럼 소수 셋째 자리 숫자가 0인 수는 빼고 셉니다). 다섯째로 큰 수는 9.472입니다.</li><li>작은 수부터 차례로 쓰면 0.247, 0.249, 0.274, 0.279, 0.294입니다. 다섯째로 작은 수는 0.294입니다.</li><li>두 수의 차는 9.472 − 0.294 = 9.178입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"1\"><p>6장의 수 카드 중에서 4장을 뽑아 한 번씩 사용하여 소수 세 자리 수를 만들려고 합니다. 만들 수 있는 소수 세 자리 수 중에서 넷째로 큰 수와 넷째로 작은 수의 차를 구하세요.</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">0</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">1</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">3</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">5</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">6</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">8</span></p><p>※ 조건 보충: 소수 셋째 자리 숫자가 0인 수(예: 8.610)는 소수 두 자리 수와 같으므로 소수 세 자리 수로 보지 않습니다. 일의 자리 숫자가 0인 수(예: 0.135)는 소수 세 자리 수로 봅니다.</p></div>",
          "answer": "8.478",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"1\"><ol><li>큰 수부터 차례로 쓰면 8.653, 8.651, 8.635, 8.631입니다(8.650처럼 소수 셋째 자리 숫자가 0인 수는 빼고 셉니다). 넷째로 큰 수는 8.631입니다.</li><li>작은 수부터 차례로 쓰면 0.135, 0.136, 0.138, 0.153입니다. 넷째로 작은 수는 0.153입니다.</li><li>두 수의 차는 8.631 − 0.153 = 8.478입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"2\"><p>5장의 수 카드 중에서 4장을 뽑아 한 번씩 사용하여 소수 세 자리 수를 만들려고 합니다. 만들 수 있는 소수 세 자리 수 중에서 여섯째로 큰 수와 넷째로 작은 수의 차를 구하세요.</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">0</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">3</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">5</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">6</span><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">8</span></p><p>※ 조건 보충: 소수 셋째 자리 숫자가 0인 수(예: 8.630)는 소수 두 자리 수와 같으므로 소수 세 자리 수로 보지 않습니다. 일의 자리 숫자가 0인 수(예: 0.356)는 소수 세 자리 수로 봅니다.</p></div>",
          "answer": "8.168",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-3\" data-pool-index=\"2\"><ol><li>큰 수부터 차례로 쓰면 8.653, 8.635, 8.605, 8.603, 8.563, 8.536입니다(8.650, 8.630처럼 소수 셋째 자리 숫자가 0인 수는 빼고 셉니다). 여섯째로 큰 수는 8.536입니다.</li><li>작은 수부터 차례로 쓰면 0.356, 0.358, 0.365, 0.368입니다. 넷째로 작은 수는 0.368입니다.</li><li>두 수의 차는 8.536 − 0.368 = 8.168입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t4-11": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"0\"><p>서로 다른 5장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 소수 두 자리 수와 가장 큰 소수 세 자리 수의 차가 27.027일 때, ㉠이 될 수 있는 숫자를 모두 구하세요. (단, 숫자 카드 4장의 숫자는 1부터 9까지의 숫자입니다.)</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">3</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">8</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">9</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">㉠</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">.</span></p></div>",
          "answer": "6",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"0\"><ol><li>카드는 서로 다르므로 ㉠은 3, 8, 9와 다른 숫자 1, 2, 4, 5, 6, 7 중 하나입니다.</li><li>가장 작은 소수 두 자리 수는 네 숫자를 작은 것부터 차례로 놓아 □□.□□로, 가장 큰 소수 세 자리 수는 큰 것부터 차례로 놓아 □.□□□로 만듭니다.</li><li>㉠에 따라 차를 구하면 ㉠ = 1: 13.89 − 9.831 = 4.059, ㉠ = 2: 23.89 − 9.832 = 14.058, ㉠ = 4: 34.89 − 9.843 = 25.047, ㉠ = 5: 35.89 − 9.853 = 26.037, ㉠ = 6: 36.89 − 9.863 = 27.027, ㉠ = 7: 37.89 − 9.873 = 28.017입니다.</li><li>차가 27.027인 경우는 ㉠이 6일 때입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"1\"><p>서로 다른 5장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 소수 두 자리 수와 가장 큰 소수 세 자리 수의 차가 18.018일 때, ㉠이 될 수 있는 숫자를 모두 구하세요. (단, 숫자 카드 4장의 숫자는 1부터 9까지의 숫자입니다.)</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">4</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">5</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">6</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">㉠</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">.</span></p></div>",
          "answer": "2",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"1\"><ol><li>카드는 서로 다르므로 ㉠은 4, 5, 6과 다른 숫자 1, 2, 3, 7, 8, 9 중 하나입니다.</li><li>가장 작은 소수 두 자리 수는 네 숫자를 작은 것부터 차례로 놓아 □□.□□로, 가장 큰 소수 세 자리 수는 큰 것부터 차례로 놓아 □.□□□로 만듭니다.</li><li>㉠에 따라 차를 구하면 ㉠ = 1: 14.56 − 6.541 = 8.019, ㉠ = 2: 24.56 − 6.542 = 18.018, ㉠ = 3: 34.56 − 6.543 = 28.017, ㉠ = 7: 45.67 − 7.654 = 38.016, ㉠ = 8: 45.68 − 8.654 = 37.026, ㉠ = 9: 45.69 − 9.654 = 36.036입니다.</li><li>차가 18.018인 경우는 ㉠이 2일 때입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"2\"><p>서로 다른 5장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 소수 두 자리 수와 가장 큰 소수 세 자리 수의 차가 6.039일 때, ㉠이 될 수 있는 숫자를 모두 구하세요. (단, 숫자 카드 4장의 숫자는 1부터 9까지의 숫자입니다.)</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">1</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">6</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">8</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">㉠</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">.</span></p></div>",
          "answer": "4",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"2\"><ol><li>카드는 서로 다르므로 ㉠은 1, 6, 8과 다른 숫자 2, 3, 4, 5, 7, 9 중 하나입니다.</li><li>가장 작은 소수 두 자리 수는 네 숫자를 작은 것부터 차례로 놓아 □□.□□로, 가장 큰 소수 세 자리 수는 큰 것부터 차례로 놓아 □.□□□로 만듭니다.</li><li>㉠에 따라 차를 구하면 ㉠ = 2: 12.68 − 8.621 = 4.059, ㉠ = 3: 13.68 − 8.631 = 5.049, ㉠ = 4: 14.68 − 8.641 = 6.039, ㉠ = 5: 15.68 − 8.651 = 7.029, ㉠ = 7: 16.78 − 8.761 = 8.019, ㉠ = 9: 16.89 − 9.861 = 7.029입니다.</li><li>차가 6.039인 경우는 ㉠이 4일 때입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"0\"><p>서로 다른 5장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 소수 두 자리 수와 가장 큰 소수 세 자리 수의 차가 15.048일 때, ㉠이 될 수 있는 숫자를 모두 구하세요. (단, 숫자 카드 4장의 숫자는 1부터 9까지의 숫자입니다.)</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">2</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">3</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">8</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">㉠</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">.</span></p></div>",
          "answer": "4, 5, 6, 7",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"0\"><ol><li>카드는 서로 다르므로 ㉠은 2, 3, 8과 다른 숫자 1, 4, 5, 6, 7, 9 중 하나입니다.</li><li>가장 작은 소수 두 자리 수는 네 숫자를 작은 것부터 차례로 놓아 □□.□□로, 가장 큰 소수 세 자리 수는 큰 것부터 차례로 놓아 □.□□□로 만듭니다.</li><li>㉠에 따라 차를 구하면 ㉠ = 1: 12.38 − 8.321 = 4.059, ㉠ = 4: 23.48 − 8.432 = 15.048, ㉠ = 5: 23.58 − 8.532 = 15.048, ㉠ = 6: 23.68 − 8.632 = 15.048, ㉠ = 7: 23.78 − 8.732 = 15.048, ㉠ = 9: 23.89 − 9.832 = 14.058입니다.</li><li>차가 15.048인 경우는 ㉠이 4, 5, 6, 7일 때입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"1\"><p>서로 다른 5장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 소수 두 자리 수와 가장 큰 소수 세 자리 수의 차가 6.039일 때, ㉠이 될 수 있는 숫자를 모두 구하세요. (단, 숫자 카드 4장의 숫자는 1부터 9까지의 숫자입니다.)</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">1</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">3</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">7</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">㉠</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">.</span></p></div>",
          "answer": "4, 5, 6",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"1\"><ol><li>카드는 서로 다르므로 ㉠은 1, 3, 7과 다른 숫자 2, 4, 5, 6, 8, 9 중 하나입니다.</li><li>가장 작은 소수 두 자리 수는 네 숫자를 작은 것부터 차례로 놓아 □□.□□로, 가장 큰 소수 세 자리 수는 큰 것부터 차례로 놓아 □.□□□로 만듭니다.</li><li>㉠에 따라 차를 구하면 ㉠ = 2: 12.37 − 7.321 = 5.049, ㉠ = 4: 13.47 − 7.431 = 6.039, ㉠ = 5: 13.57 − 7.531 = 6.039, ㉠ = 6: 13.67 − 7.631 = 6.039, ㉠ = 8: 13.78 − 8.731 = 5.049, ㉠ = 9: 13.79 − 9.731 = 4.059입니다.</li><li>차가 6.039인 경우는 ㉠이 4, 5, 6일 때입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"2\"><p>서로 다른 5장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 소수 두 자리 수와 가장 큰 소수 세 자리 수의 차가 5.049일 때, ㉠이 될 수 있는 숫자를 모두 구하세요. (단, 숫자 카드 4장의 숫자는 1부터 9까지의 숫자입니다.)</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">1</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">4</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">9</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">㉠</span> <span style=\"display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px\">.</span></p></div>",
          "answer": "5, 6, 7, 8",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-4\" data-pool-index=\"2\"><ol><li>카드는 서로 다르므로 ㉠은 1, 4, 9와 다른 숫자 2, 3, 5, 6, 7, 8 중 하나입니다.</li><li>가장 작은 소수 두 자리 수는 네 숫자를 작은 것부터 차례로 놓아 □□.□□로, 가장 큰 소수 세 자리 수는 큰 것부터 차례로 놓아 □.□□□로 만듭니다.</li><li>㉠에 따라 차를 구하면 ㉠ = 2: 12.49 − 9.421 = 3.069, ㉠ = 3: 13.49 − 9.431 = 4.059, ㉠ = 5: 14.59 − 9.541 = 5.049, ㉠ = 6: 14.69 − 9.641 = 5.049, ㉠ = 7: 14.79 − 9.741 = 5.049, ㉠ = 8: 14.89 − 9.841 = 5.049입니다.</li><li>차가 5.049인 경우는 ㉠이 5, 6, 7, 8일 때입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t4-2": {
      "easy": [
        {
          "prompt": "4.199보다 크고 4.343보다 작은 소수 세 자리 수 중 소수 둘째 자리와 셋째 자리 숫자의 합이 13인 수는 모두 몇 개입니까?<span hidden data-decimal42-kind=\"tail-digit-sum-count\" data-decimal42-values=\"%5B4199%2C4343%2C13%5D\" data-decimal42-expected=\"6\"></span>",
          "answer": "6",
          "solution": "범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 4.2□□ 꼴은 6개이므로 모두 6개입니다."
        },
        {
          "prompt": "6.546보다 크고 6.639보다 작은 소수 세 자리 수 중 소수 둘째 자리와 셋째 자리 숫자의 합이 10인 수는 모두 몇 개입니까?<span hidden data-decimal42-kind=\"tail-digit-sum-count\" data-decimal42-values=\"%5B6546%2C6639%2C10%5D\" data-decimal42-expected=\"8\"></span>",
          "answer": "8",
          "solution": "범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 6.5□□ 꼴은 5개, 6.6□□ 꼴은 3개이므로 모두 8개입니다."
        },
        {
          "prompt": "3.034보다 크고 3.151보다 작은 소수 세 자리 수 중 소수 둘째 자리와 셋째 자리 숫자의 합이 13인 수는 모두 몇 개입니까?<span hidden data-decimal42-kind=\"tail-digit-sum-count\" data-decimal42-values=\"%5B3034%2C3151%2C13%5D\" data-decimal42-expected=\"7\"></span>",
          "answer": "7",
          "solution": "범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 3.0□□ 꼴은 6개, 3.1□□ 꼴은 1개이므로 모두 7개입니다."
        }
      ],
      "hard": [
        {
          "prompt": "2.524보다 크고 3.288보다 작은 소수 세 자리 수 중 소수 첫째 자리 숫자가 소수 둘째 자리 숫자보다 크고 소수 둘째 자리와 셋째 자리 숫자의 합이 11인 수는 모두 몇 개입니까?",
          "answer": "25",
          "solution": "범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 2.5□□ 꼴은 3개, 2.6□□ 꼴은 4개, 2.7□□ 꼴은 5개, 2.8□□ 꼴은 6개, 2.9□□ 꼴은 7개이므로 모두 25개입니다."
        },
        {
          "prompt": "6.282보다 크고 7.039보다 작은 소수 세 자리 수 중 소수 첫째 자리 숫자가 소수 둘째 자리 숫자보다 크고 소수 둘째 자리와 셋째 자리 숫자의 합이 11인 수는 모두 몇 개입니까?",
          "answer": "28",
          "solution": "범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 6.3□□ 꼴은 1개, 6.4□□ 꼴은 2개, 6.5□□ 꼴은 3개, 6.6□□ 꼴은 4개, 6.7□□ 꼴은 5개, 6.8□□ 꼴은 6개, 6.9□□ 꼴은 7개이므로 모두 28개입니다."
        },
        {
          "prompt": "7.318보다 크고 8.023보다 작은 소수 세 자리 수 중 소수 첫째 자리 숫자가 소수 둘째 자리 숫자보다 크고 소수 둘째 자리와 셋째 자리 숫자의 합이 12인 수는 모두 몇 개입니까?",
          "answer": "21",
          "solution": "범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 7.4□□ 꼴은 1개, 7.5□□ 꼴은 2개, 7.6□□ 꼴은 3개, 7.7□□ 꼴은 4개, 7.8□□ 꼴은 5개, 7.9□□ 꼴은 6개이므로 모두 21개입니다."
        }
      ]
    },
    "4-2-u3-t4-3": {
      "easy": [
        {
          "prompt": "5.257보다 크고 5.312보다 작은 소수 세 자리 수 중 소수 첫째 자리 숫자가 소수 둘째 자리 숫자보다 큰 수는 모두 몇 개입니까?<span hidden data-decimal42-kind=\"tenths-greater-count\" data-decimal42-values=\"%5B5257%2C5312%5D\" data-decimal42-expected=\"10\"></span>",
          "answer": "10",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 5.3□□ 꼴은 10개이므로 모두 10개입니다."
        },
        {
          "prompt": "1.981보다 크고 2.031보다 작은 소수 세 자리 수 중 소수 첫째 자리 숫자가 소수 둘째 자리 숫자보다 큰 수는 모두 몇 개입니까?<span hidden data-decimal42-kind=\"tenths-greater-count\" data-decimal42-values=\"%5B1981%2C2031%5D\" data-decimal42-expected=\"8\"></span>",
          "answer": "8",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 1.9□□ 꼴은 8개이므로 모두 8개입니다."
        },
        {
          "prompt": "3.666보다 크고 3.706보다 작은 소수 세 자리 수 중 소수 첫째 자리 숫자가 소수 둘째 자리 숫자보다 큰 수는 모두 몇 개입니까?<span hidden data-decimal42-kind=\"tenths-greater-count\" data-decimal42-values=\"%5B3666%2C3706%5D\" data-decimal42-expected=\"5\"></span>",
          "answer": "5",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 3.7□□ 꼴은 5개이므로 모두 5개입니다."
        }
      ],
      "hard": [
        {
          "prompt": "4.931보다 크고 5.643보다 작은 소수 세 자리 수 중 소수 첫째 자리 숫자가 소수 둘째 자리 숫자보다 크고 소수 둘째 자리 숫자가 소수 셋째 자리 숫자보다 큰 수는 모두 몇 개입니까?",
          "answer": "41",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 4.9□□ 꼴은 26개, 5.3□□ 꼴은 1개, 5.4□□ 꼴은 3개, 5.5□□ 꼴은 6개, 5.6□□ 꼴은 5개이므로 모두 41개입니다."
        },
        {
          "prompt": "9.033보다 크고 9.778보다 작은 소수 세 자리 수 중 소수 첫째 자리 숫자가 소수 둘째 자리 숫자보다 크고 소수 둘째 자리 숫자가 소수 셋째 자리 숫자보다 큰 수는 모두 몇 개입니까?",
          "answer": "35",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 9.3□□ 꼴은 1개, 9.4□□ 꼴은 3개, 9.5□□ 꼴은 6개, 9.6□□ 꼴은 10개, 9.7□□ 꼴은 15개이므로 모두 35개입니다."
        },
        {
          "prompt": "6.817보다 크고 7.372보다 작은 소수 세 자리 수 중 소수 첫째 자리 숫자가 소수 둘째 자리 숫자보다 크고 소수 둘째 자리 숫자가 소수 셋째 자리 숫자보다 큰 수는 모두 몇 개입니까?",
          "answer": "50",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 조건에 맞는 수를 세면 6.8□□ 꼴은 21개, 6.9□□ 꼴은 28개, 7.3□□ 꼴은 1개이므로 모두 50개입니다."
        }
      ]
    },
    "4-2-u3-t4-4": {
      "easy": [
        {
          "prompt": "2.843보다 크고 2.993보다 작은 소수 세 자리 수 중 소수 첫째 자리와 둘째 자리 숫자의 비가 2:1인 수는 몇 개입니까?",
          "answer": "6",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 두 자리의 비를 만족하는 경우를 세면 2.8□□ 꼴은 6개이므로 모두 6개입니다."
        },
        {
          "prompt": "6.025보다 크고 6.219보다 작은 소수 세 자리 수 중 소수 첫째 자리와 둘째 자리 숫자의 비가 2:1인 수는 몇 개입니까?",
          "answer": "8",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 두 자리의 비를 만족하는 경우를 세면 6.2□□ 꼴은 8개이므로 모두 8개입니다."
        },
        {
          "prompt": "4.801보다 크고 5.211보다 작은 소수 세 자리 수 중 소수 첫째 자리와 둘째 자리 숫자의 비가 2:1인 수는 몇 개입니까?",
          "answer": "9",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 두 자리의 비를 만족하는 경우를 세면 4.8□□ 꼴은 9개이므로 모두 9개입니다."
        }
      ],
      "hard": [
        {
          "prompt": "4.391보다 크고 6.065보다 작은 소수 세 자리 수 중 소수 첫째 자리와 둘째 자리 숫자의 비가 3:1이고 네 자리 숫자가 모두 다르며 소수 셋째 자리 숫자가 홀수인 수는 몇 개입니까?",
          "answer": "16",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 두 자리의 비와 서로 다른 숫자 조건, 소수 셋째 자리 숫자가 홀수인 조건을 만족하는 경우를 세면 4.6□□ 꼴은 5개, 4.9□□ 꼴은 3개, 5.3□□ 꼴은 2개, 5.6□□ 꼴은 4개, 5.9□□ 꼴은 2개이므로 모두 16개입니다."
        },
        {
          "prompt": "2.714보다 크고 5.292보다 작은 소수 세 자리 수 중 소수 첫째 자리와 둘째 자리 숫자의 비가 3:1이고 네 자리 숫자가 모두 다르며 소수 셋째 자리 숫자가 홀수인 수는 몇 개입니까?",
          "answer": "18",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 두 자리의 비와 서로 다른 숫자 조건, 소수 셋째 자리 숫자가 홀수인 조건을 만족하는 경우를 세면 2.9□□ 꼴은 3개, 3.6□□ 꼴은 4개, 4.3□□ 꼴은 3개, 4.6□□ 꼴은 5개, 4.9□□ 꼴은 3개이므로 모두 18개입니다."
        },
        {
          "prompt": "5.302보다 크고 7.681보다 작은 소수 세 자리 수 중 소수 첫째 자리와 둘째 자리 숫자의 비가 3:1이고 네 자리 숫자가 모두 다르며 소수 셋째 자리 숫자가 홀수인 수는 몇 개입니까?",
          "answer": "20",
          "solution": "소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수가 아니므로 뺍니다. 범위의 수를 소수 첫째 자리별로 나누어 두 자리의 비와 서로 다른 숫자 조건, 소수 셋째 자리 숫자가 홀수인 조건을 만족하는 경우를 세면 5.3□□ 꼴은 2개, 5.6□□ 꼴은 4개, 5.9□□ 꼴은 2개, 6.3□□ 꼴은 3개, 6.9□□ 꼴은 3개, 7.3□□ 꼴은 2개, 7.6□□ 꼴은 4개이므로 모두 20개입니다."
        }
      ]
    },
    "4-2-u3-t4-5": {
      "easy": [
        {
          "prompt": "수 카드 <span class=\"digit-card\">2</span><span class=\"digit-card\">5</span><span class=\"digit-card\">8</span>을 한 번씩 모두 사용하여 A.BC 꼴의 소수를 만듭니다. 만들 수 있는 가장 큰 수와 둘째로 작은 수의 차를 구하세요.",
          "answer": "5.67",
          "solution": "작은 수부터 차례로 쓰면 2.58, 2.85이므로 둘째로 작은 수는 2.85입니다. 큰 수부터 차례로 쓰면 8.52이므로 가장 큰 수는 8.52입니다. 두 수의 차는 8.52 − 2.85 = 5.67입니다."
        },
        {
          "prompt": "수 카드 <span class=\"digit-card\">3</span><span class=\"digit-card\">4</span><span class=\"digit-card\">9</span>를 한 번씩 모두 사용하여 A.BC 꼴의 소수를 만듭니다. 만들 수 있는 가장 큰 수와 둘째로 작은 수의 차를 구하세요.",
          "answer": "5.49",
          "solution": "작은 수부터 차례로 쓰면 3.49, 3.94이므로 둘째로 작은 수는 3.94입니다. 큰 수부터 차례로 쓰면 9.43이므로 가장 큰 수는 9.43입니다. 두 수의 차는 9.43 − 3.94 = 5.49입니다."
        },
        {
          "prompt": "수 카드 <span class=\"digit-card\">1</span><span class=\"digit-card\">6</span><span class=\"digit-card\">7</span>을 한 번씩 모두 사용하여 A.BC 꼴의 소수를 만듭니다. 만들 수 있는 가장 큰 수와 둘째로 작은 수의 차를 구하세요.",
          "answer": "5.85",
          "solution": "작은 수부터 차례로 쓰면 1.67, 1.76이므로 둘째로 작은 수는 1.76입니다. 큰 수부터 차례로 쓰면 7.61이므로 가장 큰 수는 7.61입니다. 두 수의 차는 7.61 − 1.76 = 5.85입니다."
        }
      ],
      "hard": [
        {
          "prompt": "수 카드 <span class=\"digit-card\">2</span><span class=\"digit-card\">4</span><span class=\"digit-card\">6</span><span class=\"digit-card\">9</span>를 한 번씩 모두 사용하여 A.BCD 꼴의 소수를 만듭니다. 만들 수 있는 넷째로 큰 수와 다섯째로 작은 수의 차를 구하세요.",
          "answer": "6.48",
          "solution": "작은 수부터 차례로 쓰면 2.469, 2.496, 2.649, 2.694, 2.946이므로 다섯째로 작은 수는 2.946입니다. 큰 수부터 차례로 쓰면 9.642, 9.624, 9.462, 9.426이므로 넷째로 큰 수는 9.426입니다. 두 수의 차는 9.426 − 2.946 = 6.48입니다."
        },
        {
          "prompt": "수 카드 <span class=\"digit-card\">1</span><span class=\"digit-card\">3</span><span class=\"digit-card\">7</span><span class=\"digit-card\">8</span>을 한 번씩 모두 사용하여 A.BCD 꼴의 소수를 만듭니다. 만들 수 있는 다섯째로 큰 수와 여섯째로 작은 수의 차를 구하세요.",
          "answer": "6.3",
          "solution": "작은 수부터 차례로 쓰면 1.378, 1.387, 1.738, 1.783, 1.837, 1.873이므로 여섯째로 작은 수는 1.873입니다. 큰 수부터 차례로 쓰면 8.731, 8.713, 8.371, 8.317, 8.173이므로 다섯째로 큰 수는 8.173입니다. 두 수의 차는 8.173 − 1.873 = 6.3입니다."
        },
        {
          "prompt": "수 카드 <span class=\"digit-card\">3</span><span class=\"digit-card\">5</span><span class=\"digit-card\">6</span><span class=\"digit-card\">8</span>을 한 번씩 모두 사용하여 A.BCD 꼴의 소수를 만듭니다. 만들 수 있는 여섯째로 큰 수와 넷째로 작은 수의 차를 구하세요.",
          "answer": "4.671",
          "solution": "작은 수부터 차례로 쓰면 3.568, 3.586, 3.658, 3.685이므로 넷째로 작은 수는 3.685입니다. 큰 수부터 차례로 쓰면 8.653, 8.635, 8.563, 8.536, 8.365, 8.356이므로 여섯째로 큰 수는 8.356입니다. 두 수의 차는 8.356 − 3.685 = 4.671입니다."
        }
      ]
    },
    "4-2-u3-t4-6": {
      "easy": [
        {
          "prompt": "0.530보다 큰 소수 세 자리 수가 있습니다. 이 수의 소수 둘째 자리와 셋째 자리 숫자를 바꾼 수는 0.570보다 작고 처음 수보다 0.018만큼 큽니다. 가능한 수 중 가장 큰 수와 가장 작은 수의 차를 구하세요.<span hidden data-decimal42-kind=\"swapped-tail-range\" data-decimal42-values=\"%5B530%2C570%2C18%5D\" data-decimal42-expected=\"0.011\"></span>",
          "answer": "0.011",
          "solution": "조건을 만족하는 수를 0.001씩 확인하면 0.535, 0.546입니다. 최댓값에서 최솟값을 빼면 0.546 − 0.535 = 0.011입니다."
        },
        {
          "prompt": "0.610보다 큰 소수 세 자리 수가 있습니다. 이 수의 소수 둘째 자리와 셋째 자리 숫자를 바꾼 수는 0.670보다 작고 처음 수보다 0.027만큼 큽니다. 가능한 수 중 가장 큰 수와 가장 작은 수의 차를 구하세요.<span hidden data-decimal42-kind=\"swapped-tail-range\" data-decimal42-values=\"%5B610%2C670%2C27%5D\" data-decimal42-expected=\"0.022\"></span>",
          "answer": "0.022",
          "solution": "조건을 만족하는 수를 0.001씩 확인하면 0.614, 0.625, 0.636입니다. 최댓값에서 최솟값을 빼면 0.636 − 0.614 = 0.022입니다."
        },
        {
          "prompt": "0.342보다 큰 소수 세 자리 수가 있습니다. 이 수의 소수 첫째 자리와 둘째 자리 숫자를 바꾼 수는 0.436보다 작고 처음 수보다 0.09만큼 큽니다. 가능한 수 중 가장 큰 수와 가장 작은 수의 차를 구하세요.",
          "answer": "0.002",
          "solution": "조건을 만족하는 수를 0.001씩 확인하면 0.343, 0.344, 0.345입니다. 최댓값에서 최솟값을 빼면 0.345 − 0.343 = 0.002입니다."
        }
      ],
      "hard": [
        {
          "prompt": "0.410보다 큰 소수 세 자리 수가 있습니다. 이 수의 소수 둘째 자리와 셋째 자리 숫자를 바꾼 수는 0.470보다 작고 처음 수보다 0.018만큼 큽니다. 가능한 수 중 가장 큰 수와 가장 작은 수의 차를 구하세요.<span hidden data-decimal42-kind=\"swapped-tail-range\" data-decimal42-values=\"%5B410%2C470%2C18%5D\" data-decimal42-expected=\"0.033\"></span>",
          "answer": "0.033",
          "solution": "조건을 만족하는 수를 0.001씩 확인하면 0.413, 0.424, 0.435, 0.446입니다. 최댓값에서 최솟값을 빼면 0.446 − 0.413 = 0.033입니다."
        },
        {
          "prompt": "0.500보다 큰 소수 세 자리 수가 있습니다. 이 수의 소수 둘째 자리와 셋째 자리 숫자를 바꾼 수는 0.590보다 작고 처음 수보다 0.036만큼 큽니다. 가능한 수 중 가장 큰 수와 가장 작은 수의 차를 구하세요.<span hidden data-decimal42-kind=\"swapped-tail-range\" data-decimal42-values=\"%5B500%2C590%2C36%5D\" data-decimal42-expected=\"0.044\"></span>",
          "answer": "0.044",
          "solution": "조건을 만족하는 수를 0.001씩 확인하면 0.504, 0.515, 0.526, 0.537, 0.548입니다. 최댓값에서 최솟값을 빼면 0.548 − 0.504 = 0.044입니다."
        },
        {
          "prompt": "0.352보다 큰 소수 세 자리 수가 있습니다. 이 수의 소수 첫째 자리와 둘째 자리 숫자를 바꾼 수는 0.538보다 작고 처음 수보다 0.18만큼 큽니다. 가능한 수 중 가장 큰 수와 가장 작은 수의 차를 구하세요.",
          "answer": "0.004",
          "solution": "조건을 만족하는 수를 0.001씩 확인하면 0.353, 0.354, 0.355, 0.356, 0.357입니다. 최댓값에서 최솟값을 빼면 0.357 − 0.353 = 0.004입니다."
        }
      ]
    },
    "4-2-u3-t4-8": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"0\"><p>어떤 세 자리 자연수 □가 있습니다. □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>인 수와 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수의 차가 33.84일 때, □를 구하세요.</p></div>",
          "answer": "376",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"0\"><ol><li>□의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>인 수는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수의 10배입니다.</li><li>그러므로 두 수의 차는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수의 9배이고, 33.84는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수를 9번 더한 수입니다.</li><li>33.84는 0.01이 3384개인 수이고, 3384÷9=376이므로 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수는 0.01이 376개인 3.76입니다.</li><li>따라서 □ = 376입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"1\"><p>어떤 세 자리 자연수 □가 있습니다. □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>인 수와 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수의 차가 47.61일 때, □를 구하세요.</p></div>",
          "answer": "529",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"1\"><ol><li>□의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>인 수는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수의 10배입니다.</li><li>그러므로 두 수의 차는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수의 9배이고, 47.61은 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수를 9번 더한 수입니다.</li><li>47.61은 0.01이 4761개인 수이고, 4761÷9=529이므로 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수는 0.01이 529개인 5.29입니다.</li><li>따라서 □ = 529입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"2\"><p>어떤 세 자리 자연수 □가 있습니다. □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>인 수와 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수의 차가 75.78일 때, □를 구하세요.</p></div>",
          "answer": "842",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"2\"><ol><li>□의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>인 수는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수의 10배입니다.</li><li>그러므로 두 수의 차는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수의 9배이고, 75.78은 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수를 9번 더한 수입니다.</li><li>75.78은 0.01이 7578개인 수이고, 7578÷9=842이므로 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수는 0.01이 842개인 8.42입니다.</li><li>따라서 □ = 842입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"0\"><p>어떤 네 자리 자연수 □가 있습니다. □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>인 수와 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수의 차가 536.679일 때, □를 구하세요.</p></div>",
          "answer": "5421",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"0\"><ol><li>□의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>인 수는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수의 100배입니다.</li><li>그러므로 두 수의 차는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수의 99배이고, 536.679는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수를 99번 더한 수입니다.</li><li>536.679는 0.001이 536679개인 수이고, 536679÷99=5421이므로 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수는 0.001이 5421개인 5.421입니다.</li><li>따라서 □ = 5421입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"1\"><p>어떤 다섯 자리 자연수 □가 있습니다. □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>인 수와 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수의 차가 2708.442일 때, □를 구하세요.</p></div>",
          "answer": "27358",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"1\"><ol><li>□의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>인 수는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수의 100배입니다.</li><li>그러므로 두 수의 차는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수의 99배이고, 2708.442는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수를 99번 더한 수입니다.</li><li>2708.442는 0.001이 2708442개인 수이고, 2708442÷99=27358이므로 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수는 0.001이 27358개인 27.358입니다.</li><li>따라서 □ = 27358입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"2\"><p>어떤 다섯 자리 자연수 □가 있습니다. □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수와 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수의 차가 552.663일 때, □를 구하세요.</p></div>",
          "answer": "61407",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-1\" data-pool-index=\"2\"><ol><li>□의 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>인 수는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수의 10배입니다.</li><li>그러므로 두 수의 차는 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수의 9배이고, 552.663은 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수를 9번 더한 수입니다.</li><li>552.663은 0.001이 552663개인 수이고, 552663÷9=61407이므로 □의 <span class=\"math-fraction\" role=\"img\" aria-label=\"1000분의 1\"><span>1</span><span>1000</span></span>인 수는 0.001이 61407개인 61.407입니다.</li><li>따라서 □ = 61407입니다.</li></ol></div>"
        }
      ]
    },
    "4-2-u3-t4-9": {
      "easy": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"0\"><p>㉠, ㉡, ㉢, ㉣은 1부터 4까지의 서로 다른 숫자입니다. 다음을 만족하는 ㉠.㉡ 중에서 가장 큰 수를 구하세요.</p><p style=\"text-align:center\">3.7 − ㉠.㉡ = ㉢.㉣</p></div>",
          "answer": "2.4",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"0\"><ol><li>식을 바꾸면 ㉠.㉡ + ㉢.㉣ = 3.7입니다.</li><li>소수 첫째 자리: ㉡ + ㉣ = 7이고, 일의 자리: ㉠ + ㉢ = 3입니다.</li><li>1부터 4까지의 서로 다른 숫자 네 개를 모두 써서 이 조건을 만족하는 ㉠.㉡을 찾으면 2.4, 2.3, 1.4, 1.3입니다.</li><li>따라서 ㉠.㉡ 중에서 가장 큰 수는 2.4입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"1\"><p>㉠, ㉡, ㉢, ㉣은 1부터 4까지의 서로 다른 숫자입니다. 다음을 만족하는 ㉠.㉡ 중에서 가장 큰 수를 구하세요.</p><p style=\"text-align:center\">4.6 − ㉠.㉡ = ㉢.㉣</p></div>",
          "answer": "3.4",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"1\"><ol><li>식을 바꾸면 ㉠.㉡ + ㉢.㉣ = 4.6입니다.</li><li>소수 첫째 자리: ㉡ + ㉣ = 6이고, 일의 자리: ㉠ + ㉢ = 4입니다.</li><li>1부터 4까지의 서로 다른 숫자 네 개를 모두 써서 이 조건을 만족하는 ㉠.㉡을 찾으면 3.4, 3.2, 1.4, 1.2입니다.</li><li>따라서 ㉠.㉡ 중에서 가장 큰 수는 3.4입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"2\"><p>㉠, ㉡, ㉢, ㉣은 1부터 4까지의 서로 다른 숫자입니다. 다음을 만족하는 ㉠.㉡ 중에서 가장 큰 수를 구하세요.</p><p style=\"text-align:center\">7.3 − ㉠.㉡ = ㉢.㉣</p></div>",
          "answer": "4.2",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"2\"><ol><li>식을 바꾸면 ㉠.㉡ + ㉢.㉣ = 7.3입니다.</li><li>소수 첫째 자리: ㉡ + ㉣ = 3이고, 일의 자리: ㉠ + ㉢ = 7입니다.</li><li>1부터 4까지의 서로 다른 숫자 네 개를 모두 써서 이 조건을 만족하는 ㉠.㉡을 찾으면 4.2, 4.1, 3.2, 3.1입니다.</li><li>따라서 ㉠.㉡ 중에서 가장 큰 수는 4.2입니다.</li></ol></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"0\"><p>㉠, ㉡, ㉢, ㉣, ㉤, ㉥은 1부터 7까지의 서로 다른 숫자입니다. 다음을 만족하는 ㉠.㉡㉢ 중에서 가장 큰 수를 구하세요.</p><p style=\"text-align:center\">5.36 − ㉠.㉡㉢ = ㉣.㉤㉥</p></div>",
          "answer": "3.74",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"0\"><ol><li>식을 바꾸면 ㉠.㉡㉢ + ㉣.㉤㉥ = 5.36입니다.</li><li>소수 둘째 자리: ㉢ + ㉥ = 6, 소수 첫째 자리: ㉡ + ㉤ = 13, 일의 자리: ㉠ + ㉣ = 4입니다(받아올림을 생각합니다).</li><li>1부터 7까지의 서로 다른 숫자 여섯 개를 써서 이 조건을 만족하는 ㉠.㉡㉢을 모두 찾으면 3.74, 3.72, 3.64, 3.62, 1.74, 1.72, 1.64, 1.62입니다.</li><li>따라서 ㉠.㉡㉢ 중에서 가장 큰 수는 3.74입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"1\"><p>㉠, ㉡, ㉢, ㉣, ㉤, ㉥은 1부터 7까지의 서로 다른 숫자입니다. 다음을 만족하는 ㉠.㉡㉢ 중에서 가장 큰 수를 구하세요.</p><p style=\"text-align:center\">6.07 − ㉠.㉡㉢ = ㉣.㉤㉥</p></div>",
          "answer": "4.75",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"1\"><ol><li>식을 바꾸면 ㉠.㉡㉢ + ㉣.㉤㉥ = 6.07입니다.</li><li>소수 둘째 자리: ㉢ + ㉥ = 7, 소수 첫째 자리: ㉡ + ㉤ = 10, 일의 자리: ㉠ + ㉣ = 5입니다(받아올림을 생각합니다).</li><li>1부터 7까지의 서로 다른 숫자 여섯 개를 써서 이 조건을 만족하는 ㉠.㉡㉢을 모두 찾으면 4.75, 4.72, 4.35, 4.32, 1.75, 1.72, 1.35, 1.32입니다.</li><li>따라서 ㉠.㉡㉢ 중에서 가장 큰 수는 4.75입니다.</li></ol></div>"
        },
        {
          "prompt": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"2\"><p>㉠, ㉡, ㉢, ㉣, ㉤, ㉥은 1부터 7까지의 서로 다른 숫자입니다. 다음을 만족하는 ㉠.㉡㉢ 중에서 가장 큰 수를 구하세요.</p><p style=\"text-align:center\">9.76 − ㉠.㉡㉢ = ㉣.㉤㉥</p></div>",
          "answer": "7.45",
          "solution": "<div class=\"source6-original\" data-source-item-id=\"4-2-decimal-4-example-2\" data-pool-index=\"2\"><ol><li>식을 바꾸면 ㉠.㉡㉢ + ㉣.㉤㉥ = 9.76입니다.</li><li>소수 둘째 자리: ㉢ + ㉥ = 6, 소수 첫째 자리: ㉡ + ㉤ = 7, 일의 자리: ㉠ + ㉣ = 9입니다(받아올림을 생각합니다).</li><li>1부터 7까지의 서로 다른 숫자 여섯 개를 써서 이 조건을 만족하는 ㉠.㉡㉢을 모두 찾으면 7.45, 7.41, 7.35, 7.31, 2.45, 2.41, 2.35, 2.31입니다.</li><li>따라서 ㉠.㉡㉢ 중에서 가장 큰 수는 7.45입니다.</li></ol></div>"
        }
      ]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
