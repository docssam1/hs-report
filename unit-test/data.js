/* 「단원평가 자료실」 내용. 로드맵 > 편입·승급과정 탭에 나온다.
   시험 하나: { id, title, unit, date, paper, items: [{ no, title, video }] }
   - date  : 예) '2026-12-27' (비우면 안 보임)
   - paper : { dir, pages, key, sol } materials/<dir>/001.jpg … 쪽 그림 (비우면 「시험지 보기」가 안 보임)
            key·sol : 답안·풀이 쪽 그림 { dir, pages } — 있으면 시험지 창에 「답안 인쇄」「풀이 인쇄」가 보인다
   - video : mp4 파일 경로(예: 'unit-test/4-1/01.mp4') 또는 유튜브 주소 (비우면 「준비 중」)
*/
window.UPG_UNIT_TESTS = [
 {
  "id": "4-1-silryeok-1",
  "title": "4-1 생각하는 황소 실력 1차 단평 모의고사 1회",
  "unit": "곱셈과 나눗셈 · 각도 · 큰 수",
  "date": "",
  "paper": {
   "dir": "unit-test-4-1-silryeok-1",
   "pages": 11,
   "key": {
    "dir": "unit-test-4-1-silryeok-1-key",
    "pages": 1
   },
   "sol": {
    "dir": "unit-test-4-1-silryeok-1-sol",
    "pages": 5
   }
  },
  "page": "unit-test/4-1-s1/page.js?v=af4ed1bc",
  "items": [
   {
    "no": 1,
    "title": "곱셈 세로셈의 숨은 숫자 찾기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/01.mp4?v=07a28eb4",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 2,
    "title": "나누어지는 수의 빈칸과 두 자리 몫 채우기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/02.mp4?v=e078c2f4",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 3,
    "title": "나머지를 보고 가장 작은 나누어지는 수 찾기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/03.mp4?v=62240a41",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 4,
    "title": "잘못 계산한 결과로 어떤 수를 찾아 바르게 계산하기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/04.mp4?v=7405f2e2",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 5,
    "title": "총이익으로 실제 판매 수량 찾기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/05.mp4?v=b3de317a",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 6,
    "title": "수 카드 곱의 최댓값과 최솟값",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/06.mp4?v=7d25f45b",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 7,
    "title": "같은 수를 여러 번 곱한 결과의 일의 자리 찾기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/07.mp4?v=08803b02",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 8,
    "title": "하루 작업량 차이로 기간 전체 차 구하기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/08.mp4?v=adb10a05",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 9,
    "title": "통과 시간으로 터널 길이 구하기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/09.mp4?v=9e88c802",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 10,
    "title": "마주 보는 나무 간격으로 둘레 구하기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/10.mp4?v=3b154f59",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 11,
    "title": "통과 시간으로 터널 길이 구하기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/11.mp4?v=8bab4826",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 12,
    "title": "단위 작업량으로 작업하고 남은 개수 구하기",
    "unit": "곱셈과 나눗셈",
    "video": "unit-test/4-1-s1/12.mp4?v=f38940a6",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 13,
    "title": "시각별 시침과 분침의 작은 각",
    "unit": "각도",
    "video": "unit-test/4-1-s1/13.mp4?v=7c741006",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 14,
    "title": "시간 간격 동안 시침이 움직인 각도",
    "unit": "각도",
    "video": "unit-test/4-1-s1/14.mp4?v=d2dfc95e",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 15,
    "title": "정사각형 종이를 접어 생긴 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1-s1/15.mp4?v=7f6d3a38",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 16,
    "title": "직사각형을 두 번 접어 생긴 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1-s1/16.mp4?v=3a932bef",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 17,
    "title": "삼각자를 한 꼭짓점에서 돌린 뒤 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1-s1/17.mp4?v=3c110b0f",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 18,
    "title": "교차한 선이 만든 바깥 사각형 각의 합",
    "unit": "각도",
    "video": "unit-test/4-1-s1/18.mp4?v=70ebcf54",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 19,
    "title": "교차한 삼각형들의 바깥 각의 합",
    "unit": "각도",
    "video": "unit-test/4-1-s1/19.mp4?v=6b839dcf",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 20,
    "title": "별 모양에서 삼각형 내각으로 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1-s1/20.mp4?v=28c2c80c",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 21,
    "title": "꼬인 다각형에서 내각의 합으로 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1-s1/21.mp4?v=a884d279",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 22,
    "title": "두 각의 이등분선으로 각의 합 구하기",
    "unit": "각도",
    "video": "unit-test/4-1-s1/22.mp4?v=d8e1b89e",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 23,
    "title": "여러 직선이 만날 때 맞꼭지각 쌍 세기",
    "unit": "각도",
    "video": "unit-test/4-1-s1/23.mp4?v=3fe4cacc",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 24,
    "title": "직각 안 선의 개수에 따른 예각 개수 규칙",
    "unit": "각도",
    "video": "unit-test/4-1-s1/24.mp4?v=03ec6bed",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 25,
    "title": "직각을 같은 크기로 나눈 그림에서 예각 세기",
    "unit": "각도",
    "video": "unit-test/4-1-s1/25.mp4?v=ef262a6f",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 26,
    "title": "예각·직각·둔각의 덧셈·뺄셈 판별",
    "unit": "각도",
    "video": "unit-test/4-1-s1/26.mp4?v=25dc3de4",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 27,
    "title": "삼각형 안 선분으로 생긴 180°보다 작은 각 세기",
    "unit": "각도",
    "video": "unit-test/4-1-s1/27.mp4?v=1d0f638d",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 28,
    "title": "뒤집힌 카드 숫자를 찾아 가장 큰 수 구하기",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/28.mp4?v=d1bd544b",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 29,
    "title": "찢긴 수 조각을 배열해 몇 번째 큰 수 만들기",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/29.mp4?v=8e4f840d",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 30,
    "title": "두 자리 숫자를 바꾼 차와 합으로 처음 수 찾기",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/30.mp4?v=29d5f93f",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 31,
    "title": "두 자리 숫자를 바꾼 차와 합으로 처음 수 찾기",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/31.mp4?v=bd04d393",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 32,
    "title": "두 종류 수표의 가장 많은 장수와 적은 장수의 차",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/32.mp4?v=39eb61cc",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 33,
    "title": "동전을 쌓은 높이를 km로 나타내기",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/33.mp4?v=bbd34c22",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 34,
    "title": "뛰어 셀 때 기준에 가장 가까운 수",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/34.mp4?v=3e8030e7",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 35,
    "title": "수직선의 눈금 읽기",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/35.mp4?v=e65f6895",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 36,
    "title": "빈칸을 채운 가장 큰 수끼리 비교하기",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/36.mp4?v=166ddfe5",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 37,
    "title": "두 크기 비교식에 공통으로 들어갈 숫자의 합",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/37.mp4?v=f9041970",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 38,
    "title": "단위 개수 분해식의 빈칸 구하기",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/38.mp4?v=5bc3d160",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 39,
    "title": "몇 배 한 수에서 숫자가 나타내는 값의 배수",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/39.mp4?v=30f17c64",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   },
   {
    "no": 40,
    "title": "큰 수 읽기",
    "unit": "큰 수",
    "video": "unit-test/4-1-s1/40.mp4?v=844bd46a",
    "sim": "unit-test/4-1-s1/sim.js?v=ca804e7e"
   }
  ]
 },
 {
  "id": "4-1-ilpum-2",
  "title": "4-1 생각하는 황소 일품 1차 단평 모의고사 2회",
  "unit": "각도 · 큰 수",
  "date": "",
  "paper": {
   "dir": "unit-test-4-1-ilpum-2",
   "pages": 11,
   "key": {
    "dir": "unit-test-4-1-ilpum-2-key",
    "pages": 1
   },
   "sol": {
    "dir": "unit-test-4-1-ilpum-2-sol",
    "pages": 8
   }
  },
  "page": "unit-test/4-1/page.js?v=39089",
  "items": [
   {
    "no": 1,
    "title": "두 시계의 바늘 각도 차",
    "unit": "각도",
    "video": "unit-test/4-1/01.mp4?v=10ce3554",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 2,
    "title": "바늘 위치와 각도로 시각 찾기",
    "unit": "각도",
    "video": "unit-test/4-1/02.mp4?v=1179c324",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 3,
    "title": "눈금 없는 시계의 시각 추론",
    "unit": "각도",
    "video": "unit-test/4-1/03.mp4?v=13ab9da1",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 4,
    "title": "띠를 두 번 접어 생긴 각",
    "unit": "각도",
    "video": "unit-test/4-1/04.mp4?v=8ef0e41d",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 5,
    "title": "직사각형 종이를 접어 생긴 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1/05.mp4?v=f39d22e6",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 6,
    "title": "삼각자를 한 꼭짓점에서 돌린 뒤 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1/06.mp4?v=3ed3c84e",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 7,
    "title": "교차한 선이 만든 바깥 사각형 각의 합",
    "unit": "각도",
    "video": "unit-test/4-1/07.mp4?v=a79b3396",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 8,
    "title": "별 모양에서 삼각형 내각으로 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1/08.mp4?v=496fd478",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 9,
    "title": "꼬인 다각형에서 내각의 합으로 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1/09.mp4?v=d423b4df",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 10,
    "title": "두 각의 이등분선으로 각의 합 구하기",
    "unit": "각도",
    "video": "unit-test/4-1/10.mp4?v=6e497ca8",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 11,
    "title": "교차한 직선에서 모르는 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1/11.mp4?v=fefbb2dc",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 12,
    "title": "평각을 같은 크기로 나눈 그림에서 각 구하기",
    "unit": "각도",
    "video": "unit-test/4-1/12.mp4?v=95d23551",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 13,
    "title": "여러 직선이 만날 때 맞꼭지각 쌍 세기",
    "unit": "각도",
    "video": "unit-test/4-1/13.mp4?v=8fba8feb",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 14,
    "title": "예각·직각·둔각 계산식 판별",
    "unit": "각도",
    "video": "unit-test/4-1/14.mp4?v=617e8604",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 15,
    "title": "직각을 같은 크기로 나눈 그림에서 예각 세기",
    "unit": "각도",
    "video": "unit-test/4-1/15.mp4?v=b8fa2bdc",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 16,
    "title": "예각·직각·둔각의 덧셈·뺄셈 판별",
    "unit": "각도",
    "video": "unit-test/4-1/16.mp4?v=e2f7ac0d",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 17,
    "title": "삼각형 안 선분으로 생긴 180°보다 작은 각 세기",
    "unit": "각도",
    "video": "unit-test/4-1/17.mp4?v=ff390bc4",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 18,
    "title": "가장 큰 수와 작은 수의 차로 모르는 카드 찾기",
    "unit": "큰 수",
    "video": "unit-test/4-1/18.mp4?v=7f45200e",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 19,
    "title": "뒤집힌 카드 숫자를 찾아 가장 큰 수 구하기",
    "unit": "큰 수",
    "video": "unit-test/4-1/19.mp4?v=aaabf838",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 20,
    "title": "찢긴 수 조각을 배열해 몇 번째 큰 수 만들기",
    "unit": "큰 수",
    "video": "unit-test/4-1/20.mp4?v=5ddbefce",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 21,
    "title": "두 자리 숫자를 바꾼 차와 합으로 처음 수 찾기",
    "unit": "큰 수",
    "video": "unit-test/4-1/21.mp4?v=ff86ffeb",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 22,
    "title": "두 자리 숫자를 바꾼 차와 합으로 처음 수 찾기",
    "unit": "큰 수",
    "video": "unit-test/4-1/22.mp4?v=283f7fcc",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 23,
    "title": "여러 자리 조건을 만족하는 가장 작은 수",
    "unit": "큰 수",
    "video": "unit-test/4-1/23.mp4?v=91bf8b89",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 24,
    "title": "여러 종류 돈의 합계 구하기",
    "unit": "큰 수",
    "video": "unit-test/4-1/24.mp4?v=32b04b08",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 25,
    "title": "수표 장수를 가장 적게 바꾸기",
    "unit": "큰 수",
    "video": "unit-test/4-1/25.mp4?v=21f9984c",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 26,
    "title": "장수가 같도록 두 종류 돈으로 바꾸기",
    "unit": "큰 수",
    "video": "unit-test/4-1/26.mp4?v=3cd2fa0b",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 27,
    "title": "두 종류 수표의 가장 많은 장수와 적은 장수의 차",
    "unit": "큰 수",
    "video": "unit-test/4-1/27.mp4?v=91f055cf",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 28,
    "title": "동전을 쌓은 높이를 km로 나타내기",
    "unit": "큰 수",
    "video": "unit-test/4-1/28.mp4?v=d2bf3a3d",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 29,
    "title": "뛰어 셀 때 기준에 가장 가까운 수",
    "unit": "큰 수",
    "video": "unit-test/4-1/29.mp4?v=d5c7129d",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 30,
    "title": "몇 번 뛴 결과로 뛰는 수를 찾아 다시 뛰기",
    "unit": "큰 수",
    "video": "unit-test/4-1/30.mp4?v=d000ad89",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 31,
    "title": "수직선의 빈 눈금 읽기",
    "unit": "큰 수",
    "video": "unit-test/4-1/31.mp4?v=f268b0c4",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 32,
    "title": "빈칸을 채운 가장 큰 수끼리 비교하기",
    "unit": "큰 수",
    "video": "unit-test/4-1/32.mp4?v=f4cdc911",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 33,
    "title": "가려진 숫자가 있는 큰 수의 크기 순서",
    "unit": "큰 수",
    "video": "unit-test/4-1/33.mp4?v=bd0ac2e8",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 34,
    "title": "빈칸을 채운 가장 큰 수끼리 비교하기",
    "unit": "큰 수",
    "video": "unit-test/4-1/34.mp4?v=89676e88",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 35,
    "title": "두 빈칸 숫자 쌍의 개수 세기(크기 비교)",
    "unit": "큰 수",
    "video": "unit-test/4-1/35.mp4?v=fd9cc55e",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 36,
    "title": "두 크기 비교식에 공통으로 들어갈 숫자의 합",
    "unit": "큰 수",
    "video": "unit-test/4-1/36.mp4?v=0081a590",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 37,
    "title": "단위 개수 분해식의 빈칸 구하기",
    "unit": "큰 수",
    "video": "unit-test/4-1/37.mp4?v=586c2bc0",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 38,
    "title": "몇 배 한 수에서 숫자가 나타내는 값의 배수",
    "unit": "큰 수",
    "video": "unit-test/4-1/38.mp4?v=6ae7f58b",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 39,
    "title": "두 숫자의 자릿값 배수",
    "unit": "큰 수",
    "video": "unit-test/4-1/39.mp4?v=d17a50c8",
    "sim": "unit-test/4-1/sim.js?v=1631"
   },
   {
    "no": 40,
    "title": "단위 개수 분해식의 빈칸 구하기",
    "unit": "큰 수",
    "video": "unit-test/4-1/40.mp4?v=12cb876b",
    "sim": "unit-test/4-1/sim.js?v=1631"
   }
  ]
 }
];
