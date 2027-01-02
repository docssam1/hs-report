/* 2027-01-02 편입 안내 칠판. 가벼운 새 사이트(lete-on-hwangso) 첫 화면의 편입 장면 3장을 옮겼다.
   설명 영상과 분필 글꼴은 그 사이트의 파일을 불러 쓴다(여기에 사본을 두지 않는다). */
(function (root) {
  'use strict'
  const SITE = 'https://docssam1.github.io/lete-on-hwangso/'
  let n = 0
  const at = () => 'style="--d:' + (n++ * .3 + .2).toFixed(2) + 's"'
  const title = t => '<h3 class="c" ' + at() + '>' + t + '</h3>'
  const note = t => '<p class="c tn-note" ' + at() + '>' + t + '</p>'
  const dates = rows => '<ol class="tn-dates">' + rows.map(([d, what, who]) => '<li class="c" ' + at() + '><b>' + d + '</b><span>' + what + '<small>' + who + '</small></span></li>').join('') + '</ol>'
  const bars = (rows, max) => '<ul class="tn-bars">' + rows.map(([name, v]) => { const d = at(); return '<li class="c" ' + d + '><span>' + name + '</span><i><u ' + d.replace('style="', 'style="--w:' + v / max + ';') + '></u></i><b>' + v + '개</b></li>' }).join('') + '</ul>'
  const SCENES = [
    { clip: 'p1', name: '편입 일정', draw: () => title('2027년 초등 4-2 시작반 편입 (대치 기준)') + dates([['2월 13일', '일품 편입 시험', '초2·3'], ['5월 8일', '일품 편입 시험', '초3·4']]) + note('다른 반 편입 날짜는 황소 대치 공지에서 확인') },
    { clip: 'p2', name: '범위와 구성', draw: () => title('시험 범위와 구성') + '<p class="c tn-tag" ' + at() + '>1회 단원별 문항 수 (일품 선발·실력 이상 같음)</p>' + bars([['큰 수', 4], ['각도', 8], ['곱셈·나눗셈', 8], ['도형의 이동', 6], ['막대그래프', 6], ['규칙 찾기', 8]], 10) + note('4학년 1학기 · 40문항 110분') },
    { clip: 'p3', name: '두 상품', draw: () => title('편입은 두 상품입니다') + '<div class="tn-two"><div class="c" ' + at() + '><b>일품 선발</b><span>1~4회와 최종</span><span>40문항 · 110분</span><span>대치 4-2 일품 편입: 2월·5월</span></div><div class="c" ' + at() + '><b>실력 이상</b><span>1~4회와 최종</span><span>40문항 · 110분</span><span>대전둔산 합격선 실력 50 · 심화 70</span></div></div>' }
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
    video.addEventListener('ended', () => { if (!on) return; if (step + 1 < SCENES.length) { draw(step + 1); play() } else { stop() } })
    draw(0)
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-note]')
      if (!b) return
      if (b.dataset.note === 'play') { if (on) stop(); else play(); return }
      draw(Number(b.dataset.note))
      if (on) play()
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
