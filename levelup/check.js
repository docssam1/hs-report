/* 정답 확인 규칙(브라우저와 검사 스크립트가 함께 쓴다).
   accept 항목: 숫자 배열([34,14]: 글 속 숫자를 차례로 비교) 또는 글(기호 답, 예 'ㄱㄷㅁㅂ': 공백·쉼표·원문자 기호를 정리해 비교).
   item.unordered가 true면 글자 순서는 무시한다. */
(function (root) {
  'use strict';
  var CIRCLED = '㉠㉡㉢㉣㉤㉥㉦㉧㉨㉩㉪㉫㉬㉭', PLAIN = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ';
  function numbers(text) { return (String(text).replace(/,(?=\d{3}(\D|$))/g, '').match(/\d+(\.\d+)?/g) || []).map(Number); }
  function norm(text, unordered) {
    var s = String(text).replace(/[\s,.·、()]/g, '').replace(/[㉠-㉭]/g, function (c) { return PLAIN[CIRCLED.indexOf(c)]; });
    return unordered ? s.split('').sort().join('') : s;
  }
  function correct(item, text) {
    var got = numbers(text);
    return (item.accept || []).some(function (want) {
      if (typeof want === 'string') return norm(want, item.unordered) === norm(text, item.unordered);
      return want.length === got.length && want.every(function (n, i) { return n === got[i]; });
    });
  }
  var api = { numbers: numbers, norm: norm, correct: correct };
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.LEVELUP_CHECK = api;
})(typeof window !== 'undefined' ? window : globalThis);
