/* 편입·승급 자료실: 초등 문제은행 중 4학년만 쓴다(curriculum.js 다음, app.js 앞에 불러온다) */
(function () {
  var C = window.HSE_CURRICULUM;
  if (C && Array.isArray(C.semesters)) C.semesters = C.semesters.filter(function (x) { return x.grade === 4; });
  /* 2026-12-02: 교재마다 유형이 300개가 넘어 단원을 접은 채 시작한다(화살표·대단원 선택·검색으로 열림). */
  if (C) C.startCollapsed = true;
})();
