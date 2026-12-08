(() => {
  "use strict";

  const semester = window.HSE_CURRICULUM?.semesters.find(item => item.id === "4-1");
  const engine = window.HSE_GENERATORS;
  if (!semester || !engine) return;

  const unit = semester.units.find(item => item.book === "silryeok" && item.number === 1);
  if (!unit) return;

  const comma = value => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const digitAt = (value, place) => Number((BigInt(value) / BigInt(place)) % 10n);
  const countZeros = value => String(value).split("").filter(digit => digit === "0").length;
  const flowFigure = (start, solved) => {
    const n = BigInt(start), values = [n * 100n, n * 10000n, n * 1000n, n * 100000n, n * 10000n, n * 10000000n];
    const shown = solved ? [comma(values[0]), comma(values[1]), comma(values[2]), comma(values[3]), comma(values[4]), comma(values[5])]
      : ["", "", "", "", comma(values[3]), ""];
    const box = (x, y, text) => `<rect x="${x}" y="${y}" width="112" height="35" fill="white" stroke="#222" stroke-width="1.4"/><text x="${x + 56}" y="${y + 23}" text-anchor="middle" font-size="13" fill="#222">${text}</text>`;
    const arrow = d => `<path d="${d}" fill="none" stroke="#222" stroke-width="1.3" marker-end="url(#arr)"/>`;
    return `<div data-four-up-balanced><svg viewBox="0 0 450 205" role="img" aria-label="${start}에서 오른쪽은 100배, 아래쪽은 10배, 왼쪽은 1000배 하는 수의 규칙 그림" style="display:block;width:min(100%,420px);height:auto;margin:8px auto"><defs><marker id="arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#222"/></marker></defs>${box(10,25,String(start))}${box(165,25,shown[0])}${box(320,25,shown[1])}${box(165,85,shown[2])}${box(320,85,shown[3])}${box(165,145,shown[4])}${box(10,145,shown[5])}${arrow("M123 42H157")}${arrow("M278 42H312")}${arrow("M221 62V77")}${arrow("M376 62V77")}${arrow("M221 122V137")}${arrow("M157 162H129")}<text x="10" y="12" font-size="10" fill="#222">→ 100배　↓ 10배　← 1000배</text></svg></div>`;
  };

  const zerosProblem = ({ aText, aValue, bText, bValue }) => {
    const aZeros = countZeros(aValue), bZeros = countZeros(bValue);
    return {
      prompt: `다음 두 수를 각각 수로 나타낼 때 0은 모두 합쳐서 몇 개인가?<br>㉠ ${aText}<br>㉡ ${bText}`,
      answer: `${aZeros + bZeros}개`,
      solution: `㉠ ${comma(aValue)}에는 0이 ${aZeros}개 있습니다.<br>㉡ ${comma(bValue)}에는 0이 ${bZeros}개 있습니다.<br>따라서 모두 ${aZeros}+${bZeros}=${aZeros + bZeros}개입니다.`
    };
  };

  const q7Problem = ({ a, b }) => {
    const left = BigInt(a) * 100n, right = BigInt(b) / 100n;
    const leftDigit = digitAt(left, 10000000000n), rightDigit = digitAt(right, 10000000000n);
    return {
      prompt: `다음 두 수의 백억의 자리 수의 합을 구하여라.<br>• ${a}을 100배 한 수<br>• ${b}을 1/100배 한 수`,
      answer: String(leftDigit + rightDigit),
      solution: `${a}×100=${left}, ${b}÷100=${right}입니다.<br>${comma(left)}의 백억의 자리 숫자는 ${leftDigit}, ${comma(right)}의 백억의 자리 숫자는 ${rightDigit}입니다.<br>따라서 ${leftDigit}+${rightDigit}=${leftDigit + rightDigit}입니다.`
    };
  };

  const q8Problem = ({ total, billions, hundredMillions, tenThousands, hundreds, ones }) => {
    const remainder = BigInt(total) - BigInt(billions) * 1000000000n - BigInt(hundredMillions) * 100000000n
      - BigInt(tenThousands) * 10000n - BigInt(hundreds) * 100n - BigInt(ones);
    const answer = remainder / 100000n;
    return {
      prompt: `${total}는 10억이 ${billions}개, 1억이 ${hundredMillions}개, 10만이 □개, 1만이 ${tenThousands}개, 100이 ${hundreds}개, 1이 ${ones}개인 수이다. □ 안에 알맞은 수를 구하여라.`,
      answer: String(answer),
      solution: `${total}에서 이미 나타낸 수를 뺍니다.<br>${comma(total)}−(${billions}×1,000,000,000+${hundredMillions}×100,000,000+${tenThousands}×10,000+${hundreds}×100+${ones})=${comma(remainder)}입니다.<br>${comma(remainder)}÷100,000=${answer}이므로 답은 ${answer}입니다.`
    };
  };
  const q9Problem = ({ base, baseLabel, subtract }) => {
    const result = BigInt(base) - BigInt(subtract);
    const count = String(result).split("").filter(digit => digit === "9").length;
    return {
      prompt: `다음 수를 나타낼 때 숫자 9는 모두 몇 번 써야 하는가?<br>${baseLabel}보다 ${comma(subtract)} 작은 수`,
      answer: `${count}번`,
      solution: `${baseLabel}−${comma(subtract)}=${comma(result)}입니다.<br>${comma(result)}에서 숫자 9를 세면 ${count}개이므로 답은 ${count}번입니다.`
    };
  };
  const q10Problem = ({ distanceText, distanceKm }) => {
    const rulers = BigInt(distanceKm) * 1000n;
    return {
      prompt: `태양에서 천왕성까지의 거리는 ${distanceText}입니다. 이 거리는 길이가 1m인 자를 몇 개 늘어놓은 것과 같은가?`,
      answer: `${comma(rulers)}개`,
      solution: `${distanceText}=${comma(distanceKm)}km입니다.<br>1km=1000m이므로 ${comma(distanceKm)}×1000=${comma(rulers)}m입니다. 따라서 1m 자 ${comma(rulers)}개와 같습니다.`
    };
  };
  const q11Problem = ({ villageA, amountA, villageB, amountB }) => {
    const families = (BigInt(amountA) + BigInt(amountB)) / 1000000n;
    return {
      prompt: `불우 이웃 돕기 성금으로 ${villageA}에서는 ${comma(amountA)}원, ${villageB}에서는 ${comma(amountB)}원을 모았습니다. 두 마을에서 모은 성금을 한 가족에게 100만 원씩 지원하면 몇 가족에게 지원할 수 있는가?`,
      answer: `${families}가족`,
      solution: `${comma(amountA)}+${comma(amountB)}=${comma(BigInt(amountA) + BigInt(amountB))}원입니다.<br>${comma(BigInt(amountA) + BigInt(amountB))}÷1,000,000=${families}이므로 ${families}가족에게 지원할 수 있습니다.`
    };
  };
  const q12Problem = ({ millionBundles, millionLeft, hundredThousandBundles, hundredThousandLeft }) => {
    const millionBills = millionBundles * 10 + millionLeft;
    const hundredThousandBills = hundredThousandBundles * 10 + hundredThousandLeft;
    const total = BigInt(millionBills) * 1000000n + BigInt(hundredThousandBills) * 100000n;
    return {
      prompt: `은행에 있는 100만 원짜리 수표를 10장씩 묶었더니 ${millionBundles}묶음이 되고 ${millionLeft}장이 남았습니다. 10만 원짜리 수표를 10장씩 묶었더니 ${hundredThousandBundles}묶음이 되고 ${hundredThousandLeft}장이 남았습니다. 두 종류 수표는 모두 합하여 얼마인가?`,
      answer: `${comma(total)}원`,
      solution: `100만 원짜리는 ${millionBundles}×10+${millionLeft}=${millionBills}장으로 ${comma(BigInt(millionBills) * 1000000n)}원입니다.<br>10만 원짜리는 ${hundredThousandBundles}×10+${hundredThousandLeft}=${hundredThousandBills}장으로 ${comma(BigInt(hundredThousandBills) * 100000n)}원입니다.<br>합계는 ${comma(total)}원입니다.`
    };
  };
  const q13Problem = pairs => {
    const signs = pairs.map(([left, right]) => BigInt(left.value) > BigInt(right.value) ? ">" : BigInt(left.value) < BigInt(right.value) ? "<" : "=");
    return {
      prompt: `다음 두 수의 크기를 비교하여 ○ 안에 &gt;, =, &lt;를 알맞게 써넣어라.<br>${pairs.map((pair, index) => `(${index + 1}) ${pair[0].label} ○ ${pair[1].label}`).join("<br>")}`,
      answer: signs.join(", "),
      solution: pairs.map(([left, right], index) => left.symbolic
        ? `(${index + 1}) 왼쪽은 ${left.leading}□로 시작하고 오른쪽은 ${right.leading}□로 시작합니다. 빈칸에 어떤 숫자가 와도 왼쪽의 앞자리 수가 더 크므로 ${signs[index]}입니다.`
        : `(${index + 1}) ${left.label}와 ${right.label}을 비교하면 ${signs[index]}입니다.`).join("<br>")
    };
  };
  const q14Problem = ({ left, prefix, suffix }) => {
    const valid = Array.from({ length: 10 }, (_, digit) => digit).filter(digit => BigInt(left) > BigInt(`${prefix}${digit}${suffix}`));
    const answer = valid.reduce((sum, digit) => sum + digit, 0);
    return { prompt: `0부터 9까지 숫자 중에서 □ 안에 들어갈 수 있는 수들의 합을 구하여라.<br>${left} &gt; ${prefix}□${suffix}`, answer: String(answer), solution: `오른쪽 수는 ${prefix}□${suffix}입니다. 왼쪽 수 ${comma(left)}보다 작아야 하므로 □에는 ${valid.join(", ")}이 들어갈 수 있습니다.<br>${valid.join("+")}=${answer}입니다.` };
  };
  const q15Problem = ({ lower, upper, unitsMinimum }) => {
    const first = BigInt(lower) + 1n;
    const candidate = first + ((BigInt(unitsMinimum + 1) - first % 10n + 10n) % 10n);
    const answer = candidate < BigInt(upper) ? String(candidate) : "조건을 만족하는 수 없음";
    return { prompt: `다음에서 설명하는 자연수를 써라.<br>• ${comma(lower)}보다 큰 수이다.<br>• ${comma(upper)}보다 작은 수이다.<br>• 일의 자리 숫자는 ${unitsMinimum}보다 큰 수이다.`, answer, solution: `수는 ${comma(lower)}보다 커야 하므로 가장 작은 후보는 ${comma(first)}입니다. 일의 자리 숫자가 ${unitsMinimum}보다 큰 가장 작은 수는 ${comma(candidate)}입니다. 이 수는 ${comma(upper)}보다 작으므로 조건을 만족합니다.` };
  };
  const q16Problem = ({ values }) => {
    const order = [...values].sort((a, b) => BigInt(b.value) > BigInt(a.value) ? 1 : BigInt(b.value) < BigInt(a.value) ? -1 : 0).map(item => item.symbol);
    return { prompt: `큰 수부터 차례로 기호를 써라.<br>${values.map(item => `${item.symbol} ${item.label}`).join("<br>")}`, answer: order.join(", "), solution: `${values.map(item => `${item.symbol} ${item.label} = ${comma(item.value)}`).join("<br>")}<br>큰 수부터 차례로 ${order.join(", ")}입니다.` };
  };
  const q17Problem = ({ values }) => {
    const order = [...values].sort((a,b) => BigInt(b.value)>BigInt(a.value)?1:BigInt(b.value)<BigInt(a.value)?-1:0).map(item=>item.symbol);
    return { prompt:`큰 수부터 차례로 기호를 써라.<br>${values.map(item=>`${item.symbol} ${item.label}`).join("<br>")}`, answer:order.join(", "), solution:`${values.map(item=>`${item.symbol} ${item.label} = ${comma(item.value)}`).join("<br>")}<br>큰 수부터 ${order.join(", ")}입니다.` };
  };
  const q18Problem = ({ conditions }) => {
    const valid = Array.from({length:10},(_,d)=>d).filter(d=>conditions.every(c=>c.relation===">" ? BigInt(c.left)>BigInt(c.pattern.replaceAll("□",String(d))) : BigInt(c.left)<BigInt(c.pattern.replaceAll("□",String(d)))));
    return { prompt:`0부터 9까지 숫자 중에서 두 □ 안에 공통으로 들어갈 수 있는 수들의 합을 구하여라.<br>${conditions.map((c,i)=>`(${i+1}) ${c.left} ${c.relation} ${c.pattern}`).join("<br>")}`, answer:String(valid.reduce((sum,d)=>sum+d,0)), solution:`첫째 부등식을 만족하는 숫자와 둘째 부등식을 만족하는 숫자를 각각 찾습니다.<br>공통으로 가능한 숫자는 ${valid.join(", ")}입니다. 합은 ${valid.join("+")}=${valid.reduce((sum,d)=>sum+d,0)}입니다.` };
  };
  const q19Problem = ({ patterns }) => {
    const orderFor = digit => patterns.map((p,index)=>({index,value:BigInt(p.replaceAll("□",String(digit)))})).sort((a,b)=>a.value===b.value?0:a.value>b.value?-1:1).map(x=>x.index);
    const first = orderFor(0);
    if (Array.from({length:10},(_,d)=>d).some(d=>orderFor(d).join()!==first.join())) return { prompt:"빈칸의 숫자 조건을 원문과 답지에서 명확히 확인해야 합니다.", answer:"", solution:"빈칸에 서로 다른 숫자를 넣으면 크기 순서가 달라질 수 있어 답을 확정하지 않았습니다." };
    const symbols=["①","②","③","④"];
    return { prompt:`□마다 같은 숫자 하나를 넣는다고 보고, 네 수를 큰 수부터 차례로 기호를 써라.<br>${patterns.map((p,i)=>`${symbols[i]} ${p}`).join("<br>")}`, answer:first.map(i=>symbols[i]).join(", "), solution:`먼저 자리 수를 셉니다. ②는 ${patterns[1].length}자리, ①, ③, ④는 ${patterns[0].length}자리입니다. 자리 수가 적은 ②가 가장 작습니다.<br>①과 ③은 앞의 59가 같습니다. □가 0보다 크면 셋째 자리에서 ③이 크고, □가 0이면 넷째 자리에서 ${patterns[2][3]} > ${patterns[0][3]}이라 ③이 큽니다.<br>①과 ④의 둘째 자리는 9와 □입니다. □가 9보다 작으면 ①이 큽니다.<br>□가 9이면 앞의 5901까지 같고, 다섯째 자리에서 ①은 9, ④는 ${patterns[3][4]}입니다. 그래서 이때도 ①이 큽니다.<br>따라서 □에 어떤 숫자를 넣어도 큰 수부터 ${first.map(i=>symbols[i]).join(", ")}입니다.` };
  };
  const q20Problem = ({ students }) => {
    const maximize = pattern => {
      const fixed=[...pattern].filter(c=>c!=="□").map(Number);
      if(new Set(fixed).size!==fixed.length)return null;
      const available=[1,2,3,4,5,6,7,8,9].filter(d=>!fixed.includes(d));
      let best=-1n;
      const visit=(slots,used,index)=>{
        if(index===slots.length){let slot=0;const value=BigInt(pattern.map(c=>c==="□"?slots[slot++]:c).join(""));if(value>best)best=value;return;}
        for(let i=0;i<available.length;i++)if(!used.has(i)){used.add(i);slots.push(available[i]);visit(slots,used,index+1);slots.pop();used.delete(i);}
      };
      visit([],new Set(),0);
      return best;
    };
    const values=students.map(s=>({name:s.name,pattern:s.pattern,value:maximize([...s.pattern])}));
    const winner=values.reduce((a,b)=>a.value>b.value?a:b);
    return { prompt:`각 학생은 1부터 9까지 숫자 중 서로 다른 7개를 골라 한 번씩 사용합니다. □를 채워 만들 수 있는 가장 큰 수가 가장 큰 학생은 누구인가?<br>${students.map(s=>`${s.name}: ${s.pattern}`).join("<br>")}`, answer:winner.name, solution:`${values.map(v=>`${v.name}: 가장 큰 수 ${comma(v.value)}`).join("<br>")}<br>따라서 가장 큰 수를 만들 수 있는 학생은 ${winner.name}입니다.` };
  };
  const q21Problem = ({ leftPattern, middle, rightPattern }) => {
    let ways=0;
    for(let a=0;a<=9;a++)for(let b=0;b<=9;b++)if(BigInt(leftPattern.replace("□",String(a)))<BigInt(middle)&&BigInt(middle)<BigInt(rightPattern.replace("□",String(b))))ways++;
    return { prompt:`□와 ○ 안에 알맞게 숫자를 써넣는 방법은 모두 몇 가지인가?<br>${leftPattern.replace("□","□")} &lt; ${middle} &lt; ${rightPattern.replace("□","○")}`, answer:`${ways}가지`, solution:`왼쪽 부등식은 □에 ${Array.from({length:10},(_,d)=>d).filter(d=>BigInt(leftPattern.replace("□",String(d)))<BigInt(middle)).join(", ")}을 넣을 수 있습니다. 오른쪽 부등식은 ○에 ${Array.from({length:10},(_,d)=>d).filter(d=>BigInt(middle)<BigInt(rightPattern.replace("□",String(d)))).join(", ")}을 넣을 수 있습니다.<br>두 선택은 독립이므로 곱하여 ${ways}가지입니다.` };
  };
  const q22Problem = ({ left, pattern }) => {
    const ways=[];
    for(let a=0;a<=9;a++)for(let b=0;b<=9;b++)if(BigInt(left)<BigInt(pattern.replace("□",String(a)).replace("○",String(b))))ways.push([a,b]);
    return { prompt:`빈칸에 알맞은 숫자를 써넣는 방법은 모두 몇 가지인가?<br>${left} &lt; ${pattern}`, answer:`${ways.length}가지`, solution:(()=>{const i=pattern.indexOf("□"),j=pattern.indexOf("○"),bat=d=>"013678".includes(String(d).slice(-1)),eul=d=>bat(d)?"을":"를",a=Number(left[i]),b=Number(left[j]),big=9-a;let k=i+1;while(k<j&&pattern[k]===left[k])k++;let same,sameWays;if(k<j){sameWays=Number(pattern[k])>Number(left[k])?10:0;same=`□에 ${a}${eul(a)} 넣으면 다음에 처음 달라지는 자리에서 오른쪽 수는 ${pattern[k]}, 왼쪽 수는 ${left[k]}입니다. ${pattern[k]} ${sameWays?">":"<"} ${left[k]}이므로 ${sameWays?"○에는 0부터 9까지 모두 되어 10가지입니다":"○에 무엇을 넣어도 안 됩니다"}.`;}else{const tail=pattern.slice(j+1),rest=left.slice(j+1),also=Number(tail)>Number(rest)?1:0;sameWays=9-b+also;same=`□에 ${a}${eul(a)} 넣으면 ○의 앞까지 같으므로 ○와 ${b}${eul(b)} 비교합니다. ${9-b?`○는 ${b}보다 큰 ${9-b}가지`:`○에 ${b}보다 큰 숫자는 없어 0가지`}${also?`이고, ○가 ${b}일 때도 뒤에서 ${tail} > ${rest}이라 됩니다.`:tail===rest?`입니다. ○가 ${b}이면 두 수가 똑같아져 안 됩니다.`:`입니다. ○가 ${b}이면 뒤에서 ${tail} < ${rest}이라 안 됩니다.`}`;}return `두 수는 모두 ${left.length}자리이고 앞의 ${left.slice(0,i)}${bat(left.slice(0,i))?"이":"가"} 같으므로 □ 자리부터 비교합니다. 왼쪽 수의 같은 자리 숫자는 ${a}입니다.<br>□에 ${Array.from({length:big},(_,n)=>a+1+n).join(", ")}를 넣으면(${big}개) ○는 0부터 9까지 모두 됩니다. ${big} × 10 = ${big*10}(가지)<br>□에 ${a}보다 작은 숫자를 넣으면 오른쪽 수가 더 작아지므로 0가지입니다.<br>${same}<br>따라서 ${big*10} + ${sameWays} = ${ways.length}(가지)입니다.`;})() };
  };
  const q23Problem = ({ leftPattern, rightPattern }) => {
    let ways=0;
    for(let a=0;a<=9;a++)for(let b=0;b<=9;b++)if(BigInt(leftPattern.replace("○",String(a)))>BigInt(rightPattern.replace("□",String(b))))ways++;
    return { prompt:`㉠과 ㉡에 알맞게 숫자를 써넣는 방법은 모두 몇 가지인가?<br>${leftPattern.replace("○","㉠")} &gt; ${rightPattern.replace("□","㉡")}`, answer:`${ways}가지`, solution:(()=>{const i=leftPattern.indexOf("○"),j=rightPattern.indexOf("□"),bat=d=>"013678".includes(String(d).slice(-1)),eul=d=>bat(d)?"을":"를",a=Number(rightPattern[i]),big=9-a;let k=i+1;while(k<j&&leftPattern[k]===rightPattern[k])k++;let same,sameWays;if(k<j){sameWays=Number(leftPattern[k])>Number(rightPattern[k])?10:0;same=`㉠에 ${a}${eul(a)} 넣으면 다음에 처음 달라지는 자리에서 왼쪽 수는 ${leftPattern[k]}, 오른쪽 수는 ${rightPattern[k]}입니다. ${leftPattern[k]} ${sameWays?">":"<"} ${rightPattern[k]}이므로 ${sameWays?"㉡에는 0부터 9까지 모두 되어 10가지입니다":"㉡에 무엇을 넣어도 안 됩니다"}.`;}else{const b=Number(leftPattern[j]),tail=leftPattern.slice(j+1),rest=rightPattern.slice(j+1),also=Number(tail)>Number(rest)?1:0;sameWays=b+also;same=`㉠에 ${a}${eul(a)} 넣으면 ㉡의 앞까지 같으므로 ${b}${bat(b)?"과":"와"} ㉡을 비교합니다. ㉡은 0부터 ${b-1}까지 ${b}가지${also?`이고, ㉡이 ${b}일 때도 뒤에서 ${tail} > ${rest}이라 됩니다.`:tail===rest?`입니다. ㉡이 ${b}이면 두 수가 똑같아져 안 됩니다.`:`입니다. ㉡이 ${b}이면 뒤에서 ${tail} < ${rest}이라 안 됩니다.`}`;}return `두 수는 모두 ${leftPattern.length}자리이고 첫째 자리가 같으므로 둘째 자리의 ㉠과 ${a}${eul(a)} 비교합니다.<br>㉠에 ${Array.from({length:big},(_,n)=>a+1+n).join(", ")}를 넣으면(${big}개) ㉡은 0부터 9까지 모두 됩니다. ${big} × 10 = ${big*10}(가지)<br>㉠에 ${a}보다 작은 숫자를 넣으면 왼쪽 수가 더 작아지므로 0가지입니다.<br>${same}<br>따라서 ${big*10} + ${sameWays} = ${ways}(가지)입니다.`;})() };
  };
  const q24Problem = ({ planets, reference }) => {
    const ref=planets.find(p=>p.name===reference);
    const others=planets.filter(p=>p.name!==reference).map(p=>{const delta=BigInt(p.km)-BigInt(ref.km);return {...p,distance:delta<0n?-delta:delta};});
    const near=others.reduce((a,b)=>a.distance<b.distance?a:b), far=others.reduce((a,b)=>a.distance>b.distance?a:b);
    return { prompt:`${reference}에서 가장 가까운 행성과 가장 먼 행성의 이름을 차례로 써라.<br><table class="question-data-table"><thead><tr><th>행성</th><th>태양과의 거리(km)</th></tr></thead><tbody>${planets.map(p=>`<tr><td>${p.name}</td><td>${comma(p.km)}</td></tr>`).join("")}</tbody></table>`, answer:`${near.name}, ${far.name}`, solution:`${reference}와 각 행성의 태양 거리 차이를 비교합니다. 가장 가까운 행성은 ${near.name}(${comma(near.distance)}km), 가장 먼 행성은 ${far.name}(${comma(far.distance)}km)입니다.` };
  };

  const axisSvg = (ticks, labels, markers) => {
    const x0=24, step=432/ticks, y=38;
    return `<svg viewBox="0 0 480 88" role="img" aria-label="눈금이 표시된 수직선" style="display:block;width:min(100%,460px);height:auto;margin:8px auto"><line x1="24" y1="${y}" x2="456" y2="${y}" stroke="#222"/>${Array.from({length:ticks+1},(_,i)=>`<line x1="${x0+i*step}" y1="31" x2="${x0+i*step}" y2="45" stroke="#222"/>`).join("")}${labels.map(v=>`<text x="${x0+v.pos*step}" y="66" text-anchor="middle" font-size="11" fill="#222">${v.text}</text>`).join("")}${markers.map(v=>`<line x1="${x0+v.pos*step}" y1="38" x2="${x0+v.pos*step}" y2="55" stroke="#222"/><text x="${x0+v.pos*step}" y="75" text-anchor="middle" font-size="11" fill="#222">${v.text}</text>`).join("")}</svg>`;
  };
  const q25Problem = ({start, increment, point}) => {
    const answer=BigInt(start)+BigInt(increment)*BigInt(point);
    return {prompt:`수직선에서 ㉠이 나타내는 수는 얼마인가?<br><div data-four-up-balanced>${axisSvg(9,[{pos:0,text:`${start}억`},{pos:6,text:`${BigInt(start)+6n*BigInt(increment)}억`}],[{pos:point,text:"㉠"}])}</div>`,answer:`${answer}억`,solution:`${BigInt(start)+6n*BigInt(increment)}억과 ${start}억 사이의 차를 눈금 6칸으로 나누면 한 칸은 ${increment}억입니다. ㉠은 ${start}억에서 ${point}칸 오른쪽이므로 ${start}억+${increment}억×${point}=${answer}억입니다.`};
  };
  const q26Problem = ({base,increment,pointA,pointB}) => {
    const a=BigInt(base)+BigInt(increment)*BigInt(pointA),b=BigInt(base)+BigInt(increment)*BigInt(pointB),sum=a+b;
    const labelA=BigInt(base)+2n*BigInt(increment),labelB=BigInt(base)+7n*BigInt(increment);
    return {prompt:`수직선에서 (가)와 (나)에 해당하는 수의 합을 구하여라.<br><div data-four-up-balanced>${axisSvg(12,[{pos:2,text:`${labelA}억`},{pos:7,text:`${labelB}억`}],[{pos:pointA,text:"(가)"},{pos:pointB,text:"(나)"}])}</div>`,answer:`${sum}억`,solution:`${labelA}억과 ${labelB}억은 눈금 5칸 차이고, 수의 차는 ${labelB-labelA}억이므로 한 칸은 ${increment}억입니다. (가)는 ${a}억, (나)는 ${b}억이므로 합은 ${a}억+${b}억=${sum}억입니다.`};
  };
  const placeValueAt = (value, place) => BigInt(value)/BigInt(place)%10n*BigInt(place);
  const q27Problem = ({step}) => {
    const left=BigInt(step)*2n,right=BigInt(step)*7n,end=BigInt(step)*9n;
    const top=placeValueAt(right,100000000n),bottom=placeValueAt(left,10000000n),ratio=top/bottom;
    return {prompt:`수직선에서 ㉡의 일억의 자리 숫자가 나타내는 값은 ㉠의 천만의 자리 숫자가 나타내는 값의 몇 배인가?<br><div data-four-up-balanced>${axisSvg(9,[{pos:0,text:"0"},{pos:9,text:formatMoney(end)}],[{pos:2,text:"㉠"},{pos:7,text:"㉡"}])}</div>`,answer:`${ratio}배`,solution:`눈금 한 칸은 ${comma(BigInt(step)/10000n)}만입니다. 따라서 ㉠=${comma(left)}, ㉡=${comma(right)}입니다. ㉡의 억의 자리 값은 ${comma(top)}이고 ㉠의 천만의 자리 값은 ${comma(bottom)}입니다. ${comma(top)}÷${comma(bottom)}=${ratio}이므로 ${ratio}배입니다.`};
  };
  const asEok = value => {const n=BigInt(value);if(n>=10000n)return n%10000n?`${n/10000n}조 ${n%10000n}억`:`${n/10000n}조`;return `${n}억`;};
  const formatMoney = value => {const n=BigInt(value),jo=n/1000000000000n,eok=n/100000000n%10000n,man=n/10000n%10000n,rest=n%10000n;return [jo?`${jo}조`:"",eok?`${eok}억`:"",man?`${man}만`:"",rest?`${rest}`:""].filter(Boolean).join(" ")||"0";};
  const q28Problem = ({start,increment,count}) => {const answer=BigInt(start)+BigInt(increment)*BigInt(count);return {prompt:`${asEok(start)}에서 ${asEok(increment)}씩 큰 수로 ${count}번 뛰어 세어 나타나는 수를 구하여라.`,answer:asEok(answer),solution:`${asEok(increment)}씩 ${count}번 뛰어 세면 ${asEok(increment)} × ${count} = ${asEok(increment*count)}만큼 커집니다.<br>차례로 세면 ${Array.from({length:count+1},(_,i)=>asEok(start+increment*i)).join(" → ")}<br>따라서 ${asEok(start)} + ${asEok(increment*count)} = ${asEok(answer)}입니다.`};};
  const q29Problem = ({start,increment,hours}) => {const answer=BigInt(start)+BigInt(increment)*BigInt(hours);return {prompt:`한 시간마다 ${formatMoney(increment)}마리씩 늘어나는 바이러스가 오전 10시에 ${formatMoney(start)}마리였다. 오후 ${10+hours}시에는 몇 마리인가?`,answer:`${formatMoney(answer)}마리`,solution:`오전 10시부터 오후 ${10+hours}시까지는 ${hours}시간입니다. ${formatMoney(start)}+${formatMoney(increment)}×${hours}=${formatMoney(answer)}마리입니다.`};};
  const q30Problem = ({start,annual,years,year}) => {const increase=BigInt(annual)*10000n,answer=BigInt(start)+increase*BigInt(years);return {prompt:`${year-years}년도 매출액은 ${formatMoney(start)}원이었다. 매년 ${annual}만 원씩 증가할 때 ${year}년 매출액은 얼마인가?`,answer:`${formatMoney(answer)}원`,solution:`${years}년 동안 ${annual}만 원씩 증가하므로 ${formatMoney(start)}+${formatMoney(increase*BigInt(years))}=${formatMoney(answer)}원입니다.`};};
  const q31Problem = ({items}) => {const sorted=[...items].sort((a,b)=>a.value-b.value).map(x=>x.symbol);return {prompt:`작은 수부터 차례로 기호를 써라.<br>${items.map(x=>`${x.symbol} ${x.text}`).join("<br>")}`,answer:sorted.join(", "),solution:`${items.map(x=>`${x.symbol}=${asEok(x.value)}`).join("<br>")}<br>작은 수부터 ${sorted.join(", ")}입니다.`};};
  const q32Problem = ({items}) => {const sorted=[...items].sort((a,b)=>BigInt(b.value)>BigInt(a.value)?1:BigInt(b.value)<BigInt(a.value)?-1:0).map(x=>x.symbol);return {prompt:`큰 수부터 차례로 기호를 써라.<br>${items.map(x=>`${x.symbol} ${x.text}`).join("<br>")}`,answer:sorted.join(", "),solution:`${items.map(x=>`${x.symbol}=${comma(x.value)}`).join("<br>")}<br>큰 수부터 ${sorted.join(", ")}입니다.`};};
  const q33Problem = ({end,increment,count}) => {const answer=BigInt(end)-BigInt(increment)*BigInt(count);return {prompt:`어떤 수에서 ${increment}억씩 ${count}번 뛰어 센 수가 ${asEok(end)}이다. 어떤 수를 구하여라.`,answer:asEok(answer),solution:`${asEok(end)}에서 ${increment}억씩 ${count}번 거꾸로 계산합니다. ${asEok(end)}−${increment}억×${count}=${asEok(answer)}입니다.`};};
  const q34Problem = ({start,increment,end}) => {const count=(end-start)/increment;return {prompt:`${start}만에서 ${increment}만씩 뛰어 세어 ${end}만이 되었다. 몇 번 뛰어 세었는가?`,answer:`${count}번`,solution:`${start}만에서 ${end}만까지 늘어난 수는 ${end}만 − ${start}만 = ${end-start}만입니다.<br>한 번 뛸 때 ${increment}만씩 커지므로 ${end-start}만 안에 ${increment}만이 몇 번 들어가는지 구하면 ${end-start}만 ÷ ${increment}만 = ${count}<br>검산하면 ${increment}만 × ${count} = ${increment*count}만, ${start}만 + ${increment*count}만 = ${end}만이므로 ${count}번입니다.`};};
  const q35Problem = ({end,increment,count}) => {const delta=increment*count;return {prompt:`어떤 수에서 ${increment}만씩 커지거나 작아지도록 ${count}번 뛰어 세어 ${end}만이 되었다. 어떤 수를 모두 구하여라.`,answer:`${end-delta}만, ${end+delta}만`,solution:`${increment}만×${count}=${delta}만입니다. 시작하는 수는 ${end}만보다 ${delta}만 작거나 큰 수이므로 ${end-delta}만, ${end+delta}만입니다.`};};
  const q36Problem = ({start,end,count}) => {const increment=(BigInt(end)-BigInt(start))/BigInt(count),answer=BigInt(start)+increment*BigInt(count+1);return {prompt:`${asEok(start)}에서 ${count}번 뛰어 세어 ${asEok(end)}가 되었다. 같은 규칙으로 ${asEok(start)}에서 ${count+1}번 뛰어 세어 나타나는 수를 구하여라.`,answer:asEok(answer),solution:`한 번에 뛰는 수는 (${asEok(end)}−${asEok(start)})÷${count}=${asEok(increment)}입니다. ${asEok(start)}+${asEok(increment)}×${count+1}=${asEok(answer)}입니다.`};};
  const q37Problem = ({start,increment,limit}) => {const count=Math.floor((limit-start)/increment)+2;return {prompt:`다음과 같이 ${increment}씩 뛰어 세기를 한다. 처음으로 ${comma(limit)}보다 큰 수는 몇 번째인가?<br>(1) ${comma(start)}　(2) ${comma(start+increment)}　(3) ${comma(start+2*increment)}　…`,answer:`${count}번째`,solution:`n번째 수는 ${comma(start)}+(${count}−1)×${increment}=${comma(start+(count-1)*increment)}입니다. 이는 ${comma(limit)}보다 크고, 바로 앞 수는 ${comma(start+(count-2)*increment)}이므로 처음으로 조건을 만족하는 것은 ${count}번째입니다.`};};
  const q38Problem = ({start,increment,target}) => {const count=Math.round((target-start)/increment),answer=start+count*increment;return {prompt:`${asEok(start)}에서 ${increment}억씩 뛰어 셀 때 ${asEok(target)}에 가장 가까운 수를 구하여라.`,answer:asEok(answer),solution:(()=>{const wa=s=>s.endsWith("억")?"과":"와",iga=s=>s.endsWith("억")?"이":"가",gap=target-start,q=Math.floor(gap/increment),r=gap-q*increment,low=start+q*increment,high=low+increment,head=`${asEok(start)}에서 ${asEok(target)}까지는 ${asEok(target)} − ${asEok(start)} = ${asEok(gap)}입니다.`;if(r===0)return `${head}<br>${increment}억 × ${q} = ${asEok(gap)}이므로 ${q}번 뛰면 남거나 모자라지 않습니다.<br>${asEok(start)} + ${asEok(gap)} = ${asEok(answer)}<br>따라서 가장 가까운 수는 ${asEok(answer)}입니다.`;const near=`${increment}억 × ${q} = ${asEok(q*increment)}, ${increment}억 × ${q+1} = ${asEok((q+1)*increment)}이므로 ${q}번 뛰면 ${asEok(low)}, ${q+1}번 뛰면 ${asEok(high)}입니다.`,diff=`${asEok(target)}${wa(asEok(target))}의 차는 ${asEok(target)} − ${asEok(low)} = ${asEok(r)}, ${asEok(high)} − ${asEok(target)} = ${asEok(increment-r)}입니다.`;if(r*2===increment)return `${head}<br>${near}<br>${diff}<br>두 수는 똑같이 가깝습니다. 이 문항의 답은 더 큰 쪽인 ${asEok(answer)}입니다.`;return `${head}<br>${near}<br>${diff}<br>차가 더 작은 ${asEok(answer)}${iga(asEok(answer))} 가장 가깝습니다.`;})()};};
  const q39Problem = ({first,afterTwo,nextStart,count}) => {const increment=(BigInt(afterTwo)-BigInt(first))/2n,answer=BigInt(nextStart)+increment*BigInt(count);return {prompt:`${asEok(first)}에서 2번 뛰어 세었더니 ${asEok(afterTwo)}가 되었다. 같은 규칙으로 ${asEok(nextStart)}에서 ${count}번 뛰어 센 수를 구하여라.`,answer:asEok(answer),solution:`한 번에 뛰는 수는 (${asEok(afterTwo)}−${asEok(first)})÷2=${asEok(increment)}입니다. ${asEok(nextStart)}+${asEok(increment)}×${count}=${asEok(answer)}입니다.`};};
  const q40Problem = ({first,increment,index}) => {const answer=BigInt(first)+BigInt(increment)*BigInt(index-1);return {prompt:`다음과 같이 뛰어 세기를 하였을 때 ${index}번째에 오는 수는 얼마인가?<br>${first} - ${first+increment} - ${first+2*increment} - ${first+3*increment} - …`,answer:comma(answer),solution:`한 번에 ${increment}씩 커집니다. ${index}번째 수는 ${first}+${increment}×(${index}−1)=${comma(answer)}입니다.`};};
  const q41Problem = ({multiplier,planets}) => {
    const values=planets.map(p=>({name:p.name,km:BigInt(p.km)*BigInt(multiplier)}));
    const sorted=[...values].sort((a,b)=>a.km<b.km?-1:a.km>b.km?1:0);
    const get=name=>values.find(p=>p.name===name).km;
    const fifth=sorted[4].name,jupiterMars=get("목성")-get("화성"),venusSaturn=get("금성")+get("토성"),jumps=(get("해왕성")-get("지구"))/get("지구");
    const table=`<table><thead><tr><th>행성</th><th>거리(km)</th></tr></thead><tbody>${values.map(p=>`<tr><td>${p.name}</td><td>${formatMoney(p.km)}</td></tr>`).join("")}</tbody></table>`;
    return {prompt:`다음 표는 태양에서 행성까지의 거리를 나타낸 것이다.<br>${table}<br>(1) 태양에서 다섯 번째에 있는 행성은 무엇인가?<br>(2) 목성과 화성 사이의 거리는 얼마인가?<br>(3) 태양에서 금성까지 거리와 토성까지 거리의 합은 얼마인가?<br>(4) 지구까지의 거리만큼씩 뛰어 세면 해왕성까지 지구에서 몇 번 뛰어야 하는가?`,answer:`${fifth}; ${formatMoney(jupiterMars)} km; ${formatMoney(venusSaturn)} km; ${jumps}번`,solution:`행성을 태양에서 가까운 순서로 놓으면 ${sorted.map(p=>p.name).join(" → ")}이므로 (1)은 ${fifth}입니다.<br>(2) ${formatMoney(get("목성"))}−${formatMoney(get("화성"))}=${formatMoney(jupiterMars)} km입니다.<br>(3) ${formatMoney(get("금성"))}+${formatMoney(get("토성"))}=${formatMoney(venusSaturn)} km입니다.<br>(4) 지구에서 해왕성까지는 ${formatMoney(get("해왕성"))}−${formatMoney(get("지구"))}=${formatMoney(get("해왕성")-get("지구"))} km입니다. ${formatMoney(get("지구"))} km씩 ${jumps}번 뛰면 ${formatMoney(get("지구")*jumps)} km이고, 남은 거리는 한 번 뛰는 거리보다 짧으므로 ${jumps}번입니다.`};
  };
  const q42Problem = ({oranges,large,small}) => {const big=Math.floor(oranges/large),left=oranges%large,little=Math.ceil(left/small),total=big+little;return {prompt:`귤 ${comma(oranges)}개를 큰 상자에는 ${comma(large)}개씩, 작은 상자에는 ${comma(small)}개씩 나누어 담으려고 한다. 귤을 모두 담으려면 상자는 적어도 몇 개 필요한가?`,answer:`${total}개`,solution:`큰 상자 ${big}개에 ${comma(big*large)}개를 담으면 ${comma(left)}개가 남습니다. 남은 귤은 작은 상자 ${little}개에 담을 수 있으므로 모두 ${big}+${little}=${total}개입니다.`};};
  const q43Problem = ({kmPerSecond,hours}) => {const meters=BigInt(kmPerSecond)*BigInt(hours)*3600n*1000n;return {prompt:`빛은 1초에 약 ${comma(kmPerSecond)} km를 나아간다. 빛이 ${hours}시간 동안 나아가는 거리는 몇 m인가?`,answer:`${formatMoney(meters)} m`,solution:`${hours}시간은 ${hours*3600}초입니다. ${comma(kmPerSecond)}×${hours*3600}=${comma(BigInt(kmPerSecond)*BigInt(hours)*3600n)} km이고, 1 km=1000 m이므로 ${formatMoney(meters)} m입니다.`};};
  const q44Problem = ({amount}) => {const million=Math.floor(amount/1000000),hundredThousand=(amount-million*1000000)/100000;return {prompt:`은행에 예금한 ${formatMoney(amount)}원을 100만 원짜리와 10만 원짜리 수표만으로 찾으려고 한다. 수표 수를 가장 적게 받으려면 100만 원짜리와 10만 원짜리 수표를 각각 몇 장씩 받아야 하는가?`,answer:`100만 원짜리 ${million}장, 10만 원짜리 ${hundredThousand}장`,solution:`수표 수를 가장 적게 하려면 금액이 큰 100만 원짜리를 되도록 많이 받습니다.<br>${amount/10000}만 원에서 받을 수 있는 100만 원짜리는 ${million}장입니다. 100만 원 × ${million} = ${million*100}만 원<br>남은 돈은 ${amount/10000}만 원 − ${million*100}만 원 = ${amount/10000-million*100}만 원이고, 10만 원짜리 ${hundredThousand}장입니다.<br>따라서 100만 원짜리 ${million}장, 10만 원짜리 ${hundredThousand}장입니다.`};};
  const q45Problem = ({amount}) => {const possibilities=[];for(let million=0;million<=amount/1000000;million++){const rem=amount-million*1000000;if(rem%100000)continue;const ten=rem/100000,total=million+ten;if(total>40&&total<=50)possibilities.push({million,ten,total});}const answer=possibilities[0];return {prompt:`${formatMoney(amount)}원을 100만 원짜리와 10만 원짜리 수표로 모두 바꾸려고 한다. 바꾼 수표가 40장은 넘고 50장은 넘지 않도록 하려면 10만 원짜리 수표는 몇 장이어야 하는가?`,answer:`${answer.ten}장`,solution:(()=>{const all=amount/100000,m=answer.million;return `모두 10만 원짜리로 바꾸면 ${amount/10000}만 원 ÷ 10만 원 = ${all}이므로 ${all}장입니다.<br>10만 원짜리 10장을 100만 원짜리 1장으로 바꿀 때마다 수표는 10 − 1 = 9(장)씩 줄어듭니다.<br>100만 원짜리가 ${m-1}장이면 ${all} − 9 × ${m-1} = ${all-9*(m-1)}(장)으로 50장이 넘고, ${m+1}장이면 ${all} − 9 × ${m+1} = ${all-9*(m+1)}(장)으로 40장을 넘지 못합니다.<br>100만 원짜리가 ${m}장이면 ${all} − 9 × ${m} = ${answer.total}(장)이라 조건에 맞습니다.<br>이때 10만 원짜리는 ${amount/10000}만 원 − ${m*100}만 원 = ${answer.ten*10}만 원이므로 ${answer.ten}장입니다.`;})()};};
  const q46Problem = ({amount}) => {const meters=amount/100000000;return {prompt:`만 원짜리 지폐 1000장의 두께는 10 cm이다. ${formatMoney(amount)}원을 만 원짜리 지폐로만 쌓으면 높이는 몇 m인가?`,answer:`${comma(meters)} m`,solution:`${formatMoney(amount)}원은 만 원짜리 ${comma(amount/10000)}장입니다. 1000장씩 ${comma(amount/10000000)}묶음이고, 한 묶음의 두께는 10 cm이므로 높이는 ${comma(amount/10000000)}×10=${comma(amount/1000000)} cm=${comma(meters)} m입니다.`};};
  const q47Problem = ({prize}) => {const bands=prize/10000/100,cm=bands*10;return {prompt:`복권 1등 상금으로 ${formatMoney(prize)}원을 받았다. 만 원짜리 지폐를 100장씩 묶는 데 10 cm의 띠가 필요하다면, 이 돈을 모두 묶으려면 몇 cm의 띠가 필요한가?`,answer:`${comma(cm)} cm`,solution:`만 원짜리 지폐는 ${comma(prize/10000)}장입니다. 100장씩 ${comma(bands)}묶음이므로 필요한 띠의 길이는 ${comma(bands)}×10=${comma(cm)} cm입니다.`};};
  const q48Problem = ({price,monthlySales,target}) => {const monthly=BigInt(price)*BigInt(monthlySales),months=Number(BigInt(target)/monthly)+1,years=Math.floor(months/12),remain=months%12,period=remain?`${years}년 ${remain}개월`:`${years}년`;return {prompt:`시계 1개를 팔면 ${comma(price)}원의 이익이 생긴다. 매달 ${comma(monthlySales)}개를 팔 때, 총이익이 ${formatMoney(target)}원을 넘으려면 최소 몇 년 몇 개월이 걸리는가?`,answer:period,solution:`한 달 이익은 ${comma(price)}×${comma(monthlySales)}=${formatMoney(monthly)}원입니다. ${formatMoney(target)}원을 넘는 데 필요한 개월 수는 ${formatMoney(target)}÷${formatMoney(monthly)}보다 큰 가장 작은 정수인 ${months}개월입니다. 이는 ${period}입니다.`};};
  const q49Problem = ({adultPrice,childPrice,adults,totalRevenue}) => {const children=(totalRevenue-adultPrice*adults)/childPrice;return {prompt:`놀이 공원 입장료는 어른 ${comma(adultPrice)}원, 어린이 ${comma(childPrice)}원이다. 한 달 동안 어른 ${comma(adults)}명이 입장했고, 총 입장료가 ${formatMoney(totalRevenue)}원이었다. 어린이는 몇 명 입장했는가?`,answer:`${comma(children)}명`,solution:`어른 입장료는 ${comma(adultPrice)}×${comma(adults)}=${formatMoney(adultPrice*adults)}원입니다. 어린이 입장료 합계는 ${formatMoney(totalRevenue)}−${formatMoney(adultPrice*adults)}=${formatMoney(totalRevenue-adultPrice*adults)}원입니다. ${formatMoney(totalRevenue-adultPrice*adults)}÷${comma(childPrice)}=${comma(children)}명이므로 어린이는 ${comma(children)}명입니다.`};};
  const q50Problem = ({cells,dailyLoss,daysPerYear}) => {const years=cells/(dailyLoss*daysPerYear);return {prompt:`사람의 뇌 신경 세포 수는 약 ${formatMoney(cells)}개이고, 하루에 ${comma(dailyLoss)}개씩 줄어든다고 한다. 1년을 ${daysPerYear}일로 계산할 때 모두 사라지는 데 걸리는 기간은 몇 년인가?`,answer:`${comma(years)}년`,solution:`1년 동안 줄어드는 세포 수는 ${comma(dailyLoss)}×${daysPerYear}=${comma(dailyLoss*daysPerYear)}개입니다. ${formatMoney(cells)}÷${comma(dailyLoss*daysPerYear)}=${comma(years)}이므로 약 ${comma(years)}년입니다.`};};
  const q51Problem = ({yesterdayMeters,todayKm,futureHours}) => {const yesterdayKm=yesterdayMeters/1000,perHour=todayKm-yesterdayKm,answer=todayKm+perHour*futureHours;return {prompt:`어느 공장에서 어제까지 만든 리본의 길이는 ${comma(yesterdayMeters)} m였다. 오늘 한 시간을 더 만들었더니 전체 길이가 ${comma(todayKm)} km가 되었다. 앞으로 ${futureHours}시간을 더 만든다면 전체 길이는 몇 km인가? (한 시간 동안 만드는 길이는 일정하다.)`,answer:`${comma(answer)} km`,solution:`어제까지의 길이는 ${comma(yesterdayKm)} km입니다. 한 시간 동안 만든 길이는 ${comma(todayKm)}−${comma(yesterdayKm)}=${comma(perHour)} km입니다. 앞으로 ${futureHours}시간 동안 ${comma(perHour)}×${futureHours}=${comma(perHour*futureHours)} km를 더 만들므로 ${comma(todayKm)}+${comma(perHour*futureHours)}=${comma(answer)} km입니다.`};};
  const q52Problem = ({total,bundles10000,bundles1000,bundles10,loose}) => {const known=bundles10000*10000+bundles1000*1000+bundles10*10+loose,answer=(total-known)/100;return {prompt:`색종이가 ${bundles10000}묶음(묶음마다 10,000장), ${bundles1000}묶음(묶음마다 1,000장), 100장씩 □묶음, ${bundles10}묶음(묶음마다 10장), 낱장 ${loose}장이 있다. 모두 ${comma(total)}장이라면 100장씩 몇 묶음인가?`,answer:`${answer}묶음`,solution:`이미 묶인 색종이와 낱장은 ${comma(known)}장입니다. 남은 ${comma(total)}−${comma(known)}=${comma(total-known)}장을 100장씩 묶으면 ${comma(total-known)}÷100=${answer}묶음입니다.`};};
  const q53Problem = ({thousands,fiveHundreds,hundreds,price}) => {const saved=thousands*1000+fiveHundreds*500+hundreds*100,more=Math.max(0,price-saved);return {prompt:`저금통에 1,000원짜리 ${thousands}장, 500원짜리 ${fiveHundreds}개, 100원짜리 ${hundreds}개가 있다. 가격이 ${comma(price)}원인 색연필을 사려면 앞으로 얼마를 더 저금해야 하는가?`,answer:`${comma(more)}원`,solution:`저금통의 돈은 ${comma(thousands)}×1,000+${comma(fiveHundreds)}×500+${comma(hundreds)}×100=${comma(saved)}원입니다. 더 저금할 금액은 ${comma(price)}−${comma(saved)}=${comma(more)}원입니다.`};};
  const q54Problem = ({earth,moon,sun,earthLaps,moonLaps,sunLaps}) => {const km=earth*earthLaps+moon*moonLaps+sun*sunLaps,meters=km*1000;return {prompt:`지구의 둘레는 ${comma(earth)} km, 달의 둘레는 ${comma(moon)} km, 태양의 둘레는 ${comma(sun)} km이다. 각각 ${earthLaps}바퀴, ${moonLaps}바퀴, ${sunLaps}바퀴를 돌면 모두 몇 m를 움직였는가?`,answer:`${formatMoney(meters)} m`,solution:`움직인 거리는 ${comma(earth)}×${earthLaps}+${comma(moon)}×${moonLaps}+${comma(sun)}×${sunLaps}=${formatMoney(km)} km입니다. 1 km=1000 m이므로 ${formatMoney(km)}×1000=${formatMoney(meters)} m입니다.`};};
  const q55Problem = ({counts}) => {const total=counts.reduce((sum,item)=>sum+item.count*item.denomination,0),denominations=[1000000,50000,10000,5000,1000];let rest=total,notes=0;const breakdown=denominations.map(value=>{const count=Math.floor(rest/value);rest-=count*value;notes+=count;return `${formatMoney(value)}원 ${count}장`;});return {prompt:`다음은 한 가게의 하루 매출 내역이다. 이 돈을 모두 100만 원 수표와 5만 원, 1만 원, 5천 원, 1천 원 지폐로 바꾸려고 한다. 수표와 지폐의 개수를 가능한 적게 하면 모두 몇 장인가?<br>${counts.map(item=>`• ${formatMoney(item.denomination)}원 ${comma(item.count)}개`).join("<br>")}`,answer:`${comma(notes)}장`,solution:`매출액은 ${counts.map(item=>`${formatMoney(item.denomination)}×${comma(item.count)}`).join("+")}=${formatMoney(total)}원입니다. 큰 단위부터 바꾸면 ${breakdown.join(", ")}이므로 모두 ${comma(notes)}장입니다.`};};
  const q56Problem = ({a10m,a1m,a100k,bMinus1m,bMinus100k,cPlus1m,cPlus100k}) => {const a=a10m*10000000+a1m*1000000+a100k*100000,b=a-bMinus1m*1000000-bMinus100k*100000,c=b+cPlus1m*1000000+cPlus100k*100000;return {prompt:`세 회사가 오늘 은행에 예금한 돈은 다음과 같다.<br>가 회사: 1,000만 원 수표 ${a10m}장, 100만 원 수표 ${a1m}장, 10만 원 수표 ${a100k}장<br>나 회사: 가 회사보다 100만 원 수표 ${bMinus1m}장, 10만 원 수표 ${bMinus100k}장이 적은 돈<br>다 회사: 나 회사보다 100만 원 수표 ${cPlus1m}장, 10만 원 수표 ${cPlus100k}장이 많은 돈<br>다 회사의 오늘 예금액은 얼마인가?`,answer:`${formatMoney(c)}원`,solution:`가 회사 예금액은 ${a10m}×1,000만+${a1m}×100만+${a100k}×10만=${formatMoney(a)}원입니다. 나 회사는 ${formatMoney(a)}−${bMinus1m}×100만−${bMinus100k}×10만=${formatMoney(b)}원입니다. 다 회사는 ${formatMoney(b)}+${cPlus1m}×100만+${cPlus100k}×10만=${formatMoney(c)}원입니다.`};};
  const q57Problem = ({length,digitA,countA,digitB,countB,fixed}) => {const d=Array(length).fill(null),usedA=Object.values(fixed).filter(x=>x===digitA).length,usedB=Object.values(fixed).filter(x=>x===digitB).length;for(const [p,v] of Object.entries(fixed))d[+p]=v;const needA=countA-usedA,needB=countB-usedB,free=d.map((v,i)=>v===null?i:-1).filter(i=>i>=0),pool=[...Array(free.length-needA-needB).fill(9),...Array(needA).fill(digitA),...Array(needB).fill(digitB)];free.forEach((p,i)=>d[p]=pool[i]);const answer=d.join("");return {prompt:`조건을 모두 만족하는 수 중 가장 큰 수를 구하여라.<br>• ${length}자리 자연수이다.<br>• 숫자 ${digitA}가 ${countA}개, 숫자 ${digitB}가 ${countB}개 있다.<br>${Object.entries(fixed).map(([p,v])=>`• ${length-p}번째 자리 숫자는 ${v}이다.`).join("<br>")}`,answer:comma(answer),solution:`고정된 자리 숫자를 먼저 놓고, 남은 자리에는 9를 가능한 앞쪽에 배치한 뒤 ${digitA} ${needA}개와 ${digitB} ${needB}개를 큰 자리부터 놓습니다. 가장 큰 수는 ${comma(answer)}입니다.`};};
  const q58Problem = ({highFactor,middleFactor,outerSum}) => {let answer="";for(let eok=1;eok<=9;eok++)for(let trillion=1;trillion<=9;trillion++){const thousand=highFactor*eok,tenThousand=Math.floor(9/middleFactor),billion=middleFactor*tenThousand;if(thousand>9||tenThousand<1)continue;const thousands=outerSum-trillion;if(thousands<0||thousands>9)continue;const d=[trillion,thousand,9,billion,eok,9,9,tenThousand,9,thousands,9,9,9],s=d.join("");if(s>answer)answer=s;}return {prompt:`다음 조건을 모두 만족하는 가장 큰 13자리 자연수를 구하여라.<br>• 천억의 자리 숫자는 억의 자리 숫자의 ${highFactor}배이다.<br>• 십억의 자리 숫자가 나타내는 값은 십만의 자리 숫자가 나타내는 값의 ${middleFactor*10000}배이다.<br>• 일조의 자리 숫자와 천의 자리 숫자의 합은 ${outerSum}이다.`,answer:comma(answer),solution:`천억과 억 자리 숫자의 배수 관계를 적용합니다. 십억 자리값은 십만 자리값의 ${middleFactor*10000}배이므로 해당 숫자끼리는 ${middleFactor}배 관계입니다. 앞자리부터 크게 놓고 일조와 천 자리 숫자의 합을 ${outerSum}으로 맞추면 가장 큰 수는 ${comma(answer)}입니다.`};};
  const q59Problem = ({limit,difference}) => {const d=Array(8).fill(0),used=new Set();const visit=p=>{if(p===8)return d[5]===d[2]+difference?d.join(""):null;const max=p===0?Math.min(9,Math.floor((limit-1)/10000000)):9;for(let x=max;x>=0;x--){if(used.has(x)||(p===2&&x+difference>9)||(p===5&&x!==d[2]+difference))continue;d[p]=x;used.add(x);const r=visit(p+1);if(r)return r;used.delete(x);}return null;};const answer=visit(0);return {prompt:`다음 조건을 모두 만족하는 수 중 가장 큰 수를 구하여라.<br>• 8자리 자연수이고 각 자리 숫자가 모두 다르다.<br>• 백의 자리 숫자는 십만의 자리 숫자보다 ${difference}만큼 크다.<br>• ${comma(limit)}보다 작다.`,answer:comma(answer),solution:(()=>{const g=[...answer].map(Number),pairs=Array.from({length:10-difference},(_,x)=>[x,x+difference]).filter(p=>!p.includes(g[0])),list=pairs.map(p=>`(${p[0]}, ${p[1]})`).join(", ");const middle=pairs.length===1?`(십만의 자리, 백의 자리)가 될 수 있는 짝은 ${list}뿐이므로 십만의 자리는 ${g[2]}, 백의 자리는 ${g[5]}입니다.<br>그다음 높은 백만의 자리에는 남은 숫자 중 가장 큰 ${g[1]}을 씁니다.`:`(십만의 자리, 백의 자리)가 될 수 있는 짝은 ${list}입니다.<br>높은 자리인 백만의 자리에 먼저 가장 큰 ${g[1]}를 쓰고, ${g[1]}가 없는 짝 중 십만의 자리가 가장 큰 (${g[2]}, ${g[5]}) 짝을 고릅니다.`;return `${comma(limit)}보다 작으면서 가장 커야 하므로 천만의 자리는 ${g[0]}입니다.<br>${middle}<br>만, 천, 십, 일의 자리에는 아직 쓰지 않은 숫자를 큰 것부터 씁니다. 만 ${g[3]}, 천 ${g[4]}, 십 ${g[6]}, 일 ${g[7]}<br>따라서 ${comma(answer)}입니다.`;})()};};
  const q60Problem = ({pattern,total}) => {let answer="",pair;for(let a=0;a<=9;a++)for(let b=0;b<=9;b++){const digits=[...pattern.replace("A",String(a)).replace("B",String(b))];if(a===3*b&&a+b===total&&new Set(digits).size===digits.length){answer=digits.join("");pair={a,b};}}return {prompt:`다음 조건을 모두 만족하는 수를 구하여라.<br>• ${pattern.replace("A","□").replace("B","□")}이며 각 자리 숫자가 모두 다르다.<br>• 첫째 빈칸의 자리값은 둘째 빈칸 자리값의 3000배이다.<br>• 두 빈칸 숫자의 합은 ${total}이다.`,answer:comma(answer),solution:`첫째 빈칸 숫자를 a, 둘째를 b라 하면 자리값을 비교해 a=3b이고 a+b=${total}입니다. 따라서 a=${pair.a}, b=${pair.b}이며 수는 ${comma(answer)}입니다.`};};
  const q61Problem = ({lower,upper,digitSum,trailingZeros}) => {const step=10**trailingZeros;let answer=null;for(let n=Math.floor((lower+1)/step)*step;n<upper;n+=step){if(n<=lower)continue;const s=String(n);if([...s].filter(c=>c==="0").length===trailingZeros&&[...s].reduce((a,c)=>a+Number(c),0)===digitSum){answer=n;break;}}return {prompt:`조건을 만족하는 자연수를 구하여라.<br>• ${formatMoney(lower)}보다 크고 ${formatMoney(upper)}보다 작다.<br>• 일의 자리부터 천의 자리까지 숫자의 합은 0이다.<br>• 각 자리 숫자의 합은 ${digitSum}이고 0은 모두 ${trailingZeros}개이다.`,answer:comma(answer),solution:(()=>{const s=String(answer),head=s.slice(0,2),sum=digitSum-Number(s[0])-Number(s[1]);return `일의 자리부터 천의 자리까지 숫자의 합이 0이므로 이 네 자리는 모두 0입니다.<br>${formatMoney(lower)}보다 크고 ${formatMoney(upper)}보다 작은 9자리 수이므로 ${head}□□□0000 꼴입니다.<br>0은 모두 ${trailingZeros}개인데 끝의 네 자리에 이미 있으므로 세 □에는 0이 올 수 없습니다.<br>세 □의 숫자의 합은 ${digitSum} − ${s[0]} − ${s[1]} = ${sum}입니다. 0이 아닌 세 숫자의 합이 ${sum}이려면 모두 1입니다.<br>따라서 ${comma(answer)}입니다.`;})()};};
  const q62Problem = ({tenMillion,thousand,onesSum,multiple}) => {const d=Array(8).fill(0),used=new Set();const visit=p=>{if(p===8)return d[1]===multiple*d[3]&&d[7]+thousand===onesSum?d.join(""):null;const fixed=p===0?tenMillion:p===4?thousand:p===7?onesSum-thousand:null;for(let x=fixed===null?9:fixed;x>=(fixed===null?0:fixed);x--){if(used.has(x)||(p===1&&x%multiple!==0)||(p===3&&d[1]!==multiple*x))continue;d[p]=x;used.add(x);const r=visit(p+1);if(r)return r;used.delete(x);}return null;};const answer=visit(0);return {prompt:`조건을 모두 만족하는 가장 큰 8자리 수를 구하여라.<br>• 각 자리 숫자가 서로 다르다.<br>• 천만 자리 숫자는 ${tenMillion}, 천 자리 숫자는 ${thousand}이다.<br>• 일의 자리와 천 자리 숫자의 합은 ${onesSum}이다.<br>• 백만 자리 숫자는 만 자리 숫자의 ${multiple}배이다.`,answer:comma(answer),solution:(()=>{const g=[...answer].map(Number),fixed=[tenMillion,thousand,g[7]],pairs=Array.from({length:9},(_,i)=>i+1).filter(x=>x*multiple<=9).map(x=>[x,x*multiple]),ok=pairs.filter(p=>!p.some(d=>fixed.includes(d)));const choose=ok.length===1?`이미 쓴 숫자 ${fixed.join(", ")}가 없는 짝은 (${g[3]}, ${g[1]})뿐입니다.`:`이미 쓴 숫자 ${fixed.join(", ")}가 없는 짝 중 높은 자리인 백만의 자리가 가장 큰 (${g[3]}, ${g[1]}) 짝을 고릅니다.`;return `천만의 자리는 ${tenMillion}, 천의 자리는 ${thousand}이므로 일의 자리는 ${onesSum} − ${thousand} = ${g[7]}입니다.<br>(만의 자리, 백만의 자리)가 ${multiple}배 관계이고 서로 다른 짝은 ${pairs.map(p=>`(${p[0]}, ${p[1]})`).join(", ")}입니다.<br>${choose} 따라서 백만의 자리는 ${g[1]}, 만의 자리는 ${g[3]}입니다.<br>남은 십만, 백, 십의 자리에는 아직 쓰지 않은 숫자를 큰 것부터 씁니다. 십만 ${g[2]}, 백 ${g[5]}, 십 ${g[6]}<br>따라서 ${comma(answer)}입니다.`;})()};};
  const q63Problem = ({digitSum,zeroCount}) => {const d=Array(8).fill(0);const visit=(p,sum,z)=>{if(p===8)return sum===digitSum&&z===zeroCount&&d[0]===d[2]+1?d.join(""):null;for(let x=9;x>=0;x--){if(p===0&&x===0||(p===2&&x!==d[0]-1))continue;const nz=z+(x===0?1:0),ns=sum+x,left=7-p;if(nz>zeroCount||nz+left<zeroCount||ns>digitSum||ns+9*left<digitSum)continue;d[p]=x;const r=visit(p+1,ns,nz);if(r)return r;}return null;};const answer=visit(0,0,0);return {prompt:`다음 조건을 만족하는 수 중 가장 큰 수를 구하여라.<br>• 여덟 자리 자연수이며 자리 숫자의 합은 ${digitSum}이다.<br>• 0이 ${zeroCount}개 있다.<br>• 천만 자리 숫자는 십만 자리 숫자보다 1 크다.`,answer:comma(answer),solution:`앞자리부터 크게 놓되 자리 숫자의 합 ${digitSum}과 0의 개수 ${zeroCount}를 맞춥니다. 천만 자리 숫자는 십만 자리 숫자보다 1 커야 하므로 가장 큰 수는 ${comma(answer)}입니다.`};};
  const q64Problem = ({highFactor,hundredThousand,digitSum}) => {const d=Array(12).fill(0),fixed={0:highFactor,3:1,6:hundredThousand};let sum=Object.values(fixed).reduce((a,b)=>a+b,0);for(let p=0;p<12;p++){if(fixed[p]!==undefined)continue;const freeAfter=Array.from({length:11-p},(_,i)=>p+1+i).filter(i=>fixed[i]===undefined).length;let x=0;while(digitSum-sum-x>9*freeAfter)x++;d[p]=x;sum+=x;}for(const [p,x] of Object.entries(fixed))d[+p]=x;const answer=d.join(""),zeros=[...answer].filter(x=>x==="0").length;return {prompt:`다음을 모두 만족하는 수 중 가장 작은 수는 0이 몇 개인가?<br>• 십만 자리 숫자가 ${hundredThousand}인 12자리 자연수이다.<br>• 천억 자리 숫자는 억 자리 숫자의 ${highFactor}배이다.<br>• 억 자리 숫자는 0이 아니다.<br>• 120억보다 크고 각 자리 숫자의 합은 ${digitSum}이다.`,answer:`${zeros}개`,solution:`가장 작은 수에서는 억 자리 숫자를 1, 천억 자리 숫자를 ${highFactor}로 둡니다. 십만 자리는 ${hundredThousand}이고, 나머지 자리는 앞에서부터 가능한 작은 숫자를 놓아 합을 ${digitSum}으로 맞춥니다. 최소 수 ${comma(answer)}에는 0이 ${zeros}개 있습니다.`};};
  const q65Problem = ({lower,upper}) => {let count=0;for(let n=lower+1;n<upper;n++)if(Math.floor(n/10000)%10===Math.floor(n/100)%10)count++;return {prompt:`${comma(lower)}보다 크고 ${comma(upper)}보다 작은 자연수 중 만의 자리 숫자와 백의 자리 숫자가 같은 수는 모두 몇 개인가?`,answer:`${comma(count)}개`,solution:(()=>{const blocks=[];for(let h=Math.floor(lower/10000);h<=Math.floor(upper/10000);h++){const d=h%10,ts=[];for(let t=0;t<10;t++){const from=h*10000+t*1000+d*100;if(from>lower&&from+99<upper)ts.push(t);}if(ts.length)blocks.push({h,d,ts});}const lines=blocks.map(({h,d,ts})=>{const n=ts.length,why=n<=2?`${ts[0]>0?comma(lower)+"보다 커야":comma(upper)+"보다 작아야"} 하므로 □에 ${ts.join(", ")}만`:n===10?"□에 0부터 9까지 모두":ts[0]>0?`${comma(lower)}보다 커야 하므로 □에 ${ts[0]}부터 ${ts[n-1]}까지`:`${comma(upper)}보다 작아야 하므로 □에 0부터 ${ts[n-1]}까지`;return `만의 자리가 ${d}이면 백의 자리도 ${d}인 ${h}□${d}○○ 꼴입니다. ${why} 쓸 수 있고 ○○는 100개씩이므로 ${n} × 100 = ${n*100}(개)`;});return `${comma(lower)}보다 크고 ${comma(upper)}보다 작은 수를 만의 자리 숫자 ${blocks.map(b=>b.d).join(", ")}인 묶음으로 나눕니다.<br>${lines.join("<br>")}<br>따라서 ${blocks.map(b=>b.ts.length*100).join(" + ")} = ${count}(개)입니다.`;})()};};
  const q66Problem = ({lower,upper,suffixLength}) => {let count=0;const suffix=10**suffixLength;for(let n=lower+1;n<upper;n++)if(n%suffix===suffix-1)count++;return {prompt:`다음 조건을 모두 만족하는 자연수는 모두 몇 개인가?<br>• ${comma(upper)}보다 작다.<br>• ${comma(lower)}보다 크다.<br>• 일의 자리부터 ${suffixLength===5?"만의":""} 자리까지의 숫자가 모두 9이다.`,answer:`${count}개`,solution:(()=>{const head=comma(lower).slice(0,-8);return `일의 자리부터 만의 자리까지 ${suffixLength}개 자리가 모두 9이므로 수의 끝은 99999입니다.<br>${comma(lower)}보다 크고 ${comma(upper)}보다 작은 수는 ${head},□□□,□□□ 꼴입니다.<br>끝 다섯 자리가 99999이므로 ${head},□99,999 꼴이고, 십만의 자리 □에는 0부터 9까지 쓸 수 있습니다.<br>따라서 ${comma(lower+suffix-1)}부터 ${comma(upper-1)}까지 모두 ${count}개입니다.`;})()};};
  const q67Problem = ({lower,upper}) => {let count=0;for(let n=lower+1;n<upper;n++)if(Math.floor(n/10)%10===Math.floor(n/100)%10)count++;return {prompt:`${comma(lower)}보다 크고 ${comma(upper)}보다 작은 자연수 중에서 십의 자리 숫자와 백의 자리 숫자가 같은 수는 모두 몇 개인가?`,answer:`${comma(count)}개`,solution:`주어진 범위의 자연수를 만의 자리별로 나누어 세고, 각 백의 자리 숫자와 십의 자리 숫자가 같은 경우를 합하면 ${comma(count)}개입니다. 답지에는 교체 문항이 실려 있어 이 답은 원문 조건을 직접 계산한 결과입니다.`};};
  const q68Problem = ({digit,count}) => {const d=Array(8).fill(0);const visit=(p,used,left,right)=>{if(p===8)return used===count&&left===right?d.join(""):null;for(let x=p===0?1:0;x<=9;x++){const nextUsed=used+(x===digit?1:0),l=left+(p<3?x:0),r=right+(p>=3?x:0),rem=7-p;if(nextUsed>count||nextUsed+rem<count)continue;if(p<3&&Math.max(l,r)>Math.min(l+9*(2-p),r+45))continue;if(p>=3&&(r>l||r+9*rem<l))continue;d[p]=x;const res=visit(p+1,nextUsed,l,r);if(res)return res;}return null;};const answer=visit(0,0,0,0);return {prompt:`다음 조건을 모두 만족하는 가장 작은 8자리 자연수를 구하여라.<br>• 숫자 ${digit}${[7,8].includes(digit)?"이":"가"} ${count}개 들어 있다.<br>• 천만, 백만, 십만 자리 숫자의 합은 나머지 모든 자리 숫자의 합과 같다.`,answer:comma(answer),solution:(()=>{const g=[...answer].map(Number),front=g[0]+g[1]+g[2],back=g.slice(3),tail=back.join(""),bat=digit===7||digit===8,iga=bat?"이":"가",eul=bat?"을":"를";if(count===2)return `가장 작은 수를 만들어야 하므로 천만의 자리 1, 백만의 자리 0부터 시작해 봅니다.<br>십만의 자리가 ${digit}보다 작으면 ${digit} 두 개가 뒤 다섯 자리에 있어야 합니다. 이때는 뒤의 합이 ${digit*2} 이상, 앞의 합이 ${digit} 이하여서 같아질 수 없습니다.<br>십만의 자리에 ${digit}${eul} 쓰면 앞의 합은 1 + 0 + ${digit} = ${front}입니다.<br>뒤 다섯 자리에는 ${digit}${iga} 하나 더 있고 합이 ${front}이어야 하므로 나머지 네 숫자의 합은 ${front} − ${digit} = ${front-digit}입니다.<br>뒤를 가장 작게 쓰면 ${tail}이므로 ${comma(answer)}입니다.`;return `가장 작은 수를 만들어야 하므로 천만의 자리는 1부터 생각합니다.<br>앞 세 자리에 ${digit}가 없으면 뒤의 합은 ${digit} × 3 = ${digit*3} 이상인데 앞의 합은 1 + 8 + 8 = 17 이하라서 안 됩니다.<br>앞에 ${digit}가 1개면 뒤에 2개이므로 앞의 합이 ${digit*2} 이상이어야 합니다. 백만 ${g[1]}, 십만 ${g[2]}일 때 1 + ${g[1]} + ${g[2]} = ${front}입니다.<br>뒤 다섯 자리의 합도 ${front}이므로 ${digit} + ${digit} + 0 + 0 + 0 = ${front}, 가장 작게 ${tail}로 씁니다.<br>앞에 ${digit}가 2개인 199로 시작하는 수는 더 크므로 답은 ${comma(answer)}입니다.`;})()};};
  const q69Problem = ({bound,maxUses}) => {const limit=BigInt(bound)-1n,chars=String(limit).split("").map(Number),digits=Array(chars.length).fill(0),counts=Array(10).fill(0);const visit=(p,tight)=>{if(p===chars.length)return digits.join("");const max=tight?chars[p]:9;for(let x=max;x>=(p===0?1:0);x--){if(counts[x]>=maxUses)continue;digits[p]=x;counts[x]++;const result=visit(p+1,tight&&x===chars[p]);if(result)return result;counts[x]--;}return null;};const answer=visit(0,true);return {prompt:`다음 조건을 모두 만족하는 수 중 가장 큰 수를 구하여라.<br>• ${chars.length}자리 자연수이다.<br>• 같은 숫자는 두 번을 넘게 사용하지 않는다.<br>• ${formatMoney(bound)}보다 작다.`,answer:comma(answer),solution:`각 숫자는 최대 ${maxUses}번만 쓸 수 있습니다. 기준 수보다 작은 수를 앞자리부터 크게 만들며 숫자 사용 횟수를 제한하면 가장 큰 수는 ${comma(answer)}입니다.`};};
  const q70Problem = ({tenMillion,tenThousand,sum}) => {const d=Array(10).fill(0),used=new Set();const visit=p=>{if(p===10)return d[1]===4*d[7]&&d[2]+d[8]===sum?d.join(""):null;const fixed=p===2?tenMillion:p===5?tenThousand:p===8?sum-tenMillion:null;for(let x=fixed===null?(p===0?1:0):fixed;x<=(fixed===null?9:fixed);x++){if(used.has(x)||(p===1&&x%4!==0)||(p===7&&d[1]!==4*x))continue;d[p]=x;used.add(x);const r=visit(p+1);if(r)return r;used.delete(x);}return null;};const answer=visit(0);return {prompt:`다음 조건을 만족하는 수 중에서 가장 작은 수를 구하여라.<br>• 각 자리 숫자가 서로 다른 10자리 자연수이다.<br>• 천만 자리 숫자는 ${tenMillion}, 만 자리 숫자는 ${tenThousand}이다.<br>• 천만 자리 숫자와 십의 자리 숫자의 합은 ${sum}이다.<br>• 억 자리 숫자는 백의 자리 숫자의 4배이다.`,answer:comma(answer),solution:`자리 조건을 고정하고 가장 앞자리부터 작은 숫자를 선택합니다. 천만 자리 숫자가 ${tenMillion}이므로 십의 자리는 ${sum-tenMillion}입니다. 억 자리와 백의 자리 숫자는 4배 관계이며, 모든 숫자가 서로 달라야 하므로 가장 작은 수는 ${comma(answer)}입니다. 답지에는 이 원문 조건과 다른 교체 문항이 실려 있습니다.`};};
  const q71Problem = ({suffix,difference,sum}) => {const digitDifference=difference/90000000,a=(sum+digitDifference)/2,b=(sum-digitDifference)/2,answer=`${a}${b}${suffix}`;return {prompt:`아홉 자리 수 □□${suffix}가 있다. 억 자리와 천만 자리 숫자를 바꾸어 썼더니 처음 수보다 ${formatMoney(difference)}만큼 작아졌다. 두 자리 숫자의 합이 ${sum}일 때 처음 수를 구하여라.`,answer:comma(answer),solution:`처음 숫자를 a, b라 하면 자리 숫자를 바꿀 때 수의 차는 (a−b)×90,000,000입니다. 따라서 a−b=${digitDifference}, a+b=${sum}이므로 a=${a}, b=${b}입니다. 처음 수는 ${comma(answer)}입니다.`};};
  const q72Problem = ({length,zeroCount}) => {const nonzero=length-1-zeroCount,lead=nonzero,answer=`${lead}${"0".repeat(zeroCount)}${"1".repeat(nonzero)}`;return {prompt:`다음 조건을 만족하는 가장 작은 수를 구하여라.<br>• ${length}자리 자연수이고 숫자 0이 ${zeroCount}개 있다.<br>• 가장 높은 자리 숫자는 나머지 자리 숫자를 모두 더한 것과 같다.`,answer:comma(answer),solution:`0이 ${zeroCount}개이므로 0이 아닌 나머지 자리는 ${nonzero}개입니다. 가장 높은 자리 숫자는 나머지 숫자의 합이어야 하므로 그 숫자를 ${nonzero}로, 나머지 ${nonzero}자리는 각각 1로 둡니다. 0을 가능한 높은 자리부터 놓으면 가장 작은 수는 ${comma(answer)}입니다.`};};
  const rankedCardNumber = ({length,digits,maxUses,rank,fixed={},largest=true}) => {
    const ordered=[...digits].sort((a,b)=>largest?b-a:a-b),initial=digits.map(()=>0),memo=new Map();
    const count=(pos,counts)=>{
      const key=pos+":"+counts.join("");if(memo.has(key))return memo.get(key);
      if(pos===length)return 1;
      let total=0;
      for(const d of (fixed[pos]!==undefined?[fixed[pos]]:ordered)){
        const j=digits.indexOf(d),limit=Array.isArray(maxUses)?maxUses[j]:maxUses;if(j<0||(pos===0&&d===0)||counts[j]>=limit)continue;
        const next=counts.slice();next[j]++;total+=count(pos+1,next);
      }
      memo.set(key,total);return total;
    };
    let out="",counts=initial;
    for(let pos=0;pos<length;pos++)for(const d of (fixed[pos]!==undefined?[fixed[pos]]:ordered)){
      const j=digits.indexOf(d),limit=Array.isArray(maxUses)?maxUses[j]:maxUses;if(j<0||(pos===0&&d===0)||counts[j]>=limit)continue;
      const next=counts.slice();next[j]++;const n=count(pos+1,next);
      if(rank>n)rank-=n;else{out+=d;counts=next;break;}
    }
    return out||null;
  };
  const q73Problem = ({cards}) => {
    const digits=cards.flatMap(d=>[d,d]).sort((a,b)=>b-a),largest=digits.join("");
    const smallest=digits.slice().sort((a,b)=>a-b);if(smallest[0]===0){const first=smallest.findIndex(d=>d!==0);[smallest[0],smallest[first]]=[smallest[first],smallest[0]];}
    const max=BigInt(largest),min=BigInt(smallest.join("")),answer=max+min;
    return {prompt:`다음 수 카드를 각각 두 번씩 사용하여 만들 수 있는 8자리 자연수 중 가장 큰 수와 가장 작은 수의 합을 구하여라.<br>${cards.map(d=>`[${d}]`).join(" ")}`,answer:comma(answer),solution:`가장 큰 수는 카드 숫자를 큰 순서로 놓은 ${comma(max)}입니다. 가장 작은 수는 첫 자리에 가장 작은 0이 아닌 숫자 ${smallest[0]}을 놓고 나머지를 작은 순서로 놓은 ${comma(min)}입니다. 두 수의 합은 ${comma(max)}+${comma(min)}=${comma(answer)}입니다.`};
  };
  const q74Problem = ({target}) => {
    const digits="0123456789".split("").map(Number),bound=String(target),n=bound.length;
    const candidate=(up)=>{const memo=new Map();const go=(p,mask,tight)=>{if(p===n)return mask===(1<<10)-1?"":"~";const key=`${p}/${mask}/${tight}`;if(memo.has(key))return memo.get(key);const lim=Number(bound[p]),opts=Array.from({length:10},(_,i)=>i);if(!up)opts.reverse();for(const d of opts){if(p===0&&d===0||(mask>>d&1))continue;if(tight&&(up?d<lim:d>lim))continue;const rest=go(p+1,mask|1<<d,tight&&d===lim);if(rest!=="~"){const res=String(d)+rest;memo.set(key,res);return res;}}memo.set(key,"~");return "~";};return go(0,0,true);};
    const lo=candidate(false),hi=candidate(true),pick=lo==="~"?hi:hi==="~"?lo:(BigInt(target)-BigInt(lo)<=BigInt(hi)-BigInt(target)?lo:hi);
    return {prompt:`0부터 9까지의 숫자를 한 번씩 모두 사용하여 ${comma(target)}에 가장 가까운 자연수를 만들어라.`,answer:comma(pick),solution:`${comma(target)}에 가까운 수를 만들려면 기준 수보다 작은 가장 큰 수와 큰 가장 작은 수를 찾습니다. 0부터 9까지의 숫자를 한 번씩 사용한 두 후보를 비교하면 ${comma(pick)}이 더 가깝습니다.`};
  };
  const q75Problem = ({target}) => {
    const cards=[0,1,2,3,4,5,6,7,8],all=(1<<cards.length)-1,bound=String(target),n=10;
    const nearest=(up)=>{const memo=new Map();const go=(p,mask,tight)=>{if(p===n)return mask===all?"":"~";const key=`${p}/${mask}/${tight}`;if(memo.has(key))return memo.get(key);const lim=Number(bound[p]),opts=up?[...cards]:[...cards].reverse();for(const d of opts){if(p===0&&d===0)continue;if(tight&&(up?d<lim:d>lim))continue;const rest=go(p+1,mask|1<<d,tight&&d===lim);if(rest!=="~"){const s=String(d)+rest;memo.set(key,s);return s;}}memo.set(key,"~");return "~";};return go(0,0,true);};
    const lo=nearest(false),hi=nearest(true),pick=lo==="~"?hi:hi==="~"?lo:(BigInt(target)-BigInt(lo)<=BigInt(hi)-BigInt(target)?lo:hi);
    return {prompt:`다음 수 카드를 모두 사용하여 만들 수 있는 ${formatMoney(target)}에 가장 가까운 자연수를 써라. (수 카드는 여러 번 사용할 수 있다.)<br>${cards.map(d=>`[${d}]`).join(" ")}`,answer:comma(pick),solution:`먼저 0부터 8까지의 숫자를 각각 적어도 한 번 사용해야 합니다. ${formatMoney(target)}보다 작은 후보와 큰 후보 중 각 숫자를 모두 포함하는 가장 가까운 수를 구합니다. 차이를 비교하면 ${comma(pick)}이 ${formatMoney(target)}에 가장 가깝습니다.`};
  };
  const q76Problem = ({cards}) => {
    const digits=cards.slice(),fixed={1:1,4:7},max=rankedCardNumber({length:12,digits,maxUses:3,rank:1,fixed,largest:true}),min=rankedCardNumber({length:12,digits,maxUses:3,rank:1,fixed,largest:false});
    const count=[...max].filter((d,i)=>Number(d)+Number(min[i])===9).length;
    return {prompt:`수 카드 ${cards.join(", ")}를 사용하여 백억의 자리 숫자가 1이고 천만의 자리 숫자가 7인 12자리 자연수 중 가장 큰 수와 가장 작은 수를 만들었다. 두 수의 같은 자리 숫자끼리의 합이 9인 자리는 모두 몇 개인가? (모든 카드는 3번까지 사용할 수 있다.)`,answer:`${count}개`,solution:`가장 큰 수는 앞자리부터 큰 숫자를 놓되 백억 자리에는 1, 천만 자리에는 7을 고정하고 각 숫자를 최대 3번 사용해 만듭니다: ${comma(max)}. 가장 작은 수도 같은 자리 조건을 지키며 작게 만들면 ${comma(min)}입니다. 같은 자릿수끼리 더해 9가 되는 자리를 세면 ${count}개입니다.`};
  };
  const q77Problem = ({digits}) => {const largest=rankedCardNumber({length:7,digits,maxUses:1,rank:3,largest:true}),smallest=rankedCardNumber({length:7,digits,maxUses:1,rank:3,largest:false}),answer=BigInt(largest)-BigInt(smallest);return {prompt:`다음 숫자를 한 번씩 사용하여 일곱 자리 자연수를 만들 때, 만들 수 있는 세 번째로 큰 수와 세 번째로 작은 수의 차는 얼마인가?<br>${digits.join(", ")}`,answer:comma(answer),solution:`가장 큰 수부터 차례로 만들면 세 번째 수는 ${comma(largest)}입니다. 가장 작은 수부터 만들면 세 번째 수는 ${comma(smallest)}입니다. 두 수의 차는 ${comma(largest)}−${comma(smallest)}=${comma(answer)}입니다.`};};
  const q78Problem = ({digits}) => {const answer=rankedCardNumber({length:12,digits,maxUses:3,rank:3,fixed:{2:5},largest:false});return {prompt:`다음 수 카드를 각각 세 번까지 사용하여 12자리 자연수를 만들 때, 십억 자리 숫자가 5이면서 세 번째로 작은 수를 만들어라.<br>${digits.map(d=>`[${d}]`).join(" ")}`,answer:comma(answer),solution:`십억 자리는 왼쪽에서 세 번째 자리이므로 그 자리에 5를 고정합니다. 첫 자리는 0이 될 수 없고, 각 카드는 최대 세 번만 쓸 수 있습니다. 조건을 지키며 작은 수부터 세면 세 번째 수는 ${comma(answer)}입니다.`};};
  const q79Problem = ({digits}) => {const largest=rankedCardNumber({length:13,digits,maxUses:3,rank:3,largest:true}),smallest=rankedCardNumber({length:13,digits,maxUses:3,rank:3,largest:false}),answer=BigInt(largest)-BigInt(smallest);return {prompt:`${digits.join(",")}의 숫자를 각각 세 번까지 사용하여 만들 수 있는 13자리 자연수 중 세 번째로 큰 수와 세 번째로 작은 수의 차를 구하여라.`,answer:comma(answer),solution:`각 숫자를 최대 세 번까지 쓰는 조건에서 큰 수부터 세 번째 수는 ${comma(largest)}이고, 작은 수부터 세 번째 수는 ${comma(smallest)}입니다. 따라서 차는 ${comma(largest)}−${comma(smallest)}=${comma(answer)}입니다.`};};
  const q80Problem = ({digits}) => {const largest=rankedCardNumber({length:14,digits,maxUses:2,rank:4,largest:true}),smallest=rankedCardNumber({length:14,digits,maxUses:2,rank:2,largest:false}),answer=BigInt(largest)-BigInt(smallest);return {prompt:`다음 수 카드를 두 번까지 사용하여 14자리 자연수를 만들 때, 넷째로 큰 수와 둘째로 작은 수의 차는 얼마인가?<br>${digits.join("")}`,answer:comma(answer),solution:`각 카드의 사용 횟수를 최대 두 번으로 제한합니다. 넷째로 큰 수는 ${comma(largest)}, 둘째로 작은 수는 ${comma(smallest)}입니다. 차는 ${comma(largest)}−${comma(smallest)}=${comma(answer)}입니다.`};};
  const q82Problem = ({digits,limits,phone}) => {const hi=rankedCardNumber({length:9,digits,maxUses:limits,rank:1,fixed:{4:0},largest:true}),lo=rankedCardNumber({length:9,digits,maxUses:limits,rank:1,fixed:{4:0},largest:false});const place=s=>6n*10n**BigInt(s.length-1-s.indexOf("6")),ratio=place(hi)/place(lo);return {prompt:`창민이네 집 전화번호는 ${phone}이다. 이 9개의 전화번호 숫자를 한 번씩 모두 사용하여 한가운데에 0이 들어 있는 아홉 자리 자연수를 만들었다. 가장 큰 수에서 6이 나타내는 값은 가장 작은 수에서 6이 나타내는 값의 몇 배인가?`,answer:`${ratio}배`,solution:`전화번호 숫자를 큰 순서로 놓되 한가운데 0을 두면 가장 큰 수는 ${comma(hi)}이고, 작게 놓으면 ${comma(lo)}입니다. 숫자 6의 자릿값은 각각 ${comma(place(hi))}, ${comma(place(lo))}이므로 ${comma(place(hi))}÷${comma(place(lo))}=${ratio}입니다. 원문 82번은 답지에서 다른 카드 문제로 교체되어 있어 원문 조건을 직접 계산했습니다.`};};
  const q81Problem = ({digits}) => {const a=rankedCardNumber({length:7,digits,maxUses:1,rank:2,fixed:{1:2},largest:true}),b=rankedCardNumber({length:7,digits,maxUses:1,rank:2,fixed:{3:5},largest:false}),answer=BigInt(a)-BigInt(b);return {prompt:`수 카드 ${digits.join(", ")} 중 7장을 사용하여 7자리 자연수를 만들었다. 십만 자리 숫자가 2인 수 중 둘째로 큰 수와 천 자리 숫자가 5인 수 중 둘째로 작은 수의 차를 구하여라.`,answer:comma(answer),solution:`십만 자리가 2인 수를 큰 순서로 만들면 둘째 수는 ${comma(a)}입니다. 천 자리가 5인 수를 작은 순서로 만들면 둘째 수는 ${comma(b)}입니다. 차는 ${comma(a)}−${comma(b)}=${comma(answer)}입니다.`};};
  const q83Problem = ({target=49}) => {const digits=[3,4,5,6,7,8,9],d=Math.sqrt(target),fixed={3:9,8:d,12:d},counts=Object.fromEntries(digits.map(x=>[x,0]));for(const x of Object.values(fixed))counts[x]++;const out=Array(14).fill(0);for(const [p,x]of Object.entries(fixed))out[Number(p)]=x;for(let p=0;p<14;p++)if(out[p]===0){for(let x=9;x>=3;x--)if(counts[x]<2){out[p]=x;counts[x]++;break;}}const answer=out.join("");return {prompt:`3부터 9까지의 숫자를 두 번씩 사용하여 14자리 자연수를 만들었다. 백억 자리 숫자가 9이고, 십만 자리 숫자와 십의 자리 숫자의 곱이 ${target}인 가장 큰 수를 구하여라.`,answer:comma(answer),solution:`14자리 수에서 백억 자리는 왼쪽에서 네 번째, 십만 자리는 아홉 번째, 십의 자리는 열세 번째입니다. 두 숫자의 곱이 ${target}이 되도록 같은 숫자 ${d}를 두 자리에 놓습니다. 각 숫자를 두 번씩 쓰는 조건을 지키며 앞자리부터 크게 채우면 ${comma(answer)}입니다.`};};
  const q84Problem = ({tenMillion,tenThousand,factor}) => {let best="";for(let d=1;d<=9;d++){if(d%factor)continue;const partner=d/factor;const fixed={4:d,6:tenMillion,9:tenThousand,11:partner},counts=Array(10).fill(0),out=Array(14).fill(null);for(const [p,x]of Object.entries(fixed)){counts[x]++;out[Number(p)]=x;}if(counts.some(x=>x>2))continue;const rest=[];for(let x=9;x>=1;x--)for(let k=counts[x];k<2;k++)rest.push(x);let j=0;for(let p=0;p<14;p++)if(out[p]===null)out[p]=rest[j++];const candidate=out.join("");if(candidate>best)best=candidate;}return {prompt:`조건을 만족하는 가장 큰 수를 구하여라.<br>• 1부터 9까지 숫자를 두 번까지 사용하여 만든 14자리 자연수이다.<br>• 천만 자리 숫자는 ${tenMillion}, 만 자리 숫자는 ${tenThousand}이다.<br>• 십억 자리 숫자는 백의 자리 숫자의 ${factor}배이다.`,answer:comma(best),solution:`십억 자리는 다섯째 자리, 백의 자리는 열두째 자리입니다. 십억 자리 숫자를 백의 자리 숫자의 ${factor}배로 놓고, 천만 자리와 만 자리 조건 및 숫자별 최대 두 번 사용 조건을 지킵니다. 가능한 수 중 가장 큰 수는 ${comma(best)}입니다.`};};
  const q85Problem = ({digits,low,high}) => {const valid=[];for(let x=0;x<=9;x++){if(digits.includes(x))continue;const all=[...digits,x],max=Number([...all].sort((a,b)=>b-a).join("")),minDigits=[...all].sort((a,b)=>a-b),i=minDigits.findIndex(d=>d!==0);[minDigits[0],minDigits[i]]=[minDigits[i],minDigits[0]];const min=Number(minDigits.join(""));if(max+min>low&&max+min<high)valid.push(x);}const answer=valid.reduce((a,b)=>a+b,0);return {prompt:`서로 다른 카드 ${digits.join(", ")}, □를 한 번씩 사용해 여섯 자리 자연수를 만든다. 만들 수 있는 가장 큰 수와 가장 작은 수의 합이 ${comma(low)}보다 크고 ${comma(high)}보다 작을 때, □에 들어갈 수 있는 모든 숫자의 합을 구하여라.`,answer:comma(answer),solution:`□에 0부터 9까지 넣되 이미 있는 숫자 ${digits.join(", ")}는 제외합니다. 각 경우 가장 큰 수와 가장 작은 수를 만들어 합을 비교하면 조건을 만족하는 숫자는 ${valid.join(", ")}입니다. 합은 ${valid.join("+")}=${answer}입니다. 답지에는 이 원문 대신 교체 문항이 실려 있어 원문 조건으로 계산했습니다.`};};
  const extremaDigits = (digits,uses,length) => {const build=largest=>rankedCardNumber({length,digits,maxUses:uses,rank:1,largest});return [build(true),build(false)];};
  const q86Problem = ({digits,hidden,target}) => {const actual=extremaDigits([...digits,hidden],2,8);target=target??(BigInt(actual[0])-BigInt(actual[1]));let answer=null;for(let x=0;x<=9;x++){if(digits.includes(x))continue;const [hi,lo]=extremaDigits([...digits,x],2,8);if(BigInt(hi)-BigInt(lo)===BigInt(target)){answer=x;break;}}const [hi,lo]=extremaDigits([...digits,hidden],2,8);return {prompt:`네 장의 카드 ${digits.join(", ")}, □를 두 번씩 사용하여 여덟 자리 자연수를 만들었다. 가장 큰 수와 가장 작은 수의 차가 ${comma(target)}일 때 □에 알맞은 숫자를 구하여라.`,answer:String(answer),solution:`□에 가능한 숫자를 넣어 카드 숫자를 두 번씩 사용한 가장 큰 수와 가장 작은 수를 비교합니다. 정답 후보 ${answer}일 때 두 수는 ${comma(hi)}와 ${comma(lo)}이고 차는 ${comma(BigInt(hi)-BigInt(lo))}이므로 조건을 만족합니다.`};};
  const q87Problem = ({hidden,target}) => {const actual=extremaDigits([0,6,hidden],3,8);target=target??(BigInt(actual[0])-BigInt(actual[1]));let answer=null,hi="",lo="";for(let x=1;x<=9;x++){if(x===6)continue;const pair=extremaDigits([0,6,x],3,8);if(BigInt(pair[0])-BigInt(pair[1])===BigInt(target)){answer=x;[hi,lo]=pair;break;}}return {prompt:`서로 다른 세 수 카드 0, 6, □을 각각 최대 세 번까지 사용하여 여덟 자리 자연수를 만들었다. 가장 큰 수와 가장 작은 수의 차가 ${comma(target)}일 때 □의 숫자를 구하여라.`,answer:String(answer),solution:`□에 가능한 숫자를 넣어 각 카드를 최대 세 번 쓰는 가장 큰 수와 가장 작은 수를 만듭니다. □=${answer}일 때 두 수는 ${comma(hi)}, ${comma(lo)}이고 차가 ${comma(target)}이므로 조건에 맞습니다.`};};
  const q88Problem = ({hidden,target}) => {const actual=extremaDigits([0,7,hidden],3,8);target=target??(BigInt(actual[0])-BigInt(actual[1]));let answer=null,hi="",lo="";for(let x=1;x<=9;x++){if(x===7)continue;const pair=extremaDigits([0,7,x],3,8);if(BigInt(pair[0])-BigInt(pair[1])===BigInt(target)){answer=x;[hi,lo]=pair;break;}}const sum=BigInt(hi)+BigInt(lo);return {prompt:`수 카드 0, 7, □가 있고 □에는 숫자가 적혀 있다. 각 카드를 세 번까지 사용하여 여덟 자리 자연수를 만들 때 가장 큰 수와 가장 작은 수의 차가 ${comma(target)}라면, 두 수의 합은 얼마인가?`,answer:comma(sum),solution:`차 조건을 만족하는 숨은 숫자는 ${answer}입니다. 이때 가장 큰 수는 ${comma(hi)}, 가장 작은 수는 ${comma(lo)}이므로 합은 ${comma(hi)}+${comma(lo)}=${comma(sum)}입니다.`};};
  const data = [
    { n: 1, name: "숫자가 나타내는 값", key: "source41LargeNumberOne", variants: [
      [{ a: 607536, da: 7, pa: 7000 }, { a: 57409428, da: 7, pa: 7000000 }],
      [{ a: 3087416, da: 7, pa: 7000 }, { a: 708245193, da: 7, pa: 700000000 }],
      [{ a: 57302014, da: 7, pa: 7000000 }, { a: 4172506809, da: 7, pa: 70000000 }],
      [{ a: 9070001, da: 7, pa: 70000 }, { a: 23750914, da: 7, pa: 700000 }]
    ], make: values => ({ prompt: `다음에서 숫자 7이 나타내는 값을 각각 써라.<br>(1) ${values[0].a}<br>(2) ${values[1].a}`, answer: `${values[0].pa}, ${values[1].pa}`, solution: `(1) ${values[0].a}에서 7은 ${values[0].pa}의 자리이므로 ${comma(values[0].pa)}을 나타냅니다.<br>(2) ${values[1].a}에서 7은 ${comma(values[1].pa)}의 자리이므로 ${comma(values[1].pa)}을 나타냅니다.` }) },
    { n: 2, name: "말로 나타낸 큰 수를 수로 쓰기", key: "source41LargeNumberOne", variants: [
      [{ text: "삼백오조 육십만 칠천팔", value: "305000000607008" }, { text: "칠십조 십이억 육천이만 구천칠백이", value: "70001260029702" }],
      [{ text: "이백사조 삼억 오만 육십칠", value: "204000300050067" }, { text: "십오조 사천이십억 삼만 오천육백칠", value: "15402000035607" }],
      [{ text: "삼천오백조 칠백만 구천", value: "3500000007009000" }, { text: "구십이조 팔천억 사천오만", value: "92800040050000" }],
      [{ text: "육백이조 삼천만 사천오십", value: "602000030004050" }, { text: "사십조 오천삼백억 칠십만 육천", value: "40530000706000" }]
    ], make: values => ({ prompt: `다음을 수로 나타내어라.<br>(1) ${values[0].text}<br>(2) ${values[1].text}`, answer: `${values[0].value}, ${values[1].value}`, solution: "말한 대로 조·억·만·일 네 자리 묶음에 나누어 쓰고, 말하지 않은 자리에는 0을 씁니다.<br>" + values.map((v, i) => { const s = v.value.padStart(16, "0"), jo = Number(s.slice(0, 4)); return `(${i + 1}) ${v.text} → 조 ${jo} | 억 ${s.slice(4, 8)} | 만 ${s.slice(8, 12)} | 일 ${s.slice(12)}<br>(${i + 1})의 묶음을 차례로 붙여 쓰면 ${v.value}입니다.`; }).join("<br>") }) },
    { n: 3, name: "큰 수에 쓰인 숫자 0의 개수", key: "silryeok41U1E1Mission2", variants: [
      { aText: "삼억 오천육백만", aValue: 356000000, bText: "백억이 37개, 억이 55개, 십만이 52개인 수", bValue: 375505200000 },
      { aText: "이십억 사천만", aValue: 2040000000, bText: "백억이 12개, 억이 7개, 십만이 3개인 수", bValue: 120700300000 },
      { aText: "삼억 오천만", aValue: 350000000, bText: "백억이 5개, 억이 27개, 만이 8개인 수", bValue: 52700080000 },
      { aText: "팔억 사백만", aValue: 804000000, bText: "백억이 13개, 억이 42개, 십만이 7개인 수", bValue: 134200700000 }
    ], make: zerosProblem },
    { n: 4, name: "곱하기 규칙을 따라 수 이어 쓰기", key: "source41LargeNumberOne", variants: [270, 35, 407, 5200], make: start => {
      const n = BigInt(start), values = [n*100n,n*10000n,n*1000n,n*100000n,n*10000n,n*10000000n];
      return { prompt: `화살표의 규칙에 따라 □ 안에 알맞은 수를 써넣어라.<br>→ 100배　↓ 10배　← 1000배<br>${flowFigure(start,false)}`, answer: [values[0],values[1],values[2],values[4],values[5]].join(", "), solution: `화살표마다 오른쪽은 100배, 아래쪽은 10배, 왼쪽은 1000배 합니다.<br>${start}→${values[0]}→${values[1]}이고, ${values[0]}×10=${values[2]}, ${values[1]}×10=${values[3]} (그림에 제시됨), ${values[2]}×10=${values[4]}, ${values[4]}×1000=${values[5]}입니다.<br>${flowFigure(start,true)}` };
    } },
    { n: 5, name: "백만의 자리 숫자 순서", key: "source41LargeNumberOne", variants: [
      [{ s:"①",v:7000065 },{ s:"②",v:86300000 },{ s:"③",v:58290052 }],
      [{ s:"①",v:86712345 },{ s:"②",v:44720009 },{ s:"③",v:97304500 }],
      [{ s:"①",v:98000002 },{ s:"②",v:17500000 },{ s:"③",v:46900000 }],
      [{ s:"①",v:71234567 },{ s:"②",v:29876500 },{ s:"③",v:48305900 }]
    ], make: values => {
      const order = [...values].sort((a,b) => digitAt(BigInt(b.v),1000000n)-digitAt(BigInt(a.v),1000000n)).map(item=>item.s);
      const answer = order.join(", ");
      return { prompt: `백만의 자리 숫자가 큰 순서대로 기호를 써라.<br>${values.map(item=>`${item.s} ${comma(item.v)}`).join("<br>")}`, answer, solution: `각 수의 백만의 자리 숫자를 비교합니다.<br>${values.map(item=>`${item.s} ${comma(item.v)}: ${digitAt(BigInt(item.v),1000000n)}`).join("<br>")}<br>따라서 큰 순서대로 ${answer}입니다.` };
    } },
    { n: 6, name: "큰 수의 배수 비교", key: "source41LargeNumberOne", variants: [
      { large:5000, divisor:100, small:100, unit:"억" }, { large:2400, divisor:100, small:80, unit:"억" },
      { large:3600, divisor:100, small:120, unit:"억" }, { large:4200, divisor:100, small:70, unit:"억" }
    ], make: item => {
      const result = item.large*10000/(item.divisor*item.small);
      return { prompt: `${item.large}${item.unit}의 1/${item.divisor}배인 수는 ${item.small}만의 몇 배인 수인가?`, answer: `${result}배`, solution: `${item.large}${item.unit}의 1/${item.divisor}은 ${item.large/item.divisor}${item.unit}입니다.<br>${item.large/item.divisor}${item.unit}÷${item.small}만=${result}이므로 ${result}배입니다.` };
    } },
    { n: 7, name: "곱하거나 나눈 수의 백억 자리 숫자", key: "source41LargeNumberOne", variants: [
      { a:2356900412590, b:98521202002000 }, { a:3456701208943, b:76543210012000 },
      { a:8012364700195, b:12345678900000 }, { a:4567890123456, b:98765432100000 }
    ], make: q7Problem },
    { n: 8, name: "자릿값 분해식의 빈칸", key: "source41LargeNumberOne", variants: [
      { total:15217032545, billions:12, hundredMillions:32, tenThousands:452, hundreds:125, ones:45 },
      { total:84507193205, billions:70, hundredMillions:145, tenThousands:119, hundreds:32, ones:5 },
      { total:9130504607, billions:7, hundredMillions:13, tenThousands:0, hundreds:46, ones:7 },
      { total:92060884316, billions:90, hundredMillions:20, tenThousands:8, hundreds:43, ones:16 }
    ], make: q8Problem },
    { n: 9, name: "큰 수를 나타낼 때 숫자 9의 개수", key: "source41LargeNumberOne", variants: [
      { base:100000000000000, baseLabel:"100조", subtract:1111 },
      { base:200000000000000, baseLabel:"200조", subtract:2222 },
      { base:500000000000000, baseLabel:"500조", subtract:3333 },
      { base:900000000000000, baseLabel:"900조", subtract:4444 }
    ], make: q9Problem },
    { n: 10, name: "큰 거리를 1m 자의 개수로 나타내기", key: "source41LargeNumberOne", variants: [
      { distanceText:"28억 7000만 km", distanceKm:2870000000 },
      { distanceText:"14억 2000만 km", distanceKm:1420000000 },
      { distanceText:"35억 6000만 km", distanceKm:3560000000 },
      { distanceText:"95억 4000만 km", distanceKm:9540000000 }
    ], make: q10Problem },
    { n: 11, name: "두 마을 성금으로 지원할 가족 수", key: "source41LargeNumberOne", variants: [
      { villageA:"가 마을", amountA:2760000000, villageB:"나 마을", amountB:5300000000 },
      { villageA:"다 마을", amountA:1840000000, villageB:"라 마을", amountB:3160000000 },
      { villageA:"마 마을", amountA:4230000000, villageB:"바 마을", amountB:1770000000 },
      { villageA:"사 마을", amountA:2500000000, villageB:"아 마을", amountB:3750000000 }
    ], make: q11Problem },
    { n: 12, name: "두 종류 수표 금액의 합", key: "source41LargeNumberOne", variants: [
      { millionBundles:4, millionLeft:6, hundredThousandBundles:23, hundredThousandLeft:7 },
      { millionBundles:3, millionLeft:8, hundredThousandBundles:12, hundredThousandLeft:4 },
      { millionBundles:7, millionLeft:2, hundredThousandBundles:9, hundredThousandLeft:9 },
      { millionBundles:5, millionLeft:0, hundredThousandBundles:31, hundredThousandLeft:2 }
    ], make: q12Problem },
    { n: 13, name: "큰 수의 크기 비교", key: "source41LargeNumberOne", variants: [
      [
        [{ label:"28,610,000", value:"28610000" }, { label:"9,738,400", value:"9738400" }],
        [{ label:"1,567,239,087", value:"1567239087" }, { label:"십오억 육천팔만", value:"1566080000" }],
        [{ label:"726조 149억", value:"726014900000000" }, { label:"726조 490억", value:"726049000000000" }],
        [{ label:"46904□32504", value:"46904032504", symbolic:true, leading:"46904" }, { label:"46□026□8023", value:"46026008023", leading:"46□02" }]
      ],
      [
        [{ label:"54,321,000", value:"54321000" }, { label:"54,320,999", value:"54320999" }],
        [{ label:"2,104,030,500", value:"2104030500" }, { label:"이십일억 사백만", value:"2104000000" }],
        [{ label:"318조 72억", value:"318007200000000" }, { label:"318조 720억", value:"318072000000000" }],
        [{ label:"58231□45012", value:"58231045012" }, { label:"58□104□9012", value:"58010409012" }]
      ],
      [
        [{ label:"81,005,400", value:"81005400" }, { label:"81,054,000", value:"81054000" }],
        [{ label:"3,009,450,120", value:"3009450120" }, { label:"삼십억 구백만", value:"3009000000" }],
        [{ label:"905조 8억", value:"905000800000000" }, { label:"905조 80억", value:"905008000000000" }],
        [{ label:"71308□20645", value:"71308020645" }, { label:"71□042□0645", value:"7104200645" }]
      ],
      [
        [{ label:"99,001,234", value:"99001234" }, { label:"99,010,234", value:"99010234" }],
        [{ label:"4,567,890,123", value:"4567890123" }, { label:"사십오억 육천만", value:"4560000000" }],
        [{ label:"642조 305억", value:"642030500000000" }, { label:"642조 350억", value:"642035000000000" }],
        [{ label:"82415□70031", value:"82415070031" }, { label:"82□051□0031", value:"8205100031" }]
      ]
    ], make: q13Problem },
    { n: 14, name: "큰 수의 크기 비교에서 빈칸 숫자 찾기", key: "source41LargeNumberOne", variants: [
      { left:"739165840", prefix:"73916", suffix:"910" },
      { left:"482731650", prefix:"48272", suffix:"400" },
      { left:"915204780", prefix:"91520", suffix:"900" },
      { left:"638417520", prefix:"63841", suffix:"800" }
    ], make: q14Problem },
    { n: 15, name: "조건에 맞는 자연수 찾기", key: "source41LargeNumberOne", variants: [
      { lower:"10399990", upper:"10400000", unitsMinimum:8 },
      { lower:"20567990", upper:"20568000", unitsMinimum:6 },
      { lower:"31742980", upper:"31743000", unitsMinimum:7 },
      { lower:"42815990", upper:"42816000", unitsMinimum:5 }
    ], make: q15Problem },
    { n: 16, name: "큰 수부터 차례로 나열하기", key: "source41LargeNumberOne", variants: [
      { values:[{ symbol:"①", label:"56조 890억", value:"56089000000000" }, { symbol:"②", label:"5689046801372", value:"5689046801372" }, { symbol:"③", label:"56억 8900만의 10000배", value:"56890000000000" }] },
      { values:[{ symbol:"①", label:"42조 760억", value:"42076000000000" }, { symbol:"②", label:"4276078009123", value:"4276078009123" }, { symbol:"③", label:"42억 7600만의 10000배", value:"42760000000000" }] },
      { values:[{ symbol:"①", label:"73조 540억", value:"73054000000000" }, { symbol:"②", label:"7354059008123", value:"7354059008123" }, { symbol:"③", label:"73억 5400만의 10000배", value:"73540000000000" }] },
      { values:[{ symbol:"①", label:"91조 280억", value:"91028000000000" }, { symbol:"②", label:"9128037006123", value:"9128037006123" }, { symbol:"③", label:"91억 2800만의 10000배", value:"91280000000000" }] }
    ], make: q16Problem },
    { n:17, name:"큰 수의 크기 순서", key:"source41LargeNumberOne", variants:[
      {values:[{symbol:"①",label:"700만보다 20만 작은 수",value:"6800000"},{symbol:"②",label:"64만을 10배한 수",value:"6400000"},{symbol:"③",label:"육백오십만보다 사십만 큰 수",value:"6900000"},{symbol:"④",label:"만이 642개, 일이 92개인 수",value:"6420092"}]},
      {values:[{symbol:"①",label:"820만보다 30만 작은 수",value:"7900000"},{symbol:"②",label:"75만을 10배한 수",value:"7500000"},{symbol:"③",label:"칠백육십만보다 오십만 큰 수",value:"8100000"},{symbol:"④",label:"만이 768개, 일이 45개인 수",value:"7680045"}]},
      {values:[{symbol:"①",label:"630만보다 40만 작은 수",value:"5900000"},{symbol:"②",label:"58만을 10배한 수",value:"5800000"},{symbol:"③",label:"육백만보다 삼십만 큰 수",value:"6300000"},{symbol:"④",label:"만이 612개, 일이 83개인 수",value:"6120083"}]},
      {values:[{symbol:"①",label:"910만보다 20만 작은 수",value:"8900000"},{symbol:"②",label:"88만을 10배한 수",value:"8800000"},{symbol:"③",label:"구백만보다 사십만 큰 수",value:"9400000"},{symbol:"④",label:"만이 905개, 일이 61개인 수",value:"9050061"}]}
    ],make:q17Problem},
    { n:18, name:"공통으로 들어갈 수 있는 숫자의 합", key:"source41LargeNumberOne", variants:[
      {conditions:[{left:"432076531",relation:">",pattern:"4320□3531"},{left:"62107090",relation:"<",pattern:"62□05786"}]},
      {conditions:[{left:"618054320",relation:">",pattern:"6180□4320"},{left:"73080650",relation:"<",pattern:"73□06850"}]},
      {conditions:[{left:"527093640",relation:">",pattern:"5270□3640"},{left:"84090670",relation:"<",pattern:"84□09670"}]},
      {conditions:[{left:"764082510",relation:">",pattern:"7640□2510"},{left:"95070480",relation:"<",pattern:"95□07480"}]}
    ],make:q18Problem},
    { n:19, name:"빈칸에 같은 숫자를 넣어 큰 수부터 배열하기", key:"source41LargeNumberOne", variants:[
      {patterns:["5901□996□□2","598□63□0□□","59□38□1007□","5□010□□0000"]},
      {patterns:["5901□348□□6","598□42□0□□","59□64□2005□","5□010□□0000"]},
      {patterns:["5901□527□□8","598□71□0□□","59□75□3002□","5□010□□0000"]},
      {patterns:["5901□683□□4","598□28□0□□","59□91□4006□","5□010□□0000"]}
    ],make:q19Problem},
    { n:20, name:"숫자 카드를 골라 가장 큰 수 만들기", key:"source41LargeNumberOne", variants:[
      {students:[{name:"지안",pattern:"5□6□79□"},{name:"세연",pattern:"5□49□26"},{name:"민규",pattern:"57□□1□4"},{name:"승우",pattern:"5□□7429"}]},
      {students:[{name:"지안",pattern:"6□7□83□"},{name:"세연",pattern:"6□58□37"},{name:"민규",pattern:"68□□2□5"},{name:"승우",pattern:"6□□8531"}]},
      {students:[{name:"지안",pattern:"4□5□68□"},{name:"세연",pattern:"4□36□58"},{name:"민규",pattern:"46□□1□3"},{name:"승우",pattern:"4□□6358"}]},
      {students:[{name:"지안",pattern:"7□8□92□"},{name:"세연",pattern:"7□69□28"},{name:"민규",pattern:"78□□3□1"},{name:"승우",pattern:"7□□9264"}]}
    ],make:q20Problem},
    { n:21, name:"부등식을 만족하는 숫자 조합 수", key:"source41LargeNumberOne", variants:[
      {leftPattern:"742□2516",middle:"74232516",rightPattern:"742□2516"},
      {leftPattern:"583□4172",middle:"58364172",rightPattern:"583□4172"},
      {leftPattern:"916□3048",middle:"91653048",rightPattern:"916□3048"},
      {leftPattern:"267□8195",middle:"26738195",rightPattern:"267□8195"}
    ],make:q21Problem},
    { n:22, name:"부등식을 만족하는 빈칸 숫자 수", key:"source41LargeNumberOne", variants:[
      {left:"4756918327",pattern:"475□918○09"},
      {left:"6837425916",pattern:"683□425○16"},
      {left:"2948157362",pattern:"294□815○62"},
      {left:"8172635409",pattern:"817□263○09"}
    ],make:q22Problem},
    { n:23, name:"부등식을 만족하는 숫자 조합 수", key:"source41LargeNumberOne", variants:[
      {leftPattern:"5○7890127306",rightPattern:"57789012□306"},
      {leftPattern:"6○2480136407",rightPattern:"66248013□407"},
      {leftPattern:"4○9130275806",rightPattern:"47913027□806"},
      {leftPattern:"8○3710462905",rightPattern:"8371046□2905"}
    ],make:q23Problem},
    { n:24, name:"목성에서 가장 가까운 행성과 가장 먼 행성", key:"source41LargeNumberOne", variants:[
      {reference:"목성",planets:[{name:"지구",km:"149600000"},{name:"목성",km:"778340000"},{name:"해왕성",km:"4498400000"},{name:"화성",km:"227940000"},{name:"수성",km:"57910000"},{name:"토성",km:"1426670000"},{name:"천왕성",km:"2870660000"},{name:"금성",km:"108210000"}]},
      {reference:"토성",planets:[{name:"지구",km:"149600000"},{name:"목성",km:"778340000"},{name:"해왕성",km:"4498400000"},{name:"화성",km:"227940000"},{name:"수성",km:"57910000"},{name:"토성",km:"1426670000"},{name:"천왕성",km:"2870660000"},{name:"금성",km:"108210000"}]},
      {reference:"지구",planets:[{name:"지구",km:"149600000"},{name:"목성",km:"778340000"},{name:"해왕성",km:"4498400000"},{name:"화성",km:"227940000"},{name:"수성",km:"57910000"},{name:"토성",km:"1426670000"},{name:"천왕성",km:"2870660000"},{name:"금성",km:"108210000"}]},
      {reference:"화성",planets:[{name:"지구",km:"149600000"},{name:"목성",km:"778340000"},{name:"해왕성",km:"4498400000"},{name:"화성",km:"227940000"},{name:"수성",km:"57910000"},{name:"토성",km:"1426670000"},{name:"천왕성",km:"2870660000"},{name:"금성",km:"108210000"}]}
    ],make:q24Problem},
    {n:25,name:"수직선에서 나타내는 수",key:"source41LargeNumberOne",variants:[
      {start:600,increment:50,point:9},{start:400,increment:50,point:9},{start:250,increment:50,point:9},{start:120,increment:50,point:9}
    ],make:q25Problem},
    {n:26,name:"수직선의 두 수의 합",key:"source41LargeNumberOne",variants:[
      {base:105,increment:4,pointA:4,pointB:12},{base:198,increment:3,pointA:4,pointB:12},{base:320,increment:6,pointA:4,pointB:12},{base:75,increment:5,pointA:4,pointB:12}
    ],make:q26Problem},
    {n:27,name:"수직선의 자리 값의 배수",key:"source41LargeNumberOne",variants:[
      {step:60000000},{step:70000000},{step:75000000},{step:125000000}
    ],make:q27Problem},
    {n:28,name:"뛰어 센 큰 수 구하기",key:"source41LargeNumberOne",variants:[
      {start:9600000,increment:300000,count:5},{start:4800000,increment:250000,count:4},{start:12500000,increment:400000,count:3},{start:7300000,increment:350000,count:6}
    ],make:q28Problem},
    {n:29,name:"시간에 따라 늘어나는 수",key:"source41LargeNumberOne",variants:[
      {start:250000000,increment:250000000,hours:8},{start:120000000,increment:180000000,hours:6},{start:430000000,increment:120000000,hours:5},{start:750000000,increment:250000000,hours:4}
    ],make:q29Problem},
    {n:30,name:"해마다 증가하는 매출액",key:"source41LargeNumberOne",variants:[
      {start:967300000,annual:3000,years:5,year:2019},{start:1245000000,annual:4200,years:4,year:2024},{start:2390000000,annual:1800,years:6,year:2027},{start:745000000,annual:2500,years:3,year:2022}
    ],make:q30Problem},
    {n:31,name:"뛰어 센 수의 크기 순서",key:"source41LargeNumberOne",variants:[
      {items:[{symbol:"①",text:"120억에서 50억씩 10번 뛰어 센 수",value:620},{symbol:"②",text:"800억에서 70억씩 거꾸로 3번 뛰어 센 수",value:590},{symbol:"③",text:"550억에서 10억씩 8번 뛰어 센 수",value:630},{symbol:"④",text:"700억에서 30억씩 거꾸로 4번 뛰어 센 수",value:580}]},
      {items:[{symbol:"①",text:"200억에서 40억씩 8번 뛰어 센 수",value:520},{symbol:"②",text:"900억에서 60억씩 거꾸로 4번",value:660},{symbol:"③",text:"300억에서 20억씩 7번",value:440},{symbol:"④",text:"750억에서 25억씩 거꾸로 5번",value:625}]},
      {items:[{symbol:"①",text:"180억에서 35억씩 6번",value:390},{symbol:"②",text:"800억에서 50억씩 거꾸로 5번",value:550},{symbol:"③",text:"420억에서 30억씩 4번",value:540},{symbol:"④",text:"650억에서 20억씩 거꾸로 3번",value:590}]},
      {items:[{symbol:"①",text:"250억에서 45억씩 5번",value:475},{symbol:"②",text:"950억에서 80억씩 거꾸로 4번",value:630},{symbol:"③",text:"300억에서 25억씩 9번",value:525},{symbol:"④",text:"720억에서 30억씩 거꾸로 7번",value:510}]}
    ],make:q31Problem},
    {n:32,name:"여러 방법으로 뛰어 센 수 비교",key:"source41LargeNumberOne",variants:[
      {items:[{symbol:"①",text:"45427에서 1억씩 4번",value:"400045427"},{symbol:"②",text:"40만에서 40000씩 1000번",value:"40400000"},{symbol:"③",text:"4억에서 100씩 100번",value:"400010000"}]},
      {items:[{symbol:"①",text:"32816에서 1억씩 3번",value:"300032816"},{symbol:"②",text:"50만에서 50000씩 800번",value:"40500000"},{symbol:"③",text:"3억에서 200씩 200번",value:"300040000"}]},
      {items:[{symbol:"①",text:"71205에서 1억씩 5번",value:"500071205"},{symbol:"②",text:"30만에서 30000씩 900번",value:"27300000"},{symbol:"③",text:"5억에서 500씩 100번",value:"500050000"}]},
      {items:[{symbol:"①",text:"28640에서 1억씩 2번",value:"200028640"},{symbol:"②",text:"75만에서 25000씩 600번",value:"15750000"},{symbol:"③",text:"2억에서 1000씩 80번",value:"200080000"}]}
    ],make:q32Problem},
    {n:33,name:"거꾸로 뛰어 세어 처음 수 구하기",key:"source41LargeNumberOne",variants:[
      {end:52000,increment:1300,count:10},{end:70000,increment:2500,count:10},{end:61000,increment:1800,count:10},{end:84500,increment:3200,count:10}
    ],make:q33Problem},
    {n:34,name:"뛰어 센 횟수 구하기",key:"source41LargeNumberOne",variants:[
      {start:80,increment:8,end:200},{start:120,increment:12,end:300},{start:65,increment:15,end:290},{start:145,increment:5,end:270}
    ],make:q34Problem},
    {n:35,name:"커지거나 작아진 수에서 시작 수 찾기",key:"source41LargeNumberOne",variants:[
      {end:3600,increment:200,count:3},{end:5400,increment:300,count:4},{end:2800,increment:150,count:5},{end:7200,increment:400,count:2}
    ],make:q35Problem},
    {n:36,name:"뛰어 센 규칙으로 다음 수 구하기",key:"source41LargeNumberOne",variants:[
      {start:51479,end:120479,count:3},{start:23000,end:56000,count:2},{start:67250,end:124250,count:4},{start:80500,end:170500,count:5}
    ],make:q36Problem},
    {n:37,name:"처음으로 기준을 넘는 번째 수",key:"source41LargeNumberOne",variants:[
      {start:96752,increment:100,limit:100000},{start:58436,increment:150,limit:60000},{start:79950,increment:125,limit:81000},{start:43587,increment:200,limit:50000}
    ],make:q37Problem},
    {n:38,name:"목표 수에 가장 가까운 뛰어 센 수",key:"source41LargeNumberOne",variants:[
      {start:68000,increment:300,target:70000},{start:42500,increment:250,target:44900},{start:85000,increment:400,target:88100},{start:120000,increment:500,target:122900}
    ],make:q38Problem},
    {n:39,name:"두 번 뛰어 센 규칙으로 먼 수 구하기",key:"source41LargeNumberOne",variants:[
      {first:26430,afterTwo:28830,nextStart:57545,count:25},{first:18000,afterTwo:20400,nextStart:42000,count:20},{first:73500,afterTwo:76500,nextStart:120000,count:18},{first:82000,afterTwo:86000,nextStart:200000,count:15}
    ],make:q39Problem},
    {n:40,name:"규칙에 따라 먼 번째 수 구하기",key:"source41LargeNumberOne",variants:[
      {first:2739,increment:1298,index:1000},{first:1527,increment:864,index:1000},{first:4086,increment:735,index:1000},{first:6204,increment:1210,index:1000}
    ],make:q40Problem},
    {n:41,name:"태양계 행성 거리 표 활용",key:"source41LargeNumberOne",variants:[1,2,3,4].map(multiplier=>({multiplier,planets:[{name:"지구",km:149600000},{name:"목성",km:778000000},{name:"천왕성",km:2870000000},{name:"토성",km:1430000000},{name:"해왕성",km:4500000000},{name:"화성",km:228000000},{name:"금성",km:108000000},{name:"수성",km:58060000}]})),make:q41Problem},
    {n:42,name:"귤을 모두 담는 상자 수",key:"source41LargeNumberOne",variants:[{oranges:75600,large:1000,small:100},{oranges:68400,large:1000,small:100},{oranges:92350,large:1000,small:100},{oranges:48720,large:1000,small:100}],make:q42Problem},
    {n:43,name:"빛이 한 시간 동안 나아가는 거리",key:"source41LargeNumberOne",variants:[{kmPerSecond:300000,hours:1},{kmPerSecond:280000,hours:1},{kmPerSecond:250000,hours:1},{kmPerSecond:320000,hours:1}],make:q43Problem},
    {n:44,name:"큰 수표와 작은 수표로 예금 찾기",key:"source41LargeNumberOne",variants:[{amount:76900000},{amount:82400000},{amount:53800000},{amount:91700000}],make:q44Problem},
    {n:45,name:"수표 장수 조건에 맞게 바꾸기",key:"source41LargeNumberOne",variants:[{amount:28600000},{amount:28700000},{amount:28800000},{amount:28900000}],make:q45Problem},
    {n:46,name:"지폐를 쌓은 높이",key:"source41LargeNumberOne",variants:[{amount:7300000000},{amount:4800000000},{amount:9100000000},{amount:2600000000}],make:q46Problem},
    {n:47,name:"복권 상금을 묶는 띠 길이",key:"source41LargeNumberOne",variants:[{prize:7000000000},{prize:5400000000},{prize:8250000000},{prize:3600000000}],make:q47Problem},
    {n:48,name:"목표 이익을 넘는 데 걸리는 기간",key:"source41LargeNumberOne",variants:[{price:25000,monthlySales:20000000,target:20000000000000},{price:18000,monthlySales:25000000,target:18000000000000},{price:32000,monthlySales:15000000,target:24000000000000},{price:42000,monthlySales:12000000,target:30000000000000}],make:q48Problem},
    {n:49,name:"어린이 입장객 수",key:"source41LargeNumberOne",variants:[{adultPrice:39000,childPrice:32000,adults:10000,totalRevenue:3590000000},{adultPrice:42000,childPrice:35000,adults:8000,totalRevenue:3500000000},{adultPrice:36000,childPrice:30000,adults:12000,totalRevenue:4800000000},{adultPrice:45000,childPrice:36000,adults:9000,totalRevenue:4500000000}],make:q49Problem},
    {n:50,name:"뇌세포가 모두 사라지는 데 걸리는 해",key:"source41LargeNumberOne",variants:[{cells:14000000000,dailyLoss:100000,daysPerYear:350},{cells:12000000000,dailyLoss:100000,daysPerYear:300},{cells:18000000000,dailyLoss:150000,daysPerYear:300},{cells:21000000000,dailyLoss:150000,daysPerYear:350}],make:q50Problem},
    {n:51,name:"일정하게 만드는 리본의 길이",key:"source41LargeNumberOne",variants:[{yesterdayMeters:365792040000,todayKm:365794040,futureHours:5},{yesterdayMeters:248600000000,todayKm:248602000,futureHours:4},{yesterdayMeters:480120000000,todayKm:480124000,futureHours:6},{yesterdayMeters:125500000000,todayKm:125503000,futureHours:3}],make:q51Problem},
    {n:52,name:"100장씩 묶은 색종이 묶음 수",key:"source41LargeNumberOne",variants:[{total:66827,bundles10000:3,bundles1000:28,bundles10:120,loose:27},{total:75446,bundles10000:4,bundles1000:32,bundles10:143,loose:16},{total:52729,bundles10000:2,bundles1000:23,bundles10:171,loose:19},{total:93472,bundles10000:5,bundles1000:41,bundles10:125,loose:22}],make:q52Problem},
    {n:53,name:"색연필을 사기 위해 더 모을 돈",key:"source41LargeNumberOne",variants:[{thousands:15,fiveHundreds:17,hundreds:187,price:55000},{thousands:12,fiveHundreds:21,hundreds:145,price:48000},{thousands:22,fiveHundreds:14,hundreds:96,price:65000},{thousands:8,fiveHundreds:31,hundreds:125,price:42000}],make:q53Problem},
    {n:54,name:"여러 둘레를 돈 거리의 합",key:"source41LargeNumberOne",variants:[{earth:46250,moon:19200,sun:4366800,earthLaps:100,moonLaps:1000,sunLaps:10},{earth:40000,moon:18000,sun:4200000,earthLaps:80,moonLaps:800,sunLaps:8},{earth:50000,moon:20000,sun:4500000,earthLaps:120,moonLaps:900,sunLaps:12},{earth:42000,moon:16000,sun:4100000,earthLaps:90,moonLaps:700,sunLaps:9}],make:q54Problem},
    {n:55,name:"매출액을 최소 개수의 돈으로 바꾸기",key:"source41LargeNumberOne",variants:[{counts:[{denomination:50000,count:70},{denomination:5000,count:380},{denomination:500,count:800},{denomination:10000,count:529},{denomination:1000,count:6473},{denomination:100,count:54860}]},{counts:[{denomination:50000,count:60},{denomination:5000,count:420},{denomination:500,count:600},{denomination:10000,count:430},{denomination:1000,count:5800},{denomination:100,count:42600}]},{counts:[{denomination:50000,count:85},{denomination:5000,count:250},{denomination:500,count:450},{denomination:10000,count:610},{denomination:1000,count:7200},{denomination:100,count:31800}]},{counts:[{denomination:50000,count:48},{denomination:5000,count:510},{denomination:500,count:320},{denomination:10000,count:755},{denomination:1000,count:4900},{denomination:100,count:65100}]}],make:q55Problem},
    {n:56,name:"세 회사의 예금액 계산",key:"source41LargeNumberOne",variants:[{a10m:6,a1m:24,a100k:38,bMinus1m:2,bMinus100k:4,cPlus1m:5,cPlus100k:16},{a10m:4,a1m:18,a100k:25,bMinus1m:1,bMinus100k:8,cPlus1m:3,cPlus100k:12},{a10m:8,a1m:30,a100k:42,bMinus1m:4,bMinus100k:6,cPlus1m:6,cPlus100k:18},{a10m:5,a1m:16,a100k:50,bMinus1m:3,bMinus100k:10,cPlus1m:4,cPlus100k:20}],make:q56Problem},
    {n:57,name:"자리 조건을 만족하는 가장 큰 11자리 수",key:"source41LargeNumberOne",variants:[{length:11,digitA:4,countA:3,digitB:3,countB:2,fixed:{3:5,6:7,7:8}},{length:11,digitA:4,countA:3,digitB:3,countB:2,fixed:{3:4,6:6,7:9}},{length:11,digitA:4,countA:3,digitB:3,countB:2,fixed:{3:6,6:5,7:7}},{length:11,digitA:4,countA:3,digitB:3,countB:2,fixed:{3:3,6:8,7:6}}],make:q57Problem},
    {n:58,name:"자리 숫자 배수 조건으로 가장 큰 수 구하기",key:"source41LargeNumberOne",variants:[{highFactor:7,middleFactor:3,outerSum:14},{highFactor:6,middleFactor:2,outerSum:13},{highFactor:5,middleFactor:3,outerSum:12},{highFactor:4,middleFactor:2,outerSum:15}],make:q58Problem},
    {n:59,name:"자리 숫자 차와 범위로 가장 큰 수 구하기",key:"source41LargeNumberOne",variants:[{limit:60000000,difference:9},{limit:50000000,difference:8},{limit:70000000,difference:7},{limit:80000000,difference:6}],make:q59Problem},
    {n:60,name:"자리값 관계와 합으로 수 구하기",key:"source41LargeNumberOne",variants:[{pattern:"1A08B53",total:8},{pattern:"1A07B84",total:8},{pattern:"3A08B41",total:8},{pattern:"4A08B53",total:8}],make:q60Problem},
    {n:61,name:"자리 숫자 합과 0의 개수 조건으로 수 찾기",key:"source41LargeNumberOne",variants:[{lower:150000000,upper:160000000,digitSum:9,trailingZeros:4},{lower:230000000,upper:240000000,digitSum:8,trailingZeros:4},{lower:360000000,upper:370000000,digitSum:12,trailingZeros:4},{lower:470000000,upper:480000000,digitSum:14,trailingZeros:4}],make:q61Problem},
    {n:62,name:"서로 다른 자리 숫자로 조건을 만족하는 가장 큰 수",key:"source41LargeNumberOne",variants:[{tenMillion:9,thousand:6,onesSum:10,multiple:3},{tenMillion:8,thousand:5,onesSum:9,multiple:2},{tenMillion:7,thousand:4,onesSum:9,multiple:3},{tenMillion:6,thousand:8,onesSum:10,multiple:3}],make:q62Problem},
    {n:63,name:"자리 숫자 합과 0의 개수로 가장 큰 수 구하기",key:"source41LargeNumberOne",variants:[{digitSum:30,zeroCount:4},{digitSum:28,zeroCount:4},{digitSum:32,zeroCount:4},{digitSum:26,zeroCount:3}],make:q63Problem},
    {n:64,name:"가장 작은 수에 있는 0의 개수",key:"source41LargeNumberOne",variants:[{highFactor:7,hundredThousand:3,digitSum:22},{highFactor:6,hundredThousand:2,digitSum:20},{highFactor:5,hundredThousand:4,digitSum:21},{highFactor:8,hundredThousand:1,digitSum:23}],make:q64Problem},
    {n:65,name:"두 자리에서 같은 숫자가 나오는 수의 개수",key:"source41LargeNumberOne",variants:[{lower:34567890,upper:34588543},{lower:45678901,upper:45699012},{lower:56780123,upper:56803456},{lower:23456789,upper:23478123}],make:q65Problem},
    {n:66,name:"끝 다섯 자리가 9인 수의 개수",key:"source41LargeNumberOne",variants:[{lower:89570000000,upper:89571000000,suffixLength:5},{lower:67230000000,upper:67231000000,suffixLength:5},{lower:43850000000,upper:43851000000,suffixLength:5},{lower:78120000000,upper:78121000000,suffixLength:5}],make:q66Problem},
    {n:67,name:"백의 자리와 십의 자리가 같은 수 세기",key:"source41LargeNumberOne",variants:[{lower:123748,upper:124017},{lower:316428,upper:316918},{lower:527163,upper:527843},{lower:684215,upper:684965}],make:q67Problem},
    {n:68,name:"자리 합 조건으로 가장 작은 8자리 수 구하기",key:"source41LargeNumberOne",variants:[{digit:9,count:2},{digit:8,count:2},{digit:7,count:2},{digit:9,count:3}],make:q68Problem},
    {n:69,name:"같은 숫자를 두 번 넘게 쓰지 않는 가장 큰 수",key:"source41LargeNumberOne",variants:[{bound:2527870000000000,maxUses:2},{bound:3456789000000000,maxUses:2},{bound:5198765000000000,maxUses:2},{bound:8123456000000000,maxUses:2}],make:q69Problem},
    {n:70,name:"자리 조건을 만족하는 가장 작은 10자리 수",key:"source41LargeNumberOne",variants:[{tenMillion:4,tenThousand:7,sum:9},{tenMillion:3,tenThousand:8,sum:10},{tenMillion:5,tenThousand:6,sum:7},{tenMillion:2,tenThousand:8,sum:7}],make:q70Problem},
    {n:71,name:"자리를 바꾸기 전의 수 구하기",key:"source41LargeNumberOne",variants:[{suffix:"2948076",difference:540000000,sum:10},{suffix:"2831645",difference:360000000,sum:12},{suffix:"6152038",difference:270000000,sum:9},{suffix:"8042713",difference:450000000,sum:11}],make:q71Problem},
    {n:72,name:"자리 합 조건이 있는 가장 작은 12자리 수",key:"source41LargeNumberOne",variants:[{length:12,zeroCount:6},{length:12,zeroCount:5},{length:12,zeroCount:7},{length:12,zeroCount:8}],make:q72Problem},
    {n:73,name:"수 카드로 만든 가장 큰 수와 작은 수의 합",key:"source41LargeNumberOne",variants:[{cards:[3,6,0,8]},{cards:[2,5,1,7]},{cards:[4,9,0,3]},{cards:[1,8,2,6]}],make:q73Problem},
    {n:74,name:"숫자 카드를 한 번씩 사용해 기준 수에 가장 가까운 수 만들기",key:"source41LargeNumberOne",variants:[{target:3000000000},{target:4000000000},{target:5000000000},{target:6000000000}],make:q74Problem},
    {n:75,name:"수 카드를 모두 사용해 목표에 가장 가까운 수 만들기",key:"source41LargeNumberOne",variants:[{target:3900000000},{target:4900000000},{target:5900000000},{target:6900000000}],make:q75Problem},
    {n:76,name:"카드 사용 횟수와 자리 조건으로 수 만들기",key:"source41LargeNumberOne",variants:[{cards:[0,1,4,5,7,9]},{cards:[0,1,3,5,7,9]},{cards:[0,1,4,6,7,9]},{cards:[0,1,2,5,7,8]}],make:q76Problem},
    {n:77,name:"세 번째로 큰 수와 작은 수의 차",key:"source41LargeNumberOne",variants:[{digits:[3,8,6,0,2,5,9]},{digits:[1,4,7,0,3,6,8]},{digits:[2,5,9,1,4,7,0]},{digits:[3,6,8,1,4,7,0]}],make:q77Problem},
    {n:78,name:"특정 자리 조건을 만족하는 세 번째로 작은 수",key:"source41LargeNumberOne",variants:[{digits:[9,5,0,7,3]},{digits:[8,5,0,6,2]},{digits:[7,5,0,4,1]},{digits:[9,5,0,8,2]}],make:q78Problem},
    {n:79,name:"세 번째 큰 수와 작은 수의 차 구하기",key:"source41LargeNumberOne",variants:[{digits:[3,0,5,6,9]},{digits:[2,0,4,7,8]},{digits:[1,0,3,6,9]},{digits:[2,0,5,7,9]}],make:q79Problem},
    {n:80,name:"수 카드 사용 횟수에 따른 순위 수 비교",key:"source41LargeNumberOne",variants:[{digits:[5,1,7,0,9,3,6,8]},{digits:[4,1,7,0,9,2,6,8]},{digits:[5,2,7,0,9,3,6,8]},{digits:[5,1,6,0,9,3,4,8]}],make:q80Problem},
    {n:81,name:"자리 조건에 따른 둘째 수 비교",key:"source41LargeNumberOne",variants:[{digits:[0,1,9,7,5,4,3,2]},{digits:[0,2,8,7,5,4,3,1]},{digits:[0,2,9,6,5,4,3,1]},{digits:[0,2,9,7,6,5,4,1]}],make:q81Problem},
    {n:82,name:"가운데 0 조건에서 숫자 6의 자릿값 비교",key:"source41LargeNumberOne",variants:[{phone:"02-599-6335",digits:[0,2,3,5,6,9],limits:[1,1,2,2,1,2]},{phone:"01-124-4688",digits:[0,1,2,4,6,8],limits:[1,2,1,2,1,2]},{phone:"02-445-5799",digits:[0,2,4,5,7,9],limits:[1,1,2,2,1,2]},{phone:"01-133-5688",digits:[0,1,3,5,6,8],limits:[1,2,2,1,1,2]}],make:q82Problem},
    {n:83,name:"조건에 맞는 가장 큰 14자리 수",key:"source41LargeNumberOne",variants:[{target:49},{target:36},{target:25},{target:16}],make:q83Problem},
    {n:84,name:"자리 조건과 숫자 사용 횟수로 가장 큰 수 찾기",key:"source41LargeNumberOne",variants:[{tenMillion:9,tenThousand:1,factor:2},{tenMillion:8,tenThousand:2,factor:2},{tenMillion:7,tenThousand:3,factor:2},{tenMillion:6,tenThousand:4,factor:2}],make:q84Problem},
    {n:85,name:"수 카드 빈칸을 만족하는 숫자의 합",key:"source41LargeNumberOne",variants:[{digits:[6,2,3,1,0],low:700000,high:800000},{digits:[7,2,4,1,0],low:840000,high:850000},{digits:[8,3,5,1,0],low:950000,high:960000},{digits:[9,2,4,1,0],low:1040000,high:1050000}],make:q85Problem},
    {n:86,name:"수 카드 차로 숨은 숫자 찾기",key:"source41LargeNumberOne",variants:[{digits:[1,3,0],hidden:5},{digits:[1,3,0],hidden:6},{digits:[1,3,0],hidden:7},{digits:[1,3,0],hidden:8}],make:q86Problem},
    {n:87,name:"최대 사용 횟수 조건으로 숨은 카드 찾기",key:"source41LargeNumberOne",variants:[{hidden:4},{hidden:2},{hidden:3},{hidden:5}],make:q87Problem},
    {n:88,name:"차 조건으로 두 수의 합 구하기",key:"source41LargeNumberOne",variants:[{hidden:2},{hidden:3},{hidden:4},{hidden:5}],make:q88Problem}
  ];

  const customById = new Map();
  const practiceTypes = [];
  for (const item of data) {
    const id = `4-1s-u1-practice-${item.n}-original`;
    if (unit.subunits.flatMap(group => group.types).some(type => type.id === id)) continue;
    const pools = item.variants.map(item.make);
    const sourcePage = item.n <= 8 ? 76 : item.n <= 16 ? 77 : item.n <= 24 ? 78 : item.n <= 32 ? 79 : item.n <= 40 ? 80 : 81 + Math.floor((item.n - 41) / 8);
    const answerPage = item.n <= 8 ? 3 : item.n <= 16 ? 4 : item.n <= 24 ? 5 : item.n <= 32 ? 8 : item.n <= 40 ? 9 : sourcePage - (item.n <= 56 ? 71 : 69);
    const type = {
      id, number: item.n, typeNumber: item.n, book: "silryeok", sourceTier: "silryeok",
      name: item.name, label: item.name, sourceItemId: id, sourceItemLabel: `확인학습 ${item.n}번`, sourceSection: "practice",
      sourcePdfPage: sourcePage, sourcePrintedPage: sourcePage, sourceVerified: true,
      publisherKeyVerified: ![9, 10, 19, 67, 70, 82, 85].includes(item.n),
      sourceMeta: { answerPdfPage: answerPage, questionNumber: item.n, matchBasis: `원문 ${sourcePage}쪽과 답지 PDF ${answerPage}쪽 직접 대조`, publisherKeyNote: item.n === 9 || item.n === 10 ? "답지에는 ‘문제 교체’ 문항이 수록되어 원문 번호 9·10의 공식 정답은 확인하지 못함" : item.n === 19 ? "답지 정답 순서(③, ①, ④, ②)는 모든 빈칸에 같은 숫자를 넣었을 때 성립합니다. 원문 표현이 빈칸별로 서로 다른 숫자를 허용하는지 명확하지 않아 공식 정답 검증에서 제외했습니다." : item.n === 67 ? "답지 15쪽의 67번은 본책 84쪽의 원문과 다른 문제로 교체되어 있습니다. 아래 답은 본책 원문의 구간·자리 조건을 독립 계산한 값입니다." : item.n === 70 ? "답지 15쪽 70번 조건(3, 8, 합 10)은 본책 84쪽의 원문 조건(4, 7, 합 9)과 다릅니다. 아래 답은 본책 원문을 독립 계산한 값입니다." : item.n === 74 ? "답지 16쪽에는 현석 조건을 ‘각 숫자를 한 번이나 두 번’으로 고친 메모가 있으나, 본책 원문은 0부터 9까지를 한 번씩 모두 사용하는 조건입니다. 원문 조건으로 계산한 값이 공식 답과 일치합니다." : item.n === 82 ? "답지 17쪽의 82번은 본책 86쪽의 전화번호 숫자 원문과 다른 문제로 교체되어 있습니다. 아래는 본책 원문을 독립 계산한 값입니다." : item.n === 85 ? "답지 17쪽의 85번은 본책 86쪽의 수 카드 빈칸 원문과 다른 문제로 교체되어 있습니다. 아래는 본책 원문을 독립 계산한 값입니다." : "", figurePalette: "monochrome" },
      generatorKey: item.key, generationMode: "fixed-verified-pool", implementationStatus: "fixed-verified-pool",
      reviewLocked: false, reviewReason: item.n === 9 || item.n === 10 ? "원문 77쪽과 답지 PDF 4쪽을 대조했습니다. 답지에 문제 교체 문항이 실려 있어 원문 번호 9·10의 공식 정답 여부는 확인하지 못했으며, 원문 조건을 독립 계산했습니다." : item.n === 19 ? "원문 78쪽과 답지 PDF 5쪽을 대조했습니다. 답지 답은 모든 빈칸에 같은 숫자를 넣었을 때 성립해 조건을 명시한 유사문항으로 연결했습니다." : item.n === 67 ? "원문 84쪽과 답지 PDF 15쪽을 직접 대조했습니다. 답지 문항은 교체 문제이므로 원문 조건을 별도로 계산했습니다." : item.n === 70 ? "원문 84쪽과 답지 PDF 15쪽의 조건이 일치하지 않습니다. 본책 원문 기준으로 가장 작은 수를 독립 계산했습니다." : item.n === 82 ? "실력 본책 86쪽의 전화번호 조건과 답지 PDF 17쪽을 대조했습니다. 답지에는 다른 문항이 인쇄되어 있어 본책 원문을 별도 계산했으며, 공식 정답 검증과 구분해 표시했습니다." : item.n === 85 ? "실력 본책 86쪽의 수 카드 빈칸 문항과 답지 PDF 17쪽을 대조했습니다. 답지에는 교체 문항이 있어 공식 답을 확인하지 못했고, 원문 조건으로 가능한 숫자를 모두 확인했습니다." : `실력 본책 ${sourcePage}쪽과 답지 PDF ${answerPage}쪽을 대조하고, 원문 답과 유사형 답을 각각 독립 계산했습니다.`,
      difficultyBand: 0, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      sameForAllDifficulties: true, automaticGrading: true, answerVisualRequired: item.n === 4,
      answerVisualStatus: item.n === 4 ? "verified" : "not-required", independentAnswerVerified: true
    };
    practiceTypes.push(type);
    customById.set(id, { type, pools });
  }
  if (practiceTypes.length) unit.subunits.push({
    id: `${unit.id}-practice`, number: unit.subunits.length + 1, name: "확인학습", types: practiceTypes
  });

  const baseGeneratorKey = engine.generatorKey.bind(engine);
  const baseGenerate = engine.generate.bind(engine);
  engine.generatorKey = type => {
    const record = customById.get(type?.id);
    if (!record) return baseGeneratorKey(type);
    return type.id === record.type.id && type.sourceItemId === record.type.sourceItemId
      && type.generatorKey === record.type.generatorKey && type.sourceVerified === true && type.reviewLocked === false
      ? record.type.generatorKey : "";
  };
  engine.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    const record = customById.get(type?.id);
    if (!record) return baseGenerate(type, levelRank, difficultyOffset, seed, variant);
    if (!engine.generatorKey(type)) return null;
    const index = ((Number(variant) || 0) % record.pools.length + record.pools.length) % record.pools.length;
    const question = record.pools[index];
    return {
      ...question,
      typeId: record.type.id,
      sourceItemId: record.type.sourceItemId,
      sourceExact: index === 0,
      publisherAnswerVerified: index === 0 && record.type.publisherKeyVerified === true,
      officialAnswerVerified: index === 0 && record.type.publisherKeyVerified === true,
      independentAnswerVerified: true,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: index,
      verifiedVariantCount: record.pools.length,
      verifiedVariantTarget: record.pools.length
    };
  };
})();
