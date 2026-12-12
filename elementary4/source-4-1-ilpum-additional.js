(() => {
  "use strict";
  const graph = window.HSE_ILPUM_41_BAR_GRAPH;
  const kit = window.HSE_FIGURE_KIT;
  if (!kit) throw new Error("figure-kit.js를 먼저 불러와야 합니다.");

  const rows = (...items) => items.map(item => `<div>${item}</div>`).join("");
  const steps = (...items) => items.join("<br>");
  const cards = (...values) => `<div class="number-cards">${values.map(value => `<span class="number-card">${value}</span>`).join(" ")}</div>`;
  function digitCards(values) {
    const width = values.length * 38;
    const marks = values.map((value, index) => `<g transform="translate(${index*38+3} 3)"><rect width="32" height="32" fill="white" stroke="#222" stroke-width="1.2"/><text x="16" y="22" text-anchor="middle" font-size="16" fill="#222" stroke="none">${value}</text></g>`).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 ${width} 38" role="img" aria-label="숫자 카드 ${values.join(", ")}" style="display:block;width:min(100%,400px);height:auto;margin:8px auto">${marks}</svg></div>`;
  }
  function p24Intersection(p, a, q, b) {
    const radA = a * Math.PI / 180, radB = b * Math.PI / 180;
    const u = [Math.cos(radA), Math.sin(radA)], v = [Math.cos(radB), Math.sin(radB)];
    const cross = (x, y) => x[0] * y[1] - x[1] * y[0];
    const delta = [q[0] - p[0], q[1] - p[1]], t = cross(delta, v) / cross(u, v);
    return [p[0] + t * u[0], p[1] + t * u[1]];
  }
  function p24Point([x, y], offsetX = 24, baseY = 210) { return [x + offsetX, baseY - y]; }
  /* 각 표시: start → end 중 작은 쪽 각에 호를 그리고(반시계 순서로 맞춰) 숫자는 kit이 두 변 사이에 놓는다 */
  function p24Mark(point, start, end, label = "", options = {}, offsetX = 24, baseY = 210) {
    const delta = ((end - start + 540) % 360) - 180;
    const from = delta > 0 ? start : start + delta;
    return kit.angleMark({ v: p24Point(point, offsetX, baseY), from, to: from + Math.abs(delta), label, font: 12, ...options });
  }
  function p24Arc(point, start, end, radius = 12, offsetX = 24, baseY = 210) {
    return p24Mark(point, start, end, "", { r: radius }, offsetX, baseY);
  }
  function p24TriangleSum({ apex = 105, right = 25, inner = 50 } = {}) {
    const left = 180 - apex - right, base = 260, L = [0, 0], D = [base, 0];
    const G = p24Intersection(L, left, D, 180 - right), F = [base * .66, 0];
    const N = p24Intersection(F, 180 - inner, D, 180 - right);
    const g = p24Point(G), l = p24Point(L), d = p24Point(D), f = p24Point(F), n = p24Point(N);
    const marks = p24Mark(G, 180 + left, 360 - right, `${apex}°`, { r: 13 }) + p24Mark(D, 180 - right, 180, `${right}°`)
      + p24Mark(F, 180 - inner, 180, `${inner}°`, { r: 13 }) + p24Mark(N, 180 - right, 360 - inner, "", { r: 11 });
    const names = kit.pointLabel(g, 100, "ㄱ") + kit.pointLabel(l, 205, "ㄴ") + kit.pointLabel(d, -25, "ㄷ")
      + kit.pointLabel(n, 90 - right, "ㄹ") + kit.pointLabel(f, 270, "ㅁ");
    return `<div data-four-up-balanced><svg viewBox="0 0 320 238" role="img" aria-label="삼각형 ㄱㄴㄷ의 변 ㄱㄷ 위의 점 ㄹ과 밑변 위의 점 ㅁ을 이은 그림. 각 ㄱ ${apex}도, 각 ㄷ ${right}도, 각 ㄴㅁㄹ ${inner}도" style="display:block;width:min(100%,320px);height:auto;margin:6px auto"><path d="M${g[0]} ${g[1]}L${l[0]} ${l[1]}L${d[0]} ${d[1]}Z M${f[0]} ${f[1]}L${n[0]} ${n[1]}" fill="none" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>${marks}${names}</svg></div>`;
  }
  function p24CrossingAngles({ outer = 100, left = 25, right = 50, top = 30 } = {}) {
    const innerLeft = 180 - outer - right, outerLeft = innerLeft + left;
    const base = 260, N = [0, 0], D = [base, 0];
    const G = p24Intersection(N, outerLeft, D, 180 - right);
    const M = p24Intersection(N, innerLeft, D, 180 - right);
    const R = p24Intersection(G, 360 - right - top, [0, 0], 0);
    const B = p24Intersection(N, innerLeft, G, 360 - right - top);
    const q = Object.fromEntries(Object.entries({ G, N, D, M, R, B }).map(([key, pt]) => [key, p24Point(pt)]));
    const marks = p24Mark(N, innerLeft, outerLeft, `${left}°`) + p24Mark(M, 180 + innerLeft, 360 - right, `${outer}°`, { r: 13 })
      + p24Mark(D, 180 - right, 180, `${right}°`, { r: 14 }) + p24Mark(G, 360 - right - top, 360 - right, `${top}°`)
      + p24Mark(G, 180 + outerLeft, 360 - right - top, "", { r: 17 });
    const names = kit.pointLabel(q.G, 95, "ㄱ") + kit.pointLabel(q.N, 205, "ㄴ") + kit.pointLabel(q.D, -25, "ㄷ")
      + kit.pointLabel(q.R, 270, "ㄹ") + kit.pointLabel(q.M, 90 - right, "ㅁ") + kit.pointLabel(q.B, 150, "ㅂ", { off: 12 });
    return `<div data-four-up-balanced><svg viewBox="0 0 320 238" role="img" aria-label="삼각형 ㄱㄴㄷ 안에서 선분 ㄴㅁ과 ㄱㄹ이 점 ㅂ에서 만나는 그림, 각 표시는 ${left}도, ${outer}도, ${right}도, ${top}도" style="display:block;width:min(100%,320px);height:auto;margin:6px auto"><path d="M${q.G.join(' ')}L${q.N.join(' ')}L${q.D.join(' ')}Z M${q.N.join(' ')}L${q.M.join(' ')} M${q.G.join(' ')}L${q.R.join(' ')}" fill="none" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>${marks}${names}</svg></div>`;
  }
  function p24NestedTriangles({ outer = 80, inner = 95 } = {}) {
    const half = 125, h1 = half / Math.tan(outer * Math.PI / 360), h2 = half / Math.tan(inner * Math.PI / 360), base = 195;
    const yOuter = base - h1, yInner = base - h2;
    const outerBase = (180 - outer) / 2, innerBase = (180 - inner) / 2, side = Math.hypot(half, h2), r = side * .52;
    const leftAt = kit.point(kit.point([30, base], r, outerBase), 16, outerBase + 90);
    const rightAt = kit.point(kit.point([280, base], r, 180 - outerBase), 16, 90 - outerBase);
    const marks = kit.angleMark({ v: [155, yOuter], from: 180 + outerBase, to: 360 - outerBase, label: `${outer}°`, font: 12, r: 10, labelAt: [155 + 31, yOuter + 3], leader: true })
      + kit.angleMark({ v: [155, yInner], from: 180 + innerBase, to: 360 - innerBase, label: `${inner}°`, font: 12, r: 12 })
      + kit.angleMark({ v: [30, base], from: innerBase, to: outerBase, label: "㉠", font: 13, r, labelAt: leftAt, leader: true })
      + kit.angleMark({ v: [280, base], from: 180 - outerBase, to: 180 - innerBase, label: "㉡", font: 13, r, labelAt: rightAt, leader: true });
    const names = kit.pointLabel([155, yOuter], 115, "ㄱ") + kit.pointLabel([30, base], 205, "ㄴ") + kit.pointLabel([280, base], -25, "ㄷ") + kit.pointLabel([155, yInner], 90, "ㄹ", { off: 9, font: 11 });
    return `<div data-four-up-balanced><svg viewBox="0 0 310 220" role="img" aria-label="같은 밑변을 가진 큰 삼각형과 안쪽 삼각형, 꼭짓각은 각각 ${outer}도와 ${inner}도" style="display:block;width:min(100%,310px);height:auto;margin:6px auto"><path d="M30 ${base}L155 ${yOuter}L280 ${base}Z M30 ${base}L155 ${yInner}L280 ${base}" fill="none" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>${marks}${names}</svg></div>`;
  }
  function p24AngleBisectors({ apex = 90 } = {}) {
    const halfBase = 112, height = halfBase / Math.tan(apex * Math.PI / 360), base = 214;
    const side = Math.hypot(halfBase, height), radius = halfBase * height / (halfBase + side), rY = base - radius;
    const top = base - height, baseAngle = (180 - apex) / 2, inner = Math.atan2(radius, halfBase) * 180 / Math.PI;
    const apexMark = apex === 90 ? kit.rightMark({ v: [150, top], a: 180 + baseAngle, b: 360 - baseAngle, size: 9 })
      : kit.angleMark({ v: [150, top], from: 180 + baseAngle, to: 360 - baseAngle, label: `${apex}°`, font: 12, r: 13 });
    const names = kit.pointLabel([150, top], 90, "ㄱ") + kit.pointLabel([38, base], 205, "ㄴ") + kit.pointLabel([262, base], -25, "ㄷ") + kit.pointLabel([150, rY], 90, "ㄹ", { off: 10 });
    return `<div data-four-up-balanced><svg viewBox="0 0 300 245" role="img" aria-label="꼭짓각 ${apex}도인 삼각형의 밑각 두 개를 각각 이등분한 선분이 안쪽 점 ㄹ에서 만나는 그림" style="display:block;width:min(100%,300px);height:auto;margin:6px auto"><path d="M38 ${base}L150 ${top}L262 ${base}Z M38 ${base}L150 ${rY}L262 ${base}" fill="none" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>${apexMark}${kit.angleMark({ v: [150, rY], from: 180 + inner, to: 360 - inner, r: 16 })}${names}</svg></div>`;
  }
  function ilpumMissionProtractor() {
    const cx=170,cy=146,r=112;
    const ticks=Array.from({length:19},(_,i)=>{const a=i*10*Math.PI/180,x1=cx+r*Math.cos(a),y1=cy-r*Math.sin(a),x2=cx+(r-(i%3===0?12:6))*Math.cos(a),y2=cy-(r-(i%3===0?12:6))*Math.sin(a);return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#222" stroke-width=".8"/>`}).join("");
    const labels=[0,30,60,90,120,150,180].map(d=>{const a=d*Math.PI/180,x=cx+(r-23)*Math.cos(a),y=cy-(r-23)*Math.sin(a);return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="9" fill="#222" stroke="none">${d}</text>`}).join("");
    const rays=[[180,"ㄱ"],[160,"ㄴ"],[130,"ㄷ"],[70,"ㄹ"]].map(([d,label])=>{const a=Number(d)*Math.PI/180,x=cx+85*Math.cos(a),y=cy-85*Math.sin(a),out=d===180?r+12:98,tx=cx+out*Math.cos(a),ty=cy-out*Math.sin(a);return `<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#222"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="11" fill="#222" stroke="none">${label}</text>`}).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 340 170" role="img" aria-label="각도기 위에서 각 ㄴㅇㄷ과 ㄷㅇㄹ을 읽는 그림" style="display:block;width:min(100%,330px);margin:8px auto"><path d="M${cx-r} ${cy}A${r} ${r} 0 0 1 ${cx+r} ${cy}M${cx-r} ${cy}H${cx+r}" fill="none" stroke="#555" stroke-width=".9"/>${ticks}${labels}${rays}<circle cx="${cx}" cy="${cy}" r="2.4" fill="#222"/><text x="${cx}" y="${cy+15}" text-anchor="middle" font-size="10" fill="#222" stroke="none">ㅇ</text></svg></div>`;
  }
  function ilpumMissionCopyAngle(answer=false) {
    const source=`<path d="M48 104L68 28M48 104L128 142"/><path d="M55 84A22 22 0 0 1 68 112" stroke-width="1"/>`;
    const target=answer?`<path d="M248 140L174 103M248 140L309 60"/><path d="M222 129A28 28 0 0 1 263 116" stroke-width="1"/>${kit.text(240, 104, "100°", { font: 11 })}`:`<path d="M184 108L274 145"/>`;
    return `<div data-four-up-balanced><svg viewBox="0 0 330 175" role="img" aria-label="왼쪽의 100도 각을 오른쪽 선분 끝점에서 같은 크기로 작도하는 그림" style="display:block;width:min(100%,310px);margin:8px auto" fill="none" stroke="#222" stroke-width="1.6"><g>${source}</g><text x="145" y="96" font-size="20" fill="#222" stroke="none">→</text>${target}${answer?`<text x="145" y="18" font-size="11" fill="#222" stroke="none">100° 작도 예</text><text x="165" y="101" font-size="11" fill="#222" stroke="none">ㄱ</text><text x="280" y="154" font-size="11" fill="#222" stroke="none">ㄴ</text><text x="305" y="55" font-size="11" fill="#222" stroke="none">ㄷ</text>`:`<text x="168" y="100" font-size="11" fill="#222" stroke="none">ㄱ</text><text x="278" y="151" font-size="11" fill="#222" stroke="none">ㄴ</text><text x="304" y="77" font-size="11" fill="#222" stroke="none">ㄷ</text>`}</svg></div>`;
  }
  function ilpumMissionFourShapes() {
    return `<div data-four-up-balanced><svg viewBox="0 0 390 150" role="img" aria-label="각의 개수를 비교하는 다섯 도형 보기" style="display:block;width:min(100%,360px);margin:8px auto" fill="#ddd" stroke="#222" stroke-width="1.4"><path d="M32 34H65Q70 34 70 40Q70 46 78 46H80V77H78Q70 77 70 83Q70 90 64 90H32Q25 90 25 83Q25 77 18 77V46Q25 46 25 40Q25 34 32 34Z"/><path d="M107 90V50Q107 32 125 32H155Q173 32 173 50V90Z"/><path d="M205 73L257 34L257 68L225 91Z"/><path d="M30 132V104H95V124Q72 127 54 132Z"/><path d="M123 132V114L135 101H155L168 114V132Z"/><g fill="#222" stroke="none" font-size="11"><text x="8" y="25" stroke="none">①</text><text x="98" y="25" stroke="none">②</text><text x="196" y="25" stroke="none">③</text><text x="8" y="101" stroke="none">④</text><text x="113.5" y="99.3" stroke="none">⑤</text></g></svg></div>`;
  }
  function ilpumMissionSixRays() {
    const cx=190,cy=100,len=74;
    const rays=[[180,"ㄱ"],[0,"ㄴ"],[143,"ㄹ"],[105,"ㅁ"],[60,"ㅂ"],[300,"ㅅ"],[215,"ㅇ"]].map(([d,label])=>{const a=Number(d)*Math.PI/180,x=cx+len*Math.cos(a),y=cy-len*Math.sin(a),tx=cx+(len+15)*Math.cos(a),ty=cy-(len+15)*Math.sin(a);return `<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#222" stroke-width="1.4"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="12" fill="#222" stroke="none">${label}</text>`}).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 390 205" role="img" aria-label="선분 ㄱㄴ 위의 점 ㄷ에서 다섯 반직선 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ, ㄷㅇ을 그은 그림">${rays}<circle cx="${cx}" cy="${cy}" r="2.5" fill="#222"/>${kit.pointLabel([cx, cy], 257, "ㄷ", { off: 15 })}</svg></div>`;
  }

  function ilpumMissionEightAngles() {
    return `<div data-four-up-balanced><svg viewBox="0 0 440 300" role="img" aria-label="둥근 사각형 안에 세 선이 한 점에서 만나고, 두 선분이 다른 세 교점에서 만나는 그림" style="display:block;width:min(100%,420px);margin:8px auto" fill="none" stroke="#222" stroke-width="1.5" stroke-linecap="round"><rect x="10" y="10" width="420" height="280" rx="42"/><path d="M90 48L400 237.647 M150 20L235 292 M215 20L95 260 M30 130L200.711 182.275 M45 270L400 70"/></svg></div>`;
  }

  function p23Point(cx, cy, radius, degrees) {
    const rad = degrees * Math.PI / 180;
    return [cx + radius * Math.cos(rad), cy - radius * Math.sin(rad)];
  }
  function p23Line(cx, cy, radius, degrees) {
    const a = p23Point(cx, cy, radius, degrees), b = p23Point(cx, cy, radius, degrees + 180);
    return `M${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}`;
  }
  function p23Ray(cx, cy, radius, degrees) {
    const p = p23Point(cx, cy, radius, degrees);
    return `M${cx} ${cy}L${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
  }
  function p23AngleMark(cx, cy, radius, from, to, label, options = {}) {
    const delta = ((to - from + 540) % 360) - 180;
    const start = delta > 0 ? from : from + delta;
    return kit.angleMark({ v: [cx, cy], from: start, to: start + Math.abs(delta), label, font: 13, r: radius, ...options });
  }
  function ilpumP23Mission1(given = 115) {
    const cx=180,cy=105, upper=180-given, lower=upper+180;
    return `<div data-four-up-balanced><svg viewBox="0 0 360 235" role="img" aria-label="수평선과 비스듬한 직선, 수평선에 수직인 아래쪽 반직선이 만나는 그림. 왼쪽 위 각 ${given}도, 비스듬한 직선과 수직 반직선 사이의 각 ㉠"><g fill="none" stroke="#222" stroke-width="1.6" stroke-linecap="round"><path d="M35 ${cy}H325"/><path d="${p23Line(cx,cy,100,upper)}"/><path d="${p23Ray(cx,cy,112,270)}"/></g>${kit.rightMark({ v: [cx, cy], a: 270, b: 0, size: 10 })}${p23AngleMark(cx,cy,null,upper,180,`${given}°`)}${p23AngleMark(cx,cy,null,lower,270,"㉠")}</svg></div>`;
  }
  function ilpumP23Mission3(left = 30, right = 40) {
    const northwest=180-left, northeast=90-right, cx=190, cy=128, radius=100, v=[cx,cy];
    const marks = kit.rightMark({ v, a: 0, b: 90, size: 7 })
      + kit.angleMark({ v, from: northwest, to: 180, label: `${left}°`, font: 13 })
      + kit.angleMark({ v, from: northeast, to: 90, label: `${right}°`, font: 13, r: 13, minD: 40 })
      + kit.angleMark({ v, from: northeast, to: northwest, label: "㉠", font: 13, r: 21, within: [90, northwest], minD: 40 })
      + kit.angleMark({ v, from: 0, to: northwest, label: "㉡", font: 13, r: 28, within: [0, northeast] })
      + kit.angleMark({ v, from: 180, to: 360 + northeast, label: "㉢", font: 13, r: 16, within: [205, 335] });
    return `<div data-four-up-balanced><svg viewBox="0 0 380 220" role="img" aria-label="수평선과 수직선, 왼쪽 수평선과 ${left}도인 사선, 수직선과 ${right}도인 오른쪽 사선. 표시된 세 각 중 하나는 큰 쪽 각"><g fill="none" stroke="#222" stroke-width="1.5" stroke-linecap="round"><path d="M25 ${cy}H355"/><path d="${p23Ray(cx,cy,radius,90)}"/><path d="${p23Ray(cx,cy,radius,northwest)}"/><path d="${p23Ray(cx,cy,radius,northeast)}"/></g>${marks}</svg></div>`;
  }
  function ilpumP23Mission5(left = 70, right = 26, ratio = 3) {
    const x=(180-left-right)/(ratio+1), northwest=180-left, vertical=northwest-x, northeast=vertical-ratio*x;
    const cx=190,cy=135, v=[cx,cy], ray=(angle,label)=>{const p=p23Point(cx,cy,100,angle);return `<path d="M${cx} ${cy}L${p[0].toFixed(1)} ${p[1].toFixed(1)}" fill="none" stroke="#222" stroke-width="1.5" stroke-linecap="round"/>${kit.pointLabel(p, angle, label)}`;};
    return `<div data-four-up-balanced><svg viewBox="0 0 380 220" role="img" aria-label="직선 위의 점 ㄹ에서 반직선 ㄹㄱ, ㄹㄴ, ㄹㄷ을 그은 그림. 왼쪽 각 ${left}도, 오른쪽 각 ${right}도"><path d="M25 ${cy}H355" fill="none" stroke="#222" stroke-width="1.5" stroke-linecap="round"/>${ray(northwest,"ㄱ")}${ray(vertical,"ㄴ")}${ray(northeast,"ㄷ")}${kit.angleMark({ v, from: northwest, to: 180, label: `${left}°`, font: 13, r: 14 })}${kit.angleMark({ v, from: 0, to: northeast, label: `${right}°`, font: 13 })}${kit.pointLabel(v, 270, "ㄹ", { off: 13 })}</svg></div>`;
  }
  function ilpumP23Mission7(firstRatio = 3, lastRatio = 4) {
    const y=90/(lastRatio-1), x=(90-y)/(firstRatio+1), n=180-firstRatio*x, d=n-x;
    const cx=190,cy=150, v=[cx,cy], ray=(angle,label)=>{const p=p23Point(cx,cy,100,angle);return `<path d="M${cx} ${cy}L${p[0].toFixed(1)} ${p[1].toFixed(1)}" fill="none" stroke="#222" stroke-width="1.5" stroke-linecap="round"/>${kit.pointLabel(p, angle, label, { off: 13 })}`;};
    return `<div data-four-up-balanced><svg viewBox="0 0 380 215" role="img" aria-label="직선 ㄱㅁ 위의 점 ㅂ에서 반직선 ㅂㄴ, ㅂㄷ, ㅂㄹ을 그은 그림. 각 ㄹㅂㅁ은 직각">${ray(180,"ㄱ")}${ray(n,"ㄴ")}${ray(d,"ㄷ")}${ray(90,"ㄹ")}${ray(0,"ㅁ")}${kit.rightMark({ v, a: 0, b: 90, size: 10 })}${kit.pointLabel(v, 270, "ㅂ", { off: 13 })}</svg></div>`;
  }
  function ilpumMissionTriangleAngles() {
    return `<div data-four-up-balanced><svg viewBox="0 0 210 185" role="img" aria-label="삼각형 안의 세 바깥 꼭짓점에서 내부 두 점으로 이어진 선분과 교차점" style="display:block;width:min(100%,220px);margin:8px auto" fill="none" stroke="#222" stroke-width="1.5" stroke-linejoin="round"><path d="M86 12L20 166L190 166Z M86 12L86 80L20 166 M86 80L190 166 M86 12L119 92 M20 166L119 92 M119 92L190 166"/><text x="86" y="7" text-anchor="middle" font-size="11" fill="#222" stroke="none">ㄱ</text><text x="12" y="174" font-size="11" fill="#222" stroke="none">ㄴ</text><text x="194" y="170" font-size="11" fill="#222" stroke="none">ㄷ</text></svg></div>`;
  }
  function ilpumExampleAngleSource() {
    return `<div data-four-up-balanced><svg viewBox="0 0 360 185" role="img" aria-label="꼭짓점에서 벌어진 두 반직선의 각을 재는 그림과 135도 각을 그릴 선분" style="display:block;width:min(100%,340px);margin:8px auto" fill="none" stroke="#222" stroke-width="1.7"><text x="20" y="20" font-size="12" fill="#222" stroke="none">(1)</text><path d="M45 92L185 18M45 92L176 166"/><text x="215" y="20" font-size="12" fill="#222" stroke="none">(2) 135°</text><path d="M220 124H340"/></svg></div>`;
  }
  function ilpumExampleAngleAnswer() {
    return `<div data-four-up-balanced><svg viewBox="0 0 390 205" role="img" aria-label="첫째 각은 약 55도이며 둘째는 선분 끝점에서 135도로 그린 예시" style="display:block;width:min(100%,370px);margin:8px auto" fill="none" stroke="#222" stroke-width="1.7"><text x="10" y="18" font-size="12" fill="#222" stroke="none">(1) 약 55°</text><path d="M35 91L160 25M35 91L147 159"/><path d="M58 79A27 27 0 0 1 58 102" stroke-width="1.2"/><text x="74" y="95" font-size="11" fill="#222" stroke="none">55°</text><text x="205" y="18" font-size="12" fill="#222" stroke="none">(2) 135° 작도 예</text><path d="M220 148H365M220 148L118 46"/><path d="M250 148A30 30 0 0 0 198.8 126.8" stroke-width="1.2"/><text x="239" y="111" font-size="11" fill="#222" stroke="none">135°</text><circle cx="220" cy="148" r="2.4" fill="#222"/></svg></div>`;
  }
  function ilpumExampleRayDiagram() {
    const cx=190,cy=100,len=72;
    const rays=[[180,"ㄱ"],[0,"ㄴ"],[145,"ㄹ"],[58,"ㅁ"],[300,"ㅂ"],[235,"ㅅ"]].map(([degree,label])=>{
      const rad=Number(degree)*Math.PI/180,x=cx+len*Math.cos(rad),y=cy-len*Math.sin(rad),tx=cx+(len+16)*Math.cos(rad),ty=cy-(len+16)*Math.sin(rad);
      return `<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#222" stroke-width="1.5"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="13" fill="#222" stroke="none">${label}</text>`;
    }).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 390 205" role="img" aria-label="선분 ㄱㄴ 위의 점 ㄷ에서 네 반직선 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ을 그은 그림" style="display:block;width:min(100%,360px);margin:8px auto">${rays}<circle cx="190" cy="100" r="2.5" fill="#222"/>${kit.pointLabel([190, 100], 267, "ㄷ", { off: 15 })}</svg></div>`;
  }

  function angleRaysFigure() {
    const cx=220,cy=175,v=[cx,cy], angles=[180,157,137,115,80], lengths=[175,164,160,152,148], labels=["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ"];
    const rays=angles.map((angle,index)=>{const p=kit.point(v,lengths[index],angle);return `<path d="M${cx} ${cy}L${p[0].toFixed(1)} ${p[1].toFixed(1)}" stroke="#222" stroke-width="1.5"/>${kit.pointLabel(p,angle,labels[index],{off:12,font:14})}`}).join("");
    return `<div data-four-up-balanced><svg viewBox="20 8 260 190" role="img" aria-label="한 점에서 왼쪽으로 퍼지는 다섯 반직선" style="display:block;width:min(100%,260px);margin:8px auto" fill="#222">${rays}<circle cx="${cx}" cy="${cy}" r="2.5"/>${kit.pointLabel(v,295,"ㅇ",{off:15,font:14})}</svg></div>`;
  }
  function diagonalPolygonFigure() {
    return `<div data-four-up-balanced><svg viewBox="0 0 420 170" role="img" aria-label="사각형 안에 꼭짓점 두 개를 잇는 대각선이 그어진 도형" style="display:block;width:min(100%,360px);margin:8px auto"><path d="M35 25H385L325 140H35Z M35 25L325 140" fill="none" stroke="#222" stroke-width="1.6"/></svg></div>`;
  }
  function dotGridFigure(withAngles=false) {
    const dots=[];
    for(let row=0;row<5;row++)for(let col=0;col<13;col++)dots.push(`<circle cx="${18+col*28}" cy="${18+row*28}" r="2.5" fill="#222"/>`);
    const angles=withAngles?`<path d="M74 130H158 M74 130L133 71 M242 130H326 M242 130L183 71" fill="none" stroke="#222" stroke-width="2"/><path d="M94 130A20 20 0 0 0 88 116 M262 130A20 20 0 0 0 228 116" fill="none" stroke="#222" stroke-width="1.3"/><text x="105" y="166" text-anchor="middle" font-size="11" fill="#222" stroke="none">예각</text><text x="284" y="166" text-anchor="middle" font-size="11" fill="#222" stroke="none">둔각</text>`:"";
    return `<div data-four-up-balanced><svg viewBox="0 0 380 ${withAngles?172:160}" role="img" aria-label="${withAngles?"예각과 둔각을 그린 점판 예시":"각을 그릴 수 있는 점판"}" style="display:block;width:min(100%,420px);margin:8px auto"><rect x="5" y="5" width="370" height="145" fill="white" stroke="#222"/>${dots.join("")}${angles}</svg></div>`;
  }
  function rightAnglePartitionFigure(labels, { vertex = "", arc = null } = {}) {
    const ox=35,oy=145,len=125;
    const rays=labels.map((label,index)=>{const angle=index*90/(labels.length-1),radians=angle*Math.PI/180,x=ox+len*Math.cos(radians),y=oy-len*Math.sin(radians),tx=ox+(len+15)*Math.cos(radians),ty=oy-(len+15)*Math.sin(radians);return `<path d="M${ox} ${oy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#222"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="12" fill="#222" stroke="none">${label}</text>`}).join("");
    const step=90/(labels.length-1);
    const mark=arc?kit.angleMark({ v:[ox,oy], from:labels.indexOf(arc[1])*step, to:labels.indexOf(arc[0])*step, r:22 }):"";
    const name=vertex?kit.pointLabel([ox,oy],225,vertex,{off:13}):"";
    return `<div data-four-up-balanced><svg viewBox="0 -8 185 175" role="img" aria-label="직각을 같은 크기로 나눈 각" style="display:block;width:min(100%,230px);margin:8px auto">${rays}<path d="M${ox} ${oy-10}H${ox+10}V${oy}" fill="none" stroke="#222"/>${mark}${name}</svg></div>`;
  }
  function ferrisWheelFigure() {
    const cx=110,cy=110,r=72;
    const labels=[5,6,7,8,1,2,3,4];
    const seats=labels.map((label,index)=>{const angle=(index*45-90)*Math.PI/180,x=cx+r*Math.cos(angle),y=cy+r*Math.sin(angle);return `<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#222"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="white" stroke="#222"/><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" font-size="11" stroke="none">${label}</text>`}).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 220 220" role="img" aria-label="8개의 관람차 칸이 같은 간격으로 놓인 원" style="display:block;width:min(100%,220px);margin:8px auto"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#222"/>${seats}<circle cx="${cx}" cy="${cy}" r="5" fill="#222"/></svg></div>`;
  }
  function wheelRotationFigure() {
    return `<div data-four-up-balanced><svg viewBox="0 0 140 115" role="img" aria-label="바늘이 중심에 고정된 원판" style="display:block;width:min(100%,160px);margin:8px auto"><circle cx="65" cy="58" r="48" fill="white" stroke="#222" stroke-width="1.4"/><path d="M65 58V12" stroke="#222" stroke-width="2"/><circle cx="65" cy="58" r="3" fill="#222"/><path d="M114 45A51 51 0 0 1 96 96" fill="none" stroke="#222"/><path d="M91 90L96 96L103 92" fill="none" stroke="#222"/></svg></div>`;
  }
  function angleClassificationFigure() {
    const degrees=[36,58,90,125,80,90,120,70,110,90,65,45],labels=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫"];
    const cells=degrees.map((degree,index)=>{const col=index%4,row=Math.floor(index/4),x=col*108+18,y=row*82+63,r=35,rad=degree*Math.PI/180,ex=x+r*Math.cos(rad),ey=y-r*Math.sin(rad);return `<g><path d="M${x} ${y}h${r} M${x} ${y}L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="#222" stroke-width="1.4"/><path d="M${x+15} ${y}A15 15 0 0 0 ${(x+15*Math.cos(rad)).toFixed(1)} ${(y-15*Math.sin(rad)).toFixed(1)}" fill="none" stroke="#222"/><text x="${col*108+5}" y="${row*82+18}" font-size="12" fill="#222" stroke="none">${labels[index]}</text></g>`}).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 440 255" role="img" aria-label="예각, 직각, 둔각 그림 12개" style="display:block;width:min(100%,420px);margin:8px auto">${cells}</svg></div>`;
  }
  function semicircleRaysFigure() {
    const cx=165,cy=130,r=100,labels=["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅈ","ㅊ","ㅋ"];
    const rays=labels.map((label,index)=>{const angle=(180-index*20)*Math.PI/180,x=cx+r*Math.cos(angle),y=cy-r*Math.sin(angle),tx=cx+(r+18)*Math.cos(angle),ty=cy-(r+18)*Math.sin(angle);return `<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#222"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="12" fill="#222" stroke="none">${label}</text>`}).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 350 165" role="img" aria-label="180도를 같은 크기로 나눈 반원 각도" style="display:block;width:min(100%,360px);margin:8px auto">${rays}<text x="${cx}" y="${cy+23}" text-anchor="middle" font-size="12" fill="#222" stroke="none">O</text></svg></div>`;
  }
  function measuredTriangleFigure() {
    return `<div data-four-up-balanced><svg viewBox="0 0 450 290" role="img" aria-label="회색으로 칠한 삼각형의 세 내각" style="display:block;width:min(100%,300px);margin:8px auto"><path d="M20 270L260 25L420 200Z" fill="#eee" stroke="#222" stroke-width="1.5"/><text x="8" y="285" font-size="13" stroke="none">ㄴ</text><text x="254" y="18" font-size="13" stroke="none">ㄱ</text><text x="425" y="205" font-size="13" stroke="none">ㄷ</text></svg></div>`;
  }
  function angleFan(degrees, labels, {equalParts=false,rightPair=null}={}) {
    const cx=190,cy=155,len=125;
    const rays=degrees.map((angle,index)=>{const radians=angle*Math.PI/180,x=cx+len*Math.cos(radians),y=cy-len*Math.sin(radians),lx=cx+(len+17)*Math.cos(radians),ly=cy-(len+17)*Math.sin(radians);return `<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#222" stroke-width="1.5"/><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="12" fill="#222" stroke="none">${labels[index]||""}</text>`}).join("");
    const marks=equalParts?degrees.slice(0,-1).map((angle,index)=>{const next=degrees[index+1],r=19,x1=cx+r*Math.cos(angle*Math.PI/180),y1=cy-r*Math.sin(angle*Math.PI/180),x2=cx+r*Math.cos(next*Math.PI/180),y2=cy-r*Math.sin(next*Math.PI/180);return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#222" stroke-width="1"/>`}).join(""):"";
    const right=rightPair?(()=>{const [a,b]=rightPair,r=13,u=degrees[a]*Math.PI/180,v=degrees[b]*Math.PI/180,p1=[cx+r*Math.cos(u),cy-r*Math.sin(u)],p2=[p1[0]+r*Math.cos(v),p1[1]-r*Math.sin(v)],p3=[cx+r*Math.cos(v),cy-r*Math.sin(v)];return `<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}L${p3[0].toFixed(1)} ${p3[1].toFixed(1)}" fill="none" stroke="#222"/>`})():"";
    return `<div data-four-up-balanced><svg viewBox="0 0 390 195" role="img" aria-label="한 점에서 여러 방향으로 뻗은 반직선" style="display:block;width:min(100%,330px);margin:8px auto">${rays}${marks}${right}<circle cx="${cx}" cy="${cy}" r="2.5" fill="#222"/></svg></div>`;
  }
  function ilpumU2Mission21Q5Fan() {
    const cx=190,cy=160,len=130,v=[cx,cy];
    const degrees=[180,155,90,60,30,0], values=["25°","65°","30°","30°","30°"];
    const rays=degrees.map(angle=>{const p=kit.point(v,len,angle);return `M${cx} ${cy}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`;}).join("");
    const marks=values.map((value,index)=>kit.angleMark({ v, from: degrees[index+1], to: degrees[index], label: value, font: 12, r: index===1 ? 20 : null })).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 390 195" role="img" aria-label="평각을 25도, 65도, 30도, 30도, 30도로 나눈 반직선 그림" style="display:block;width:min(100%,330px);margin:8px auto"><path d="${rays}" fill="none" stroke="#222" stroke-width="1.5" stroke-linecap="round"/>${marks}</svg></div>`;
  }
  function ilpumU2Mission21Shape() {
    return `<div data-four-up-balanced><svg viewBox="0 0 350 190" role="img" aria-label="사각형 안의 꼭짓점에서 왼쪽 변과 밑변으로 여러 선분이 뻗은 그림" style="display:block;width:min(100%,340px);margin:8px auto" fill="none" stroke="#222" stroke-width="1.5"><path d="M35 28H280L320 150H96Z M65 88L280 28 M96 150L280 28 M192 150L280 28 M250 150L280 28"/></svg></div>`;
  }
  function obtusePentagon() {
    return `<div data-four-up-balanced><svg viewBox="0 0 300 185" role="img" aria-label="밑변이 수평이고 윗부분이 솟은 오각형" style="display:block;width:min(100%,280px);margin:8px auto"><path d="M25 160L65 65L150 20L235 65L275 160Z" fill="white" stroke="#222" stroke-width="1.6"/></svg></div>`;
  }
  function ilpumU2RayFan(degrees, labels = [], { baseline = true, rightPair = null } = {}) {
    const cx = 200, cy = 145, length = 112;
    const rays = degrees.map((degree, index) => {
      const radians = degree * Math.PI / 180;
      const x = cx + length * Math.cos(radians), y = cy - length * Math.sin(radians);
      const tx = cx + (length + 15) * Math.cos(radians), ty = cy - (length + 15) * Math.sin(radians);
      return `<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#222" stroke-width="1.5"/>${labels[index] ? `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="12" fill="#222" stroke="none">${labels[index]}</text>` : ""}`;
    }).join("");
    const mark = rightPair ? (() => {
      const [first, second] = rightPair, radius = 12;
      const a = degrees[first] * Math.PI / 180, b = degrees[second] * Math.PI / 180;
      const p1 = [cx + radius * Math.cos(a), cy - radius * Math.sin(a)];
      const p2 = [p1[0] + radius * Math.cos(b), p1[1] - radius * Math.sin(b)];
      const p3 = [cx + radius * Math.cos(b), cy - radius * Math.sin(b)];
      return `<path d="M${p1.map(value => value.toFixed(1)).join(" ")}L${p2.map(value => value.toFixed(1)).join(" ")}L${p3.map(value => value.toFixed(1)).join(" ")}" fill="none" stroke="#222" stroke-width="1"/>`;
    })() : "";
    return `<div data-four-up-balanced><svg viewBox="0 0 400 180" role="img" aria-label="한 점에서 여러 방향으로 뻗은 반직선 각도 그림" style="display:block;width:min(100%,360px);height:auto;margin:8px auto">${baseline ? `<path d="M20 ${cy}H380" stroke="#222" stroke-width="1.5"/>` : ""}${rays}${mark}<circle cx="${cx}" cy="${cy}" r="2.4" fill="#222"/><text x="${cx + 7}" y="${cy + 15}" font-size="11" fill="#222" stroke="none">ㅇ</text></svg></div>`;
  }
  function ilpumU2Example24Figure() {
    return `<div data-four-up-balanced><svg viewBox="0 0 320 190" role="img" aria-label="사다리꼴 안의 가로선과 여러 대각선이 만든 각 그림" style="display:block;width:min(100%,320px);height:auto;margin:8px auto" fill="none" stroke="#222" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 164L62 28H248L296 164Z M62 28L116 164 M42 96L89 96 M116 164L248 28 M176 164L248 28 M176 164L272 96"/></svg></div>`;
  }
  function measuredAngleFan() {
    const cx=42,cy=196,len=172,v=[cx,cy],angles=[90,65,45,35,20,0],labels=["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ"],measures=[25,20,10,15,20];
    const rays=angles.map(angle=>{const p=kit.point(v,len,angle);return `M${cx} ${cy}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`;}).join("");
    const names=angles.map((angle,index)=>kit.pointLabel(kit.point(v,len,angle),angle,labels[index],{off:12})).join("")+kit.pointLabel(v,225,"ㅅ",{off:13});
    const marks=measures.map((measure,index)=>kit.angleMark({ v, from: angles[index+1], to: angles[index], label: `${measure}°`, font: 11 })).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 250 225" role="img" aria-label="직각을 25도, 20도, 10도, 15도, 20도로 나눈 그림" style="display:block;width:min(100%,250px);margin:8px auto"><path d="${rays}" fill="none" stroke="#222" stroke-width="1.5" stroke-linecap="round"/>${marks}${names}</svg></div>`;
  }
  function equallySpacedCircle() {
    const cx=100,cy=100,r=75;
    const points=Array.from({length:8},(_,i)=>{const a=(i*45-90)*Math.PI/180,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#222"/>`}).join("");
    const a1=(-90)*Math.PI/180,a2=(45-90)*Math.PI/180;
    return `<div data-four-up-balanced><svg viewBox="0 0 200 205" role="img" aria-label="원 위에 같은 간격으로 놓인 점 8개와 중심 O" style="display:block;width:min(100%,210px);margin:8px auto"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#222"/><path d="M${cx} ${cy}L${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)}M${cx} ${cy}L${(cx+r*Math.cos(a2)).toFixed(1)} ${(cy+r*Math.sin(a2)).toFixed(1)}" stroke="#222"/>${points}<circle cx="${cx}" cy="${cy}" r="3" fill="#222"/><text x="${cx-8}" y="${cy+18}" font-size="12" stroke="none">O</text></svg></div>`;
  }
  function eightLineNetwork() {
    return `<div data-four-up-balanced><svg viewBox="0 0 330 190" role="img" aria-label="두 곳에 직각 표시가 있는 직선 8개의 그림" style="display:block;width:min(100%,320px);margin:8px auto"><path d="M20 36H310M20 148H310M154 15V175M25 18L85 178M30 35L310 170M24 122L305 64M226 18L247 175M285 18L218 175" fill="none" stroke="#222" stroke-width="1.5"/><path d="M146 36H154V44M146 140H154V148" fill="none" stroke="#222" stroke-width="1.2"/></svg></div>`;
  }
  function table(title, headings, values) {
    return `<table style="border-collapse:collapse;margin:8px auto;text-align:center" aria-label="${title}">` +
      (headings ? `<thead><tr>${headings.map(value => `<th scope="col" style="padding:2px 6px;border:1px solid #777">${value}</th>`).join("")}</tr></thead>` : "") +
      `<tbody>${values.map(row => `<tr>${row.map(value => `<td style="padding:2px 6px;border:1px solid #777">${value}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  function gridFigure(name, boards) {
    const cell = 16;
    const height = Math.max(...boards.map(board => board.rows)) * cell + 25;
    const width = boards.reduce((total, board) => total + board.columns * cell + 32, 0);
    let offset = 8;
    const groups = boards.map(({rows, columns, shaded = [], outline, label}) => {
      const x = offset;
      offset += columns * cell + 32;
      const lines = Array.from({length:rows+1}, (_, index) => `M0 ${index*cell}H${columns*cell}`).join("") +
        Array.from({length:columns+1}, (_, index) => `M${index*cell} 0V${rows*cell}`).join("");
      const fills = shaded.map(([row,column]) => `<rect x="${column*cell}" y="${row*cell}" width="${cell}" height="${cell}" fill="#b5b5b5"/>`).join("");
      const edge = outline ? `<polygon fill="none" stroke="#222" stroke-width="1.35" points="${outline.map(([x,y]) => `${x*cell},${y*cell}`).join(" ")}"/>` : "";
      return `<g transform="translate(${x} 4)">${fills}<path d="${lines}" fill="none" stroke="#666" stroke-width=".65"/>${edge}<text x="${columns*cell/2}" y="${rows*cell+14}" text-anchor="middle" stroke="none">${label}</text></g>`;
    }).join("");
    return `<div data-four-up-balanced><svg data-ilpum-added-figure="${name}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${name}" font-size="9" fill="#222" style="display:block;width:min(100%, 255px);margin:8px auto 0">${groups}</svg></div>`;
  }

  function graphPair(first, second) {
    return `<div data-four-up-balanced style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:end">${first}${second}</div>`;
  }

  function dateGrid(title, firstWeekday, daysInMonth, {fills = [], outlines = []} = {}) {
    const weeks = Math.ceil((firstWeekday + daysInMonth) / 7);
    const cellWidth = 25;
    const cellHeight = 15;
    const dateTop = 33;
    const weekdays = [..."일월화수목금토"].map((day,column) =>
      `<text x="${2+cellWidth*(column+.5)}" y="28" text-anchor="middle" stroke="none">${day}</text>`).join("");
    const box = day => {
      const offset = firstWeekday + day - 1;
      return [2+cellWidth*(offset%7), dateTop+cellHeight*Math.floor(offset/7), offset%7];
    };
    const bottom = dateTop + weeks*cellHeight;
    const grid = Array.from({length:8}, (_,column) => `M${2+column*cellWidth} 18V${bottom}`).join("") +
      Array.from({length:weeks+2}, (_,row) => `M2 ${18+row*cellHeight}H177`).join("");
    const shaded = fills.flatMap(({days, gray}) => days.map(day => {
      const [x,y] = box(day);
      return `<rect x="${x}" y="${y}" width="${cellWidth}" height="${cellHeight}" fill="${gray}"/>`;
    })).join("");
    const boundaries = outlines.flatMap(group => group.map(day => {
      const [x,y,column] = box(day);
      return (group.includes(day-7) ? "" : `M${x} ${y}h${cellWidth}`) +
        (group.includes(day+7) ? "" : `M${x} ${y+cellHeight}h${cellWidth}`) +
        (column>0 && group.includes(day-1) ? "" : `M${x} ${y}v${cellHeight}`) +
        (column<6 && group.includes(day+1) ? "" : `M${x+cellWidth} ${y}v${cellHeight}`);
    })).join("");
    const dates = Array.from({length:daysInMonth}, (_,index) => index+1).map(day => {
      const [x,y] = box(day);
      return `<text x="${x+cellWidth/2}" y="${y+10.5}" text-anchor="middle" stroke="none">${day}</text>`;
    }).join("");
    return `<div data-four-up-balanced><svg data-ilpum-calendar viewBox="0 0 180 ${bottom+2}" style="display:block;width:min(100%, 200px);margin:4px auto" font-size="9" fill="#222" role="img" aria-label="${title || "날짜 배열"} 달력">
      <rect x="2" y="18" width="175" height="15" fill="#eee"/><text x="90" y="12" text-anchor="middle" stroke="none">${title}</text>
      ${shaded}<path d="${grid}" fill="none" stroke="#666" stroke-width=".65"/>
      ${weekdays}${dates}<path d="${boundaries}" fill="none" stroke="#222" stroke-width="1.9"/>
    </svg></div>`;
  }

  const outlineA = [[1,1],[4,0],[5,5],[1,3]];
  const outlineB = [[1,0],[4,3],[1,4]];
  const blockF = [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[2,0],[2,1],[2,2],[2,3],[3,0],[3,1],[4,0],[4,1]];
  const symmetryExample = [[0,0],[0,3],[1,1],[1,2],[2,0],[2,3]];
  const symmetryGiven = [[0,1],[1,3],[1,4],[2,0],[3,2]];
  function twoBoards(name, given, answer, firstLabel = "처음 모양") {
    const source = {rows:5,columns:5,label:firstLabel,...given};
    const target = {rows:5,columns:5,label:firstLabel === "처음 모양" ? "움직인 모양" : "처음 모양",...answer};
    return gridFigure(name, firstLabel === "처음 모양" ? [source, target] : [target, source]);
  }

  function clock(h,m,showNumbers,referenceHour=6) {
    const radians = value => Math.PI*value/180;
    const location = (angle,length) => [66+length*Math.sin(radians(angle)), 62-length*Math.cos(radians(angle))];
    const marks = Array.from({length:12}, (_, i) => {
      const angle = 30*i;
      const [x,y] = location(angle,42);
      const [tx,ty] = location(angle,36);
      return showNumbers ? `<text x="${tx}" y="${ty}" dy=".34em" text-anchor="middle" font-size="8" stroke="none">${i || 12}</text>`
        : `<circle cx="${x}" cy="${y}" r="1" fill="#555"/>`;
    }).join("");
    const hand = (angle,length,width) => {
      const [x,y]=location(angle,length);
      return `<path d="M66 62L${x} ${y}" stroke="#222" stroke-width="${width}" stroke-linecap="round"/>`;
    };
    const hourAngle=30*h+m/2;
    let given;
    if (showNumbers) {
      const [x,y]=location(referenceHour*30,29);
      given=hand(hourAngle,30,2)+`<path d="M66 62L${x} ${y}" stroke="#777" stroke-dasharray="2 2"/>`;
    } else {
      const minuteAngle=6*m;
      const [sx,sy]=location(minuteAngle,17);
      const [ex,ey]=location(hourAngle,17);
      given=hand(hourAngle,28,2)+hand(minuteAngle,38,1.5)+
        `<path d="M${sx} ${sy}A17 17 0 0 1 ${ex} ${ey}" stroke="#777" fill="none"/><text x="60" y="91" text-anchor="middle" font-size="10" stroke="none">149°</text>`;
    }
    return `<div data-four-up-balanced><svg data-ilpum-added-figure="시계" viewBox="0 0 132 122" style="display:block;width:min(100%,150px);margin:auto" role="img" aria-label="${showNumbers ? "분침 없이 짧은바늘만 있는 시계" : "숫자 없이 시침과 분침이 그려진 시계"}" fill="#222"><circle cx="66" cy="62" r="47" fill="none" stroke="#222" stroke-width="1.3"/>${marks}${given}<circle cx="66" cy="62" r="1.7"/></svg></div>`;
  }

  function numberLineFigure() {
    const marks = [];
    for (let index = 0; index <= 30; index++) marks.push(`<path d="M${10+index*20} 8V18"/>`);
    return `<div data-four-up-balanced><svg viewBox="0 0 620 85" role="img" aria-label="300억과 500억이 표시된 수직선" style="display:block;width:min(100%,420px);margin:4px auto"><path d="M10 12H610" stroke="#222"/>${marks.join("")}<path d="M110 15V28M210 15V28M310 15V28M430 15V28" stroke="#222"/><text x="110" y="46" text-anchor="middle" stroke="none">300억</text><text x="310" y="46" text-anchor="middle" stroke="none">500억</text><rect x="178" y="52" width="62" height="25" fill="white" stroke="#222"/><rect x="398" y="52" width="62" height="25" fill="white" stroke="#222"/></svg></div>`;
  }

  function numberLineQuestion(name, tickCount, callouts) {
    const x0 = 22, step = 38, y = 28, width = x0 * 2 + step * tickCount;
    const ticks = Array.from({length: tickCount + 1}, (_, index) => {
      const x = x0 + step * index;
      return `<path d="M${x} ${y-6}V${y+6}"/>`;
    }).join("");
    const labels = callouts.map(({tick, text, value}) => {
      const x = x0 + step * tick;
      return `<path d="M${x} ${y+7}V${y+16}"/><text x="${x}" y="${y+30}" text-anchor="middle" stroke="none">${text || value}</text>`;
    }).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 ${width} 74" role="img" aria-label="${name} 수직선" style="display:block;width:min(100%,440px);margin:8px auto" fill="#222" font-size="11"><path d="M8 ${y}H${width-8}" stroke="#222"/>${ticks}${labels}</svg></div>`;
  }

  function cloudSequence(values) {
    const width = values.length * 104;
    const cells = values.map((value, index) => {
      const x = index * 104 + 52;
      return `<g transform="translate(${x} 34)"><path d="M-38 9C-49 9-51-7-40-11C-40-25-22-30-12-20C-4-34 16-29 18-16C33-21 46-9 41 4C50 17 38 25 27 23H-32C-45 22-49 14-38 9Z" fill="white" stroke="#222" stroke-width="1.2"/><text x="0" y="7" text-anchor="middle" font-size="10" stroke="none">${value}</text></g>`;
    }).join("");
    return `<div data-four-up-balanced><svg viewBox="0 0 ${width} 72" role="img" aria-label="일정하게 줄어드는 수 배열" style="display:block;width:min(100%,460px);margin:8px auto" fill="#222">${cells}</svg></div>`;
  }

  function ilpumAngleExample31(degree=55) {
    const cx=82, cy=104, v=[cx,cy], rayAngle=90-degree;
    const tip=kit.point(v,78,rayAngle);
    return `<div data-four-up-balanced><svg viewBox="0 0 175 122" role="img" aria-label="밑변 위의 한 점에서 수직으로 세운 선분과 오른쪽 위로 뻗은 반직선. 수직 선분과 반직선 사이의 각 ${degree}도, 반직선과 밑변 사이의 각 ㉠" style="display:block;width:min(100%,260px);margin:8px auto"><path d="M${cx-68} ${cy}H${cx+84}M${cx} ${cy}V${cy-76}L${cx-68} ${cy}M${cx} ${cy}L${tip[0].toFixed(1)} ${tip[1].toFixed(1)}" fill="none" stroke="#222" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>${kit.rightMark({ v, a: 90, b: 180, size: 8 })}${kit.angleMark({ v, from: rayAngle, to: 90, label: `${degree}°`, font: 11 })}${kit.angleMark({ v, from: 0, to: rayAngle, label: "㉠", font: 11, r: 13 })}</svg></div>`;
  }

  function ilpumAngleExample34({a=53,b=52,c=35,d=40}={}) {
    const cx=140, cy=104, v=[cx,cy], r=88;
    const leftUpper=180-a, middle=leftUpper-b, rightUpper=d;
    const lines=[0,rightUpper,middle,leftUpper].map(deg=>{const p=kit.point(v,r,deg),q=kit.point(v,r,deg+180);return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`;}).join("");
    const alpha=180-d, beta=b+c+d;
    const marks=kit.angleMark({ v, from: rightUpper, to: 180, label: `${alpha}°`, font: 11, r: 20, within: [leftUpper, 180], arrows: true })
      + kit.angleMark({ v, from: 0, to: leftUpper, label: `${beta}°`, font: 11, r: 40, within: [rightUpper, middle], arrows: true })
      + kit.angleMark({ v, from: rightUpper+180, to: middle+180, label: `${c}°`, font: 11, r: 22, arrows: true })
      + kit.angleMark({ v, from: middle+180, to: leftUpper+180, label: "가", font: 12, r: 15 });
    return `<div data-four-up-balanced><svg viewBox="0 0 280 208" role="img" aria-label="한 점에서 네 직선이 만나고 ${alpha}도, ${beta}도, ${c}도, 각 가가 표시된 그림" style="display:block;width:min(100%,300px);margin:8px auto"><path d="${lines}" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round"/>${marks}</svg></div>`;
  }

  const examples = [
    [1,5,"Mission 1",1,"자리값을 모아 수로 나타내기",
      "□ 안에 알맞은 수를 써넣으세요."+rows("10000이 3개, 1000이 5개, 100이 1개, 10이 4개, 1이 7개인 수"),
      "35147","각 자리의 값은 30000, 5000, 100, 40, 7입니다. 모두 더하면 35147입니다."],
    [1,5,"Mission 2",1,"자리값의 개수로 빠진 수 구하기",
      "□ 안에 알맞은 수를 구하세요."+rows("90470은 10000이 6개, 1000이 22개, 100이 □개, 10이 117개인 수입니다."),
      "73","이미 나타낸 값의 합은 60000+22000+1170=83170입니다. 90470까지 남은 값은 7300이고, 100이 73개이므로 □=73입니다."],
    [1,5,"Mission 3",1,"여러 종류의 돈을 합한 금액",
      "동구가 낸 돈은 모두 얼마입니까?"+rows("만 원짜리 지폐 1장, 천 원짜리 지폐 12장, 오백 원짜리 동전 15개, 십 원짜리 동전 30개"),
      "29800원","각 종류의 금액은 10000원, 12000원, 7500원, 300원입니다. 10000+12000+7500+300=29800원이므로 모두 29800원입니다."],
    [1,5,"Mission 4",1,"금액을 한 종류의 화폐로 바꾸기",
      "각 금액을 해당 화폐 한 종류로만 계산하면 몇 장 또는 몇 개가 필요합니까?"+rows("가격이 90000원인 물건", "10원짜리 동전, 100원짜리 동전, 1000원짜리 지폐, 10000원짜리 지폐"),
      "10원짜리 9000개, 100원짜리 900개, 1000원짜리 90장, 10000원짜리 9장",
      "각 화폐의 수를 구하려면 90000을 화폐의 값으로 나눕니다. 90000÷10=9000, ÷100=900, ÷1000=90, ÷10000=9입니다."],
    [1,5,"Mission 5",1,"두 수에서 숫자 6의 값 비교",
      "㉠을 수로 나타냈을 때 숫자 6이 나타내는 값은 ㉡을 수로 나타냈을 때 숫자 6이 나타내는 값의 몇 배입니까?"+rows("㉠ 팔만 육천칠십", "㉡ 만 사천육십이"),
      "100배","㉠은 86070이므로 숫자 6의 값은 6000입니다. ㉡은 14062이므로 숫자 6의 값은 60입니다. 6000÷60=100이므로 100배입니다."],
    [1,5,"Mission 6",1,"자리 숫자가 정해진 짝수의 개수",
      "다음 조건을 만족하는 다섯 자리 수는 모두 몇 개입니까?"+rows("만의 자리 숫자는 5, 백의 자리 숫자는 9, 십의 자리 숫자는 6이며 짝수입니다."),
      "50개","천의 자리에는 0부터 9까지 10가지 숫자를 놓을 수 있습니다. 일의 자리는 짝수인 0, 2, 4, 6, 8 중 하나이므로 5가지입니다. 10×5=50개입니다."],
    [1,5,"Mission 7",1,"두 사람이 가진 돈의 차",
      "누구의 돈이 얼마만큼 더 많습니까?"+rows("어머니 지갑: 10000원짜리 8장, 1000원짜리 12장", "세영이 저금통: 10000원짜리 3장, 1000원짜리 17장, 500원짜리 27개, 100원짜리 46개"),
      "어머니의 돈이 26900원 더 많습니다.",
      "어머니는 80000+12000=92000원을 가지고 있습니다. 세영이는 30000+17000+13500+4600=65100원입니다. 차는 92000−65100=26900원이므로 어머니의 돈이 26900원 더 많습니다."],
    [1,5,"Mission 8",1,"수 카드로 조건에 가장 가까운 수 만들기",
      "다음 수 카드를 한 번씩 사용하여 만들 수 있는 다섯 자리 수 중에서 백의 자리 숫자가 5인 수를 만들 때, 80000에 가장 가까운 수는 무엇입니까?"+cards(5,8,2,7,4),
      "78542","백의 자리에 5를 놓습니다. 80000에 가장 가까우려면 만의 자리에는 7 또는 8을 놓는 경우를 살펴봅니다. 7로 시작할 때 가장 가까운 수는 78542로 80000과의 차는 1458입니다. 8로 시작하는 가장 작은 수는 82547로 차가 2547입니다. 따라서 78542가 가장 가깝습니다."],
    [1,6,"개념탐구 2",0,"묶음과 낱장으로 나타낸 지폐의 전체 금액",
      "은행에 있는 천 원짜리 지폐는 모두 얼마입니까?"+rows("100장씩 묶었더니 628묶음이 되었고 54장이 남았습니다."),
      "62854000원","지폐 수는 628×100+54=62854장입니다. 한 장이 1000원이므로 전체 금액은 62854×1000=62854000원입니다."],
    [1,6,"예제 2-1",0,"두 수에서 숫자의 자리값을 비교",
      "㉠을 수로 나타냈을 때 숫자 9가 나타내는 값은 ㉡을 수로 나타냈을 때 숫자 3이 나타내는 값의 몇 배입니까?"+rows("㉠ 구천이백사만 육천오십칠", "㉡ 칠백오십만 삼백팔십이"),
      "300000배","㉠은 92046057이므로 숫자 9의 값은 90000000입니다. ㉡은 7500382이므로 숫자 3의 값은 300입니다. 90000000÷300=300000이므로 300000배입니다."],
    [1,6,"예제 2-3",0,"수 카드를 두 번씩 사용해 만든 두 수의 차",
      "각 수 카드를 두 번씩 사용하여 만든 여덟 자리 수 중에서 가장 큰 수와 가장 작은 수의 차를 구하세요."+cards(2,6,0,7),
      "57635523","가장 큰 수는 숫자를 큰 순서로 놓은 77662200입니다. 가장 작은 여덟 자리 수는 0을 맨 앞에 놓을 수 없으므로 2를 맨 앞에 두고 나머지를 작은 순서로 놓은 20026677입니다. 차는 77662200−20026677=57635523입니다."],
    [1,6,"예제 2-4",0,"성금으로 모은 여러 화폐의 전체 금액",
      "학교에서 모은 성금은 모두 얼마입니까?"+rows("만 원짜리 102장, 천 원짜리 273장, 백 원짜리 520개, 십 원짜리 206개"),
      "1347060원","각 화폐의 금액은 1020000원, 273000원, 52000원, 2060원입니다. 이를 더하면 1020000+273000+52000+2060=1347060원입니다."],
    [1,7,"Mission 1",2,"만과 일의 묶음으로 나타낸 수",
      "□ 안에 알맞은 수를 써넣으세요."+rows("50478016은", "만이 □개", "일이 □개"),
      "5047, 8016","50478016=5047×10000+8016입니다. 따라서 만은 5047개이고, 남는 일은 8016개입니다."],
    [1,7,"Mission 2",2,"두 자리 숫자의 자리값 비교",
      "70800125에서 숫자 8이 나타내는 값은 숫자 2가 나타내는 값의 몇 배인가?",
      "40000배","70800125에서 8은 십만의 자리이므로 800000을 나타내고, 2는 십의 자리이므로 20을 나타냅니다. 800000÷20=40000이므로 40000배입니다."],
    [1,7,"Mission 4",2,"십만의 자리 숫자로 세 수의 순서 정하기",
      "십만의 자리 수가 큰 순서대로 기호를 써라."+rows("㉠ 오백팔만 육십구", "㉡ 만이 3641개, 일이 43개인 수", "㉢ 94700을 1000배 한 수"),
      "㉢, ㉡, ㉠","㉠=5080069로 십만의 자리 숫자는 0입니다. ㉡=36410043으로 십만의 자리 숫자는 4입니다. ㉢=94700000으로 십만의 자리 숫자는 7입니다. 따라서 큰 순서는 ㉢, ㉡, ㉠입니다."],
    [1,7,"Mission 5",2,"수표 장수를 가장 적게 바꾸기",
      "38400000원을 100만원짜리 수표와 10만원짜리 수표로 바꾸려고 한다. 수표의 수를 가장 적게 하여 바꾸면 수표는 모두 몇 장인가?",
      "42장","수표 장수를 줄이려면 100만원짜리를 최대한 많이 씁니다. 38400000원은 100만원짜리 38장과 40만원이므로, 남은 40만원은 10만원짜리 4장입니다. 모두 38+4=42장입니다."],
    [1,7,"Mission 6",2,"공장에서 생산한 물건의 전체 가격",
      "어느 공장에서 10만원짜리 물건 680개, 만원짜리 물건 400개, 1000원짜리 물건 5900개를 생산하였다. 이 공장에서 생산한 물건의 가격은 모두 얼마인가?",
      "7790만원","10만원짜리 물건은 680×100000=68000000원, 만원짜리 물건은 400×10000=4000000원, 1000원짜리 물건은 5900×1000=5900000원입니다. 합계는 68000000+4000000+5900000=77900000원, 즉 7790만원입니다."],
    [1,7,"Mission 7",2,"수 카드로 만든 두 번째 큰 수와 작은 수의 차",
      "다음 수 카드들을 두 번씩 사용하여 만들 수 있는 여덟 자리 수 중에서 두 번째 큰 수와 두 번째 작은 수의 차는 얼마인가?"+cards(5,1,9,0),
      "89535051","숫자를 두 번씩 쓰면 가장 큰 수는 99551100이고 두 번째 큰 수는 99551010입니다. 가장 작은 수는 10015599이고 두 번째 작은 수는 10015959입니다. 따라서 차는 99551010−10015959=89535051입니다."],
    [1,7,"Mission 8",2,"하루 동안 할인 행사로 번 돈",
      "★Jump★ 초저가 마트에서 하루 동안 할인 행사를 열고 번 돈을 세어 보았더니 다음과 같았다. 모두 얼마를 벌었는가?"+rows("만원짜리 59장", "오천원짜리 80장", "천원짜리 5483장", "오백원짜리 200개", "백원짜리 54860개"),
      "12059000원","각 금액은 590000원, 400000원, 5483000원, 100000원, 5486000원입니다. 합계는 590000+400000+5483000+100000+5486000=12059000원입니다."],
    [1,8,"개념탐구 3",0,"빛이 한 시간 동안 나아가는 거리",
      "빛은 1초에 약 30만 km를 나아간다고 한다. 그렇다면 빛이 1시간 동안 나아가는 거리는 몇 km인가? 또, 이것은 몇 m라고 할 수 있겠는가?",
      "1080000000km, 1080000000000m","1시간은 3600초입니다. 빛이 한 시간 동안 나아가는 거리는 300000×3600=1080000000km입니다. 1km=1000m이므로 1080000000×1000=1080000000000m입니다."],
    [1,8,"예제 3-1",0,"큰 수를 읽고 우리말 수를 숫자로 나타내기",
      "다음 각 물음에 답하여라."+rows("(1) 다음 수를 읽어 보아라. 20700806001004", "(2) 다음을 수로 나타내어라. 팔천삼십조 사만 육백칠"),
      "(1) 이십조 칠천팔억 육백만 천사, (2) 8030000000040607","(1) 20700806001004=20조 7008억 600만 1004이므로 ‘이십조 칠천팔억 육백만 천사’입니다. (2) 팔천삼십조 사만 육백칠은 8030조+4만+607=8030000000040607입니다."],
    [1,8,"예제 3-2",0,"십조 자리와 백억 자리 숫자의 합",
      "6053899526420552에서 십조의 자리 숫자와 백억의 자리 숫자의 합을 구하여라.",
      "14","6053899526420552=6053조 8995억 2642만 552입니다. 십조 자리 숫자는 5이고 백억 자리 숫자는 9입니다. 두 숫자의 합은 5+9=14입니다."],
    [1,8,"예제 3-3",0,"우리나라 연간 예산을 만 원 지폐로 바꾸기",
      "나라에서 한 해 동안 쓸 돈을 정한 계획을 예산이라고 한다. 어느 해의 우리나라 예산이 428조 7000억 원이었다. 만약 이 돈을 모두 만 원짜리 지폐로 바꾼다면 모두 몇 장이 되겠는가?",
      "42870000000장","428조 7000억 원은 428700000000000원입니다. 만 원짜리 지폐 수는 428700000000000÷10000=42870000000장이 됩니다."],
    [1,8,"예제 3-4",0,"수표 발행 금액에서 십만 원 수표 장수 구하기",
      "어느 날 은행에서 발행한 수표의 금액은 모두 28억 3300만 원이었고, 이 중에서 1000만 원짜리 수표는 203장, 100만 원짜리 수표는 374장이었다. 나머지 금액은 모두 10만 원짜리 수표일 때, 이날 은행에서 발행한 10만 원짜리 수표는 모두 몇 장인가?",
      "4290장","전체 금액은 2833000000원입니다. 1000만원짜리 금액은 203×10000000=2030000000원이고 100만원짜리 금액은 374×1000000=374000000원입니다. 남은 금액은 2833000000−2030000000−374000000=429000000원입니다. 10만원짜리 수표는 429000000÷100000=4290장이 필요합니다."],
    [1,10,"예제 4-1",0,"부등식을 만족하는 숫자 찾기",
      "0부터 9까지 숫자 중에서 □ 안에 들어갈 수 있는 숫자는 모두 몇 개인가?"+rows("2705462839 > 270□958124"),
      "5개","왼쪽과 오른쪽 수의 앞 세 자리 270은 같습니다. 네 번째 자리에서 왼쪽은 5이므로 오른쪽 빈칸에는 5보다 작은 숫자가 와야 합니다. 가능한 숫자는 0, 1, 2, 3, 4로 모두 5개입니다. 5를 넣으면 다음 자리에서 4<9이므로 부등식이 성립하지 않습니다."],
    [1,10,"예제 4-2",0,"큰 수부터 차례로 기호 쓰기",
      "큰 수부터 차례대로 기호를 쓰세요."+rows("㉠ 38조 700억", "㉡ 369017654827691", "㉢ 삼십팔조 이천육백억 구백만"),
      "㉡, ㉢, ㉠","㉠은 38070000000000이고, ㉡은 369017654827691입니다. ㉢은 38조+2600억+900만=38260009000000입니다. ㉡은 369조가량으로 가장 크고, ㉢은 38조 2600억 900만, ㉠은 38조 700억이므로 큰 순서는 ㉡, ㉢, ㉠입니다."],
    [1,12,"개념탐구 5",0,"큰 수에서 여러 번 뛰어 센 수의 시작 값",
      "어떤 수에서 큰 수로 5000만씩 5번 뛰어 센 수가 6억 7750만이었습니다. 어떤 수를 구하세요.",
      "4억 2750만","5000만씩 5번 뛰어 센 것은 모두 5000만×5=2억 5000만만큼 커졌다는 뜻입니다. 처음 수는 6억 7750만−2억 5000만=4억 2750만입니다."],
    [1,12,"예제 5-3",0,"뛰어 세기 전의 수 구하기",
      "어떤 수에서 큰 수로 4000억씩 8번 뛰어서 센 수가 5조 1000억이었습니다. 어떤 수를 구하세요.",
      "1조 9000억","4000억씩 8번 뛰어 센 양은 4000억×8=3조 2000억입니다. 처음 수는 5조 1000억−3조 2000억=1조 9000억입니다."],
    [1,12,"예제 5-4",0,"수 배열 규칙에서 100번째 수 구하기",
      "다음과 같은 규칙으로 뛰어 세기를 할 때 100번째 수는 얼마입니까?"+rows("6700만, 8000만, 9300만, 1억 600만, 1억 1900만, …"),
      "13억 5400만","수는 한 번에 1300만씩 커집니다. 첫째 수 6700만에서 100번째까지 99번 더 커지므로 6700만+(1300만×99)=13억 5400만입니다."],
    [1,13,"Mission 1",0,"네 번 뛰어 센 수에서 한 번의 뛰어 세기 값 구하기",
      "487만에서 몇씩 4번 뛰어서 세었더니 2억 487만이 되었습니다. 얼마씩 뛰어서 세었습니까?",
      "5000만씩","2억 487만은 20487만입니다. 처음 수 487만에서 네 번 뛰어 센 전체 양은 20487만−487만=20000만입니다. 한 번에 뛴 양은 20000만÷4=5000만입니다."],
    [1,13,"Mission 2",0,"수직선에서 눈금 간격과 표시된 수 구하기",
      "다음 수직선의 □ 안에 알맞은 수를 쓰세요."+numberLineFigure(),
      "400억, 620억","300억에서 500억까지 눈금 10칸이므로 한 칸은 20억입니다. 첫 번째 빈칸은 300억에서 5칸 오른쪽이므로 400억입니다. 두 번째 빈칸은 500억에서 6칸 오른쪽이므로 620억입니다."],
    [1,13,"Mission 3",0,"일정한 수만큼 뛰어 세어 다음 수 구하기",
      "규칙에 따라 뛰어 세었습니다. ㉠에 알맞은 수를 구하세요."+rows("2374560 → 3374560 → 4374560 → □ → □ → ㉠"),
      "7374560","수는 한 번에 1000000씩 커집니다. 4374560 다음 세 수는 5374560, 6374560, 7374560이므로 ㉠은 7374560입니다."],
    [1,13,"Mission 4",0,"연결된 수의 차로 뛰어 센 양 구하기",
      "다음과 같이 뛰어 세기를 하였습니다. 얼마씩 뛰어 세었습니까?"+rows("8912조 → 9012조 → 9112조 → 9212조"),
      "100조씩","9012조−8912조=100조입니다. 다음 차이도 9112조−9012조=100조, 9212조−9112조=100조이므로 100조씩 뛰어 세었습니다."],
    [1,13,"Mission 5",0,"뛰어 세기에서 특정 자리 숫자 구하기",
      "수를 뛰어서 센 것입니다. ㉠에 알맞은 수의 십만의 자리 숫자를 구하세요."+rows("169825265 → 169925265 → 170025265 → □ → □ → ㉠"),
      "3","주어진 수는 100000씩 커집니다. 세 번 더 뛰어 센 값은 170025265+300000=170325265입니다. 이 수의 십만의 자리 숫자는 3입니다."],
    [1,13,"Mission 6",0,"뛰어 센 수와 횟수로 시작 수 구하기",
      "어떤 수에서 3000억씩 커지도록 3번 뛰어서 센 수가 2조 4000억입니다. 처음 수는 얼마입니까?",
      "1조 5000억","3000억씩 3번 뛰어 센 양은 9000억입니다. 처음 수는 2조 4000억−9000억=1조 5000억입니다."],
    [1,13,"Mission 7",0,"규칙적인 수 배열에서 100번째 수 구하기",
      "다음 규칙으로 뛰어 세기를 할 때 100번째 수는 얼마입니까?"+rows("780만, 900만, 1020만, 1140만, …"),
      "1억 2660만","수는 한 번에 120만씩 커집니다. 100번째 수는 780만+(100−1)×120만=12660만=1억 2660만입니다."],
    [1,14,"개념탐구 6",0,"조건에 맞는 가장 큰 수 만들기",
      "조건을 모두 만족하는 수 중에서 가장 큰 수를 구하세요."+rows("㉠ 11자리 수", "㉡ 숫자 4가 3개, 숫자 3이 2개인 수", "㉢ 천만의 자리 숫자는 5, 만의 자리 숫자는 7, 천의 자리 숫자는 8인 수"),
      "99954478433","11자리 수에서 천만의 자리는 5, 만의 자리는 7, 천의 자리는 8로 정해져 있습니다. 숫자 4가 3개, 3이 2개 들어가야 하므로 남은 8개 자리 중 5개 자리는 4, 4, 4, 3, 3으로 채우고, 나머지 3개 자리는 4와 3이 아닌 가장 큰 숫자 9로 채웁니다. 큰 수를 만들려면 높은 자리부터 큰 숫자를 놓아야 하므로 가장 높은 세 자리(백억, 십억, 억)에 9를 놓고, 이어서 백만·십만의 자리에 4, 4, 백·십·일의 자리에 4, 3, 3을 놓습니다. 따라서 가장 큰 수는 99954478433입니다."],
    [1,14,"예제 6-1",0,"자리 관계를 만족하는 가장 큰 13자리 수",
      "다음 조건을 모두 만족하는 가장 큰 13자리 수를 구하세요."+rows("천억의 자리 숫자는 십억의 자리 숫자의 7배이다.", "십억의 자리 숫자가 나타내는 값은 십만의 자리 숫자가 나타내는 값의 30000배이다.", "조의 자리 숫자와 천의 자리 숫자의 합은 14이다."),
      "9090999095999","조의 자리 숫자를 가장 크게 9로 정하면 천의 자리 숫자는 5입니다. 십억 자리 숫자를 d, 십만 자리 숫자를 e라 하면 10억×d=30000×10만×e이므로 d=3e입니다. 천억 자리 숫자는 7d이며 한 자리 숫자여야 합니다. 이를 함께 만족하는 가장 큰 수에서는 d=e=0이고 천억 자리도 0입니다. 나머지 제한되지 않은 자리에 9를 놓으면 9090999095999가 됩니다."],
    [1,14,"예제 6-2",0,"수 카드로 만든 수 중 기준값에 가장 가까운 수",
      "다음 수 카드를 각각 두 번씩 사용하여 만든 12자리 수 중에서 4000억에 가장 가까운 수를 구하세요."+cards(8,4,0,9,6,3),
      "400334668899","4000억은 400000000000입니다. 400으로 시작하는 수 중에는 남은 숫자를 작은 순서로 놓은 400334668899가 가장 작고, 4000억과의 차는 334668899입니다. 399로 시작하는 수 중 가장 큰 수는 399999999999로 차가 1000000001이고, 401 이상으로 시작하면 차가 10억보다 큽니다. 따라서 400334668899가 가장 가깝습니다."],
    [1,14,"예제 6-3",0,"범위와 일의 자리 조건에 맞는 자연수 찾기",
      "다음 조건을 만족하는 자연수를 모두 구하세요."+rows("7259990보다 크다.", "칠백이십육만보다 작다.", "일의 자리 숫자는 6보다 크다."),
      "7259997, 7259998, 7259999","칠백이십육만은 7260000입니다. 이보다 작으면서 7259990보다 큰 자연수는 7259991부터 7259999까지입니다. 일의 자리 숫자가 6보다 큰 경우는 7, 8, 9이므로 7259997, 7259998, 7259999입니다."],
    [1,14,"예제 6-4",0,"자릿수 조건을 만족하는 두 번째로 작은 수 구하기",
      "조건을 모두 만족하는 수 중에서 두 번째로 작은 수를 구하세요."+rows("10자리 수이다.", "억의 자리, 만의 자리, 일의 자리 숫자는 3, 5, 7 중 하나이다.", "각 자리의 숫자는 모두 다르다."),
      "1302456987","억·만·일의 자리에 3, 5, 7을 서로 다르게 놓고 나머지 자리에는 중복 없이 다른 숫자를 놓습니다. 조건을 만족하는 후보를 자릿수 순서대로 비교하면 가장 작은 수는 1302456897이고, 두 번째로 작은 수는 백의 자리에 9, 십의 자리에 8을 놓은 1302456987입니다."],
    [1,15,"Mission 1",0,"수 카드로 자릿수 조건을 만족하는 가장 작은 수 만들기",
      "다음 수 카드를 한 번씩만 사용하여 십만의 자리 숫자가 7인 가장 작은 8자리 수를 구하세요."+cards(1,5,7,4,0,6,3,8),
      "10374568","8자리 수를 가장 작게 하려면 가장 작은 0이 아닌 숫자 1을 맨 앞에 놓습니다. 다음에는 0과 3을 놓고, 십만의 자리는 조건에 따라 7로 고정합니다. 남은 숫자 4, 5, 6, 8을 작은 순서로 놓으면 10374568입니다."],
    [1,15,"Mission 2",0,"서로 다른 숫자와 자리값 관계를 만족하는 수 구하기",
      "7□□4□□5인 수 중에서 다음 조건을 모두 만족하는 수를 구하세요."+rows("각 자리 숫자는 모두 다르다.", "만의 자리 숫자는 백의 자리 숫자의 2배이다.", "십만의 자리 숫자는 십의 자리 숫자의 3배이다."),
      "7924135","수의 자리는 7, □, □, 4, □, □, 5입니다. 만의 자리 숫자는 2이고 백의 자리 숫자는 1이면 두 배 관계가 성립합니다. 십만의 자리 숫자는 9, 십의 자리 숫자는 3이면 세 배 관계가 성립하고, 모든 숫자가 서로 다릅니다. 따라서 수는 7924135입니다."],
    [1,15,"Mission 3",0,"수 카드로 기준 수에 가장 가까운 수 만들기",
      "수 카드 6, 0, 3, 9, 5를 각각 두 번씩 사용하여 만든 10자리 수 중에서 60억에 가장 가까운 수를 구하세요."+cards(6,0,3,9,5),
      "5996653300","60억은 6000000000입니다. 6으로 시작하는 가장 작은 수는 6003355699로 차가 3355699입니다. 5로 시작하는 수 중 가장 큰 수는 5996653300으로 차가 3346700입니다. 7 이상으로 시작하는 수는 차가 10억 이상이므로, 두 차를 비교하면 5996653300이 60억에 더 가깝습니다."],
    [1,15,"Mission 5",0,"자리 사이 관계를 만족하는 가장 작은 수 만들기",
      "숫자 5, 3, 0, 2, 8, 1, 6을 각각 2번까지 사용하여 만들 수 있는 10자리 수 중에서 백만 자리 숫자가 십억 자리 숫자의 2배이고, 천만 자리 숫자가 0인 가장 작은 수를 구하세요."+cards(5,3,0,2,8,1,6),
      "1002123355","십억 자리 숫자는 1 또는 3이어야 백만 자리 숫자를 그 두 배인 2 또는 6으로 만들 수 있습니다. 가장 작은 수를 위해 십억 자리에 1, 백만 자리에 2를 놓고 천만 자리는 조건대로 0으로 둡니다. 남은 숫자는 각 숫자를 두 번 넘게 쓰지 않도록 작은 순서로 배열해 1002123355를 얻습니다."],
    [1,15,"Mission 7",0,"자리 조건과 수 카드 사용 횟수를 만족하는 가장 큰 수",
      "다음 조건을 모두 만족하는 수 중에서 가장 큰 14자리 수를 구하세요."+rows("숫자 2부터 8까지의 수 카드를 두 번씩 사용한다.", "백억의 자리 숫자는 7, 천만의 자리 숫자는 6이다.", "십만의 자리 숫자는 일의 자리 숫자의 2배이다."),
      "87675564833224","십만 자리와 일의 자리 숫자는 두 배 관계인 2~8의 숫자 쌍입니다. 가장 큰 수를 만들려면 십만 자리에 8, 일의 자리에 4를 둡니다. 백억 자리에는 7, 천만 자리에는 6을 고정하고 남은 숫자를 높은 자리부터 큰 순서로 놓으면 87675564833224입니다."],
    [1,97,"확인학습 11번",0,"큰 상자와 작은 상자의 최소 개수 구하기",
      "귤이 75600개 있습니다. 큰 상자 1개에는 1000개씩, 작은 상자 1개에는 100개씩 나누어 담으려고 합니다. 귤을 모두 담으려면 상자는 적어도 몇 개 필요한가요?",
      "81개","상자 수를 가장 적게 하려면 먼저 큰 상자를 최대한 씁니다. 75600÷1000=75 나머지 600이므로 큰 상자 75개와 작은 상자 6개가 필요합니다. 모두 75+6=81개입니다."],
    [1,97,"확인학습 12번",0,"화폐별 개수로 판매 금액 합 구하기",
      "어느 떡 가게에서 어제 하루 동안 떡을 판매하고 받은 돈은 만 원짜리 지폐 4장, 천 원짜리 지폐 27장, 백 원짜리 동전 42개입니다. 이 떡 가게에서 어제 하루 동안 떡을 판매하고 받은 금액은 모두 얼마인가요?",
      "71200원","만 원짜리 4장은 40000원, 천 원짜리 27장은 27000원, 백 원짜리 42개는 4200원입니다. 모두 더하면 40000+27000+4200=71200원입니다."],
    [1,97,"확인학습 13번",0,"전체 수에서 만 단위 묶음의 개수 구하기",
      "□ 안에 알맞은 수를 구하세요."+rows("천만이 12개, 백만이 58개, 십만이 27개, 만이 □개, 백이 350개, 일이 500개인 수는 183295500입니다."),
      "256개","이미 나타낸 값은 12×10000000+58×1000000+27×100000+350×100+500=180735500입니다. 남은 값은 183295500−180735500=2560000입니다. 만이 256개이므로 □=256입니다."],
    [1,97,"확인학습 14번",0,"만과 일의 묶음으로 나타낸 수 읽고 쓰기",
      "□ 안에 알맞은 수나 말을 쓰세요."+rows("만이 5931, 일이 3216인 수는 □이라 쓰고, □이라고 읽습니다."),
      "59313216, 오천구백삼십일만 삼천이백십육","5931만은 59310000이고, 여기에 3216을 더하면 59313216입니다. 수를 네 자리씩 끊어 읽으면 오천구백삼십일만 삼천이백십육입니다."],
    [1,97,"확인학습 15번",0,"자릿값 묶음으로 수 나타내기",
      "다음 수를 쓰세요."+rows("10000이 6개, 1000이 9개, 100이 3개, 10이 1개, 1이 8개인 수"),
      "69318","각 자리의 값은 60000, 9000, 300, 10, 8입니다. 모두 더하면 69318입니다."],
    [1,97,"확인학습 16번",0,"만과 일의 묶음으로 수 나타내기",
      "다음 수를 쓰세요."+rows("만이 1302개, 일이 639개인 수"),
      "13020639","1302만은 13020000입니다. 여기에 639를 더하면 13020639입니다."],
    [1,97,"확인학습 17번",0,"수에서 숫자 7이 나타내는 값 구하기",
      "다음 수에서 숫자 7이 나타내는 값을 각각 쓰세요."+rows("(1) 607536", "(2) 57409428"),
      "(1) 7000, (2) 7000000","(1) 607536에서 숫자 7은 천의 자리에 있으므로 7000을 나타냅니다. (2) 57409428에서 숫자 7은 백만의 자리에 있으므로 7000000을 나타냅니다."],
    [1,99,"확인학습 26번",0,"우리말 큰 수를 숫자로 나타내기",
      "다음을 수로 나타내세요."+rows("(1) 삼백오조 육십만 칠천팔", "(2) 칠십조 십이억 육천이만 구천칠백이"),
      "(1) 305000000607008, (2) 70001260029702","(1) 삼백오조는 305조, 육십만은 60만, 칠천팔은 7008이므로 305000000607008입니다. (2) 칠십조, 십이억, 육천이만, 구천칠백이를 네 자리씩 맞추어 쓰면 70001260029702입니다."],
    [1,99,"확인학습 27번",0,"큰 수를 조·억·만·일의 묶음으로 나타내기",
      "□ 안에 알맞은 수를 써넣으세요."+rows("283106517540051은 조가 □개, 억이 □개, 만이 □개, 일이 □개인 수이다."),
      "283, 1065, 1754, 51","수의 네 자리씩 끊으면 283조 1065억 1754만 0051입니다. 따라서 조는 283개, 억은 1065개, 만은 1754개, 일은 51개입니다."],
    [1,99,"확인학습 28번",0,"큰 수에서 두 숫자의 자리값 비교",
      "다음에서 ㉠이 나타내는 값은 ㉡이 나타내는 값의 몇 배인가요?"+rows("2105156575601", "㉠은 십억 자리 숫자, ㉡은 천 자리 숫자입니다."),
      "100만배","2조 1051억 5657만 5601에서 ㉠은 십억 자리의 5이므로 5000000000입니다. ㉡은 천 자리의 5이므로 5000입니다. 5000000000÷5000=1000000이므로 100만 배입니다."],
    [1,99,"확인학습 29번",0,"주어진 자리 묶음으로 빠진 만의 개수 구하기",
      "□ 안에 알맞은 수를 써넣으세요."+rows("15217032545는 10억이 12개, 1억이 32개, 10만이 □개, 1만이 452개, 100이 125개, 1이 45개인 수이다."),
      "125개","이미 나타낸 값은 12×1000000000+32×100000000+452×10000+125×100+45=15204532545입니다. 전체 수와의 차는 15217032545−15204532545=12500000입니다. 10만이 125개이므로 □=125입니다."],
    [1,99,"확인학습 30번",0,"수로 나타낸 두 수의 0 개수 세기",
      "다음을 각각 수로 나타낼 때 0은 모두 몇 개인가요?"+rows("㉠ 삼억 오천육백만", "㉡ 백억이 37개, 억이 55개, 십만이 52개인 수"),
      "12개","㉠은 356000000으로 0이 6개입니다. ㉡은 37×100억+55×1억+52×10만=375505200000으로 0이 6개입니다. 모두 6+6=12개입니다."],
    [1,99,"확인학습 31번",0,"자리 묶음으로 만든 수의 두 자리 숫자 합 구하기",
      "다음 수에서 억의 자리 숫자와 백만의 자리 숫자의 합을 구하세요."+rows("억이 96, 1000만이 327, 10만이 47, 만이 52인 수"),
      "13","수는 96×100000000+327×10000000+47×100000+52×10000=12875220000입니다. 억의 자리 숫자는 8, 백만의 자리 숫자는 5이므로 합은 8+5=13입니다."],
    [1,99,"확인학습 32번",0,"큰 수에 100을 곱한 뒤 십억 자리 숫자 구하기",
      "다음 수를 100배 한 수에서 십억의 자리 숫자를 구하세요."+rows("억이 39, 1000만이 27, 만이 527인 수"),
      "7","처음 수는 39×100000000+27×10000000+527×10000=4175270000입니다. 100배 하면 417527000000이고 십억 자리 숫자는 7입니다."],
    [1,99,"확인학습 33번",0,"곱한 두 수에서 백억 자리 숫자의 합 구하기",
      "다음 두 수를 각각 곱한 수에서 백억 자리 숫자의 합을 구하세요."+rows("2356900412590을 100배 한 수", "985212020020을 10000배 한 수"),
      "11","2356900412590×100=235690041259000에서 백억 자리 숫자는 9입니다. 985212020020×10000=9852120200200000에서 백억 자리 숫자는 2입니다. 합은 9+2=11입니다."],
    [1,100,"확인학습 34번",0,"억 자리 숫자가 정해진 9자리 자연수의 개수",
      "억의 자리 숫자가 8인 9자리 자연수는 모두 몇 개인가요?",
      "100000000개","억의 자리는 9자리 수의 맨 앞자리입니다. 이 자리가 8로 고정되고 나머지 여덟 자리에는 0부터 9까지 어떤 숫자든 올 수 있으므로 10×10×…×10=100000000개입니다."],
    [1,100,"확인학습 35번",0,"수 카드로 만든 가장 작은 수의 자리 숫자 곱",
      "운수네 아버지의 승용차 번호판에 있는 숫자를 각각 두 번씩 사용하여 12자리 수를 만들었습니다. 만들 수 있는 가장 작은 수의 억 자리 숫자와 백만 자리 숫자의 곱을 구하세요."+rows("번호판 숫자: 2, 8, 7, 0, 5, 3"),
      "6","0, 2, 3, 5, 7, 8을 두 번씩 써서 만들 수 있는 가장 작은 12자리 수는 200233557788입니다. 억 자리 숫자는 2, 백만 자리 숫자는 3이므로 곱은 2×3=6입니다."],
    [1,100,"확인학습 36번",0,"수술비를 지원받을 수 있는 어린이 수",
      "심장병 어린이를 돕기 위한 자선행사에서 성금이 73400000000원 모였습니다. 한 명에게 천만 원씩 수술비를 지원해 줄 때, 지원해 줄 수 있는 어린이는 모두 몇 명인가요?",
      "7340명","한 명에게 지원하는 금액은 10000000원입니다. 73400000000÷10000000=7340이므로 7340명에게 지원할 수 있습니다."],
    [1,100,"확인학습 37번",0,"통장 잔액을 만 원 지폐로 바꾸기",
      "주연이 어머니께서 통장에 예금한 돈의 총액은 2억 816만 원입니다. 이 돈을 만 원짜리 지폐로 모두 찾는다면 몇 장을 찾을 수 있나요?",
      "20816장","2억 816만 원은 20000만 원+816만 원=20816만 원입니다. 만 원짜리 지폐로 바꾸면 20816장이 됩니다."],
    [1,100,"확인학습 38번",0,"여러 종류의 땅값 수표 금액 합 구하기",
      "어느 회사에서 공장을 짓기 위해 땅을 사는 데 1억 원짜리 수표 18장, 1000만 원짜리 수표 29장, 100만 원짜리 수표 45장, 10만 원짜리 수표 15장을 썼습니다. 땅을 사는 데 낸 금액은 모두 얼마인가요?",
      "2136500000원","수표 금액은 각각 1800000000원, 290000000원, 45000000원, 1500000원입니다. 모두 더하면 2136500000원입니다."],
    [1,100,"확인학습 39번",0,"저축 목표액을 모으는 데 걸리는 날짜 수",
      "한 명이 매일 10원씩 저금하여 5000만 명이 300억 원을 모으려고 합니다. 오늘부터 저금을 시작한다면 300억 원을 모으는 데 며칠이 걸리나요?",
      "60일","하루에 모으는 돈은 10원×50000000명=500000000원, 즉 5억 원입니다. 300억 원을 모으려면 300억÷5억=60일이 걸립니다."],
    [1,100,"확인학습 40번",0,"남은 금액을 10만 원 수표 장수로 바꾸기",
      "어느 회사의 월 매출액은 3억 2759만 원입니다. 이 중에서 백만 원짜리 수표가 273장이고 만 원짜리가 279장입니다. 나머지 금액은 모두 10만 원짜리 수표라고 할 때, 10만 원짜리 수표는 몇 장인가요?",
      "518장","전체 금액은 327590000원입니다. 백만 원 수표는 273000000원, 만 원 수표는 2790000원입니다. 남은 금액은 327590000−273000000−2790000=51800000원이며, 이는 10만 원 수표 518장입니다."],
    [1,100,"확인학습 41번",0,"소리의 하루 이동 거리를 km로 바꾸기",
      "소리는 1초에 약 340m를 나아간다고 합니다. 그렇다면 소리가 하루 동안 나아가는 거리는 약 몇 km인가요?",
      "29376km","하루는 24×60×60=86400초입니다. 이동 거리는 340×86400=29376000m입니다. 1000m는 1km이므로 29376000÷1000=29376km입니다."],
    [1,9,"Mission 2",6,"우리말 수를 숫자로 나타내기",
      "다음을 수로 나타내어라."+rows("칠십구조 오백육십억 사십이만 사천칠백삼십"),
      "79056000424730","조·억·만·일의 네 자리씩 끊어 쓰면 79조 0560억 0042만 4730입니다. 이를 숫자로 쓰면 79056000424730입니다."],
    [1,9,"Mission 3",6,"큰 수의 배 관계에서 옳지 않은 문장 찾기",
      "다음 중 옳지 않은 것을 골라라."+rows("① 1억의 10000배는 1조이다.", "② 1조의 100배는 100조이다.", "③ 1000이 100이면 10만이다.", "④ 10억의 100배는 1000억이다.", "⑤ 1만의 10000배는 10억이다."),
      "⑤","① 100000000×10000=1000000000000으로 1조입니다. ② 1조×100=100조입니다. ③ 1000×100=100000입니다. ④ 10억×100=1000억입니다. ⑤ 10000×10000=100000000으로 1억이지 10억이 아닙니다. 따라서 옳지 않은 것은 ⑤입니다."],
    [1,9,"Mission 4",6,"큰 수에서 숫자의 자리값 구하기",
      "752046839113에서 숫자 2가 나타내는 값은 얼마인가?",
      "20억","752046839113=7520억 4683만 9113입니다. 숫자 2는 십억의 자리이므로 나타내는 값은 20억입니다."],
    [1,9,"Mission 5",6,"조와 십억 자리 숫자의 합",
      "30929000392087에서 조의 자리 수와 십억의 자리 수의 합을 구하여라.",
      "9","30929000392087을 자리별로 보면 조의 자리 숫자는 0이고, 십억의 자리 숫자는 9입니다. 두 수의 합은 0+9=9입니다."],
    [1,9,"Mission 6",6,"광년 거리로 100광년 계산하기",
      "빛이 1년 동안 나아갈 수 있는 거리를 1광년이라 한다. 1광년이 약 9조 4600억 km일 때 100광년은 약 몇 km인가?",
      "946조 km","1광년은 9조 4600억 km입니다. 100광년은 100배이므로 946조 km입니다."],
    [1,9,"Mission 7",6,"두 마을 성금으로 도울 가족 수",
      "불우 이웃 돕기 성금으로 ㉮ 마을에서는 27억 6000만 원을 모았고 ㉯ 마을에서는 5300000000원을 모았다. ㉮, ㉯ 두 마을에서 모은 성금을 불우 이웃 한 가족에게 100만 원씩 지원해 주기로 했다면 몇 가족에게 지원해 줄 수 있겠는가?",
      "8060가족","27억 6000만 원은 2760000000원입니다. 두 마을 성금은 2760000000+5300000000=8060000000원입니다. 한 가족에게 1000000원씩 지원하면 8060000000÷1000000=8060가족에게 지원할 수 있습니다."],
    [1,9,"Mission 8",6,"지폐를 쌓은 높이로 100억원 만들기",
      "★Jump★ 만 원짜리 지폐 1000장의 두께는 약 10cm이다. 만 원짜리 지폐로 100억 원을 쌓는다면 높이는 약 몇 m가 되겠는가?",
      "100m","100억원을 만원짜리 지폐로 바꾸면 1000000장입니다. 1000000장은 1000장의 1000배이므로 두께는 10cm×1000=10000cm입니다. 10000cm=100m입니다."],
    [1,11,"Mission 1",7,"큰 수를 비교하여 부등호 넣기",
      "○에 알맞은 부등호를 쓰세요."+rows("(1) 63701234 ○ 63590123","(2) 15053797600000 ○ 15100600000000"),
      "(1) >, (2) <", steps("(1) 두 수의 맨 앞은 6으로 같고 다음 자리에서 3이 3으로 같습니다. 이어지는 십만 자리의 7이 5보다 크므로 왼쪽 수가 큽니다.","(2) 앞의 15 다음 자리에서 왼쪽은 0, 오른쪽은 1입니다. 왼쪽 수가 더 작습니다."), {keyDiscrepancy:true}],
    [1,11,"Mission 2",7,"조와 억으로 나타낸 수의 순서",
      "다음 수를 큰 것부터 기호로 쓰세요."+rows("㉠ 일조 칠십구억","㉡ 870122503100","㉢ 1020000의 1000000배"),
      "㉢, ㉠, ㉡","㉠은 1,007,900,000,000, ㉢은 1,020,000,000,000입니다. 이 두 수는 1조가 넘고 ㉡은 1조보다 작습니다. ㉢이 ㉠보다 크므로 ㉢, ㉠, ㉡입니다."],
    [1,11,"Mission 3",7,"한 빈칸을 채워 부등식을 만족하는 수",
      "0부터 9까지 중 □에 들어갈 수 있는 숫자는 몇 개입니까?"+rows("35784□789718 < 357846793926"),
      "7개","□가 6보다 작으면 왼쪽 수가 작고, 6보다 크면 왼쪽 수가 큽니다. 6을 넣어도 뒤의 789718이 793926보다 작습니다. 가능한 숫자는 0부터 6까지 7개입니다."],
    [1,11,"Mission 4",7,"태양에서 먼 행성 순서대로 정리하기",
      "표는 태양과 행성 사이의 거리를 나타냅니다. 태양에서 가장 먼 행성부터 차례로 쓰세요."+table("행성별 태양과의 거리",["행성","태양과의 거리"],[["수성","58060000 km"],["천왕성","이십팔억칠천만 km"],["화성","(230×1000000) km"],["해왕성","4500000000 km"]]),
      "해왕성, 천왕성, 화성, 수성","거리를 km로 쓰면 수성 58,060,000, 천왕성 2,870,000,000, 화성 230,000,000, 해왕성 4,500,000,000입니다. 큰 것부터 해왕성, 천왕성, 화성, 수성입니다."],
    [1,11,"Mission 5",7,"빈칸이 있는 세 큰 수 비교하기",
      "□에 0부터 9까지 어느 숫자를 넣어도 됩니다. 큰 수부터 기호를 쓰세요."+rows("㉠ 58904□52635","㉡ 58□03760000","㉢ 5890404□512"),
      "㉠, ㉢, ㉡","㉡의 빈칸에 9를 넣어도 58903으로 시작하므로 58904로 시작하는 두 수보다 작습니다. ㉠은 가장 작게 써도 58904052635이고 ㉢은 가장 크게 써도 58904049512입니다. ㉠, ㉢, ㉡ 순서입니다."],
    [1,11,"Mission 6",7,"두 숫자 빈칸의 가능한 조합",
      "다음 부등식을 만족하는 □와 △를 채우는 방법은 모두 몇 가지입니까?"+rows("56856008 < 5□856008 < 59556790 < 59556△85"),
      "4가지","□가 6이면 왼쪽 수와 같고 9이면 가운데 오른쪽 수보다 크므로, □는 7 또는 8입니다. 마지막 부등식은 △가 8 또는 9일 때 성립합니다. 두 선택은 독립이므로 2×2=4가지입니다."],
    [1,11,"Mission 7",7,"두 부등식에 공통으로 맞는 숫자",
      "1부터 9까지 중 두 부등식의 □에 공통으로 들어갈 숫자를 모두 쓰세요."+rows("㉠ 16432568 < 16□28563","㉡ 16□28563 < 16809521"),
      "5, 6, 7","4를 넣으면 왼쪽 조건을 만족하지 못하고, 8을 넣으면 오른쪽 조건을 만족하지 못합니다. 자리의 크기에 따라 5, 6, 7만 공통으로 가능합니다."],
    [1,11,"Mission 8",7,"두 빈칸에 들어갈 수의 쌍 세기",
      "각 빈칸에 0부터 9까지의 숫자를 넣습니다. 다음 부등식을 만족하는 (㉠, ㉡)은 모두 몇 쌍입니까?"+rows("427856793 < 4278㉠679㉡"),
      "46쌍","㉠이 6, 7, 8, 9일 때는 ㉡에 아무 숫자나 들 수 있어 40쌍입니다. ㉠이 5일 때는 마지막 자리에서 3보다 큰 4부터 9까지 6쌍입니다. ㉠이 4 이하이면 불가능합니다. 모두 46쌍입니다."],

    [1,98,"확인학습 25번",5,"묶은 수표와 남은 수표의 금액",
      "100만 원짜리 수표를 10장씩 묶으니 4묶음과 6장이 남았습니다. 10만 원짜리 수표는 10장씩 23묶음과 7장이 남았습니다. 모든 수표의 금액을 더하면 얼마입니까?",
      "6970만 원","100만 원짜리는 46장이라 4600만 원입니다. 10만 원짜리는 237장이라 2370만 원입니다. 합은 6970만 원입니다.", {abilityPage:77,abilityLabel:"확인학습 12번"}],

    [2,37,"Mission 1",45,"두 시각에서 이루는 작은 각 (1)",
      "각 시각에서 시침과 분침이 이루는 작은 각을 구하세요."+rows("(1) 8시 24분","(2) 11시 16분"),
      "(1) 108°, (2) 118°",steps("12에서 시계 방향으로 잰 시침의 각은 30°×시+0.5°×분, 분침의 각은 6°×분입니다.","(1) 시침 252°, 분침 144°이므로 차는 108°입니다.","(2) 시침 338°, 분침 96°이므로 차는 242°입니다. 작은 각은 360°−242°=118°입니다."), {abilityPage:29,abilityLabel:"Mission 3"}],
    [2,37,"Mission 2",45,"두 시각에서 이루는 작은 각 (2)",
      "각 시각에서 시침과 분침이 이루는 작은 각을 구하세요."+rows("(1) 3시 48분","(2) 11시 58분"),
      "(1) 174°, (2) 11°",steps("12에서 시계 방향으로 잰 시침의 각은 30°×시+0.5°×분, 분침의 각은 6°×분입니다.","(1) 시침 114°, 분침 288°의 차는 174°입니다.","(2) 시침 359°, 분침 348°의 차는 11°입니다.")],
    [2,37,"Mission 3",45,"시침과 6 사이의 각으로 시각 찾기",
      "대호가 돌아왔을 때 분침이 없는 시계의 시침과 숫자 6이 이루는 각은 130°였습니다. 그림을 보고 대호가 몇 시 몇 분에 돌아왔는지 구하세요."+clock(1,40,true),
      "1시 40분","12와 6 사이는 180°입니다. 그림에서 시침은 1과 2 사이에 있으므로 12에서 시침까지는 180°−130°=50°입니다. 1시를 가리키는 30°에서 20° 더 움직였고, 시침은 1분에 0.5° 움직이므로 40분이 지났습니다."],
    [2,37,"Mission 6",45,"숫자 없는 시계의 두 바늘로 시각 찾기",
      "바로 세워진 시계의 짧은바늘과 긴바늘이 이루는 작은 각은 149°입니다. 그림의 시계는 몇 시 몇 분을 가리킵니까?"+clock(9,22,false),
      "9시 22분","그림에서 짧은바늘은 9와 10 사이, 긴바늘은 4와 5 사이에 있습니다. 9시 m분에 12에서 시계 방향으로 재면 시침은 270°+0.5°×m, 분침은 6°×m입니다. 이 그림에서는 시침의 각에서 분침의 각을 뺀 값이 149°이므로 5.5°×m=121°입니다. 따라서 22분입니다."],
    [2,37,"Mission 7",45,"분침이 움직인 각으로 끝난 시각 구하기",
      "하늘이는 4시 30분에 운동을 시작했습니다. 운동하는 동안 분침이 132° 움직였다면 몇 시 몇 분에 끝냈습니까?",
      "4시 52분","분침은 1분에 6°씩 움직입니다. 132÷6=22이므로 22분 동안 운동했습니다. 4시 30분에서 22분 뒤는 4시 52분입니다.", {abilityPage:100,abilityLabel:"확인학습 106번"}],
    [2,126,"확인학습 157번",48,"분침이 12일 때 120°가 되는 두 시각",
      "분침이 12를 가리킬 때 두 바늘이 이루는 작은 각이 120°인 시각을 모두 구하세요.",
      "4시, 8시","시계의 한 칸은 30°이고 120°는 네 칸입니다. 12에서 시계 방향으로 네 칸은 4, 반대 방향으로 네 칸은 8입니다. 따라서 4시와 8시입니다.", {abilityPage:101,abilityLabel:"확인학습 107번"}],
    [2,126,"확인학습 158번",48,"135°를 이루는 30분 시각 구하기",
      "분침이 6을 가리킬 때 시침은 1과 6 사이에 있습니다. 두 바늘이 이루는 작은 각이 135°일 때 시각을 구하세요.",
      "1시 30분","분침이 6을 가리키므로 30분입니다. 12에서 분침까지는 180°이고, 12에서 시침까지는 180°−135°=45°입니다. 45°는 1과 2의 한가운데이므로 1시 30분입니다.", {abilityPage:101,abilityLabel:"확인학습 108번"}],
    [2,126,"확인학습 159번",48,"시침과 분침이 둔각을 이루는 정각",
      "시침과 분침이 둔각을 이루는 정각은 하루에 몇 번입니까?",
      "8번","정각의 분침은 12를 가리키고 숫자 사이의 각은 30°입니다. 둔각은 90°보다 크고 180°보다 작으므로 4시, 5시, 7시, 8시가 해당합니다. 하루에 두 번씩 있으므로 8번입니다."],
    [2,126,"확인학습 160번",48,"시침과 분침의 이동 각 차로 영화 시간 구하기",
      "영화를 보는 동안 긴바늘이 짧은바늘보다 550° 더 많이 움직였습니다. 영화를 본 시간은 몇 분입니까?",
      "100분","1분에 긴바늘은 6°, 짧은바늘은 0.5° 움직입니다. 1분마다 5.5°씩 차이가 나므로 550÷5.5=100분입니다."],

    [3,41,"Mission 1",50,"세 자리 수와 두 자리 수의 곱셈",
      "다음 곱셈을 계산하세요."+rows("(1) 132×80　(2) 940×79","(3) 506×42　(4) 721×85","(5) 497×31　(6) 537×38","(7) 816×27　(8) 954×26","(9) 683×53　(10) 379×64"),
      "(1) 10560, (2) 74260, (3) 21252, (4) 61285, (5) 15407, (6) 20406, (7) 22032, (8) 24804, (9) 36199, (10) 24256",
      steps("두 번째 수를 십의 자리와 일의 자리로 나누어 곱한 값을 더합니다.","(1) 10560+0=10560, (2) 65800+8460=74260","(3) 20240+1012=21252, (4) 57680+3605=61285","(5) 14910+497=15407, (6) 16110+4296=20406","(7) 16320+5712=22032, (8) 19080+5724=24804","(9) 34150+2049=36199, (10) 22740+1516=24256")],
    [3,41,"Mission 2",50,"가로와 세로의 곱으로 빈칸 채우기",
      "각 줄의 처음 두 수를 곱해 오른쪽이나 아래의 빈칸에 쓰세요."+table("가로·세로 곱셈표",null,[["316","27","㉠"],["83","524","㉡"],["㉢","㉣",""]]),
      "㉠ 8532, ㉡ 43492, ㉢ 26228, ㉣ 14148","가로로 316×27=8532, 83×524=43492입니다. 세로로 316×83=26228, 27×524=14148입니다."],
    [3,41,"Mission 3",50,"두 곱 사이의 자연수 개수",
      "다음 ㉠에 들어갈 자연수는 모두 몇 개입니까?"+rows("193×60 < ㉠ < 246×80"),
      "8099개","두 곱은 11580과 19680입니다. 양 끝을 제외하므로 11581부터 19679까지입니다. 개수는 19680−11580−1=8099개입니다."],
    [3,41,"Mission 4",50,"곱셈의 분배법칙으로 계산하기",
      "다음 식을 계산하세요."+rows("(1) 39×54+66×39","(2) 234×98−84×98","(3) 71×79+26×71−71×95","(4) 1999999×444444"),
      "(1) 4680, (2) 14700, (3) 710, (4) 888887555556",
      steps("(1) 39×(54+66)=39×120=4680입니다.","(2) (234−84)×98=150×98=14700입니다.","(3) 71×(79+26−95)=71×10=710입니다.","(4) 1999999=2000000−1입니다. 2000000×444444−444444=888887555556입니다.")],
    [3,41,"Mission 5",50,"세로 곱셈의 빈칸 채우기",
      "376에 □8을 곱하는 세로 계산입니다. 각 □에 알맞은 숫자를 쓰세요."+
      '<div class="long-operation" style="font-family:monospace;width:max-content;margin:9px auto;text-align:right" aria-label="376 곱하기 빈칸8 세로셈">376<br>×　□8<hr>3□□8<br>1□□4　<hr>1□□□8</div>',
      "곱하는 수 48, 부분 곱 3008과 1504, 곱 18048","376×8=3008입니다. 둘째 부분 곱의 일의 자리가 4이므로 6에 곱할 숫자는 4 또는 9입니다. 둘째 부분 곱의 천의 자리가 1이므로 376×4=1504만 맞습니다. 십의 자리 곱은 한 칸 왼쪽에 쓰므로 15040+3008=18048입니다."],
    [3,41,"Mission 6",50,"큰 두 수의 곱에서 각 자리 수의 합",
      "2222222×9999999의 결과에서 각 자리의 숫자를 모두 더한 값을 구하세요.",
      "63","9999999를 10000000−1로 바꾸어 22222220000000−2222222=22222217777778을 구합니다. 자리의 숫자를 모두 더하면 2×6+1+7×6+8=63입니다."],
    [3,47,"Mission 1",56,"철사를 다른 길이로 자를 때의 몫과 나머지",
      "철사를 45 cm씩 자르면 19도막이 나오고 25 cm가 남습니다. 같은 철사를 35 cm씩 자르면 몇 도막이 나오고 몇 cm가 남습니까?",
      "25도막, 5 cm","철사의 길이는 45×19+25=880 cm입니다. 880=35×25+5이므로 25도막을 자르고 5 cm가 남습니다."],
    [3,47,"Mission 2",56,"책을 다 읽는 데 걸리는 최소 일수",
      "780쪽짜리 책을 매일 37쪽씩 읽으면 모두 읽는 데 적어도 며칠이 걸립니까?",
      "22일","37×21=777쪽이므로 21일 동안 읽고도 3쪽이 남습니다. 남은 3쪽을 읽는 하루를 포함해 22일입니다."],
    [3,47,"Mission 4",56,"남김없이 포장하는 데 더 필요한 의자 수",
      "의자 621개 중 불량품 37개를 버렸습니다. 남은 의자를 75개씩 남김없이 포장하려면 적어도 몇 개를 더 생산해야 합니까? 추가 생산분에는 불량품이 없습니다.",
      "16개","정상 의자는 621−37=584개입니다. 75×7=525개를 포장하면 59개가 남습니다. 다음 묶음을 채우려면 75−59=16개가 더 필요합니다."],
    [3,47,"Mission 7",56,"5월 우윳값이 오른 날짜",
      "경민이는 5월 내내 매일 우유 한 팩을 샀습니다. 처음에는 850원이었고 어느 날부터 900원이 되었습니다. 5월에 26750원을 썼다면 900원을 낸 첫날은 언제입니까?",
      "5월 24일","가격이 바뀌지 않았다면 31×850=26350원입니다. 차이는 400원이고 오른 날마다 50원씩 더 냈으므로 8일간 오른 값을 냈습니다. 5월 31일까지 8일이므로 5월 24일부터입니다."],
    [3,47,"Mission 8",56,"두 번 모둠을 짓고 공책 나누기",
      "학생 152명이 먼저 11명씩 모둠을 짓습니다. 모둠을 지은 학생끼리 다시 15명씩 모둠을 짓습니다. 두 번 모두 모둠에 든 학생에게 공책을 2권씩 주려면 몇 권이 필요합니까?",
      "270권","152를 11로 나누면 13모둠으로 143명이 참여합니다. 143명을 15명씩 모으면 9모둠으로 135명이 모둠에 듭니다. 공책은 135×2=270권입니다."],

    [4,57,"Mission 1",68,"오른쪽으로 다섯 번 뒤집은 도형",
      "왼쪽 도형을 오른쪽으로 다섯 번 뒤집은 모양을 오른쪽 모눈에 그리세요."+twoBoards("오른쪽 뒤집기", {outline:outlineA}, {}),
      "정답 그림 참고","좌우로 두 번 뒤집으면 처음 모양으로 돌아옵니다. 다섯 번은 한 번 뒤집은 경우와 같으므로, 가운데 세로선을 기준으로 꼭짓점마다 같은 거리의 반대쪽 점으로 옮겨 이으면 됩니다.",
      {answerVisual:twoBoards("오른쪽 뒤집기 정답",{outline:outlineA},{outline:outlineA.map(([x,y])=>[5-x,y])})}],
    [4,57,"Mission 2",68,"위로 네 번 뒤집기 전 모양",
      "어떤 도형을 위쪽으로 네 번 뒤집었더니 주어진 모양과 같아졌습니다. 처음 모양을 빈 모눈에 그리세요."+twoBoards("위쪽으로 네 번 뒤집기",{shaded:blockF},{},"움직인 모양"),
      "정답 그림 참고","위쪽으로 두 번 뒤집으면 처음 모양으로 돌아옵니다. 네 번은 두 번씩 두 묶음이므로 처음 모양은 주어진 도형과 같습니다.",
      {answerVisual:twoBoards("위쪽으로 네 번 뒤집기 정답",{shaded:blockF},{shaded:blockF},"움직인 모양")}],
    [4,57,"Mission 4",68,"뒤집기에 대해 참인 설명 고르기",
      "도형 뒤집기에 대한 옳은 설명을 모두 고르세요."+rows("㉠ 오른쪽으로 두 번 뒤집으면 처음 모양과 같습니다.","㉡ 위쪽으로 한 번 뒤집은 모양과 아래쪽으로 한 번 뒤집은 모양은 같습니다.","㉢ 아래쪽으로 두 번 뒤집은 모양은 위쪽으로 한 번 뒤집은 모양과 항상 같습니다."),
      "㉠, ㉡","㉠의 두 번 뒤집기는 원래 모양으로 돌아옵니다. ㉡은 위아래만 서로 바꾸므로 두 방향의 결과가 같습니다. ㉢에서 두 번은 원래 모양이고 한 번은 위아래가 바뀐 모양이어서 항상 같지는 않습니다."],
    [4,57,"Mission 5",68,"위아래 뒤집기를 24번 한 도형",
      "도형을 아래로 15번 뒤집은 뒤 위로 9번 뒤집은 모양을 그리세요."+twoBoards("위아래 뒤집기",{outline:outlineB},{}),
      "정답 그림 참고","위쪽과 아래쪽으로 뒤집기는 모두 위아래를 바꿉니다. 두 번씩 원래 모양으로 돌아오고 15+9=24는 짝수이므로 처음 삼각형과 같습니다.",
      {answerVisual:twoBoards("위아래 뒤집기 정답",{outline:outlineB},{outline:outlineB})}],
    [4,148,"확인학습 87번",85,"위아래와 좌우가 같은 무늬로 만들기",
      "보기처럼 위, 아래, 왼쪽, 오른쪽 어느 방향으로 뒤집어도 같은 모양이 되게 하려면 주어진 격자에 적어도 몇 칸을 더 칠해야 합니까?"+
      gridFigure("대칭 무늬",[{rows:3,columns:4,shaded:symmetryExample,label:"보기"},{rows:4,columns:5,shaded:symmetryGiven,label:"주어진 격자"}]),
      "9칸","칠해진 칸마다 좌우 대칭 칸, 위아래 대칭 칸, 두 방향 모두 뒤집은 칸이 칠해져야 합니다. 겹친 칸은 한 번만 세면 채워야 할 칸은 모두 14칸입니다. 이미 5칸이 칠해져 있으므로 9칸을 더 칠합니다."],

    [5,71,"Mission 3",89,"찢어진 막대그래프에서 가장 큰 차",
      "주성이네 반 22명이 좋아하는 과목을 조사했습니다. 가려진 두 막대 중 수학은 과학보다 1명 더 많습니다. 가장 많은 과목과 가장 적은 과목의 학생 수 차를 구하세요."+
      graph("좋아하는 과목별 학생 수","명",["국어","수학","사회","과학"],[5,null,4,null],11,1,5),
      "3명","국어 5명과 사회 4명을 빼면 수학과 과학은 13명입니다. 수학이 1명 더 많으므로 수학 7명, 과학 6명입니다. 가장 많은 수학 7명과 가장 적은 사회 4명의 차는 3명입니다."],
    [5,71,"Mission 4",89,"막대그래프의 거리 비와 출발 시각",
      "학교에서 재희네 집까지 걷는 데 12분이 걸립니다. 같은 빠르기로 집에서 출발하여 오후 4시에 수학 학원에 도착하려면 언제 출발해야 합니까?"+
      graph("재희네 집에서부터의 거리","km",["학교","경찰서","병원","수학 학원","도서관"],[600,1800,2000,1400,1000],2200,200,1000,value=>value/1000),
      "오후 3시 32분","학교까지의 거리 0.6 km는 눈금 3칸이므로 한 칸을 가는 데 4분이 걸립니다. 수학 학원까지 1.4 km는 7칸이므로 28분입니다. 오후 4시보다 28분 앞선 오후 3시 32분에 출발해야 합니다."],
    [5,71,"Mission 5",89,"빈 막대의 높이를 분수와 차로 구하기",
      "동생이 있는 3학년 학생 수는 2학년의 3/4이고, 4학년은 3학년보다 8명 더 많습니다. 동생이 있는 4학년 학생은 몇 명입니까?"+
      graph("학년별 동생이 있는 학생 수","명",["1학년","2학년","3학년","4학년","5학년","6학년"],[16,24,null,null,22,28],32,2,10),
      "26명","막대그래프에서 2학년은 24명입니다. 3학년은 24÷4×3=18명이고, 4학년은 18+8=26명입니다."],

    [5,157,"확인학습 33번",96,"가려진 막대 중 가장 큰 학생 수",
      "남주네 반 학생 24명이 좋아하는 나라를 조사했습니다. 미국을 고른 학생은 호주를 고른 학생보다 3명 많습니다. 가장 많이 고른 나라의 학생 수는 몇 명입니까?"+
      graph("좋아하는 나라별 학생 수","명",["미국","중국","영국","호주"],[null,4,7,null],11,1,5),
      "8명","중국 4명과 영국 7명을 빼면 미국과 호주를 고른 학생은 13명입니다. 미국이 3명 더 많으므로 미국 8명, 호주 5명입니다. 네 나라 중 가장 큰 수는 8명입니다.", {abilityPage:130,abilityLabel:"확인학습 29번"}],
    [5,157,"확인학습 34번",96,"막대그래프와 분수로 다섯 달의 독서량 구하기",
      "유성이가 5월에 읽은 책은 1월부터 4월까지 읽은 책의 2/5입니다. 1월부터 5월까지 모두 몇 권을 읽었습니까?"+
      graph("월별 읽은 책의 수","권",["1월","2월","3월","4월"],[22,16,28,24],32,2,10),
      "126권","1월부터 4월까지는 22+16+28+24=90권입니다. 5월에는 90÷5×2=36권을 읽었으므로 1월부터 5월까지 126권입니다.", {abilityPage:130,abilityLabel:"확인학습 32번"}],

    [6,81,"Mission 1",107,"0을 포함한 다섯 카드로 네 자리 수 만들기",
      "아래 수 카드 중에서 네 장을 골라 한 번씩 사용합니다. 만들 수 있는 네 자리 수는 모두 몇 개입니까?"+cards(0,1,2,3,4),
      "96개","천의 자리에는 0을 쓸 수 없어 4가지입니다. 남은 세 자리에는 차례로 4가지, 3가지, 2가지가 있으므로 4×4×3×2=96개입니다."],
    [6,81,"Mission 2",107,"정해진 범위 안의 네 자리 수의 개수",
      "아래 수 카드를 한 번씩 모두 사용합니다. 2500보다 크고 7200보다 작은 네 자리 수는 몇 개입니까?"+cards(0,2,5,7),
      "12개","천의 자리가 2라면 백의 자리는 5 또는 7이므로 4개입니다. 천의 자리가 5라면 남은 3장으로 6개를 만들 수 있습니다. 천의 자리가 7이라면 백의 자리는 0이어야 하므로 2개입니다. 합하면 12개입니다."],
    [6,81,"Mission 3",107,"수 카드로 만든 모든 네 자리 수의 합",
      "아래 수 카드를 한 번씩 모두 사용해 만든 네 자리 수의 합을 구하세요."+cards(1,2,3,0),
      "38664","천의 자리에는 1, 2, 3이 각각 6번씩 옵니다. 백·십·일의 자리에는 1, 2, 3이 각각 4번씩 오고, 0은 합에 영향을 주지 않습니다. 따라서 (1+2+3)×(6×1000+4×100+4×10+4)=38664입니다."],
    [6,81,"Mission 4",107,"네 장의 카드로 만들 수 있는 소수의 개수",
      "네 장의 카드를 모두 한 번씩만 사용하여 만들 수 있는 소수는 몇 개입니까?"+cards(1,0,3,"."),
      "6개",steps("소수점 앞에 숫자가 한 자리일 때는 0.13, 0.31, 1.03, 3.01의 4개입니다.",
        "소수점 앞에 숫자가 두 자리일 때는 0을 맨 앞에 쓸 수 없으므로 10.3, 30.1의 2개입니다.",
        "따라서 4+2=6개입니다.")],
    [6,81,"Mission 6",107,"한 가지 모음과 세 자음으로 글자 만들기",
      "아래 자음과 모음으로 만들 수 있는 글자는 모두 몇 개입니까? 모음이나 자음을 연속으로 두 개 사용하는 경우는 생각하지 않습니다."+cards("ㄴ","ㅁ","ㅇ","ㅓ"),
      "12개","첫소리 자음은 3가지입니다. 모음은 ㅓ 하나이고 받침은 없거나 세 자음 중 하나를 넣을 수 있어 4가지입니다. 따라서 3×1×4=12개입니다."],
    [6,81,"Mission 7",107,"두 모음과 세 자음으로 글자 만들기",
      "아래 자음과 모음으로 만들 수 있는 글자는 모두 몇 개입니까? 모음이나 자음을 연속으로 두 개 사용하는 경우는 생각하지 않습니다."+cards("ㄴ","ㄹ","ㅇ","ㅏ","ㅡ"),
      "24개","첫소리는 자음 3가지, 모음은 2가지이고 받침은 없거나 자음 3가지 중 하나여서 4가지입니다. 3×2×4=24개입니다."],
    [6,81,"Mission 8",107,"같은 숫자 카드 두 장이 있을 때 만들 수 있는 수",
      "아래 수 카드에서 필요한 만큼 골라 각각 한 번씩 사용합니다. 만들 수 있는 수는 모두 몇 개입니까?"+cards(4,4,0,9,1),
      "136개",steps("한 자리 수는 0, 1, 4, 9의 4개입니다. 여러 자리 수는 맨 앞에 0이 올 수 없습니다. 두 장의 4를 바꿔 놓아도 같은 수로 한 번만 셉니다.","이렇게 각 자리 수를 세면 두 자리 10개, 세 자리 26개, 네 자리 48개, 다섯 자리 48개입니다. 모두 더하면 4+10+26+48+48=136개입니다.")],
    [6,162,"확인학습 19번",103,"분자와 분모가 2씩 커지는 분수",
      "3/1, 5/3, 7/5, 9/7, 11/9, …와 같이 분수를 늘어놓을 때 25번째 분수를 구하세요.",
      "51/49","25번째까지는 첫 항에서 24번 나아갑니다. 분자와 분모가 모두 2씩 커지므로 48씩 커집니다. 분자는 3+48=51이고 분모는 1+48=49입니다.", {abilityPage:132,abilityLabel:"확인학습 1번"}],
    [6,162,"확인학습 20번",103,"홀수 배열의 20번째 수",
      "1, 3, 5, 7, 9, 11, 13, …과 같이 수를 늘어놓습니다. 20번째 수를 구하세요.",
      "39","1부터 2씩 커집니다. 20번째는 1에서 19번 더한 수이므로 1+19×2=39입니다.", {abilityPage:132,abilityLabel:"확인학습 3번"}],
    [6,162,"확인학습 22번",103,"분수 배열의 빈칸 완성하기",
      "다음 분수의 배열을 보고 □에 들어갈 분수를 구하세요."+rows("1/15, 2/17, 4/19, 8/21, □"),
      "16/23","분자는 앞 수의 2배, 분모는 2씩 커집니다. 8×2=16, 21+2=23이므로 다음 분수는 16/23입니다.", {abilityPage:132,abilityLabel:"확인학습 5번"}],
    [6,162,"확인학습 21번",103,"홀수 번째와 짝수 번째 규칙을 나누어 찾기",
      "1, 2, 3, 4, 5, 8, 7, 16, 9, 32, …와 같이 수를 늘어놓았습니다. 45번째 수는 얼마입니까?",
      "45","홀수 번째에는 1, 3, 5, 7, 9처럼 위치와 같은 홀수가 옵니다. 짝수 번째 수만 2, 4, 8, 16, 32처럼 두 배씩 커집니다. 45는 홀수이므로 45번째 수는 45입니다.", {abilityPage:132,abilityLabel:"확인학습 4번"}],
    [6,163,"확인학습 23번",104,"여섯 수가 반복되는 배열의 100번째 수",
      "2, 4, 1, 8, 6, 3, 2, 4, 1, 8, 6, 3, …과 같이 늘어놓을 때 100번째 수를 구하세요.",
      "8","여섯 수가 한 묶음으로 반복합니다. 100=6×16+4이므로 완성된 16묶음을 지나 다음 묶음의 네 번째 수인 8이 옵니다.", {abilityPage:132,abilityLabel:"확인학습 7번"}],
    [6,163,"확인학습 24번",104,"서로 다른 두 증가 규칙의 빈칸",
      "다음 배열의 □에 들어갈 수를 왼쪽부터 구하세요."+rows("1, 2, 4, 4, 7, 6, 10, 8, 13, □, □, …"),
      "10, 16","짝수 번째 수는 2, 4, 6, 8, 10처럼 2씩 증가합니다. 홀수 번째 수는 1, 4, 7, 10, 13, 16처럼 3씩 증가합니다. 따라서 차례로 10, 16입니다.", {abilityPage:132,abilityLabel:"확인학습 8번"}],
    [6,163,"확인학습 26번",104,"세 수가 한 묶음인 배열의 열 번째 항",
      "(1, 1, 1), (2, 4, 8), (3, 9, 27), (4, 16, 64), …에서 열 번째 괄호 안 세 수의 합을 구하세요.",
      "1110","각 묶음에서 첫째 수는 위치, 둘째 수는 그 수를 두 개 곱한 값, 셋째 수는 같은 수를 세 개 곱한 값입니다. 열 번째는 (10, 100, 1000)이므로 합은 1110입니다.", {abilityPage:133,abilityLabel:"확인학습 12번"}],
    [6,163,"확인학습 27번",104,"분모별로 묶은 배열에서 5/9의 위치",
      "1, 1/2, 1, 1/3, 2/3, 1, 1/4, 2/4, 3/4, 1, …에서 5/9는 몇 번째입니까?",
      "41번째","분모가 같은 분수를 분자 1부터 분자가 분모와 같을 때까지 놓습니다. 분모가 1에서 8인 묶음의 수가 1+2+…+8=36개입니다. 5/9는 그다음 묶음의 다섯 번째이므로 전체 41번째입니다.", {abilityPage:133,abilityLabel:"확인학습 13번"}],
    [6,163,"확인학습 28번",104,"분모별로 묶은 배열의 23번째 분수",
      "1, 1/2, 1, 1/3, 2/3, 1, 1/4, 2/4, …와 같이 늘어놓을 때 23번째 수를 구하세요.",
      "2/7","분모 1부터 6까지의 분수는 1+2+…+6=21개입니다. 23번째는 분모가 7인 묶음의 두 번째이므로 2/7입니다.", {abilityPage:133,abilityLabel:"확인학습 14번"}],
    [6,163,"확인학습 29번",104,"일의 자리 규칙에서 6이 나오는 횟수",
      "(㉠, ㉡)은 ㉠×㉡의 일의 자리 숫자를 나타냅니다. (100, 7), (99, 7), (98, 7), …을 50번째까지 계산하면 6이 몇 번 나옵니까?",
      "5번","7을 곱해 일의 자리가 6이 되려면 첫째 수의 일의 자리가 8이어야 합니다. 첫째 수는 100부터 51까지이므로 98, 88, 78, 68, 58의 5번입니다.", {abilityPage:133,abilityLabel:"확인학습 16번"}],
    [6,163,"확인학습 30번",104,"분자와 분모가 함께 커지는 두 분수의 차",
      "1/3, 4/6, 7/9, 10/12, 13/15, … 순서에서 10번째 분수의 분자와 분모를 더한 수와 20번째 분수의 분자와 분모를 더한 수의 차를 구하세요.",
      "60","한 항씩 나아가면 분자와 분모가 각각 3씩 늘어 합은 6씩 커집니다. 10번째에서 20번째까지 열 번 나아가므로 합의 차는 6×10=60입니다."],
    [1,96,"확인학습 2번",3,"다섯 자리 수 읽기",
      "다음 수를 읽어 보세요."+rows("(1) 93254", "(2) 57000"),
      "(1) 구만 삼천이백오십사, (2) 오만 칠천","93254는 90000+3000+200+50+4이므로 구만 삼천이백오십사입니다. 57000은 50000+7000이므로 오만 칠천입니다."],
    [1,96,"확인학습 3번",3,"다섯 자리 수를 자리값의 합으로 나타내기",
      "수를 보기와 같이 나타내세요."+rows("보기: 21453=20000+1000+400+50+3", "(1) 15824", "(2) 30269"),
      "(1) 10000+5000+800+20+4, (2) 30000+200+60+9","각 자리의 숫자에 그 자리의 값을 곱하여 더합니다. 30269의 천의 자리 숫자는 0이므로 그 항은 생략할 수 있습니다."],
    [1,96,"확인학습 5번",3,"천의 자리를 고정한 가장 큰 수와 작은 수",
      "수 카드를 한 번씩 사용하여 만드는 다섯 자리 자연수 중에서 천의 자리 숫자가 5인 가장 큰 수와 가장 작은 수를 각각 구하세요."+cards(0,9,2,5,1),
      "95210, 15029","천의 자리에 5를 놓습니다. 가장 큰 수는 나머지 자리에 9, 2, 1, 0을 큰 자리부터 놓습니다. 가장 작은 수의 만의 자리에는 0이 올 수 없으므로 1을 놓고, 남은 자리에 0, 2, 9를 놓습니다."],
    [1,96,"확인학습 6번",3,"두 수에 있는 7의 자리값 비교",
      "㉠을 수로 나타냈을 때 숫자 7이 나타내는 값은 ㉡을 수로 나타냈을 때 숫자 7이 나타내는 값의 몇 배입니까?"+rows("㉠ 사만 칠천육십팔", "㉡ 이만 구백오십칠"),
      "1000배","㉠ 47068의 7은 천의 자리이므로 7000을, ㉡ 20957의 7은 일의 자리이므로 7을 나타냅니다. 7000÷7=1000입니다."],
    [1,96,"확인학습 7번",3,"세 자리의 숫자가 정해진 다섯 자리 수",
      "천의 자리 숫자가 7, 십의 자리 숫자가 5, 일의 자리 숫자가 8인 다섯 자리 자연수는 모두 몇 개입니까?",
      "90개","만의 자리에는 1부터 9까지 9개, 백의 자리에는 0부터 9까지 10개의 숫자를 쓸 수 있습니다. 나머지 자리는 정해졌으므로 9×10=90개입니다."],
    [1,96,"확인학습 8번",3,"세 자리의 숫자가 정해진 다섯 자리 홀수",
      "만의 자리 숫자가 6, 천의 자리 숫자가 2, 십의 자리 숫자가 3인 다섯 자리 자연수 중에서 홀수는 모두 몇 개입니까?",
      "50개","백의 자리에는 0부터 9까지 10개를 쓸 수 있습니다. 홀수가 되려면 일의 자리가 1, 3, 5, 7, 9 중 하나여야 하므로 10×5=50개입니다."],
    [1,96,"확인학습 9번",3,"저금한 돈과 수채 색연필 가격의 차",
      "장미의 저금통에 1000원짜리 지폐가 15장, 500원짜리 동전이 17개, 100원짜리 동전이 187개 있습니다. 55000원인 수채 색연필을 사려면 얼마를 더 저금해야 합니까?",
      "12800원","저금한 돈은 1000×15+500×17+100×187=42200원입니다. 가격에서 빼면 55000−42200=12800원입니다.", {abilityPage:82,abilityLabel:"확인학습 53번"}],
    [1,98,"확인학습 18번",5,"두 자리값의 배수 구하기",
      "98478350에서 맨 왼쪽의 숫자 9가 나타내는 값은 숫자 3이 나타내는 값의 몇 배입니까?",
      "30만 배","9는 천만의 자리이므로 90000000, 3은 백의 자리이므로 300입니다. 90000000÷300=300000이므로 30만 배입니다."],
    [1,98,"확인학습 19번",5,"백만의 자리 숫자가 큰 순서",
      "백만의 자리 숫자가 큰 것부터 기호를 쓰세요."+rows("㉠ 칠백구만 육십오","㉡ 863000을 100배 한 수","㉢ 만이 5829개, 일이 52개인 수"),
      "㉢, ㉠, ㉡","㉠은 7090065, ㉡은 86300000, ㉢은 58290052입니다. 백만의 자리 숫자는 각각 7, 6, 8이므로 ㉢, ㉠, ㉡ 순서입니다.", {abilityPage:76,abilityLabel:"확인학습 5번"}],
    [1,98,"확인학습 20번",5,"지폐 두 종류의 묶음 금액 합",
      "은행에서 만 원짜리 지폐를 100장씩 묶으니 89묶음이고, 천 원짜리 지폐를 100장씩 묶으니 27묶음이었습니다. 두 종류의 지폐를 모두 합하면 얼마입니까?",
      "9170만 원","만 원짜리 100장은 100만 원이므로 89묶음은 8900만 원입니다. 천 원짜리 100장은 10만 원이므로 27묶음은 270만 원입니다. 모두 9170만 원입니다."],
    [1,98,"확인학습 21번",5,"백만의 자리 숫자가 1인 가장 큰 수와 작은 수",
      "수 카드를 한 번씩 사용하여 만드는 여덟 자리 자연수 중에서 백만의 자리 숫자가 1인 가장 큰 수와 가장 작은 수를 각각 구하세요."+cards(5,3,2,6,1,4,0,9),
      "91654320, 21034569","백만의 자리에 1을 놓습니다. 가장 큰 수는 남은 9, 6, 5, 4, 3, 2, 0을 큰 자리부터 차례대로 놓습니다. 가장 작은 수는 천만의 자리에 0을 쓸 수 없어 2를 먼저 놓고, 남은 0, 3, 4, 5, 6, 9를 차례대로 놓습니다."],
    [1,98,"확인학습 22번",5,"카드를 두 번씩 써서 만든 수의 최댓값과 최솟값 차",
      "수 카드를 각각 두 번씩 사용하여 만드는 여덟 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차를 구하세요."+cards(1,9,3,0),
      "89317701","가장 큰 수는 큰 숫자부터 놓은 99331100입니다. 가장 작은 수는 0이 아닌 가장 작은 1을 맨 앞에 놓고 나머지를 작은 숫자부터 놓은 10013399입니다. 두 수의 차는 89317701입니다."],
    [1,98,"확인학습 23번",5,"자리값의 여러 묶음에서 빠진 개수",
      "5782400은 1000000이 3개, 100000이 □개, 10000이 16개, 1000이 621개, 100이 14개인 수입니다. □에 들어갈 수를 구하세요.",
      "20","주어진 묶음의 합은 3000000+160000+621000+1400=3782400입니다. 나머지 2000000은 100000이 20개인 수입니다."],
    [1,98,"확인학습 24번",5,"숫자 0의 개수가 가장 많은 수",
      "다음을 수로 나타냈을 때 0이 가장 많은 것의 기호를 쓰세요."+rows("㉠ 오백만 사백칠","㉡ 천삼십만 육천구십","㉢ 삼천이백만 일","㉣ 팔십팔만 삼백"),
      "㉢","차례로 5000407, 10306090, 32000001, 880300입니다. 0의 개수는 각각 4개, 4개, 5개, 3개이므로 가장 많은 것은 ㉢입니다."],
    [2,127,"확인학습 161번",49,"두 바늘의 이동각 차로 숙제 시작 시각 구하기",
      "상수가 숙제를 하는 동안 시계의 긴바늘이 짧은바늘보다 330° 더 많이 움직였습니다. 숙제를 끝마친 시각이 5시 40분이라면 시작한 시각은 몇 시 몇 분입니까?",
      "4시 40분","1분 동안 긴바늘은 6°, 짧은바늘은 0.5° 움직입니다. 이동각의 차가 분마다 5.5°씩 커지므로 숙제 시간은 330÷5.5=60분입니다. 5시 40분보다 1시간 전은 4시 40분입니다."],
    [2,127,"확인학습 162번",49,"두 바늘의 이동각 차로 심부름 시간 구하기",
      "준혁이가 심부름을 하는 동안 시계의 긴바늘이 짧은바늘보다 55° 더 많이 움직였습니다. 심부름에 몇 분이 걸렸습니까?",
      "10분","긴바늘은 1분에 6°, 짧은바늘은 0.5°를 움직입니다. 1분마다 이동각의 차가 5.5°씩 나므로 55÷5.5=10분입니다."],
    [2,127,"확인학습 165번",49,"분침이 6을 가리키고 작은 각이 135°인 시각",
      "현진이가 밤에 잠을 자려고 누웠을 때 긴바늘은 숫자 6을 가리키고, 긴바늘과 짧은바늘이 이루는 작은 각은 135°였습니다. 현진이는 오후 몇 시 몇 분에 누웠습니까?",
      "오후 10시 30분","긴바늘이 6을 가리키므로 30분입니다. 긴바늘의 위치는 12를 기준으로 180°이고 짧은바늘은 45° 또는 315° 위치에 있습니다. 두 위치는 각각 1시 30분, 10시 30분이므로 밤에 해당하는 오후 10시 30분입니다."],
    [2,127,"확인학습 167번",49,"이동 제한과 두 바늘의 각으로 귀가 시각 구하기",
      "현상이가 6시 10분에 집에서 학원으로 출발해 2시간 수업을 받고 집에 돌아왔습니다. 돌아왔을 때 시침과 분침이 이루는 작은 각이 75°였고, 왕복 이동 시간은 합해서 40분 이하였습니다. 돌아온 시각은 몇 시 몇 분입니까?",
      "8시 30분","돌아온 시각은 8시 10분부터 8시 50분 사이입니다. 8시 정각에 시침은 12에서 시계 방향으로 240° 지점에 있습니다. 분침이 시침보다 1분에 5.5°씩 따라잡으므로 두 위치의 차가 75°가 되는 때는 (240−75)÷5.5=30분 뒤입니다. 범위 안의 다른 분에는 작은 각 75°가 되지 않습니다."],
    [3,130,"확인학습 15번",54,"3주와 15일 동안 자동차가 달린 거리의 차",
      "가 자동차는 하루에 55km, 나 자동차는 하루에 87km를 달립니다. 가 자동차가 3주 동안 달린 거리와 나 자동차가 15일 동안 달린 거리의 차는 얼마입니까?",
      "150km","3주는 21일입니다. 가 자동차는 55×21=1155km, 나 자동차는 87×15=1305km를 달립니다. 차는 1305−1155=150km입니다."],
    [3,130,"확인학습 16번",54,"28일 동안 쉬지 않고 생산한 유리병 수",
      "한 시간에 유리병을 865개씩 생산하는 공장이 28일 동안 쉬지 않고 가동되었습니다. 생산한 유리병은 모두 몇 개입니까?",
      "581280개","28일은 24×28=672시간입니다. 한 시간에 865개를 생산하므로 865×672=581280개입니다."],
    [3,130,"확인학습 17번",54,"암탉 24마리가 12주 동안 낳은 달걀 수",
      "진규네 집에 암탉이 24마리 있습니다. 암탉 한 마리가 일주일에 달걀을 7개씩 낳으면 12주 동안 모두 몇 개를 낳습니까?",
      "2016개","암탉 24마리가 한 주에 낳는 달걀은 24×7=168개입니다. 12주 동안에는 168×12=2016개를 낳습니다."],
    [3,130,"확인학습 19번",54,"두 상품의 판매 금액 합",
      "선물 가게에서 3500원짜리 인형을 36개, 4800원짜리 학용품 세트를 17개 팔았습니다. 두 상품을 팔아 받은 돈은 모두 얼마입니까?",
      "207600원","인형 판매 금액은 3500×36=126000원, 학용품 세트 판매 금액은 4800×17=81600원입니다. 두 금액을 더하면 207600원입니다."],
    [3,130,"확인학습 20번",54,"평일과 주말을 나누어 읽은 쪽수 계산하기",
      "지애는 6주 동안 매주 월요일부터 금요일까지는 매일 75쪽씩, 토요일과 일요일에는 이틀을 합해 116쪽을 읽었습니다. 모두 몇 쪽을 읽었습니까?",
      "2946쪽","한 주의 평일에 75×5=375쪽, 주말에 116쪽을 읽어 한 주에 491쪽을 읽었습니다. 6주 동안 491×6=2946쪽을 읽었습니다."],
    [3,130,"확인학습 21번",54,"학생 28명과 선생님의 동물원 입장료",
      "성안이네 반 학생 28명과 담임 선생님이 동물원에 갔습니다. 다음 표를 보고 입장료가 모두 얼마인지 구하세요."+table("동물원 입장료", ["구분","입장료"], [["학생","850원"],["어른","1150원"]]),
      "24950원","학생 28명의 입장료는 850×28=23800원입니다. 선생님 한 명의 입장료 1150원을 더하면 24950원입니다."],
    [3,130,"확인학습 22번",54,"도서관에서 가장 많은 책과 가장 적은 책의 권수 차",
      "도서관에 동화책은 한 칸에 47권씩 120칸, 위인전은 한 칸에 38권씩 253칸, 과학책은 한 칸에 69권씩 117칸에 꽂혀 있습니다. 가장 많이 있는 책은 가장 적게 있는 책보다 몇 권 더 많습니까?",
      "3974권","동화책은 47×120=5640권, 위인전은 38×253=9614권, 과학책은 69×117=8073권입니다. 가장 많은 위인전에서 가장 적은 동화책을 빼면 9614−5640=3974권입니다."],
    [6,164,"확인학습 32번",105,"3씩 커지는 수 배열의 36번째 수",
      "2, 5, 8, 11, 14, 17, 20, …와 같이 수를 나열하면 36번째 수는 무엇입니까?",
      "107","첫째 수 2에서 3씩 커집니다. 36번째까지 35번 커지므로 2+3×35=107입니다."],
    [6,164,"확인학습 33번",105,"제곱수 배열의 100번째 수와 50번째 수의 차",
      "1, 4, 9, 16, 25, 36, …와 같이 수를 나열했습니다. 50번째 수를 ㉠, 100번째 수를 ㉡이라고 할 때 ㉡−㉠을 구하세요.",
      "7500","같은 수를 두 번 곱한 수가 1×1, 2×2, 3×3, … 순서로 놓입니다. 100번째는 100×100=10000, 50번째는 50×50=2500이므로 차는 7500입니다.", {abilityPage:133,abilityLabel:"확인학습 15번"}],
    [6,164,"확인학습 34번",105,"세 분모가 되풀이되는 배열의 41번째 분수",
      "1/3, 1/2, 1/1, 2/3, 2/2, 2/1, 3/3, 3/2, 3/1, 4/3, 4/2, 4/1, 5/3, …의 규칙에 따라 분수를 늘어놓으면 41번째에 오는 분수는 무엇입니까?",
      "14/2","분자가 같은 분수가 분모 3, 2, 1 순서로 세 개씩 한 묶음입니다. 41=3×13+2이므로 분자가 14인 묶음의 두 번째인 14/2가 옵니다.", {abilityPage:133,abilityLabel:"확인학습 10번"}],
    [1,96,"확인학습 1번",3,"59724의 천과 백의 묶음 개수",
      "59724에서 각 자리의 묶음 개수를 보고, 빈칸에 들어갈 수를 위에서부터 쓰세요."+table("59724의 자리별 묶음",["묶음 크기","개수"],[[10000,5],[1000,"□"],[100,"□"],[10,2],[1,4]]),
      "9, 7","59724의 자리 숫자는 큰 자리부터 5, 9, 7, 2, 4입니다. 따라서 1000이 9개이고 100이 7개입니다."],
    [1,96,"확인학습 4번",3,"10000보다 작은 수와 차 채우기",
      "10000에 관해 □에 들어갈 수를 위에서부터 쓰세요."+rows("□보다 1000 큰 수","□보다 100 큰 수","9990보다 □ 큰 수","9999보다 □ 큰 수"),
      "9000, 9900, 10, 1","10000에서 1000과 100을 각각 빼면 9000과 9900입니다. 10000에서 9990을 빼면 10, 9999를 빼면 1입니다."],
    [5,157,"확인학습 31번",96,"일주일간 수확하고 판매한 뒤 남은 과일 수",
      "영수네 과수원에서는 매일 과일별로 일정한 양을 수확하고 일정한 양을 팝니다. 일주일 동안 쉬는 날 없이 수확하고 팔았다면, 일주일 뒤 남아 있는 과일은 모두 몇 개입니까? 아래 두 그래프를 보고 구하세요."+
        graphPair(graph("과일별 하루 수확량","개",["사과","배","감"],[60,50,40],70,10,50),graph("과일별 하루 판매량","개",["사과","배","감"],[30,40,20],70,10,50)),
      "420개","하루에 사과는 60−30=30개, 배는 50−40=10개, 감은 40−20=20개씩 남습니다. 하루에 60개가 남으므로 일주일에는 60×7=420개가 남습니다."],
    [5,157,"확인학습 32번",96,"마을별 딸기 수확에 참여한 사람과 수확량",
      "마을별 딸기 수확에 참여한 사람 수를 나타낸 그래프입니다. 어른 한 명이 2kg 상자 15개씩, 어린이 한 명이 1kg 상자 7개씩 수확했습니다. 수확한 딸기는 모두 몇 kg입니까?"+
        graph("마을별 딸기를 수확한 사람 수","명",["행운","행복","희망","소망"],[12,10,11,8],14,1,5,undefined,{labels:["어른","어린이"],values:[7,9,5,8]}),
      "1433kg","어른은 12+10+11+8=41명, 어린이는 7+9+5+8=29명입니다. 어른 한 명은 2×15=30kg, 어린이 한 명은 7kg이므로 전체는 41×30+29×7=1433kg입니다."],
    [2,127,"확인학습 168번",49,"시침과 8 사이의 각으로 돌아온 시각 찾기",
      "자영이가 학원에서 집에 돌아왔을 때 분침이 없는 시계가 그림과 같았습니다. 시침과 숫자 8이 이루는 각은 130°였습니다. 자영이가 돌아온 시각은 몇 시 몇 분입니까?"+clock(3,40,true,8),
      "3시 40분","그림에서 짧은바늘은 3과 4 사이에 있습니다. 숫자 3에서 8까지는 5칸이어서 각이 150°입니다. 시침과 8 사이가 130°이므로 시침은 3에서 20° 움직였습니다. 시침이 1분에 0.5°씩 움직이므로 20÷0.5=40분입니다."],
    [5,157,"확인학습 36번",96,"일주일 동안 들여오고 판매한 물건의 차",
      "슈퍼마켓에서 라면, 무, 달걀을 매일 일정한 양만큼 들여오고 팝니다. 아래 두 그래프를 보고, 일주일 뒤 남는 라면과 무, 달걀이 모두 몇 개인지 구하세요."+
        graphPair(graph("물건별 하루에 들이는 양","개",["라면","무","달걀"],[80,30,100],110,10,50),graph("물건별 하루에 판매하는 양","개",["라면","무","달걀"],[60,30,70],110,10,50)),
      "350개","하루에 라면은 80−60=20개, 무는 30−30=0개, 달걀은 100−70=30개가 남습니다. 일주일 뒤에는 (20+0+30)×7=350개가 남습니다."],
    [6,164,"확인학습 35번",108,"1월 달력의 십자 안에 놓인 수",
      "십자 모양으로 둘러싸인 다섯 수 중, 다섯 수를 모두 더하여 5로 나눈 몫과 같은 수를 구하세요."+dateGrid("1월",0,31,{outlines:[[10,16,17,18,24]]}),
      "17","십자 안의 다섯 수는 10, 16, 17, 18, 24입니다. 합 85를 5로 나누면 17입니다."],
    [6,164,"확인학습 36번",108,"달력 대각선에서 양끝과 가운데 수의 관계",
      "달력에서 같은 농도로 칠해진 오른쪽 아래 방향의 수 세 개를 골라 다음 규칙에 맞는 계산식을 쓰세요."+dateGrid("",0,28,{fills:[{days:[3,11,19],gray:"#aaa"},{days:[4,12,20],gray:"#c6c6c6"},{days:[5,13,21],gray:"#e1e1e1"}]})+rows("3+19=11×2","4+20=12×2","□"),
      "5+21=13×2","오른쪽 아래로 한 칸 갈 때마다 7+1=8씩 커집니다. 가운데 수를 기준으로 한쪽은 8이 작고 다른 쪽은 8이 크므로, 양 끝의 합은 가운데 수의 두 배입니다. 세 번째 줄에서는 5+21=13×2입니다.",{abilityPage:139,abilityLabel:"확인학습 59번"}],
    [6,164,"확인학습 37번",108,"달력의 칠해진 다섯 수의 평균",
      "색칠된 다섯 수 중, 다섯 수를 모두 더하여 5로 나눈 몫과 같은 수를 구하세요."+dateGrid("○월",1,31,{fills:[{days:[2,9,16,23,30],gray:"#c6c6c6"}]}),
      "16","색칠된 수는 2, 9, 16, 23, 30입니다. 다섯 수의 합은 80이므로 80÷5=16입니다."],
    [6,165,"확인학습 38번",109,"2월 달력에서 테두리 안 아홉 날짜의 평균",
      "다음은 어느 해 2월 달력입니다. 테두리 안의 아홉 수 중, 아홉 수의 합을 9로 나눈 몫과 같은 수를 구하세요."+dateGrid("2월",0,28,{outlines:[[9,10,11,16,17,18,23,24,25]]}),
      "17","가로로 나란한 세 수의 합은 가운데 수의 세 배입니다. 세 줄의 가운데 수 10, 17, 24를 더하면 51이므로 아홉 수의 합은 51×3=153입니다. 153÷9=17입니다."],
    [6,165,"확인학습 39번",109,"달력의 사각형 안 줄과 십자 안 날짜 비교",
      "달력을 보고 물음에 답하세요."+dateGrid("",0,31,{outlines:[[12,13,14,19,20,21,26,27,28],[9,15,16,17,23]]})+
        rows("(1) 사각형 안의 수를 보고 □를 채우세요.","12+13+14=19+20+21−□","19+20+21=26+27+28−□","(2) 십자 안의 다섯 수 중, 그 수들의 합을 5로 나눈 몫과 같은 수를 구하세요."),
      "(1) 21, 21, (2) 16","한 줄 아래로 가면 각 날짜가 7씩 커지므로 세 수의 합이 7×3=21씩 커집니다. 십자 안의 9, 15, 16, 17, 23을 더하여 5로 나누면 80÷5=16입니다.",{abilityPage:139,abilityLabel:"확인학습 60번"}],
    [6,165,"확인학습 40번",109,"날짜 다섯 개의 합으로 3주 뒤 날짜 찾기",
      "달력에서 어느 주의 화요일부터 토요일까지 날짜에 적힌 다섯 수의 합이 45입니다. 이 주의 월요일부터 3주 후는 며칠입니까?",
      "27일","화요일부터 토요일까지 가로로 나란한 다섯 수의 평균은 가운데인 목요일의 날짜입니다. 45÷5=9이므로 목요일은 9일, 월요일은 6일입니다. 3주 뒤는 6+21=27일입니다."],
    [6,165,"확인학습 41번",109,"달력에서 색칠된 아홉 날짜의 평균",
      "색칠된 아홉 수 중, 아홉 수의 합을 9로 나눈 몫과 같은 수를 구하세요."+dateGrid("○월",5,30,{fills:[{days:[12,13,14,19,20,21,26,27,28],gray:"#c6c6c6"}]}),
      "20","색칠된 세 줄의 가운데 수는 13, 20, 27입니다. 각 줄의 합이 가운데 수의 3배이므로 아홉 수의 합은 (13+20+27)×3=180입니다. 180÷9=20입니다."],
    [6,165,"확인학습 42번",109,"달력의 아홉 날짜 합을 곱셈식으로 나타내기",
      "달력에서 굵은 테두리 안의 아홉 날짜의 합을 다음 곱셈식으로 나타내세요."+dateGrid("",1,30,{outlines:[[8,9,10,15,16,17,22,23,24]]})+rows("□×9=□"),
      "16, 144","가운데 수 16에서 같은 거리로 떨어진 두 수를 합하면 16×2가 됩니다. 그림에는 그런 짝 네 쌍과 16이 있으므로 합은 16×9=144입니다."],
    [6,165,"확인학습 43번",109,"2로 나누는 식 배열의 다음 줄",
      "나눗셈식의 규칙을 보고 마지막 줄의 빈칸에 들어갈 수를 왼쪽부터 쓰세요."+rows("2÷2=1","4÷2÷2=1","8÷2÷2÷2=1","□÷□÷□÷□÷□=1"),
      "16, 2, 2, 2, 2","한 줄마다 첫 수는 두 배가 되고 2로 나누는 횟수는 한 번 늘어납니다. 다음 줄에서는 16을 2로 네 번 나누어 16÷2÷2÷2÷2=1입니다."],
    [6,165,"확인학습 44번",109,"1만으로 이루어진 수의 제곱 규칙",
      "표의 계산에서 규칙을 찾아 11111×11111의 값을 구하세요."+table("1만으로 이루어진 수의 제곱",["순서","곱셈식"],[["첫째","1×1=1"],["둘째","11×11=121"],["셋째","111×111=12321"],["넷째","1111×1111=1234321"]]),
      "123454321","1이 다섯 개인 수를 같은 수와 곱하면, 자리별로 더하는 1의 개수는 1, 2, 3, 4, 5, 4, 3, 2, 1입니다. 어느 자리에서도 받아올림이 생기지 않으므로 123454321입니다."],
    [1,101,"확인학습 42번",0,"자동차 가격을 비싼 순서로 나열하기",
      "세 자동차의 가격을 비싼 순서대로 기호로 나타내세요."+table("자동차 가격",["기호","가격"],[["(가)","9400000원"],["(나)","12750000원"],["(다)","11950000원"]]),
      "(나), (다), (가)","12750000원은 11950000원보다 크고, 두 금액은 모두 9400000원보다 큽니다. 따라서 비싼 순서는 (나), (다), (가)입니다."],
    [1,101,"확인학습 43번",10,"큰 수 네 쌍의 크기 비교",
      "다음 두 수의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요."+rows("(1) 28610000 ○ 9738400", "(2) 1567239087 ○ 십오억 육천만", "(3) 726조 149억 ○ 726조 490억", "(4) 46904□32504 ○ 46□026□8023"),
      "(1) >, (2) >, (3) <, (4) >","(1) 28610000은 8자리이고 9738400은 7자리이므로 28610000이 더 큽니다. (2) 십오억 육천만은 1560000000입니다. 1567239087은 1560000000보다 크므로 >입니다. (3) 조의 수가 같고 억의 수 149가 490보다 작으므로 <입니다. (4) 세 번째 자리에서 왼쪽은 9, 오른쪽은 □입니다. 오른쪽 □가 9이면 다음 자리까지 같지만 그다음 자리에서 왼쪽 4가 오른쪽 2보다 큽니다. 오른쪽 □가 9보다 작아도 왼쪽 수가 더 큽니다. 따라서 >입니다.",{keyPage:10,similarVariants:[
        {prompt:"다음 두 수의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요."+rows("(1) 34720000 ○ 8965000", "(2) 2483056710 ○ 이십사억 팔천만", "(3) 915조 208억 ○ 915조 280억", "(4) 34904□32504 ○ 34□026□8023"),answer:"(1) >, (2) >, (3) <, (4) >",solution:"(1) 왼쪽 수는 8자리, 오른쪽 수는 7자리입니다. (2) 이십사억 팔천만은 2480000000이고, 2483056710이 더 큽니다. (3) 조의 수가 같고 억의 수 208이 280보다 작습니다. (4) 오른쪽 세 번째 자리가 9보다 작으면 왼쪽의 9가 더 큽니다. 9이면 다음 자리 0이 같고 그다음 자리에서 왼쪽 4가 오른쪽 2보다 큽니다."},
        {prompt:"다음 두 수의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요."+rows("(1) 73450000 ○ 8923000", "(2) 3724189056 ○ 삼십칠억 이천만", "(3) 408조 617억 ○ 408조 671억", "(4) 81906□52941 ○ 81□057□6208"),answer:"(1) >, (2) >, (3) <, (4) >",solution:"(1) 왼쪽 수는 8자리, 오른쪽 수는 7자리입니다. (2) 삼십칠억 이천만은 3720000000이고, 3724189056이 더 큽니다. (3) 조의 수가 같고 억의 수 617이 671보다 작습니다. (4) 오른쪽 세 번째 자리가 9보다 작으면 왼쪽의 9가 더 큽니다. 9이면 다음 자리 0이 같고 그다음 자리에서 왼쪽 6이 오른쪽 0보다 큽니다."},
        {prompt:"다음 두 수의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요."+rows("(1) 51930000 ○ 9684000", "(2) 6842097315 ○ 육십팔억 사천만", "(3) 732조 506억 ○ 732조 560억", "(4) 91907□68135 ○ 91□038□4726"),answer:"(1) >, (2) >, (3) <, (4) >",solution:"(1) 왼쪽 수는 8자리, 오른쪽 수는 7자리입니다. (2) 육십팔억 사천만은 6840000000이고, 6842097315가 더 큽니다. (3) 조의 수가 같고 억의 수 506이 560보다 작습니다. (4) 오른쪽 세 번째 자리가 9이면 다음 자리 0이 같고 그다음 자리에서 왼쪽 7이 오른쪽 3보다 큽니다. 9보다 작으면 왼쪽의 9가 더 큽니다."}
      ]}],
    [1,101,"확인학습 44번",10,"부등식을 만족하는 숫자 찾기",
      "□ 안에 들어갈 수 있는 숫자를 모두 구하세요."+rows("731058 > 7□4800"),
      "0, 1, 2","□에 0, 1, 2를 넣으면 오른쪽 수는 각각 704800, 714800, 724800으로 모두 731058보다 작습니다. 3을 넣으면 734800이 되어 더 크고, 그보다 큰 숫자도 부등식을 만족하지 않습니다."],
    [1,101,"확인학습 45번",10,"네 수를 큰 순서로 나열하기",
      "다음 네 수를 큰 수부터 차례로 기호로 나타내세요."+rows("㉠ 53403607040", "㉡ 71543000000", "㉢ 10조 2506억 7300만", "㉣ 700조 9200억"),
      "㉣, ㉢, ㉡, ㉠","㉠은 534억 3607만 40, ㉡은 715억 4300만입니다. ㉢은 10조 2506억 7300만이고 ㉣은 700조 9200억입니다. 조 단위 수인 ㉣과 ㉢이 억 단위 수보다 크며, ㉣>㉢>㉡>㉠입니다."],
    [1,101,"확인학습 46번",10,"수의 표현을 작은 순서로 나열하기",
      "다음 수를 작은 수부터 차례로 번호로 나타내세요."+rows("① 10조가 39인 수", "② 100억이 200인 수", "③ 50조보다 20조 작은 수", "④ 38조보다 10조 큰 수", "⑤ 3000억을 10배 한 수"),
      "②, ⑤, ③, ④, ①","각 수를 조 단위로 나타내면 ① 390조, ② 2조, ③ 30조, ④ 48조, ⑤ 3조입니다. 작은 수부터 쓰면 ②, ⑤, ③, ④, ①입니다."],
    [1,101,"확인학습 47번",10,"조건을 만족하는 자연수 찾기",
      "다음 조건을 모두 만족하는 자연수를 쓰세요."+rows("10399990보다 큰 수", "천사십만보다 작은 수", "일의 자리 숫자는 8보다 큰 수"),
      "10399999","천사십만은 10400000입니다. 10399990보다 크고 10400000보다 작은 자연수는 10399991부터 10399999까지입니다. 이 중 일의 자리 숫자가 8보다 큰 수는 10399999뿐입니다."],
    [1,101,"확인학습 48번",10,"네 수를 큰 순서로 나열하기",
      "다음 수를 큰 수부터 차례로 기호로 나타내세요."+rows("㉠ 700만보다 20만 작은 수", "㉡ 64만을 10배 한 수", "㉢ 육백오십만보다 사십만 큰 수", "㉣ 만이 642개, 일이 92개인 수"),
      "㉢, ㉠, ㉣, ㉡","각 수는 ㉠ 6800000, ㉡ 6400000, ㉢ 6900000, ㉣ 6420092입니다. 따라서 큰 순서는 ㉢, ㉠, ㉣, ㉡입니다."],
    [1,101,"확인학습 49번",10,"일부 숫자가 가려진 두 수 비교하기",
      "찢어져 보이지 않는 숫자가 있는 두 수의 크기를 비교하여 알맞은 기호를 쓰세요."+rows("□38□579 ○ 939□43□"),
      "<","왼쪽 수의 첫 자리가 9보다 작으면 왼쪽 수가 바로 작습니다. 첫 자리가 9라면 다음 자리의 3은 오른쪽 수의 3과 같고, 그다음 자리의 8은 오른쪽 수의 9보다 작습니다. 따라서 가려진 숫자와 관계없이 □38□579 < 939□43□입니다."],
    [1,102,"확인학습 50번",11,"두 부등식에서 공통으로 쓸 수 있는 숫자의 합",
      "㉠과 ㉡의 □에 공통으로 넣을 수 있는 숫자를 모두 더하세요."+rows("㉠ 432076531 > 4320□3531", "㉡ 육천이백십만 칠천구십 < 62□05786"),
      "27","㉠에서 □가 0부터 7까지이면 부등식이 참입니다. ㉡의 왼쪽 수는 62107090이므로 오른쪽 수 62□05786이 더 크려면 □는 2부터 9까지입니다. 공통 숫자는 2, 3, 4, 5, 6, 7이고 합은 27입니다."],
    [1,102,"확인학습 51번",11,"같은 숫자를 넣은 네 수의 크기 비교",
      "□ 안에는 0부터 9까지 어떤 숫자든 들어갈 수 있습니다. 네 수를 큰 수부터 차례로 기호로 쓰세요."+rows("㉠ 5901□996□□2", "㉡ 598□63□0□□", "㉢ 59□38□1007□", "㉣ 5□010□□0000"),
      "㉢, ㉠, ㉣, ㉡","㉡은 10자리 수이고 나머지는 11자리 수이므로 ㉡이 가장 작습니다. ㉢과 ㉠은 앞의 두 자리가 59이고, ㉢의 셋째 자리는 0부터 9까지 어떤 숫자여도 ㉠의 셋째 자리 0보다 작지 않습니다. 같을 때도 넷째 자리에서 3이 1보다 커 ㉢>㉠입니다. ㉣의 둘째 자리가 9보다 작으면 ㉠이 바로 더 큽니다. 둘째 자리가 9이면 앞의 네 자리가 5901로 같고, 다섯째 자리에서 ㉠은 0~9, ㉣은 0입니다. 이 자리도 같을 때는 뒤의 자리에서 ㉠이 더 크므로 항상 ㉠>㉣입니다."],
    [1,102,"확인학습 52번",11,"가려진 숫자가 있는 세 수를 작은 순서로 비교하기",
      "각 수에서 한 자리 숫자가 가려져 있습니다. 작은 수부터 기호로 쓰세요."+rows("㉠ 74593□8475835", "㉡ 745939985□945", "㉢ 745□175835734"),
      "㉢, ㉠, ㉡","㉢은 처음 세 자리가 745이고, 네 번째 자리는 어떤 숫자여도 ㉠·㉡의 네 번째 자리 9보다 작거나 같으며, 9일 때도 다음 자리 1이 3보다 작습니다. 따라서 ㉢이 가장 작습니다. ㉠과 ㉡은 74593까지 같고, ㉠의 다음 숫자는 가려졌지만 그다음 숫자 8이 ㉡의 9보다 작습니다. 그러므로 ㉠<㉡입니다."],
    [1,102,"확인학습 53번",11,"두 부등식을 만족하는 숫자 쌍의 수",
      "□와 ○에 알맞은 숫자를 써넣는 방법은 모두 몇 가지입니까?"+rows("742□2516 < 74232516 < 742○2516"),
      "18가지","왼쪽 부등식이 참이려면 □는 3보다 작은 0, 1, 2 중 하나입니다. 오른쪽 부등식이 참이려면 ○는 3보다 큰 4, 5, 6, 7, 8, 9 중 하나입니다. 서로 독립적으로 고르므로 3×6=18가지입니다."],
    [1,102,"확인학습 54번",14,"수직선에서 ㉠의 수 찾기",
      "수직선에서 ㉠이 나타내는 수는 얼마입니까?"+numberLineQuestion("600억과 900억이 표시된 수직선",10,[{tick:0,text:"600억"},{tick:6,text:"900억"},{tick:9,text:"㉠"}]),
      "1050억","600억부터 900억까지 눈금 6칸이므로 한 칸은 (900−600)÷6=50억입니다. ㉠은 600억에서 오른쪽으로 9칸 떨어져 있어 600+50×9=1050억입니다."],
    [1,102,"확인학습 55번",14,"수직선에서 두 수 찾기",
      "수직선에서 (가)와 (나)에 해당하는 수를 각각 구하세요."+numberLineQuestion("105억과 145억이 표시된 수직선",13,[{tick:1,text:"105억"},{tick:5,text:"145억"},{tick:7,text:"(가)"},{tick:11,text:"(나)"}]),
      "(가) 165억, (나) 205억","105억에서 145억까지 눈금 4칸이므로 한 칸은 10억입니다. (가)는 145억에서 오른쪽으로 2칸, (나)는 6칸이므로 각각 165억, 205억입니다."],
    [1,102,"확인학습 56번",14,"수직선에서 두 수 찾기",
      "수직선에서 (가)와 (나)에 해당하는 수를 각각 구하세요."+numberLineQuestion("113억과 133억이 표시된 수직선",12,[{tick:1,text:"113억"},{tick:6,text:"133억"},{tick:3,text:"(가)"},{tick:11,text:"(나)"}]),
      "(가) 121억, (나) 153억","113억부터 133억까지 눈금 5칸이므로 한 칸은 4억입니다. (가)는 113억에서 오른쪽으로 2칸, (나)는 10칸이므로 각각 121억, 153억입니다."],
    [1,102,"확인학습 57번",14,"일정하게 줄어드는 수 배열 완성하기",
      "빈칸에 알맞은 수를 써넣으세요."+cloudSequence(["300조 3억","250조 3억","□","150조 3억","□"]),
      "200조 3억, 100조 3억","앞의 수에서 뒤의 수로 갈 때 50조씩 줄어듭니다. 따라서 200조 3억 다음은 150조 3억, 그다음은 100조 3억입니다."],
    [1,103,"확인학습 58번",15,"규칙에 따라 뛴 수의 천만 자리 숫자",
      "다음 규칙에 따라 수를 뛰어 세었습니다. ㉠에 알맞은 수의 천만 자리 숫자를 구하세요."+rows("43743126 → 53743126 → 63743126 → □ → □ → ㉠"),
      "9","수는 10000000씩 커집니다. 세 번 더 뛰면 73743126, 83743126, ㉠은 93743126입니다. 이 수의 천만 자리 숫자는 9입니다."],
    [1,103,"확인학습 59번",15,"100억씩 6번 뛴 수",
      "다음과 같은 규칙으로 1875억에서 6번 뛰어서 센 수를 구하세요."+rows("652억, 752억, 852억, 952억, …"),
      "2475억","제시된 수는 100억씩 커집니다. 1875억에서 6번 뛰면 1875억+100억×6=2475억입니다."],
    [1,103,"확인학습 60번",15,"30조씩 5번 뛰어 센 수",
      "960조에서 30조씩 5번 뛰어서 센 수를 구하세요.",
      "1110조","30조씩 다섯 번 뛰면 30조×5=150조만큼 커집니다. 960조+150조=1110조입니다."],
    [1,103,"확인학습 61번",15,"뛰어 세기 전의 수 구하기",
      "어떤 수에서 1300억씩 10번 뛰어서 센 수가 5조 2000억이었습니다. 처음 수를 구하세요.",
      "3조 9000억","10번 뛰어 센 증가량은 1300억×10=1조 3000억입니다. 5조 2000억에서 빼면 처음 수는 3조 9000억입니다."],
    [1,103,"확인학습 62번",15,"일정한 금액으로 저축한 횟수",
      "80만 원에서 80000원씩 저축하여 200만 원이 되었습니다. 몇 번 저축했습니까?",
      "15번","늘어난 금액은 200만−80만=120만 원입니다. 한 번에 80000원씩 저축했으므로 1200000÷80000=15번입니다."],
    [1,103,"확인학습 63번",15,"매출이 일정하게 증가할 때의 예상액",
      "어느 전자 회사의 2007년도 매출액은 9억 6730만 원이었습니다. 해마다 3000만 원씩 매출액이 증가한다면 2012년에 예상되는 매출액은 얼마입니까?",
      "11억 1730만 원","2007년에서 2012년까지 5년 동안 매년 3000만 원씩 증가합니다. 증가액은 3000만×5=1억 5000만 원이므로 예상 매출액은 9억 6730만+1억 5000만=11억 1730만 원입니다."],
    [1,103,"확인학습 64번",15,"매달 저축하여 목표액 모으는 기간",
      "한 달에 100000원씩 저축하여 2000000원을 모으려면 몇 년 몇 개월이 걸립니까?",
      "1년 8개월","2000000÷100000=20개월입니다. 20개월은 12개월과 8개월이므로 1년 8개월입니다."],
    [1,103,"확인학습 65번",15,"네 수를 작은 순서로 나열하기",
      "다음 수를 작은 수부터 차례로 기호로 나타내세요."+rows("㉠ 120억에서 50억씩 10번 뛰어서 센 수", "㉡ 800억에서 70억씩 거꾸로 3번 뛰어서 센 수", "㉢ 550억에서 10억씩 8번 뛰어서 센 수", "㉣ 700억에서 30억씩 거꾸로 4번 뛰어서 센 수"),
      "㉣, ㉡, ㉠, ㉢","각 수는 ㉠ 620억, ㉡ 590억, ㉢ 630억, ㉣ 580억입니다. 작은 수부터 쓰면 ㉣, ㉡, ㉠, ㉢입니다."],
    [1,103,"확인학습 66번",15,"네 수를 큰 순서로 나열하기",
      "다음 수를 큰 수부터 차례로 기호로 나타내세요."+rows("㉠ 5600억을 1000배 한 수", "㉡ 470조에서 10조씩 10번 뛰어서 센 수", "㉢ 470조보다 80조 큰 수", "㉣ 조가 525개, 억이 6349개인 수"),
      "㉡, ㉠, ㉢, ㉣","각 수를 조 단위로 나타내면 ㉠ 560조, ㉡ 570조, ㉢ 550조, ㉣ 525조 6349억입니다. 큰 수부터 쓰면 ㉡, ㉠, ㉢, ㉣입니다."],
    [1,104,"확인학습 67번",16,"자리 조건을 만족하는 큰 수 고르기",
      "다음 여섯 수 중 조건을 모두 만족하는 수를 쓰세요."+table("비교할 수",null,[["451345","10625436","21565080"],["61282300","6167234","65231458"]])+rows("① 8자리 수", "② 20000000보다 큰 수", "③ 백만의 자리 숫자가 1", "④ 십만의 자리 숫자가 나타내는 값은 200000"),
      "61282300","조건 ①과 ②를 만족하는 수는 21565080, 61282300, 65231458입니다. 이 중 백만의 자리 숫자가 1인 수는 21565080과 61282300입니다. 십만의 자리 숫자가 2인 61282300만 네 조건을 모두 만족합니다."],
    [1,104,"확인학습 68번",16,"숫자 카드를 한 번씩 쓴 가장 큰 수",
      "숫자 3부터 9까지를 한 번씩 사용하여 만든 7자리 자연수 중 조건에 맞는 가장 큰 수를 구하세요."+digitCards([3,4,5,6,7,8,9])+rows("(1) 백만의 자리 숫자가 3", "(2) 만의 자리 숫자가 8"),
      "(1) 3987654, (2) 9786543","(1) 백만의 자리는 7자리 수의 첫째 자리입니다. 여기에 3을 놓고 남은 숫자를 큰 순서로 놓으면 3987654입니다. (2) 만의 자리는 셋째 자리이므로 여기에 8을 놓고, 앞에서부터 남은 숫자를 큰 순서로 놓으면 9786543입니다."],
    [1,104,"확인학습 69번",16,"숫자 카드를 두 번씩 써 만든 수의 둘째 값",
      "숫자 4, 7, 9, 0을 두 번씩 사용하여 만든 8자리 자연수 중 두 번째로 큰 수와 두 번째로 작은 수를 각각 구하세요."+digitCards([4,7,9,0,4,7,9,0]),
      "두 번째로 큰 수 99774040, 두 번째로 작은 수 40047979","가장 큰 수는 99774400이고, 그다음으로 큰 수는 99774040입니다. 가장 작은 수는 40047799이고, 그다음으로 작은 수는 40047979입니다. 첫 자리에 0을 놓을 수 없으며, 숫자 카드의 개수도 각각 두 장씩 사용했습니다."],
    [1,104,"확인학습 70번",16,"숫자 카드로 목표 수에 가장 가까운 수 만들기",
      "다음 수 카드를 한 번씩 사용하여 8자리 자연수를 만들 때, 백만의 자리 숫자가 4이면서 8000만에 가장 가까운 수를 구하세요."+digitCards([7,0,8,9,4,5,1,2]),
      "84012579","백만의 자리(왼쪽에서 둘째)에 4를 놓습니다. 8000만에 가장 가까우려면 천만의 자리는 8로 두어 8400만대로 만듭니다. 남은 숫자를 작은 순서로 놓은 84012579가 가장 가깝습니다. 7400만대로 시작하는 수는 8000만과의 차가 500만보다 커서 더 멉니다."],
    [1,104,"확인학습 71번",16,"두 자리 조건을 만족하는 가장 큰 수 카드 배열",
      "다음 수 카드를 두 번씩 사용하여 만들 수 있는 12자리 자연수 중 천의 자리와 백만의 자리 숫자가 모두 9인 가장 큰 수를 구하세요."+digitCards([3,0,9,1,7,8,3,0,9,1,7,8]),
      "887739319100","백만의 자리와 천의 자리에 9를 놓습니다. 남은 숫자는 8, 8, 7, 7, 3, 3, 1, 1, 0, 0입니다. 이 숫자를 남은 자리 중 큰 자리부터 내림차순으로 놓으면 887739319100이 됩니다."],
    [1,104,"확인학습 72번",16,"자리값 비와 숫자 합으로 수 구하기",
      "다음 조건을 모두 만족하는 자연수를 구하세요."+rows("㉠08㉡53이고, 각 자리의 숫자가 모두 다릅니다.", "㉠이 나타내는 값은 ㉡이 나타내는 값의 3000배입니다.", "㉠과 ㉡의 합은 8입니다."),
      "1608253","㉠은 십만의 자리, ㉡은 백의 자리이므로 두 숫자를 a, b라 하면 100000a=3000×100b에서 a=3b입니다. a+b=8이므로 b=2, a=6입니다. 이를 수에 넣으면 1608253이고, 모든 자리 숫자가 서로 다릅니다."],
    [1,105,"확인학습 73번",17,"숫자를 한 번씩 써서 목표 수에 가장 가까운 수",
      "0부터 9까지의 숫자를 한 번씩 모두 사용하여 만든 자연수 중 30억에 가장 가까운 수를 구하세요."+digitCards([0,1,2,3,4,5,6,7,8,9]),
      "2987654310","30억보다 작은 쪽에서 가장 가까운 수는 맨 앞에 2를 놓고 나머지 숫자를 크게 배열한 2987654310입니다. 차는 3000000000−2987654310=12345690입니다. 30억보다 큰 쪽에서 가장 가까운 수는 3012456789이며 차는 12456789입니다. 작은 쪽의 차가 더 작으므로 2987654310이 가장 가깝습니다."],
    [1,105,"확인학습 74번",17,"자리 조건을 만족하는 가장 큰 8자리 수",
      "다음 조건을 모두 만족하는 가장 큰 자연수를 구하세요."+rows("각 자리 숫자가 서로 다른 8자리 수", "천만의 자리 숫자는 9, 천의 자리 숫자는 6", "일의 자리 숫자와 천의 자리 숫자의 합은 10", "백만의 자리 숫자는 만의 자리 숫자의 3배"),
      "93816754","천만의 자리는 9, 천의 자리는 6이고 일의 자리는 4입니다. 백만 자리 숫자를 a, 만 자리 숫자를 b라 하면 a=3b입니다. 9와 6은 이미 사용했으므로 가능한 가장 큰 조합은 b=1, a=3입니다. 남은 큰 숫자 8과 7을 높은 자유 자리부터 놓고, 그다음 5를 놓으면 93816754가 가장 큽니다."],
    [1,105,"확인학습 75번",17,"모든 자리 숫자가 같은 수 찾기",
      "다음 조건을 모두 만족하는 자연수를 구하세요."+rows("각 자리 숫자의 합은 8×9와 같습니다.", "800000000보다 큰 수입니다.", "900000000보다 작은 수입니다.", "각 자리 숫자는 모두 같습니다."),
      "888888888","800000000보다 크고 900000000보다 작은 수는 9자리입니다. 같은 숫자 9개의 합이 8×9=72이므로 각 자리 숫자는 8입니다. 따라서 수는 888888888입니다."],
    [1,105,"확인학습 76번",17,"조건을 만족하는 가장 큰 16자리 수",
      "다음 조건을 모두 만족하는 가장 큰 수를 구하세요."+rows("열여섯 자리 자연수", "2527조 8700억보다 작다"),
      "2527869999999999","2527조 8700억은 2527870000000000입니다. 이보다 작은 가장 큰 16자리 수는 1을 빼서 얻는 2527869999999999입니다."],
    [1,105,"확인학습 77번",17,"수를 1000배 한 뒤 특정 숫자의 값",
      "다음 숫자를 모두 한 번씩 사용하여 만들 수 있는 가장 큰 자연수를 1000배 했을 때, 숫자 5가 나타내는 값은 얼마입니까?"+digitCards([6,8,3,0,5,2,1,4]),
      "500000000","가장 큰 수는 숫자를 큰 순서로 놓은 86543210입니다. 1000배 하면 86543210000이 되고, 이때 5는 억의 자리에서 500000000을 나타냅니다."],
    [1,105,"확인학습 78번",17,"두 수의 배수에서 특정 자리 숫자의 값 비교",
      "숫자 5, 2, 1, 0, 7, 9를 한 번씩 사용해 만드는 가장 작은 여섯 자리 수를 ㉠, 가장 큰 수를 ㉡이라 합니다. ㉠을 10000배 한 수에서 숫자 2가 나타내는 값은 ㉡을 100배 한 수에서 숫자 2가 나타내는 값의 몇 배입니까?"+digitCards([5,2,1,0,7,9]),
      "1000배","㉠=102579, ㉡=975210입니다. ㉠×10000=1025790000에서 숫자 2의 값은 20000000이고, ㉡×100=97521000에서 숫자 2의 값은 20000입니다. 20000000÷20000=1000입니다."],
    [1,105,"확인학습 79번",17,"카드 차이를 이용해 가장 큰 수 구하기",
      "서로 다른 숫자 카드를 각각 두 번 사용해 만든 8자리 자연수 중 가장 큰 수와 가장 작은 수의 차가 89317701입니다. 다음 카드의 ?에 들어갈 숫자를 찾아 가장 큰 수를 구하세요."+digitCards([0,3,9,"?"]),
      "?=1, 가장 큰 수 99331100","?가 1일 때 카드 0, 1, 3, 9를 두 번씩 사용합니다. 가장 큰 수는 99331100, 가장 작은 수는 10013399이고 차는 89317701입니다. 다른 숫자를 넣으면 이 차가 되지 않으므로 ?=1이고 가장 큰 수는 99331100입니다."],
    [2,18,"예제 1-1",0,"각도기 눈금으로 각의 크기를 재고 135도 작도하기",
      "각도기를 사용해 각에서 작은 쪽의 크기를 구하고, 주어진 각을 선분의 끝점에서 그려 보세요."+ilpumExampleAngleSource(),
      "(1) 약 55° (2) 정답 그림 참고","(1) 각도기의 중심을 꼭짓점에 맞추고 한 변을 0° 눈금에 맞추어 다른 변이 가리키는 눈금을 읽으면 약 55°입니다. 그림은 재는 방식에 따라 1~2° 정도 차이가 날 수 있습니다. (2) 선분의 한 끝점을 꼭짓점으로 잡고 기준 변에서 135°가 되는 방향으로 다른 변을 그립니다. 예시 그림은 기준 선분의 오른쪽 방향에서 반시계 방향으로 135°를 만든 것입니다.",{answerVisual:ilpumExampleAngleAnswer()}],
    [2,18,"예제 1-2",0,"직선 위 네 반직선이 만드는 180도 미만 각의 개수",
      "선분 ㄱㄴ 위의 한 점 ㄷ에서 네 선분 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ을 그었습니다. 그림에서 180°보다 작은 각은 모두 몇 개인가요?"+ilpumExampleRayDiagram(),
      "14개","ㄷ에서 뻗은 반직선은 ㄱ, ㄹ, ㅁ, ㄴ, ㅂ, ㅅ의 6개입니다. 반직선 두 개를 고르는 경우는 6×5÷2=15쌍입니다. 이 가운데 ㄱㄷㄴ이 이루는 한 각만 180°이고, 나머지 14쌍은 모두 180°보다 작습니다. 따라서 답은 14개입니다."],
    [2,20,"개념탐구 2",0,"같은 크기로 나눈 평각에서 예각과 둔각의 개수",
      "오른쪽 그림은 직선을 크기가 같은 10개의 각으로 나눈 것입니다. 그림에서 찾을 수 있는 예각과 둔각은 각각 몇 개인가요?"+ilpumU2RayFan([180,162,144,126,108,90,72,54,36,18,0]),
      "예각 34개, 둔각 14개","평각 180°를 10등분했으므로 한 칸은 18°입니다. 두 반직선을 골랐을 때 사이가 1~4칸이면 예각이고, 경우의 수는 10+9+8+7=34개입니다. 6~9칸이면 둔각이고, 경우의 수는 5+4+3+2=14개입니다. 5칸은 직각이며 10칸은 평각이므로 세지 않습니다."],
    [2,20,"예제 2-1",0,"5등분한 각에서 예각의 개수와 같은 크기의 각",
      "오른쪽 그림은 각 ㄱㅇㅂ을 5등분한 것입니다. 그림에서 찾을 수 있는 예각의 개수를 구하고, 각 ㄱㅇㄹ과 크기가 같은 각을 모두 찾아 쓰세요."+ilpumU2RayFan([52,40,28,16,4,-8],["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ"],{baseline:false}),
      "예각 15개; 각 ㄴㅇㅁ, 각 ㄷㅇㅂ","각 ㄱㅇㅂ은 예각이고 그 안의 모든 작은 각도 예각입니다. 6개의 반직선 중 2개를 고르는 수는 6×5÷2=15이므로 예각은 15개입니다. ㄱ에서 ㄹ까지는 세 칸입니다. 같은 세 칸을 이루는 다른 각은 ㄴㅇㅁ과 ㄷㅇㅂ입니다."],
    [2,20,"예제 2-2",0,"그림에서 예각과 둔각 수의 차",
      "오른쪽 그림에서 찾을 수 있는 예각의 수와 둔각의 수의 차를 구하세요. (단, 어떤 각도 직각이 아닙니다.)"+ilpumU2RayFan([180,160,125,102,54,20,0]),
      "4개","그림의 반직선은 7개이며 두 반직선을 고르는 쌍은 21개입니다. 양 끝 반직선이 이루는 평각 한 쌍을 빼면 20개의 각이 남습니다. 방향을 비교해 세면 예각은 12개, 둔각은 8개입니다. 차는 12−8=4개입니다."],
    [2,20,"예제 2-3",0,"직각 안팎의 반직선으로 만들 수 있는 둔각의 개수",
      "오른쪽 그림에서 찾을 수 있는 크고 작은 둔각은 모두 몇 개인가요?"+ilpumU2RayFan([180,170,147,90,49,20,0],[],{rightPair:[3,6]}),
      "8개","그림의 반직선은 수평선의 두 방향, 수직선, 왼쪽 두 사선, 오른쪽 두 사선으로 모두 7개입니다. 두 반직선씩 짝지어 작은 쪽 각의 크기를 살펴 90°보다 크고 180°보다 작은 경우를 세면 8개입니다. 표시된 직각과 그 맞은편의 직각은 둔각에서 제외합니다."],
    [2,20,"예제 2-4",0,"도형 안에 만들어진 예각과 둔각의 개수",
      "다음 그림에서 찾을 수 있는 크고 작은 예각과 둔각은 각각 몇 개인가요?"+ilpumU2Example24Figure(),
      "예각 16개, 둔각 13개","각이 생기는 꼭짓점과 교점을 나누어 셉니다. 바깥 왼쪽 아래·오른쪽 아래 꼭짓점, 위쪽 왼쪽 꼭짓점, 왼쪽 변과 가로선의 교점, 사선과 가로선의 교점, 안쪽 아래 꼭짓점과 오른쪽 부채꼴의 시작점, 오른쪽 위 꼭짓점과 오른쪽 변의 교점을 빠짐없이 봅니다. 각 점에서 만나는 두 반직선씩 짝지어 180°보다 작은 각을 분류하면 예각 16개, 둔각 13개입니다."],
    [2,21,"Mission 1",19,"직각을 나눈 반직선에서 예각과 둔각의 개수",
      "다음 그림에서 찾을 수 있는 크고 작은 예각과 둔각은 각각 몇 개인가요?"+angleFan([180,150,120,90,45,0],[],{equalParts:true,rightPair:[0,3]}),
      "예각 8개, 둔각 4개","직각의 왼쪽 절반은 같은 세 각으로, 오른쪽 절반은 같은 두 각으로 나뉩니다. 전체 6개 반직선에서 두 개씩 고르면 15쌍입니다. 반대 방향 한 쌍은 평각이고, 직각은 두 쌍입니다. 나머지 12쌍을 크기별로 세면 예각 8개, 둔각 4개입니다."],
    [2,21,"Mission 2",19,"세 직선과 선분이 만드는 둔각의 개수",
      "세 직선이 만나는 점에서 한 선분을 더 그었습니다. 그림에서 찾을 수 있는 크고 작은 둔각은 모두 몇 개인가요?"+ilpumU2RayFan([0,45,90,180,210,225,270],[],{rightPair:[0,2]}),
      "7개","세 직선은 6개의 반직선을 만들고, 더 그은 선분까지 모두 7개입니다. 두 반직선의 쌍은 21개입니다. 서로 반대인 세 쌍은 평각이고, 가로선과 세로선이 만드는 네 쌍은 직각입니다. 둔각인 방향 쌍은 (0°,210°), (0°,225°), (45°,180°), (45°,210°), (45°,270°), (90°,210°), (90°,225°)로 모두 7쌍입니다."],
    [2,21,"Mission 3",19,"같은 크기로 나눈 평각에서 둔각의 개수",
      "직선을 크기가 같은 8개의 각으로 나누었습니다. 찾을 수 있는 둔각은 모두 몇 개인가요?"+angleFan([180,157.5,135,112.5,90,67.5,45,22.5,0],[],{equalParts:true}),
      "9개","한 각은 180°÷8=22.5°입니다. 두 반직선 사이가 5칸, 6칸, 7칸이면 각각 112.5°, 135°, 157.5°로 둔각입니다. 그런 쌍은 4개, 3개, 2개이므로 4+3+2=9개입니다."],
    [2,21,"Mission 4",19,"같은 크기로 나눈 평각에서 예각의 개수",
      "180°를 같은 크기의 6개 각으로 나누었습니다. 찾을 수 있는 크고 작은 예각은 모두 몇 개인가요?"+angleFan([180,150,120,90,60,30,0],[],{equalParts:true}),
      "11개","한 각은 180°÷6=30°입니다. 두 반직선 사이가 1칸이면 6개, 2칸이면 5개이고 모두 90°보다 작습니다. 3칸은 직각이므로 제외합니다. 따라서 6+5=11개입니다."],
    [2,21,"Mission 5",19,"분할된 각에서 예각과 둔각 수의 차",
      "그림에서 찾을 수 있는 크고 작은 예각과 둔각의 수의 차는 몇 개인가요?"+ilpumU2Mission21Q5Fan(),
      "2개","그림의 반직선 방향은 180°, 155°, 90°, 60°, 30°, 0°입니다. 두 반직선씩 짝지어 세면 예각은 7개, 둔각은 5개이고, 직각은 2개, 평각은 1개입니다. 차는 7−5=2개입니다."],
    [2,21,"Mission 6",19,"직각을 나눈 반직선에서 예각의 개수",
      "직각을 4개의 선분으로 나누었습니다. 그림에서 찾을 수 있는 예각은 모두 몇 개인가요?"+rightAnglePartitionFigure(["","","","","",""]),
      "14개","직각의 두 변과 그 안의 네 반직선을 합쳐 6개 반직선이 있습니다. 두 개씩 고르는 쌍은 6×5÷2=15개입니다. 양 끝 반직선이 만드는 직각 한 쌍을 제외하면 나머지 14쌍은 모두 예각입니다."],
    [2,21,"Mission 7",19,"도형 안에서 찾을 수 있는 예각과 둔각의 개수",
      "다음 도형에서 찾을 수 있는 크고 작은 예각과 둔각의 개수를 각각 구하세요."+ilpumU2Mission21Shape(),
      "예각 20개, 둔각 6개","각이 모이는 꼭짓점과 선분이 변에 닿는 점을 나누어 셉니다. 오른쪽 위 꼭짓점에는 6개 반직선이 모여 예각 13개와 둔각 2개가 있습니다. 왼쪽 변의 만나는 점에서는 예각 1개·둔각 1개, 왼쪽 아래 꼭짓점에서는 2개·1개, 밑변의 두 만나는 점에서는 각각 1개·1개입니다. 나머지 두 꼭짓점에서 예각이 각각 1개씩 생깁니다. 따라서 예각은 13+1+2+1+1+1+1=20개, 둔각은 2+1+1+1+1=6개입니다."],

    [2,22,"예제 3-1",0,"직각을 나눈 각의 크기 구하기",
      "오른쪽 그림에서 각 ㉠의 크기를 구하세요."+ilpumAngleExample31(),
      "35°","직각은 90°입니다. ㉠과 55°를 더하면 직각이 되므로 ㉠=90°−55°=35°입니다.",{similarVariants:[
        {prompt:"오른쪽 그림에서 각 ㉠의 크기를 구하세요."+ilpumAngleExample31(40),answer:"50°",solution:"직각은 90°입니다. ㉠과 40°를 더하면 직각이 되므로 ㉠=90°−40°=50°입니다."},
        {prompt:"오른쪽 그림에서 각 ㉠의 크기를 구하세요."+ilpumAngleExample31(62),answer:"28°",solution:"직각은 90°입니다. ㉠과 62°를 더하면 직각이 되므로 ㉠=90°−62°=28°입니다."},
        {prompt:"오른쪽 그림에서 각 ㉠의 크기를 구하세요."+ilpumAngleExample31(27),answer:"63°",solution:"직각은 90°입니다. ㉠과 27°를 더하면 직각이 되므로 ㉠=90°−27°=63°입니다."}
      ]}],
    [2,22,"예제 3-4",0,"여러 각의 크기를 이용해 각 구하기",
      "오른쪽 그림에서 각 가의 크기를 구하세요."+ilpumAngleExample34(),
      "52°","위쪽 평각에서 140°를 뺀 오른쪽 끝 각은 40°입니다. 아래쪽 35°와 맞꼭지각인 위쪽 각도 35°입니다. 각 127°는 각 가와 35°와 40°의 합이므로 각 가는 127°−35°−40°=52°입니다.",{similarVariants:[
        {prompt:"오른쪽 그림에서 각 가의 크기를 구하세요."+ilpumAngleExample34({a:50,b:47,c:28,d:55}),answer:"47°",solution:"위쪽 평각에서 125°를 빼면 오른쪽 끝 각은 55°입니다. 아래쪽 28°와 맞꼭지각인 위쪽 각도 28°입니다. 각 130°는 각 가와 28°와 55°의 합이므로 각 가는 130°−28°−55°=47°입니다."},
        {prompt:"오른쪽 그림에서 각 가의 크기를 구하세요."+ilpumAngleExample34({a:56,b:62,c:33,d:29}),answer:"62°",solution:"위쪽 평각에서 151°를 빼면 오른쪽 끝 각은 29°입니다. 아래쪽 33°와 맞꼭지각인 위쪽 각도 33°입니다. 각 124°는 각 가와 33°와 29°의 합이므로 각 가는 124°−33°−29°=62°입니다."},
        {prompt:"오른쪽 그림에서 각 가의 크기를 구하세요."+ilpumAngleExample34({a:56,b:41,c:37,d:46}),answer:"41°",solution:"위쪽 평각에서 134°를 빼면 오른쪽 끝 각은 46°입니다. 아래쪽 37°와 맞꼭지각인 위쪽 각도 37°입니다. 각 124°는 각 가와 37°와 46°의 합이므로 각 가는 124°−37°−46°=41°입니다."}
      ]}],

    [2,19,"Mission 1",18,"각도기에서 두 각의 크기 읽기",
      "다음 그림에서 각 ㄴㅇㄷ과 각 ㄷㅇㄹ의 크기는 각각 몇 도인가요?"+ilpumMissionProtractor(),
      "30°, 60°","각도기의 중심 ㅇ과 각의 꼭짓점을 맞추고 기준선의 눈금을 읽습니다. ㄴ에서 ㄷ까지는 3칸이므로 30°, ㄷ에서 ㄹ까지는 6칸이므로 60°입니다."],
    [2,19,"Mission 2",18,"주어진 각과 같은 크기의 각 작도하기",
      "왼쪽 각의 크기를 재어 오른쪽에 똑같은 크기의 각 ㄱㄴㄷ을 그려 보세요."+ilpumMissionCopyAngle(),
      "100° (작도 그림 예시)","왼쪽 각의 두 변 사이 크기는 약 100°입니다. 오른쪽에 주어진 선분을 각 ㄱㄴ의 한 변으로 두고, 각도기의 중심을 ㄴ에 맞춘 뒤 100° 눈금에 ㄷ을 표시해 다른 변을 그립니다. 답지는 100°를 기준으로 합니다.",{answerVisual:ilpumMissionCopyAngle(true)}],
    [2,19,"Mission 4",18,"각의 개수가 가장 많은 도형 찾기",
      "다음 중 각의 개수가 가장 많은 도형을 찾아보세요."+ilpumMissionFourShapes(),
      "⑤","①·②·④의 둥근 부분은 꼭짓점이 아니며, 꺾이는 곳의 개수만 셉니다. ③은 네 각, ⑤는 여덟 각이므로 ⑤의 각의 개수가 가장 많습니다."],
    [2,19,"Mission 5",18,"같은 크기로 나눈 평각에서 각도 구하기",
      "다음 그림은 180°를 똑같은 크기의 다섯 각으로 나눈 것입니다. 각 ㄴㅇㅂ의 크기를 구하세요."+angleFan([180,144,108,72,36,0],["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ"]),
      "144°","평각 180°를 다섯 등분하면 한 부분은 180°÷5=36°입니다. ㄴㅇㅂ는 네 부분이므로 36°×4=144°입니다."],
    [2,19,"Mission 7",18,"삼각형 안에 생기는 180도 미만 각의 개수",
      "삼각형 ㄱㄴㄷ 안에 180°보다 작은 각은 모두 몇 개 있나요?"+ilpumMissionTriangleAngles(),
      "28개","ㄱ·ㄴ·ㄷ의 세 꼭짓점에는 각각 반직선 4개가 모여 6개씩 각을 만듭니다. 내부의 두 꼭짓점에는 각각 반직선 3개가 모여 3개씩 만듭니다. 내부 교차점에는 두 직선이 만나 180° 미만 각 4개가 생깁니다. 따라서 6×3+3×2+4=28개입니다."],
    [2,19,"Mission 8",18,"여러 선분의 교점에서 180도 미만 각의 개수",
      "다음 그림에서 180°보다 작은 각은 모두 몇 개인지 구하세요?"+ilpumMissionEightAngles(),
      "32개","세 선이 한 점에서 만나는 곳은 반직선 6개에서 15쌍을 고르고, 그중 서로 반대인 직선 3쌍(180°)을 빼 12개입니다. 다른 한 교점에는 반직선 5개가 모여 10쌍이며, 두 직선이 만드는 180°인 반대 방향 쌍 2개를 빼 8개입니다. 나머지 세 교점은 두 직선이 만나는 곳이므로 각각 4개씩, 12개입니다. 모두 12+8+12=32개입니다."],
    [2,106,"확인학습 5번",0,"각의 크기 관계에서 옳지 않은 문장 고르기",
      "다음 중 옳지 않은 것을 모두 고르세요."+rows("① 예각+예각+예각+둔각 > 180°", "② 둔각−직각=예각", "③ 둔각의 2배는 직각의 3배보다 크다.", "④ 예각을 100배 한 각은 직각보다 크다.", "⑤ 예각+예각=둔각"),
      "①, ③, ⑤","① 세 예각이 아주 작으면 둔각과 더해도 180°보다 작을 수 있습니다. ③ 둔각이 135°보다 작으면 두 배가 270°보다 작습니다. ⑤ 두 예각의 합은 예각일 수도 있으므로 항상 둔각이라고 할 수 없습니다. ②는 둔각에서 직각을 빼면 예각이고, ④는 1°보다 큰 예각을 100배 하면 90°보다 큽니다."],
    [2,106,"확인학습 6번",0,"여러 반직선으로 만들 수 있는 예각의 수",
      "다음 그림에서 직각보다 작은 각은 모두 몇 개입니까?"+angleRaysFigure(),
      "9개","ㅇ에서 뻗은 다섯 반직선 중 두 개씩 고르면 각은 10개입니다. ㄱ·ㄴ·ㄷ·ㄹ끼리 만드는 6개와 ㄴ·ㄷ·ㄹ과 ㅁ이 만드는 3개는 예각입니다. ㄱ과 ㅁ이 만드는 각은 직각보다 크므로 예각은 모두 6+3=9개입니다."],
    [2,106,"확인학습 7번",0,"사각형과 대각선에서 찾는 작은 각의 수",
      "다음 도형에서 찾을 수 있는 180°보다 작은 각은 모두 몇 개입니까?"+diagonalPolygonFigure(),
      "8개","대각선이 그어진 두 꼭짓점에서는 각각 세 개의 반직선이 만나 세 각씩, 나머지 두 꼭짓점에서는 두 반직선이 만나 한 각씩 찾을 수 있습니다. 모두 3+3+1+1=8개이고 각각 180°보다 작습니다."],
    [2,106,"확인학습 8번",0,"점판에 예각과 둔각 그리기",
      "다음 점판 위에 직각보다 작은 각과 큰 각을 각각 한 개씩 그려 보세요."+dotGridFigure(),
      "그림 예시 참고","점판에서 한 점을 꼭짓점으로 정하고, 한 변을 수평으로 그은 뒤 다른 변을 그립니다. 예시는 45°인 예각과 135°인 둔각입니다.",{answerVisual:dotGridFigure(true)}],
    [2,107,"확인학습 10번",0,"세 예각의 합으로 만들 수 있는 각의 종류",
      "예각 세 개의 합이 될 수 있는 것을 모두 고르세요."+rows("① 예각", "② 직각", "③ 둔각", "④ 평각", "⑤ 직각의 3배"),
      "①, ②, ③, ④","예각 세 개의 합은 270°보다 작으므로 직각의 3배인 270°는 될 수 없습니다. 30°+30°+30°=90°로 직각, 60°+60°+60°=180°로 평각을 만들 수 있습니다. 예를 들어 20°씩 더하면 예각, 50°씩 더하면 둔각이므로 ①부터 ④까지 가능합니다."],
    [2,107,"확인학습 11번",0,"같은 크기로 나눈 직각의 일부 각도",
      "다음 그림은 직각을 똑같은 크기로 나눈 것입니다. 각 ㄴㅅㅁ의 크기는 몇 도입니까?"+rightAnglePartitionFigure(["ㅂ","ㅁ","ㄹ","ㄷ","ㄴ","ㄱ"],{vertex:"ㅅ",arc:["ㄴ","ㅁ"]}),
      "54°","직각 90°를 다섯 부분으로 똑같이 나누었으므로 한 부분은 90°÷5=18°입니다. ㄴ과 ㅁ 사이에는 세 부분이 있으므로 18°×3=54°입니다."],
    [2,107,"확인학습 12번",0,"관람차에서 두 칸이 이루는 작은 각",
      "관람차에서 서로 이웃하는 두 관람차가 이루는 작은 쪽의 각도가 45°입니다. 2번 관람차와 7번 관람차가 이루는 작은 쪽의 각도를 구하세요."+ferrisWheelFigure(),
      "135°","관람차 칸은 8개이고 서로 이웃한 칸 사이의 각은 45°입니다. 2번과 7번 사이의 작은 쪽에는 세 간격이 있으므로 45°×3=135°입니다."],
    [2,107,"확인학습 13번",0,"원판을 한 바퀴 도는 데 남은 회전각",
      "바늘이 중심에 고정된 원판이 한 바퀴 도는 동안 첫 번째에는 110°, 두 번째에는 175°를 돌았습니다. 세 번째에는 몇 도를 돌아야 한 바퀴가 됩니까?"+wheelRotationFigure(),
      "75°","한 바퀴는 360°입니다. 앞의 두 번 동안 돈 각은 110°+175°=285°이므로 남은 회전각은 360°−285°=75°입니다."],
    [2,107,"확인학습 16번",0,"같은 크기로 나눈 직각에서 각도 구하기",
      "다음 그림은 직각을 똑같은 크기의 각 6개로 나눈 것입니다. 각 ㄴㅇㅂ의 크기는 몇 도입니까?"+rightAnglePartitionFigure(["ㅅ","ㅂ","ㅁ","ㄹ","ㄷ","ㄴ","ㄱ"],{vertex:"ㅇ"}),
      "60°","직각 90°를 여섯 부분으로 나누었으므로 한 부분은 90°÷6=15°입니다. ㄴ에서 ㅂ까지 네 부분이므로 15°×4=60°입니다."],
    [2,107,"확인학습 9번",0,"각 12개를 예각·직각·둔각으로 분류하기",
      "다음 보기에서 직각, 예각, 둔각을 골라 각각 번호로 답하세요."+angleClassificationFigure(),
      "직각: ③, ⑥, ⑩; 예각: ①, ②, ⑤, ⑧, ⑪, ⑫; 둔각: ④, ⑦, ⑨","각을 표시한 두 변 사이의 작은 각을 분류합니다. 90°보다 작은 예각은 ①, ②, ⑤, ⑧, ⑪, ⑫이고, 직각은 ③, ⑥, ⑩입니다. 90°보다 크고 180°보다 작은 둔각은 ④, ⑦, ⑨입니다."],
    [2,107,"확인학습 14번",0,"같은 크기로 나눈 평각에서 각의 배수 비교하기",
      "다음 그림은 180°를 똑같은 크기로 나눈 것입니다. 각 ㄷㅇㅊ의 크기는 각 ㄴㅇㄹ의 크기의 몇 배입니까?"+semicircleRaysFigure(),
      "3배","반원은 왼쪽 끝 ㄱ부터 오른쪽 끝 ㅋ까지 아홉 구간으로 나뉘므로 한 구간은 180°÷9=20°입니다. ㄷㅇㅊ는 여섯 구간으로 120°, ㄴㅇㄹ은 두 구간으로 40°입니다. 120°÷40°=3이므로 3배입니다."],
    [2,107,"확인학습 15번",0,"삼각형에서 가장 작은 내각 재기",
      "다음 도형에서 각도기를 사용해 내각의 크기를 재었을 때, 가장 작은 각의 크기는 몇 도입니까?"+measuredTriangleFigure(),
      "약 36°","세 꼭짓점에서 각도기로 재면 왼쪽 아래 각은 약 36°, 윗각은 약 87°, 오른쪽 각은 약 57°입니다. 가장 작은 각은 왼쪽 아래의 약 36°입니다."],
    [2,108,"확인학습 17번",0,"오각형에서 둔각의 개수",
      "도형에서 찾을 수 있는 둔각은 모두 몇 개입니까?"+obtusePentagon(),
      "3개","오각형의 두 밑각은 예각이고, 위쪽 양옆의 각과 맨 위의 각은 90°보다 크고 180°보다 작습니다. 따라서 둔각은 3개입니다."],
    [2,108,"확인학습 18번",0,"여러 반직선으로 만들 수 있는 예각의 수",
      "오른쪽 그림에서 찾을 수 있는 크고 작은 예각은 모두 몇 개입니까?"+angleFan([180,150,110,60,30,0],["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ"],{rightPair:[1,3]}),
      "8개","그림의 반직선 방향은 왼쪽부터 180°, 150°, 110°, 60°, 30°, 0°입니다. 두 반직선을 골라 만드는 각 중 예각은 이웃한 다섯 쌍과 두 칸 떨어진 쌍 세 개(70°, 80°, 60°)로 모두 8개입니다. 150°와 60° 사이의 90°는 세지 않습니다."],
    [2,108,"확인학습 19번",0,"같은 크기로 나눈 평각에서 예각과 둔각 수의 차",
      "오른쪽 그림에서 표시한 각의 크기는 모두 같습니다. 찾을 수 있는 예각 개수와 둔각 개수의 차를 구하세요."+angleFan([180,150,120,90,60,30,0],["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ"],{equalParts:true}),
      "6개","평각 180°를 여섯 등분했으므로 한 칸은 30°입니다. 예각은 한 칸 또는 두 칸인 9개(6+5), 둔각은 네 칸 또는 다섯 칸인 3개(2+1)입니다. 차는 9−3=6개입니다."],
    [2,108,"확인학습 20번",0,"직각을 여러 부분으로 나눈 그림에서 예각의 수",
      "각 ㄱㅅㅂ의 크기가 90°일 때, 오른쪽 그림에서 찾을 수 있는 예각은 모두 몇 개입니까?"+measuredAngleFan(),
      "14개","직각을 이루는 여섯 반직선에서 두 개씩 고르면 15개의 각이 생깁니다. 양 끝 반직선이 이루는 전체 각 하나는 90°이고, 그 밖의 모든 쌍은 90°보다 작습니다. 따라서 예각은 15−1=14개입니다."],
    [2,108,"확인학습 21번",0,"원 위의 점과 중심으로 만드는 둔각의 수",
      "원 위에 일정한 간격으로 점이 8개 있습니다. 원 위의 두 점과 원의 중심 O를 각의 꼭짓점으로 하여 각을 만들 때, 만들 수 있는 각 중 둔각은 모두 몇 개입니까?"+equallySpacedCircle(),
      "8개","점 사이 한 간격의 중심각은 360°÷8=45°입니다. 작은 쪽 중심각이 둔각인 두 점은 원을 따라 세 칸 떨어진 쌍이며, 각 쌍이 만드는 각은 135°입니다. 시작점을 8곳으로 세면 서로 다른 쌍이 8개이므로 답은 8개입니다."],
    [2,108,"확인학습 22번",0,"여러 직선의 교점에서 예각과 둔각 수 비교",
      "그림과 같이 직선 8개를 그렸습니다. 그림에서 찾을 수 있는 예각의 개수는 둔각의 개수보다 몇 개 더 많은가요? 표시된 각 외에는 직각이 아닙니다."+eightLineNetwork(),
      "0개","두 직선이 만나면 마주 보는 각은 크기가 같습니다. 한 쌍이 예각이면 마주 보는 예각이 하나 더 있고, 둔각도 같은 방식으로 두 개가 생깁니다. 표시된 직각 교점에서는 예각과 둔각이 모두 생기지 않습니다. 따라서 전체 예각 수와 둔각 수는 같아 차는 0개입니다."] ,
    [2,108,"확인학습 23번",0,"평각을 같은 크기로 나눈 그림에서 예각·둔각 수",
      "다음 그림은 직선을 크기가 같은 5개의 각으로 나눈 것입니다. 이 그림에서 찾을 수 있는 크고 작은 예각과 둔각의 개수는 각각 몇 개입니까?"+angleFan([180,144,108,72,36,0],["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ"]),
      "예각 9개, 둔각 3개","평각 180°를 다섯 등분하면 한 칸은 36°입니다. 예각은 한 칸 또는 두 칸인 9개(5+4)이고, 둔각은 세 칸 또는 네 칸인 3개(2+1)입니다."]
  ];

  examples.push(
    [2,23,"Mission 1",0,"직선과 수직선을 이용한 각의 크기",
      "다음 그림에서 각 ㉠의 크기를 구하여라."+ilpumP23Mission1(),
      "25°","오른쪽 수평선과 아래쪽 수직 반직선이 이루는 각은 90°입니다. 오른쪽 수평선에서 비스듬한 직선까지의 각은 맞꼭지각으로 115°이므로, ㉠=115°−90°=25°입니다.",{similarVariants:[
        {prompt:"다음 그림에서 각 ㉠의 크기를 구하세요."+ilpumP23Mission1(102),answer:"12°",solution:"수평선과 수직 반직선이 만드는 각은 90°입니다. 주어진 둔각 102°에서 직각을 빼면 102°−90°=12°입니다."},
        {prompt:"다음 그림에서 각 ㉠의 크기를 구하세요."+ilpumP23Mission1(118),answer:"28°",solution:"주어진 둔각 118°와 직각 90°의 차가 ㉠입니다. 118°−90°=28°입니다."},
        {prompt:"다음 그림에서 각 ㉠의 크기를 구하세요."+ilpumP23Mission1(137),answer:"47°",solution:"주어진 둔각 137°와 직각 90°의 차가 ㉠입니다. 137°−90°=47°입니다."}
      ]}],
    [2,23,"Mission 3",24,"수직선과 평각을 이용해 표시된 각 구하기",
      "다음 그림에서 표시된 각 ㉠, 각 ㉡, 각 ㉢(큰 쪽)의 크기를 각각 구하여라."+ilpumP23Mission3(),
      "㉠ 100°, ㉡ 150°, ㉢ 230°","수직선과 수평선이 이루는 각은 90°입니다. 왼쪽 사선과 수평선 사이가 30°이므로 왼쪽 사선과 수직선 사이의 각은 90°−30°=60°입니다. 오른쪽 사선과 수직선 사이의 각은 40°입니다. 따라서 ㉠=60°+40°=100°, ㉡=60°+90°=150°입니다. ㉢은 오른쪽 사선과 왼쪽 수평선 사이의 큰 쪽 각이므로 360°−(90°+40°)=230°입니다.",{similarVariants:[
        {prompt:"그림에서 표시된 각 ㉠, 각 ㉡, 각 ㉢(큰 쪽)의 크기를 각각 구하세요."+ilpumP23Mission3(25,35),answer:"㉠ 100°, ㉡ 155°, ㉢ 235°",solution:"수직선과 수평선 사이의 각은 90°입니다. 왼쪽 사선과 수직선 사이의 각은 90°−25°=65°입니다. 따라서 ㉠=65°+35°=100°, ㉡=65°+90°=155°입니다. ㉢은 오른쪽 사선과 왼쪽 수평선 사이의 큰 쪽 각이므로 360°−(90°+35°)=235°입니다."},
        {prompt:"그림에서 표시된 각 ㉠, 각 ㉡, 각 ㉢(큰 쪽)의 크기를 각각 구하세요."+ilpumP23Mission3(35,45),answer:"㉠ 100°, ㉡ 145°, ㉢ 225°",solution:"수직선과 수평선 사이의 각은 90°입니다. 왼쪽 사선과 수직선 사이의 각은 90°−35°=55°입니다. 따라서 ㉠=55°+45°=100°, ㉡=55°+90°=145°입니다. ㉢은 오른쪽 사선과 왼쪽 수평선 사이의 큰 쪽 각이므로 360°−(90°+45°)=225°입니다."},
        {prompt:"그림에서 표시된 각 ㉠, 각 ㉡, 각 ㉢(큰 쪽)의 크기를 각각 구하세요."+ilpumP23Mission3(40,50),answer:"㉠ 100°, ㉡ 140°, ㉢ 220°",solution:"수직선과 수평선 사이의 각은 90°입니다. 왼쪽 사선과 수직선 사이의 각은 90°−40°=50°입니다. 따라서 ㉠=50°+50°=100°, ㉡=50°+90°=140°입니다. ㉢은 오른쪽 사선과 왼쪽 수평선 사이의 큰 쪽 각이므로 360°−(90°+50°)=220°입니다."}
      ]}],
    [2,23,"Mission 5",24,"평각과 각의 배수 조건으로 미지각 구하기",
      "다음 그림에서 각 ㄴㄹㄷ의 크기는 각 ㄱㄹㄴ의 크기의 3배이다. 각 ㄱㄹㄴ의 크기를 구하여라."+ilpumP23Mission5(),
      "21°","평각을 이루는 네 각의 합은 180°입니다. 각 ㄱㄹㄴ을 x라 하면 각 ㄴㄹㄷ은 3x이므로 70°+x+3x+26°=180°입니다. 4x=84°에서 x=21°입니다.",{similarVariants:[
        {prompt:"그림에서 각 ㄴㄹㄷ의 크기는 각 ㄱㄹㄴ의 크기의 3배입니다. 각 ㄱㄹㄴ을 구하세요."+ilpumP23Mission5(75,33,3),answer:"18°",solution:"평각에서 75°+x+3x+33°=180°입니다. 4x=72°이므로 x=18°입니다."},
        {prompt:"그림에서 각 ㄴㄹㄷ의 크기는 각 ㄱㄹㄴ의 크기의 3배입니다. 각 ㄱㄹㄴ을 구하세요."+ilpumP23Mission5(60,24,3),answer:"24°",solution:"평각에서 60°+x+3x+24°=180°입니다. 4x=96°이므로 x=24°입니다."},
        {prompt:"그림에서 각 ㄴㄹㄷ의 크기는 각 ㄱㄹㄴ의 크기의 3배입니다. 각 ㄱㄹㄴ을 구하세요."+ilpumP23Mission5(80,40,3),answer:"15°",solution:"평각에서 80°+x+3x+40°=180°입니다. 4x=60°이므로 x=15°입니다."}
      ]}],
    [2,23,"Mission 7",0,"각의 배수 조건으로 각의 크기 구하기",
      "다음 그림에서 각 ㄹㅂㅁ은 직각, 각 ㄱㅂㄴ의 크기는 각 ㄴㅂㄷ 크기의 3배, 각 ㄷㅂㅁ의 크기는 각 ㄷㅂㄹ 크기의 4배일 때, 각 ㄴㅂㄹ의 크기는 몇 도인가?"+ilpumP23Mission7(),
      "45°","각 ㄷㅂㄹ을 y라 하면 각 ㄷㅂㅁ은 y+90°이면서 4y입니다. 따라서 3y=90°, y=30°입니다. 각 ㄱㅂㄴ을 3x, 각 ㄴㅂㄷ을 x라 하면 직선의 각에서 3x+x+30°+90°=180°이므로 x=15°입니다. 구하는 각 ㄴㅂㄹ은 x+30°=45°입니다.",{similarVariants:[
        {prompt:"그림에서 각 ㄹㅂㅁ은 직각입니다. 각 ㄱㅂㄴ은 각 ㄴㅂㄷ의 2배, 각 ㄷㅂㅁ은 각 ㄷㅂㄹ의 4배일 때 각 ㄴㅂㄹ을 구하세요."+ilpumP23Mission7(2,4),answer:"50°",solution:"각 ㄷㅂㄹ은 30°입니다. 직선에서 왼쪽 세 부분은 2x+x이고 나머지 부분은 30°+90°이므로 3x+120°=180°, x=20°입니다. 따라서 각 ㄴㅂㄹ=20°+30°=50°입니다."},
        {prompt:"그림에서 각 ㄹㅂㅁ은 직각입니다. 각 ㄱㅂㄴ은 각 ㄴㅂㄷ의 4배, 각 ㄷㅂㅁ은 각 ㄷㅂㄹ의 4배일 때 각 ㄴㅂㄹ을 구하세요."+ilpumP23Mission7(4,4),answer:"42°",solution:"각 ㄷㅂㄹ은 30°입니다. 직선에서 4x+x+30°+90°=180°이므로 x=12°입니다. 따라서 각 ㄴㅂㄹ=12°+30°=42°입니다."},
        {prompt:"그림에서 각 ㄹㅂㅁ은 직각입니다. 각 ㄱㅂㄴ은 각 ㄴㅂㄷ의 2배, 각 ㄷㅂㅁ은 각 ㄷㅂㄹ의 3배일 때 각 ㄴㅂㄹ을 구하세요."+ilpumP23Mission7(2,3),answer:"60°",solution:"각 ㄷㅂㄹ은 45°입니다. 직선에서 2x+x+45°+90°=180°이므로 x=15°입니다. 따라서 각 ㄴㅂㄹ=15°+45°=60°입니다."}
      ]}]
  );

  examples.push(
    [2,24,"예제 4-1",0,"삼각형의 내각의 합으로 꺾인 곳의 각 구하기",
      "오른쪽 그림에서 각 ㄱㄹㅁ의 크기를 구하여라."+p24TriangleSum(),
      "155°","각 ㄴㅁㄹ이 50°이므로 각 ㄹㅁㄷ=180°−50°=130°입니다. 삼각형 ㄹㅁㄷ의 세 내각의 합은 180°이므로 각 ㅁㄹㄷ=180°−130°−25°=25°입니다. 점 ㄱ, ㄹ, ㄷ은 한 직선 위에 있으므로 각 ㄱㄹㅁ=180°−25°=155°입니다.",{similarVariants:[
        {prompt:"오른쪽 그림에서 각 ㄱㄹㅁ의 크기를 구하세요."+p24TriangleSum({apex:100,right:35,inner:70}),answer:"145°",solution:"각 ㄴㅁㄹ이 70°이므로 각 ㄹㅁㄷ=180°−70°=110°입니다. 삼각형 ㄹㅁㄷ에서 각 ㅁㄹㄷ=180°−110°−35°=35°입니다. 따라서 각 ㄱㄹㅁ=180°−35°=145°입니다."},
        {prompt:"오른쪽 그림에서 각 ㄱㄹㅁ의 크기를 구하세요."+p24TriangleSum({apex:110,right:30,inner:60}),answer:"150°",solution:"각 ㄴㅁㄹ이 60°이므로 각 ㄹㅁㄷ=180°−60°=120°입니다. 삼각형 ㄹㅁㄷ에서 각 ㅁㄹㄷ=180°−120°−30°=30°입니다. 따라서 각 ㄱㄹㅁ=180°−30°=150°입니다."},
        {prompt:"오른쪽 그림에서 각 ㄱㄹㅁ의 크기를 구하세요."+p24TriangleSum({apex:95,right:20,inner:40}),answer:"160°",solution:"각 ㄴㅁㄹ이 40°이므로 각 ㄹㅁㄷ=180°−40°=140°입니다. 삼각형 ㄹㅁㄷ에서 각 ㅁㄹㄷ=180°−140°−20°=20°입니다. 따라서 각 ㄱㄹㅁ=180°−20°=160°입니다."}
      ]}],
    [2,24,"예제 4-2",0,"삼각형 안의 여러 각을 이용해 각 구하기",
      "삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄹ의 크기를 구하여라."+p24CrossingAngles(),
      "45°","삼각형 ㄴㅁㄷ에서 각 ㅁㄴㄷ=180°−100°−50°=30°입니다. 큰 삼각형의 각 ㄱㄴㄷ=25°+30°=55°이고 각 ㄱㄷㄴ=50°이므로 각 ㄴㄱㄷ=180°−55°−50°=75°입니다. 주어진 각 ㄹㄱㄷ=30°를 빼면 각 ㄴㄱㄹ=75°−30°=45°입니다.",{similarVariants:[
        {prompt:"삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄹ의 크기를 구하세요."+p24CrossingAngles({outer:110,left:20,right:45,top:35}),answer:"55°",solution:"삼각형 ㄴㅁㄷ에서 각 ㅁㄴㄷ=180°−110°−45°=25°입니다. 큰 삼각형의 각 ㄱㄴㄷ=20°+25°=45°이므로 각 ㄴㄱㄷ=180°−45°−45°=90°입니다. 각 ㄴㄱㄹ=90°−35°=55°입니다."},
        {prompt:"삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄹ의 크기를 구하세요."+p24CrossingAngles({outer:105,left:30,right:40,top:25}),answer:"50°",solution:"삼각형 ㄴㅁㄷ에서 각 ㅁㄴㄷ=180°−105°−40°=35°입니다. 큰 삼각형의 각 ㄱㄴㄷ=30°+35°=65°, 따라서 각 ㄴㄱㄷ=180°−65°−40°=75°입니다. 각 ㄴㄱㄹ=75°−25°=50°입니다."},
        {prompt:"삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄹ의 크기를 구하세요."+p24CrossingAngles({outer:115,left:20,right:40,top:30}),answer:"65°",solution:"삼각형 ㄴㅁㄷ에서 각 ㅁㄴㄷ=180°−115°−40°=25°입니다. 큰 삼각형의 각 ㄱㄴㄷ=20°+25°=45°, 따라서 각 ㄴㄱㄷ=180°−45°−40°=95°입니다. 각 ㄴㄱㄹ=95°−30°=65°입니다."}
      ]}],
    [2,24,"예제 4-3",0,"큰 삼각형과 안쪽 삼각형의 밑각 차 구하기",
      "오른쪽 그림에서 ㉠과 ㉡의 합을 구하여라."+p24NestedTriangles(),
      "15°","큰 삼각형의 밑각의 합은 180°−80°=100°이고, 안쪽 삼각형의 밑각의 합은 180°−95°=85°입니다. ㉠과 ㉡은 큰 삼각형의 두 밑각에서 안쪽 삼각형의 밑각을 각각 뺀 각이므로 합은 100°−85°=15°입니다.",{similarVariants:[
        {prompt:"오른쪽 그림에서 ㉠과 ㉡의 합을 구하세요."+p24NestedTriangles({outer:70,inner:110}),answer:"40°",solution:"큰 삼각형 밑각 합은 180°−70°=110°이고 안쪽 삼각형 밑각 합은 180°−110°=70°입니다. 차는 40°입니다."},
        {prompt:"오른쪽 그림에서 ㉠과 ㉡의 합을 구하세요."+p24NestedTriangles({outer:90,inner:115}),answer:"25°",solution:"두 밑각의 합 차는 (180°−90°)−(180°−115°)=90°−65°=25°입니다."},
        {prompt:"오른쪽 그림에서 ㉠과 ㉡의 합을 구하세요."+p24NestedTriangles({outer:75,inner:105}),answer:"30°",solution:"큰 삼각형 밑각 합은 105°, 안쪽 삼각형 밑각 합은 75°입니다. ㉠+㉡=105°−75°=30°입니다."}
      ]}],
    [2,24,"예제 4-4",0,"각의 이등분선이 만든 삼각형의 꼭짓각",
      "오른쪽 삼각형에서 각 ㄱㄴㄹ과 각 ㄹㄴㄷ의 크기가 같고, 각 ㄱㄷㄹ과 각 ㄹㄷㄴ의 크기도 같다. 각 ㄴㄹㄷ의 크기를 구하여라."+p24AngleBisectors(),
      "135°","큰 삼각형의 꼭짓각 ㄱ은 직각이므로 밑각 ㄱㄴㄷ의 합은 90°입니다. ㄴ과 ㄷ에서 그은 선이 각각 밑각을 이등분하므로 삼각형 ㄴㄹㄷ의 두 밑각 합은 90°÷2=45°입니다. 따라서 각 ㄴㄹㄷ=180°−45°=135°입니다.",{similarVariants:[
        {prompt:"오른쪽 삼각형의 꼭짓각은 70°입니다. 각 ㄱㄴㄹ과 각 ㄹㄴㄷ의 크기가 같고, 각 ㄱㄷㄹ과 각 ㄹㄷㄴ의 크기도 같을 때 각 ㄴㄹㄷ을 구하세요."+p24AngleBisectors({apex:70}),answer:"125°",solution:"큰 삼각형의 두 밑각 합은 180°−70°=110°입니다. 이를 각각 이등분한 두 각의 합은 55°이므로 각 ㄴㄹㄷ=180°−55°=125°입니다."},
        {prompt:"오른쪽 삼각형의 꼭짓각은 110°입니다. 각 ㄱㄴㄹ과 각 ㄹㄴㄷ의 크기가 같고, 각 ㄱㄷㄹ과 각 ㄹㄷㄴ의 크기도 같을 때 각 ㄴㄹㄷ을 구하세요."+p24AngleBisectors({apex:110}),answer:"145°",solution:"큰 삼각형의 두 밑각 합은 180°−110°=70°입니다. 이등분한 두 각의 합은 35°이므로 각 ㄴㄹㄷ=180°−35°=145°입니다."},
        {prompt:"오른쪽 삼각형의 꼭짓각은 80°입니다. 각 ㄱㄴㄹ과 각 ㄹㄴㄷ의 크기가 같고, 각 ㄱㄷㄹ과 각 ㄹㄷㄴ의 크기도 같을 때 각 ㄴㄹㄷ을 구하세요."+p24AngleBisectors({apex:80}),answer:"130°",solution:"큰 삼각형의 두 밑각 합은 180°−80°=100°입니다. 이등분한 두 각의 합은 50°이므로 각 ㄴㄹㄷ=180°−50°=130°입니다."}
      ]}]
  );

  window.HSE_ILPUM_41_ADDITIONAL = examples.map(([unit,page,label,keyPage,name,prompt,answer,solution,details]) =>
    ({unit,page,label,keyPage,name,prompt,answer,solution,...details}));
})();
