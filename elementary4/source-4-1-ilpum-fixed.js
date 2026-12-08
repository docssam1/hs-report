(() => {
  "use strict";

  function barGraph(title, unit, labels, values, max, step, labelStep, tickLabel = value => value, comparison) {
    const left = 38;
    const bottom = 162;
    const height = 132;
    const y = value => bottom - value * height / max;
    const grid = Array.from({ length: max / step + 1 }, (_, index) => {
      const value = index * step;
      const major = value % labelStep === 0;
      return `<path d="M${left} ${y(value)}H260" stroke="${major ? "#777" : "#aaa"}"/>` +
        (major ? `<text x="33" y="${y(value) + 4}" text-anchor="end" stroke="none">${tickLabel(value)}</text>` : "");
    }).join("");
    const bars = labels.map((label, index) => {
      const slot = (260 - left) / labels.length;
      const x = left + slot * (index + .5);
      const bar = (value, barX, width, fill) => value === null ? "" :
        `<rect class="ilpum-practice-bar" data-value="${value}" x="${barX}" y="${y(value)}" width="${width}" height="${bottom - y(value)}" fill="${fill}" stroke="#222"/>`;
      const plot = comparison
        ? bar(values[index], x - 16, 14, "#a8a8a8") + bar(comparison.values[index], x + 2, 14, "#fff")
        : bar(values[index], x - 11, 22, "#b5b5b5");
      return `${plot}<text x="${x}" y="180" text-anchor="middle" stroke="none">${label}</text>`;
    }).join("");
    const legend = comparison ? `<p class="graph-scale-note" style="text-align:center;margin:3px 0 0">■ ${comparison.labels[0]}　□ ${comparison.labels[1]}</p>` : "";
    return `<div class="graph-figure" data-four-up-balanced><p class="graph-scale-note graph-title">${title}</p><svg style="display:block;width:min(100%, 250px);margin:auto" viewBox="0 0 270 188" role="img" aria-label="${title} 막대그래프" font-size="10" fill="#222">
      <text x="20" y="18" text-anchor="middle" stroke="none">(${unit})</text>${grid}${bars}<path d="M${left} 30V${bottom}H260" fill="none" stroke="#222"/>
    </svg>${legend}</div>`;
  }

  function consonants() {
    // The paths keep each printed letter's line symmetry independent of the installed font.
    const glyphs = [
      ["ㄱ", "M3 4H17V17"], ["ㄴ", "M3 4V17H17"], ["ㄷ", "M17 4H3V17H17"], ["ㄹ", "M3 4H17V10H3V17H17"],
      ["ㅁ", "M3 4H17V17H3Z"], ["ㅂ", "M3 3V17H17V3M3 10H17"], ["ㅅ", "M10 3L3 17M10 3L17 17"],
      ["ㅇ", "M10 3a7 7 0 1 0 0 14a7 7 0 1 0 0 -14Z"], ["ㅈ", "M3 4H17M10 4L3 17M10 4L17 17"],
      ["ㅊ", "M8 2H12M3 6H17M10 6L3 18M10 6L17 18"], ["ㅋ", "M3 4H17V17M5 10H17"], ["ㅌ", "M17 4H3V17H17M3 10H16"],
      ["ㅍ", "M3 4H17M3 17H17M6 4V17M14 4V17"], ["ㅎ", "M8 2H12M3 5H17M10 8a6 5 0 1 0 0 10a6 5 0 1 0 0 -10Z"]
    ];
    const shapes = glyphs.map(([label, path], index) =>
      `<path data-glyph="${label}" d="${path}" transform="translate(${8 + 28 * (index % 7)} ${8 + 26 * Math.floor(index / 7)})"/>`);
    return `<div class="graph-figure" data-four-up-balanced><svg style="display:block;width:min(100%, 230px);margin:auto" viewBox="0 0 204 62" role="img" aria-label="ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ, ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ">
      <rect x="1" y="1" width="202" height="60" rx="2" fill="#f2f2f2" stroke="#555"/>
      <g fill="none" stroke="#222" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${shapes.join("")}</g>
    </svg></div>`;
  }

  function flipGrid(answer = false) {
    const given = [[3,0],[4,0],[4,2],[5,2],[5,3],[4,3],[4,4],[1,4],[1,2],[3,2]];
    const grid = (x, points, label) => {
      const lines = Array.from({ length: 6 }, (_, index) => {
        const step = index * 18;
        return `M0 ${step}H90M${step} 0V90`;
      }).join("");
      const polygon = points ? `<polygon data-flip-outline fill="none" stroke="#222" stroke-width="1.5" points="${points.map(([x,y]) => `${x*18},${y*18}`).join(" ")}"/>` : "";
      return `<g transform="translate(${x} 8)"><path d="${lines}" fill="none" stroke="#777" stroke-width=".7" stroke-dasharray="2 2"/>${polygon}<text x="45" y="106" text-anchor="middle" font-size="10" fill="#222" stroke="none">${label}</text></g>`;
    };
    return `<div class="graph-figure" data-four-up-balanced><svg style="display:block;width:min(100%, 260px);margin:auto" viewBox="0 0 223 122" role="img" aria-label="${answer ? "두 번 반사하여 옮긴 도형" : "잘못 움직인 도형과 답을 그릴 빈 격자"}">
      ${grid(5, given, "잘못 움직인 도형")}${grid(128, answer ? given.map(([x,y]) => [5-x,5-y]) : null, "바르게 움직인 도형")}
    </svg></div>`;
  }

  function calendar() {
    const days = ["일","월","화","수","목","금","토"];
    const headings = days.map((day, index) => `<text x="${20+34*index}" y="38" text-anchor="middle" stroke="none">${day}</text>`).join("");
    const lines = Array.from({ length: 8 }, (_, index) => `M${3+34*index} 25V142`).join("") +
      Array.from({ length: 7 }, (_, index) => `M3 ${25+19.5*index}H241`).join("");
    return `<div class="graph-figure" data-four-up-balanced><svg style="display:block;width:min(100%, 244px);margin:auto" viewBox="0 0 244 146" role="img" aria-label="6월 달력에서 둘째 줄부터 다섯째 줄까지 화요일 4칸이 칠해져 있다." font-size="10" fill="#222">
      <rect x="3" y="25" width="238" height="19.5" fill="#eee"/><rect x="71" y="64" width="34" height="78" fill="#b5b5b5"/>
      <text x="122" y="16" text-anchor="middle" stroke="none">6월</text>${headings}<path d="${lines}" fill="none" stroke="#555" stroke-width=".7"/>
    </svg></div>`;
  }

  function pascalDiagonals() {
    const rows = [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1],[1,5,10,10,5,1]];
    const text = (x,y,value) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" stroke="none">${value}</text>`;
    const arrows = rows.map((_, index) => {
      const y0 = 35+index*23;
      const run = Math.floor(index/2);
      const endX = 72+24*run;
      const endY = y0-23*run-21;
      const sum = Array.from({length:run+1}, (_, j) => rows[index-j][j]).reduce((a,b) => a+b, 0);
      return `<path d="M29 ${y0+19}L${endX} ${endY}" stroke="#555" stroke-dasharray="2 2" fill="none"/><path d="M${endX} ${endY}l-7 2l5 5Z" fill="#555"/>` +
        text(18,y0+21,["①","②","③","④","⑤","⑥"][index]) + text(endX+9,endY-4,sum);
    }).join("");
    const numbers = rows.flatMap((row, index) => row.map((value,col) => text(50+24*col,35+23*index,value))).join("");
    return `<div class="graph-figure" data-four-up-balanced><svg style="display:block;width:min(100%, 200px);margin:auto" viewBox="0 0 185 177" role="img" aria-label="수 삼각형의 여섯 대각선 화살표의 합은 차례로 1, 1, 2, 3, 5, 8이다." font-size="11" fill="#222">
      ${arrows}<g stroke="#fff" stroke-width="2.5" paint-order="stroke">${numbers}</g>${text(109,168,"⋮")}
    </svg></div>`;
  }

  window.HSE_ILPUM_41_BAR_GRAPH = barGraph;
  window.HSE_ILPUM_41_FIXED = [
    { unit: 1, page: 97, number: 10, abilityPage: 81, abilityNumber: 42, keyPage: 4, name: "귤을 모두 담는 데 필요한 상자 수",
      prompt: "귤 75600개를 큰 상자에 1000개씩, 작은 상자에 100개씩 담으려고 합니다. 귤을 모두 담으려면 상자가 적어도 몇 개 필요합니까?",
      answer: "81개", solution: "큰 상자 1개는 작은 상자 10개를 대신하므로 큰 상자에 먼저 최대한 담습니다. 75600개를 큰 상자 75개에 담으면 600개가 남습니다. 작은 상자 6개가 더 필요하므로 75+6=81(개)입니다." },
    { unit: 2, page: 125, number: 148, abilityPage: 101, abilityNumber: 114, keyPage: 47, name: "영화를 보는 동안 시곗바늘이 움직인 각도",
      prompt: "민성이가 영화를 보기 시작한 시각은 5시 30분이고 끝낸 시각은 7시 10분입니다. 영화를 보는 동안 긴바늘과 짧은바늘은 각각 몇 도 움직였습니까?",
      answer: "긴바늘 600°, 짧은바늘 50°", solution: "영화를 본 시간은 1시간 40분, 즉 100분입니다. 긴바늘은 1분에 6° 움직여 100×6°=600°입니다. 짧은바늘은 1분에 0.5° 움직여 100×0.5°=50°입니다." },
    { unit: 2, page: 126, number: 156, abilityPage: 100, abilityNumber: 105, keyPage: 48, name: "두 시곗바늘 사이의 각으로 시각 찾기",
      prompt: "긴바늘이 숫자 6을 가리킬 때 짧은바늘은 6과 11 사이에 있습니다. 두 바늘이 이루는 작은 각이 75°라면 몇 시 몇 분입니까?",
      answer: "8시 30분", solution: "긴바늘이 6을 가리키므로 30분입니다. 시계 숫자 사이의 각은 30°이고 75°=30°×2+15°입니다. 6에서 8과 9의 한가운데까지의 각이 75°이므로 8시 30분입니다." },
    { unit: 3, page: 130, number: 18, abilityPage: 103, abilityNumber: 6, keyPage: 54, name: "학생들이 5일 동안 마신 우유의 양",
      prompt: "예진이네 반 학생 28명이 매일 우유를 250 mL씩 마십니다. 예진이네 반 학생들이 5일 동안 마시는 우유는 모두 몇 mL입니까?",
      answer: "35000 mL", solution: "하루에 마시는 우유는 28×250=7000(mL)입니다. 5일 동안은 7000×5=35000(mL)입니다." },
    { unit: 3, page: 134, number: 46, abilityPage: 108, abilityNumber: 46, keyPage: 63, name: "이익과 판매액으로 버린 옥수수 수 구하기",
      prompt: "채소 가게에서 옥수수 120자루를 한 자루에 650원씩 샀습니다. 몇 자루가 썩어 버리고 나머지를 한 자루에 900원씩 모두 팔아 7500원의 이익을 얻었습니다. 썩어서 버린 옥수수는 몇 자루입니까?",
      answer: "25자루", solution: "옥수수를 사는 데 120×650=78000(원)을 썼습니다. 판매액은 78000+7500=85500(원)이므로 85500÷900=95(자루)를 팔았습니다. 버린 옥수수는 120−95=25(자루)입니다." },
    { unit: 3, page: 135, number: 58, abilityPage: 109, abilityNumber: 54, keyPage: 64, name: "거꾸로 계산해 바른 계산값 구하기",
      prompt: "어떤 수에 254를 더한 뒤 17을 곱해야 하는데, 잘못하여 254를 뺀 뒤 17을 곱했더니 374가 되었습니다. 바르게 계산하면 얼마입니까?",
      answer: "9010", solution: "374÷17=22는 어떤 수에서 254를 뺀 값입니다. 어떤 수는 22+254=276입니다. 바르게 계산하면 (276+254)×17=9010입니다." },
    { unit: 4, page: 140, number: 20, abilityPage: 123, abilityNumber: 63, keyPage: 71, name: "좌우로 뒤집어도 같은 자음 찾기",
      prompt: "한글은 1446년 세종대왕과 집현전 학자들이 만든 글자로, 자음과 모음으로 이루어져 있습니다. 아래 자음을 오른쪽으로 뒤집었을 때 처음과 모양이 같은 것은 모두 몇 개입니까?" + consonants(),
      answer: "8개", solution: "오른쪽으로 뒤집으면 왼쪽과 오른쪽이 서로 바뀝니다. 세로 가운데 선을 사이에 두고 양쪽 모양이 같은 자음은 ㅁ, ㅂ, ㅅ, ㅇ, ㅈ, ㅊ, ㅍ, ㅎ이므로 8개입니다." },
    { unit: 5, page: 157, number: 35, abilityPage: 130, abilityNumber: 33, keyPage: 96, name: "막대그래프로 지출을 읽고 남은 금액 구하기",
      prompt: "호영이가 가게에서 산 물건의 금액을 막대그래프로 나타냈습니다. 호영이가 원래 가지고 있던 돈이 10000원이라면 물건을 사고 남은 금액은 얼마입니까?" +
        barGraph("호영이가 산 물건의 금액", "원", ["빵", "우유", "과자", "아이스크림"], [1800, 2800, 2200, 1600], 3000, 200, 1000),
      answer: "1600원", solution: "눈금 5칸이 1000원이므로 한 칸은 200원입니다. 쓴 돈은 1800+2800+2200+1600=8400(원)입니다. 남은 돈은 10000−8400=1600(원)입니다." },
    { unit: 5, page: 158, number: 38, abilityPage: 131, abilityNumber: 36, keyPage: 97, name: "막대그래프를 보고 필요한 공책 묶음 수 구하기",
      prompt: "문구도매점에서 물건 한 묶음에 들어 있는 개수를 막대그래프로 나타냈습니다. 경원이네 반 학생 26명에게 공책을 3권씩 나누어 주려면 공책을 적어도 몇 묶음 사야 합니까?" +
        barGraph("한 묶음에 들어 있는 물건 수", "개", ["가위", "공책", "지우개", "풀"], [5, 10, 6, 3], 10, 1, 5),
      answer: "8묶음", solution: "필요한 공책은 26×3=78(권)입니다. 막대그래프에서 공책은 한 묶음에 10권입니다. 7묶음은 70권이라 모자라고 8묶음은 80권이므로 적어도 8묶음이 필요합니다." },
    { unit: 6, page: 163, number: 25, abilityPage: 133, abilityNumber: 11, keyPage: 104, name: "합이 210이 되는 규칙적인 덧셈 찾기",
      prompt: "세 수의 덧셈을 2+4+6, 4+6+8, 6+8+10, 8+10+12, 10+12+14, …와 같이 늘어놓습니다. 합이 210이 되는 덧셈을 구하여라.",
      answer: "68+70+72", solution: "가운데 수보다 2 작은 수와 2 큰 수를 더하므로 세 수의 합은 가운데 수의 3배입니다. 210÷3=70이므로 덧셈은 68+70+72입니다." },
    { unit: 4, page: 142, label: "확인학습 36번", name: "잘못 뒤집은 도형을 보고 바르게 뒤집은 도형 그리기",
      prompt: "어떤 도형을 왼쪽으로 뒤집어야 하는데 잘못하여 아래쪽으로 뒤집었습니다. 왼쪽 그림이 잘못 뒤집은 도형입니다. 오른쪽 격자에 바르게 뒤집은 도형을 그려 보세요." + flipGrid(),
      answer: "정답 그림 참고", answerVisual: flipGrid(true),
      solution: "잘못 움직인 도형을 다시 아래쪽으로 뒤집으면 처음 도형이 됩니다. 처음 도형을 왼쪽으로 뒤집으세요. 두 뒤집기를 차례로 하면 잘못 움직인 도형을 격자의 가운데 점을 중심으로 180° 돌린 모양과 같습니다." },
    { unit: 5, page: 158, label: "확인학습 40번", name: "가지고 있는 형광펜 색 수로 빈 막대 값 구하기",
      prompt: "승원이네 반 학생들이 가지고 있는 형광펜을 색깔별로 조사했습니다. 한 가지 색만 가지고 있는 학생은 5명, 두 가지 색은 3명, 세 가지 색은 4명, 네 가지 색 모두는 5명입니다. 분홍색 형광펜을 가진 학생은 몇 명입니까?" +
        barGraph("형광펜 색깔별 학생 수", "명", ["노랑","분홍","파랑","녹색"], [10,null,11,9], 14, 1, 5),
      answer: "13명", solution: "가진 색의 수만큼 한 사람을 세면 1×5+2×3+3×4+4×5=43명입니다. 그래프에서 노랑, 파랑, 녹색을 가진 학생을 더하면 10+11+9=30명입니다. 따라서 분홍색을 가진 학생은 43−30=13명입니다." },
    { unit: 6, page: 78, label: "예제 3-1", name: "달력에서 칠한 날짜의 합으로 마지막 날의 요일 구하기",
      prompt: "그림은 어느 해 6월의 달력입니다. 칠한 부분의 날짜를 모두 더하면 66입니다. 이달의 마지막 날은 무슨 요일입니까?" + calendar(),
      answer: "금요일", solution: "칠한 칸은 한 주 간격으로 이어진 화요일 네 칸입니다. 첫 날짜를 구하려면 66에서 날짜 사이의 차를 더한 7+14+21=42를 빼고 4로 나눕니다. 첫 날짜는 6일이므로 칠한 날짜는 6일, 13일, 20일, 27일입니다. 27일이 화요일이므로 30일은 금요일입니다." },
    { unit: 6, page: 85, label: "Mission 3", name: "수 삼각형의 열 번째 화살표가 지나는 수의 합",
      prompt: "그림에 규칙적으로 배열한 수를 화살표를 따라 더합니다. 열 번째 화살표가 지나는 수를 더한 값을 구하세요." + pascalDiagonals(),
      answer: "55", solution: "삼각형의 각 수는 바로 위 양쪽의 두 수를 더한 것입니다. 화살표의 방향으로 모아 보면 앞의 두 화살표 합이 다음 화살표의 합이 됩니다. 여섯 번째까지 1, 1, 2, 3, 5, 8이므로 일곱 번째부터 13, 21, 34, 55입니다. 열 번째 합은 55입니다." }
  ];
})();
