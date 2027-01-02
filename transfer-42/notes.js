/* 2027-01-02 편입 안내 칠판: 일정 / 범위와 시간 / 합격선과 준비.
   설명 영상과 분필 글꼴은 가벼운 새 사이트(lete-on-hwangso)의 파일을 불러 쓴다(여기에 사본을 두지 않는다).
   영상은 말하는 내용이 칠판과 같은 장면에만 붙인다. */
(function (root) {
  'use strict'
  const SITE = 'https://docssam1.github.io/lete-on-hwangso/'
  let n = 0
  const at = () => 'style="--d:' + (n++ * .3 + .2).toFixed(2) + 's"'
  const title = t => '<h3 class="c" ' + at() + '>' + t + '</h3>'
  const note = t => '<p class="c tn-note" ' + at() + '>' + t + '</p>'
  const dates = rows => '<ol class="tn-dates">' + rows.map(([d, what, who]) => '<li class="c" ' + at() + '><b>' + d + '</b><span>' + what + '<small>' + who + '</small></span></li>').join('') + '</ol>'
  const bars = (rows, max) => '<ul class="tn-bars">' + rows.map(([name, v]) => { const d = at(); return '<li class="c" ' + d + '><span>' + name + '</span><i><u ' + d.replace('style="', 'style="--w:' + v / max + ';') + '></u></i><b>' + v + '개</b></li>' }).join('') + '</ul>'
  const tag = t => '<p class="c tn-tag" ' + at() + '>' + t + '</p>'
  const cards = rows => '<div class="tn-two">' + rows.map(([name, text]) => '<div class="c" ' + at() + '><b>' + name + '</b><span>' + text + '</span></div>').join('') + '</div>'
  const steps = rows => '<ol class="tn-steps">' + rows.map((t, i) => '<li class="c" ' + at() + '><em>' + (i + 1) + '</em>' + t + '</li>').join('') + '</ol>'
  // 일정: 2026-12-14 편입 안내(app.js 의 「편입과정 일정 안내」와 같은 값). 대치: 2026-11-24 공지.
  // 합격선: app.js 채점 화면과 같은 값(실력 50 · 심화 70, 문항당 2.5점). 문항 수: 일품·실력 이상 모든 회차 같음.
  const SCENES = [
    { name: '편입 일정', draw: () => title('4-2 시작반 편입 일정 (2027년)') + dates([['실력·심화', '1월 13·16·20·23일', '수업 1월 26일부터'], ['일품', '2월\u00a017·20·24·27일 · 3월\u00a03·6·10일', '수업 2월 27일부터']]) +
        tag('초2·3 대상(2026년 학년) · 문자로 미리 예약 · 같은 편입 시험은 한 번만') +
        note('대치는 다릅니다: 일품 2월 13일(초2·3), 5월 8일(초3·4)') +
        '<p class="c tn-src" ' + at() + '>12월 14일 편입 안내 기준(대치는 11월 24일 공지). 응시할 지점에 꼭 확인하세요.</p>' },
    { clip: 'p2', name: '범위와 시간', draw: () => title('시험 범위와 시간') + '<p class="c tn-big" ' + at() + '>4학년 1학기 <b>40</b>문항 <b>110</b>분 <small>한 문항에 약 2분 45초</small></p>' +
        tag('모의고사 한 회의 단원별 문항 수 (모든 회차 같음)') + bars([['큰 수', 4], ['각도', 8], ['곱셈·나눗셈', 8], ['도형의 이동', 6], ['막대그래프', 6], ['규칙 찾기', 8]], 10) +
        note('각도 · 곱셈과 나눗셈 · 규칙 찾기가 24문항, 절반이 넘어요') },
    { name: '합격선과 준비', draw: () => title('합격선과 준비 방법') + tag('실력 이상 · 40문제 중 몇 문제를 맞히면 될까') + cards([['실력 50점', '20문제'], ['심화 70점', '28문제']]) +
        '<p class="c tn-src" ' + at() + '>대전둔산 2027년 1월 공지 기준, 지점마다 다릅니다. 일품 선발 합격선은 확인된 공지가 없어요.</p>' +
        steps(['110분을 재고 실전처럼 풀기', '채점·진단으로 약한 단원 찾기', '틀린 문제를 며칠 뒤 다시 풀기']) }
  ]
  let box, sheet, video, face, out, step = 0, on = false, looping = false, seen = null
  const buf = document.createElement('canvas'); buf.width = 512; buf.height = 1024
  const pen = buf.getContext('2d', { willReadFrequently: true })

  function html() {
    return '<section class="tn" aria-label="4-2 편입 안내 칠판"><div class="tn-bar"><strong>4-2 편입 안내</strong><span class="tn-dots">' +
      SCENES.map((s, i) => '<button type="button" data-note="' + i + '" aria-pressed="false">' + s.name + '</button>').join('') +
      '</span><button type="button" class="tn-play" data-note="play">설명 듣기</button></div>' +
      '<div class="tn-body"><div class="tn-sheet" aria-live="polite"></div><div class="tn-who" hidden><canvas width="512" height="512" aria-hidden="true"></canvas></div></div></section>'
  }
  function draw(k) {
    step = k; n = 0
    sheet.innerHTML = SCENES[k].draw()
    box.querySelectorAll('.tn-dots button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)))
    box.querySelector('.tn-play').hidden = !SCENES[k].clip
    if (!on) box.querySelector('.tn-who').hidden = true
  }
  function label() { const b = box && box.querySelector('.tn-play'); if (b) b.textContent = on ? '멈추기' : '설명 듣기' }
  function paint() {
    if (video.readyState < 2 || video.videoHeight !== video.videoWidth * 2) return
    pen.drawImage(video, 0, 0, 512, 1024)
    const a = pen.getImageData(0, 0, 512, 512), m = pen.getImageData(0, 512, 512, 512).data, d = a.data
    for (let i = 0; i < d.length; i += 4) d[i + 3] = m[i]
    out.putImageData(a, 0, 0); out.clearRect(0, 0, 512, 3)
    box.querySelector('.tn-who').hidden = false
  }
  const next = cb => video.requestVideoFrameCallback ? video.requestVideoFrameCallback(cb) : requestAnimationFrame(cb)
  function loop() { if (!box.isConnected || !on) { looping = false; return } paint(); next(loop) }
  function stop() { on = false; if (video) video.pause(); label() }
  function play() {
    document.querySelectorAll('audio,video').forEach(m => m.pause())
    on = true; label()
    video.src = SITE + 'hello/' + SCENES[step].clip + '.mp4'
    video.play().then(() => { if (!looping) { looping = true; next(loop) } }).catch(() => { stop(); sheet.insertAdjacentHTML('beforeend', '<p class="tn-note">설명 영상을 불러오지 못했어요.</p>') })
  }
  function mount(app) {
    const found = app.querySelector('.tn')
    on = false; looping = false
    if (!found) return
    box = found; sheet = box.querySelector('.tn-sheet')
    video = document.createElement('video'); video.playsInline = true; video.crossOrigin = 'anonymous'; video.preload = 'none'
    out = box.querySelector('canvas').getContext('2d')
    video.addEventListener('ended', stop)
    draw(0)
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-note]')
      if (!b) return
      if (b.dataset.note === 'play') { if (on) stop(); else play(); return }
      if (on) stop()
      draw(Number(b.dataset.note))
    })
    if (seen) seen.disconnect()
    if (root.IntersectionObserver) {   // 화면에 보일 때 분필 글씨를 쓰기 시작한다
      seen = new IntersectionObserver(list => { if (list.some(x => x.isIntersecting)) { sheet.classList.add('on'); seen.disconnect() } }, { threshold: .2 })
      seen.observe(sheet)
    } else sheet.classList.add('on')
  }
  // 다른 소리가 나면 칠판 설명은 멈춘다
  document.addEventListener('play', e => { if (on && e.target !== video && !e.target.muted) stop() }, true)
  root.T42_NOTES = { html, mount }
})(window)
