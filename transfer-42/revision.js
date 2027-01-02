// 4-2 편입 개정 문항과 추가 연습 문제
const revisedItems = [
  [
    {
      "25": {
        "id": "transfer-42-0-v2-0-25",
        "name": "띠를 이어 붙인 길이",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "길이가 18cm인 띠 7장을 한 줄로 잇습니다. 이웃한 두 띠를 2cm씩 겹쳐 붙이면 전체 길이는 몇 cm인가요?",
            "a": "114cm",
            "steps": [
              "겹치는 곳은 띠의 수보다 한 곳 적어 6곳입니다.",
              "18×7−2×6=114(cm)입니다."
            ]
          },
          {
            "p": "길이가 19cm인 띠 8장을 한 줄로 잇습니다. 이웃한 두 띠를 3cm씩 겹쳐 붙이면 전체 길이는 몇 cm인가요?",
            "a": "131cm",
            "steps": [
              "겹치는 곳은 띠의 수보다 한 곳 적어 7곳입니다.",
              "19×8−3×7=131(cm)입니다."
            ]
          },
          {
            "p": "길이가 20cm인 띠 9장을 한 줄로 잇습니다. 이웃한 두 띠를 4cm씩 겹쳐 붙이면 전체 길이는 몇 cm인가요?",
            "a": "148cm",
            "steps": [
              "겹치는 곳은 띠의 수보다 한 곳 적어 8곳입니다.",
              "20×9−4×8=148(cm)입니다."
            ]
          },
          {
            "p": "길이가 24cm인 띠 13장을 한 줄로 잇습니다. 이웃한 두 띠를 8cm씩 겹쳐 붙이면 전체 길이는 몇 cm인가요?",
            "a": "216cm",
            "steps": [
              "겹치는 곳은 띠의 수보다 한 곳 적어 12곳입니다.",
              "24×13−8×12=216(cm)입니다."
            ]
          }
        ]
      },
      "34": {
        "id": "transfer-42-0-v2-0-34",
        "name": "막대의 단위 바꾸기",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 모둠의 독서량을 나타낸 그래프입니다. 같은 자료를 한 칸이 2권인 그래프로 다시 그리면 가장 높은 막대는 몇 칸인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 12권, 나 16권, 다 4권, 라 8권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"114\" width=\"28\" height=\"10\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "8칸",
            "steps": [
              "가장 높은 나 모둠의 막대는 4칸입니다.",
              "4×4=16(권)입니다.",
              "16÷2=8(칸)입니다."
            ]
          },
          {
            "p": "네 모둠의 독서량을 나타낸 그래프입니다. 같은 자료를 한 칸이 2권인 그래프로 다시 그리면 가장 높은 막대는 몇 칸인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 16권, 나 20권, 다 8권, 라 12권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "10칸",
            "steps": [
              "가장 높은 나 모둠의 막대는 5칸입니다.",
              "5×4=20(권)입니다.",
              "20÷2=10(칸)입니다."
            ]
          },
          {
            "p": "네 모둠의 독서량을 나타낸 그래프입니다. 같은 자료를 한 칸이 2권인 그래프로 다시 그리면 가장 높은 막대는 몇 칸인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 20권, 나 24권, 다 12권, 라 16권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "12칸",
            "steps": [
              "가장 높은 나 모둠의 막대는 6칸입니다.",
              "6×4=24(권)입니다.",
              "24÷2=12(칸)입니다."
            ]
          },
          {
            "p": "네 모둠의 독서량을 나타낸 그래프입니다. 같은 자료를 한 칸이 2권인 그래프로 다시 그리면 가장 높은 막대는 몇 칸인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 8권, 나 12권, 다 0권, 라 4권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"124\" width=\"28\" height=\"0\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"114\" width=\"28\" height=\"10\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "6칸",
            "steps": [
              "가장 높은 나 모둠의 막대는 3칸입니다.",
              "3×4=12(권)입니다.",
              "12÷2=6(칸)입니다."
            ]
          }
        ]
      }
    },
    {
      "3": {
        "id": "transfer-42-0-v2-1-3",
        "name": "묶음의 포장 순서",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 봉지에 8개씩 담은 과자 20봉지를 상자에 5봉지씩 넣었습니다. 상자 2개와 낱봉지 2봉지를 팔면 남은 과자는 몇 개인가요?",
            "a": "64개",
            "steps": [
              "판 과자는 2×5+2=12(봉지)입니다.",
              "20−12=8(봉지)가 남습니다.",
              "8×8=64(개)입니다."
            ]
          },
          {
            "p": "한 봉지에 9개씩 담은 과자 30봉지를 상자에 5봉지씩 넣었습니다. 상자 3개와 낱봉지 2봉지를 팔면 남은 과자는 몇 개인가요?",
            "a": "117개",
            "steps": [
              "판 과자는 3×5+2=17(봉지)입니다.",
              "30−17=13(봉지)가 남습니다.",
              "13×9=117(개)입니다."
            ]
          },
          {
            "p": "한 봉지에 10개씩 담은 과자 40봉지를 상자에 5봉지씩 넣었습니다. 상자 4개와 낱봉지 2봉지를 팔면 남은 과자는 몇 개인가요?",
            "a": "180개",
            "steps": [
              "판 과자는 4×5+2=22(봉지)입니다.",
              "40−22=18(봉지)가 남습니다.",
              "18×10=180(개)입니다."
            ]
          },
          {
            "p": "한 봉지에 14개씩 담은 과자 80봉지를 상자에 5봉지씩 넣었습니다. 상자 8개와 낱봉지 2봉지를 팔면 남은 과자는 몇 개인가요?",
            "a": "532개",
            "steps": [
              "판 과자는 8×5+2=42(봉지)입니다.",
              "80−42=38(봉지)가 남습니다.",
              "38×14=532(개)입니다."
            ]
          }
        ]
      },
      "4": {
        "id": "transfer-42-0-v2-1-4",
        "name": "몫과 나머지의 복원",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "어떤 수를 20으로 나누면 몫은 10, 나머지는 4입니다. 이 수에 19를 더한 뒤 다시 20으로 나눈 몫은 얼마인가요?",
            "a": "11",
            "steps": [
              "나머지에 더하면 4+19=23입니다.",
              "20이 한 묶음 더 생기고 3이 남습니다.",
              "10+1=11입니다."
            ]
          },
          {
            "p": "어떤 수를 21로 나누면 몫은 11, 나머지는 5입니다. 이 수에 19를 더한 뒤 다시 21로 나눈 몫은 얼마인가요?",
            "a": "12",
            "steps": [
              "나머지에 더하면 5+19=24입니다.",
              "21이 한 묶음 더 생기고 3이 남습니다.",
              "11+1=12입니다."
            ]
          },
          {
            "p": "어떤 수를 22로 나누면 몫은 12, 나머지는 6입니다. 이 수에 19를 더한 뒤 다시 22로 나눈 몫은 얼마인가요?",
            "a": "13",
            "steps": [
              "나머지에 더하면 6+19=25입니다.",
              "22가 한 묶음 더 생기고 3이 남습니다.",
              "12+1=13입니다."
            ]
          },
          {
            "p": "어떤 수를 26으로 나누면 몫은 16, 나머지는 10입니다. 이 수에 19를 더한 뒤 다시 26으로 나눈 몫은 얼마인가요?",
            "a": "17",
            "steps": [
              "나머지에 더하면 10+19=29입니다.",
              "26이 한 묶음 더 생기고 3이 남습니다.",
              "16+1=17입니다."
            ]
          }
        ]
      },
      "6": {
        "id": "transfer-42-0-v2-1-6",
        "name": "두 종류의 동전",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "100원짜리와 500원짜리 동전이 모두 13개이고 금액은 3700원입니다. 100원짜리 동전은 몇 개인가요?",
            "a": "7개",
            "steps": [
              "모두 100원짜리라면 1300원입니다.",
              "3700−1300=2400(원)입니다.",
              "500원짜리 한 개마다 400원씩 늘어납니다.",
              "13−2400÷400=7(개)입니다."
            ]
          },
          {
            "p": "100원짜리와 500원짜리 동전이 모두 14개이고 금액은 4200원입니다. 100원짜리 동전은 몇 개인가요?",
            "a": "7개",
            "steps": [
              "모두 100원짜리라면 1400원입니다.",
              "4200−1400=2800(원)입니다.",
              "500원짜리 한 개마다 400원씩 늘어납니다.",
              "14−2800÷400=7(개)입니다."
            ]
          },
          {
            "p": "100원짜리와 500원짜리 동전이 모두 15개이고 금액은 4700원입니다. 100원짜리 동전은 몇 개인가요?",
            "a": "7개",
            "steps": [
              "모두 100원짜리라면 1500원입니다.",
              "4700−1500=3200(원)입니다.",
              "500원짜리 한 개마다 400원씩 늘어납니다.",
              "15−3200÷400=7(개)입니다."
            ]
          },
          {
            "p": "100원짜리와 500원짜리 동전이 모두 19개이고 금액은 6700원입니다. 100원짜리 동전은 몇 개인가요?",
            "a": "7개",
            "steps": [
              "모두 100원짜리라면 1900원입니다.",
              "6700−1900=4800(원)입니다.",
              "500원짜리 한 개마다 400원씩 늘어납니다.",
              "19−4800÷400=7(개)입니다."
            ]
          }
        ]
      },
      "10": {
        "id": "transfer-42-0-v2-1-10",
        "name": "삼각형의 서로 다른 두 각",
        "unit": "각도",
        "variants": [
          {
            "p": "삼각형에서 한 각은 40°이고, 다른 두 각의 크기 차이는 20°입니다. 가장 큰 각은 몇 도인가요?",
            "a": "80°",
            "steps": [
              "나머지 두 각의 합은 180°−40°=140°입니다.",
              "큰 각에서 20°를 빼면 두 각이 같습니다.",
              "(140°−20°)÷2+20°=80°입니다."
            ]
          },
          {
            "p": "삼각형에서 한 각은 42°이고, 다른 두 각의 크기 차이는 20°입니다. 가장 큰 각은 몇 도인가요?",
            "a": "79°",
            "steps": [
              "나머지 두 각의 합은 180°−42°=138°입니다.",
              "큰 각에서 20°를 빼면 두 각이 같습니다.",
              "(138°−20°)÷2+20°=79°입니다."
            ]
          },
          {
            "p": "삼각형에서 한 각은 44°이고, 다른 두 각의 크기 차이는 20°입니다. 가장 큰 각은 몇 도인가요?",
            "a": "78°",
            "steps": [
              "나머지 두 각의 합은 180°−44°=136°입니다.",
              "큰 각에서 20°를 빼면 두 각이 같습니다.",
              "(136°−20°)÷2+20°=78°입니다."
            ]
          },
          {
            "p": "삼각형에서 한 각은 52°이고, 다른 두 각의 크기 차이는 20°입니다. 가장 큰 각은 몇 도인가요?",
            "a": "74°",
            "steps": [
              "나머지 두 각의 합은 180°−52°=128°입니다.",
              "큰 각에서 20°를 빼면 두 각이 같습니다.",
              "(128°−20°)÷2+20°=74°입니다."
            ]
          }
        ]
      },
      "11": {
        "id": "transfer-42-0-v2-1-11",
        "name": "뒤집어도 같은 칸의 수",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "가로 5칸, 세로 12칸인 모눈종이를 좌우로 뒤집습니다. 처음과 자리가 같은 칸은 몇 칸인가요?",
            "a": "12칸",
            "steps": [
              "가로 칸 수가 홀수이므로 가운데 한 줄의 칸만 그대로입니다.",
              "그 줄은 세로로 12칸입니다."
            ]
          },
          {
            "p": "가로 6칸, 세로 13칸인 모눈종이를 좌우로 뒤집습니다. 처음과 자리가 같은 칸은 몇 칸인가요?",
            "a": "0칸",
            "steps": [
              "가로 칸 수가 짝수라서 가운데 한 줄이 없습니다.",
              "모든 칸의 자리가 바뀌므로 0칸입니다."
            ]
          },
          {
            "p": "가로 7칸, 세로 14칸인 모눈종이를 좌우로 뒤집습니다. 처음과 자리가 같은 칸은 몇 칸인가요?",
            "a": "14칸",
            "steps": [
              "가로 칸 수가 홀수이므로 가운데 한 줄의 칸만 그대로입니다.",
              "그 줄은 세로로 14칸입니다."
            ]
          },
          {
            "p": "가로 11칸, 세로 18칸인 모눈종이를 좌우로 뒤집습니다. 처음과 자리가 같은 칸은 몇 칸인가요?",
            "a": "18칸",
            "steps": [
              "가로 칸 수가 홀수이므로 가운데 한 줄의 칸만 그대로입니다.",
              "그 줄은 세로로 18칸입니다."
            ]
          }
        ]
      },
      "13": {
        "id": "transfer-42-0-v2-1-13",
        "name": "정사각형 무늬의 반복",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "정사각형 무늬를 시계 방향으로 90°씩 돌립니다. 처음과 같은 모양이 되는 가장 작은 회전각이 180°일 때, 5번 돌린 모양과 같아지려면 처음 무늬를 시계 방향으로 최소 몇 도 돌려야 하나요?",
            "a": "90°",
            "steps": [
              "두 번씩 돌리면 처음 모양으로 돌아옵니다.",
              "5÷2=2 나머지 1이므로 한 번만 돌리면 됩니다.",
              "90°입니다."
            ]
          },
          {
            "p": "정사각형 무늬를 시계 방향으로 90°씩 돌립니다. 처음과 같은 모양이 되는 가장 작은 회전각이 180°일 때, 7번 돌린 모양과 같아지려면 처음 무늬를 시계 방향으로 최소 몇 도 돌려야 하나요?",
            "a": "90°",
            "steps": [
              "두 번씩 돌리면 처음 모양으로 돌아옵니다.",
              "7÷2=3 나머지 1이므로 한 번만 돌리면 됩니다.",
              "90°입니다."
            ]
          },
          {
            "p": "정사각형 무늬를 시계 방향으로 90°씩 돌립니다. 처음과 같은 모양이 되는 가장 작은 회전각이 180°일 때, 9번 돌린 모양과 같아지려면 처음 무늬를 시계 방향으로 최소 몇 도 돌려야 하나요?",
            "a": "90°",
            "steps": [
              "두 번씩 돌리면 처음 모양으로 돌아옵니다.",
              "9÷2=4 나머지 1이므로 한 번만 돌리면 됩니다.",
              "90°입니다."
            ]
          },
          {
            "p": "정사각형 무늬를 시계 방향으로 90°씩 돌립니다. 처음과 같은 모양이 되는 가장 작은 회전각이 180°일 때, 17번 돌린 모양과 같아지려면 처음 무늬를 시계 방향으로 최소 몇 도 돌려야 하나요?",
            "a": "90°",
            "steps": [
              "두 번씩 돌리면 처음 모양으로 돌아옵니다.",
              "17÷2=8 나머지 1이므로 한 번만 돌리면 됩니다.",
              "90°입니다."
            ]
          }
        ]
      },
      "16": {
        "id": "transfer-42-0-v2-1-16",
        "name": "막대그래프의 항목 비교",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 모둠이 합쳐 20장 모았습니다. 가 모둠은 12장, 나 모둠은 4장, 다 모둠은 3장, 라 모둠의 막대는 가려져 있습니다. 한 칸이 1장일 때 가와 라의 막대는 몇 칸 차이인가요?",
            "a": "11칸",
            "steps": [
              "라 모둠은 20−(12+4+3)=1장입니다.",
              "가와 라는 각각 12장과 1장입니다.",
              "두 수의 차는 11장이므로 11칸입니다."
            ]
          },
          {
            "p": "네 모둠이 합쳐 24장 모았습니다. 가 모둠은 13장, 나 모둠은 5장, 다 모둠은 4장, 라 모둠의 막대는 가려져 있습니다. 한 칸이 1장일 때 가와 라의 막대는 몇 칸 차이인가요?",
            "a": "11칸",
            "steps": [
              "라 모둠은 24−(13+5+4)=2장입니다.",
              "가와 라는 각각 13장과 2장입니다.",
              "두 수의 차는 11장이므로 11칸입니다."
            ]
          },
          {
            "p": "네 모둠이 합쳐 28장 모았습니다. 가 모둠은 14장, 나 모둠은 6장, 다 모둠은 5장, 라 모둠의 막대는 가려져 있습니다. 한 칸이 1장일 때 가와 라의 막대는 몇 칸 차이인가요?",
            "a": "11칸",
            "steps": [
              "라 모둠은 28−(14+6+5)=3장입니다.",
              "가와 라는 각각 14장과 3장입니다.",
              "두 수의 차는 11장이므로 11칸입니다."
            ]
          },
          {
            "p": "네 모둠이 합쳐 44장 모았습니다. 가 모둠은 18장, 나 모둠은 10장, 다 모둠은 9장, 라 모둠의 막대는 가려져 있습니다. 한 칸이 1장일 때 가와 라의 막대는 몇 칸 차이인가요?",
            "a": "11칸",
            "steps": [
              "라 모둠은 44−(18+10+9)=7장입니다.",
              "가와 라는 각각 18장과 7장입니다.",
              "두 수의 차는 11장이므로 11칸입니다."
            ]
          }
        ]
      },
      "21": {
        "id": "transfer-42-0-v2-1-21",
        "name": "뛰어 센 수의 차",
        "unit": "큰 수",
        "variants": [
          {
            "p": "두 사람이 같은 수에서 출발해 각각 20만씩, 4만씩 10번 뛰어 세었습니다. 두 사람이 마지막에 말한 수의 차는 얼마인가요?",
            "a": "160만",
            "steps": [
              "한 번 뛸 때마다 차가 20만−4만=16만씩 벌어집니다.",
              "16만×10=160만입니다."
            ]
          },
          {
            "p": "두 사람이 같은 수에서 출발해 각각 23만씩, 5만씩 11번 뛰어 세었습니다. 두 사람이 마지막에 말한 수의 차는 얼마인가요?",
            "a": "198만",
            "steps": [
              "한 번 뛸 때마다 차가 23만−5만=18만씩 벌어집니다.",
              "18만×11=198만입니다."
            ]
          },
          {
            "p": "두 사람이 같은 수에서 출발해 각각 26만씩, 6만씩 12번 뛰어 세었습니다. 두 사람이 마지막에 말한 수의 차는 얼마인가요?",
            "a": "240만",
            "steps": [
              "한 번 뛸 때마다 차가 26만−6만=20만씩 벌어집니다.",
              "20만×12=240만입니다."
            ]
          },
          {
            "p": "두 사람이 같은 수에서 출발해 각각 38만씩, 10만씩 16번 뛰어 세었습니다. 두 사람이 마지막에 말한 수의 차는 얼마인가요?",
            "a": "448만",
            "steps": [
              "한 번 뛸 때마다 차가 38만−10만=28만씩 벌어집니다.",
              "28만×16=448만입니다."
            ]
          }
        ]
      },
      "22": {
        "id": "transfer-42-0-v2-1-22",
        "name": "큰 수의 자리 바꾸기",
        "unit": "큰 수",
        "variants": [
          {
            "p": "십만의 자리 숫자가 3이고 천의 자리 숫자가 1인 수에서 두 숫자의 자리를 서로 바꾸었습니다. 처음 수보다 얼마나 작아지나요?",
            "a": "198000",
            "steps": [
              "십만의 자리에서는 20만이 줄어듭니다.",
              "천의 자리에서는 2천이 늘어납니다.",
              "200000−2000=198000입니다."
            ]
          },
          {
            "p": "십만의 자리 숫자가 4가고 천의 자리 숫자가 1인 수에서 두 숫자의 자리를 서로 바꾸었습니다. 처음 수보다 얼마나 작아지나요?",
            "a": "297000",
            "steps": [
              "십만의 자리에서는 30만이 줄어듭니다.",
              "천의 자리에서는 3천이 늘어납니다.",
              "300000−3000=297000입니다."
            ]
          },
          {
            "p": "십만의 자리 숫자가 5가고 천의 자리 숫자가 1인 수에서 두 숫자의 자리를 서로 바꾸었습니다. 처음 수보다 얼마나 작아지나요?",
            "a": "396000",
            "steps": [
              "십만의 자리에서는 40만이 줄어듭니다.",
              "천의 자리에서는 4천이 늘어납니다.",
              "400000−4000=396000입니다."
            ]
          },
          {
            "p": "십만의 자리 숫자가 9가고 천의 자리 숫자가 1인 수에서 두 숫자의 자리를 서로 바꾸었습니다. 처음 수보다 얼마나 작아지나요?",
            "a": "792000",
            "steps": [
              "십만의 자리에서는 80만이 줄어듭니다.",
              "천의 자리에서는 8천이 늘어납니다.",
              "800000−8000=792000입니다."
            ]
          }
        ]
      },
      "23": {
        "id": "transfer-42-0-v2-1-23",
        "name": "줄을 자를 때 버리는 길이",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "길이가 155cm인 줄에서 15cm씩 잘라 냅니다. 남는 부분은 버립니다. 같은 줄 4개를 각각 잘랐을 때 버린 길이의 합은 몇 cm인가요?",
            "a": "20cm",
            "steps": [
              "155÷15=10 나머지 5입니다.",
              "줄 한 개마다 5cm씩 남으므로 5×4=20(cm)입니다."
            ]
          },
          {
            "p": "길이가 193cm인 줄에서 17cm씩 잘라 냅니다. 남는 부분은 버립니다. 같은 줄 5개를 각각 잘랐을 때 버린 길이의 합은 몇 cm인가요?",
            "a": "30cm",
            "steps": [
              "193÷17=11 나머지 6입니다.",
              "줄 한 개마다 6cm씩 남으므로 6×5=30(cm)입니다."
            ]
          },
          {
            "p": "길이가 235cm인 줄에서 19cm씩 잘라 냅니다. 남는 부분은 버립니다. 같은 줄 6개를 각각 잘랐을 때 버린 길이의 합은 몇 cm인가요?",
            "a": "42cm",
            "steps": [
              "235÷19=12 나머지 7입니다.",
              "줄 한 개마다 7cm씩 남으므로 7×6=42(cm)입니다."
            ]
          },
          {
            "p": "길이가 443cm인 줄에서 27cm씩 잘라 냅니다. 남는 부분은 버립니다. 같은 줄 10개를 각각 잘랐을 때 버린 길이의 합은 몇 cm인가요?",
            "a": "110cm",
            "steps": [
              "443÷27=16 나머지 11입니다.",
              "줄 한 개마다 11cm씩 남으므로 11×10=110(cm)입니다."
            ]
          }
        ]
      },
      "25": {
        "id": "transfer-42-0-v2-1-25",
        "name": "가로 세로 배열에서 남는 수",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "사진 63장을 한 줄에 5장씩 붙입니다. 이 중 3줄을 떼어 냈을 때 남은 사진은 모두 몇 장인가요?",
            "a": "48장",
            "steps": [
              "떼어 낸 사진은 5×3=15장입니다.",
              "63−15=48(장)입니다."
            ]
          },
          {
            "p": "사진 82장을 한 줄에 6장씩 붙입니다. 이 중 4줄을 떼어 냈을 때 남은 사진은 모두 몇 장인가요?",
            "a": "58장",
            "steps": [
              "떼어 낸 사진은 6×4=24장입니다.",
              "82−24=58(장)입니다."
            ]
          },
          {
            "p": "사진 103장을 한 줄에 7장씩 붙입니다. 이 중 5줄을 떼어 냈을 때 남은 사진은 모두 몇 장인가요?",
            "a": "68장",
            "steps": [
              "떼어 낸 사진은 7×5=35장입니다.",
              "103−35=68(장)입니다."
            ]
          },
          {
            "p": "사진 207장을 한 줄에 11장씩 붙입니다. 이 중 9줄을 떼어 냈을 때 남은 사진은 모두 몇 장인가요?",
            "a": "108장",
            "steps": [
              "떼어 낸 사진은 11×9=99장입니다.",
              "207−99=108(장)입니다."
            ]
          }
        ]
      },
      "26": {
        "id": "transfer-42-0-v2-1-26",
        "name": "휴식 시간을 포함한 소요 시간",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 바퀴 도는 데 5분이 걸리는 길을 10바퀴 돕니다. 세 바퀴를 돌 때마다 2분씩 쉬되 마지막에는 쉬지 않습니다. 모두 몇 분 걸리나요?",
            "a": "56분",
            "steps": [
              "걷는 시간은 10×5=50(분)입니다.",
              "마지막을 빼면 쉬는 횟수는 3번입니다.",
              "50+3×2=56(분)입니다."
            ]
          },
          {
            "p": "한 바퀴 도는 데 6분이 걸리는 길을 11바퀴 돕니다. 세 바퀴를 돌 때마다 2분씩 쉬되 마지막에는 쉬지 않습니다. 모두 몇 분 걸리나요?",
            "a": "72분",
            "steps": [
              "걷는 시간은 11×6=66(분)입니다.",
              "마지막을 빼면 쉬는 횟수는 3번입니다.",
              "66+3×2=72(분)입니다."
            ]
          },
          {
            "p": "한 바퀴 도는 데 7분이 걸리는 길을 12바퀴 돕니다. 세 바퀴를 돌 때마다 2분씩 쉬되 마지막에는 쉬지 않습니다. 모두 몇 분 걸리나요?",
            "a": "90분",
            "steps": [
              "걷는 시간은 12×7=84(분)입니다.",
              "마지막을 빼면 쉬는 횟수는 3번입니다.",
              "84+3×2=90(분)입니다."
            ]
          },
          {
            "p": "한 바퀴 도는 데 11분이 걸리는 길을 16바퀴 돕니다. 세 바퀴를 돌 때마다 2분씩 쉬되 마지막에는 쉬지 않습니다. 모두 몇 분 걸리나요?",
            "a": "186분",
            "steps": [
              "걷는 시간은 16×11=176(분)입니다.",
              "마지막을 빼면 쉬는 횟수는 5번입니다.",
              "176+5×2=186(분)입니다."
            ]
          }
        ]
      },
      "28": {
        "id": "transfer-42-0-v2-1-28",
        "name": "한 바퀴에서 남은 각",
        "unit": "각도",
        "variants": [
          {
            "p": "한 점에서 뻗은 네 반직선이 한 바퀴를 네 각으로 나눕니다. 두 각은 75°와 85°이고 나머지 두 각은 같습니다. 같은 두 각 중 하나는 몇 도인가요?",
            "a": "100°",
            "steps": [
              "한 바퀴의 크기는 360°입니다.",
              "360°−75°−85°=200°입니다.",
              "200°÷2=100°입니다."
            ]
          },
          {
            "p": "한 점에서 뻗은 네 반직선이 한 바퀴를 네 각으로 나눕니다. 두 각은 76°와 86°이고 나머지 두 각은 같습니다. 같은 두 각 중 하나는 몇 도인가요?",
            "a": "99°",
            "steps": [
              "한 바퀴의 크기는 360°입니다.",
              "360°−76°−86°=198°입니다.",
              "198°÷2=99°입니다."
            ]
          },
          {
            "p": "한 점에서 뻗은 네 반직선이 한 바퀴를 네 각으로 나눕니다. 두 각은 77°와 87°이고 나머지 두 각은 같습니다. 같은 두 각 중 하나는 몇 도인가요?",
            "a": "98°",
            "steps": [
              "한 바퀴의 크기는 360°입니다.",
              "360°−77°−87°=196°입니다.",
              "196°÷2=98°입니다."
            ]
          },
          {
            "p": "한 점에서 뻗은 네 반직선이 한 바퀴를 네 각으로 나눕니다. 두 각은 81°와 91°이고 나머지 두 각은 같습니다. 같은 두 각 중 하나는 몇 도인가요?",
            "a": "94°",
            "steps": [
              "한 바퀴의 크기는 360°입니다.",
              "360°−81°−91°=188°입니다.",
              "188°÷2=94°입니다."
            ]
          }
        ]
      },
      "31": {
        "id": "transfer-42-0-v2-1-31",
        "name": "좌우 뒤집기와 겹치는 칸",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 좌우로 뒤집고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "5칸",
            "steps": [
              "처음 색칠된 칸은 8개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 5개입니다.",
              "답은 5칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 좌우로 뒤집고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "6칸",
            "steps": [
              "처음 색칠된 칸은 9개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 6개입니다.",
              "답은 6칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 좌우로 뒤집고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "7칸",
            "steps": [
              "처음 색칠된 칸은 10개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 7개입니다.",
              "답은 7칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 좌우로 뒤집고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "8칸",
            "steps": [
              "처음 색칠된 칸은 11개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"196\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 8개입니다.",
              "답은 8칸입니다."
            ]
          }
        ]
      },
      "32": {
        "id": "transfer-42-0-v2-1-32",
        "name": "밀어 옮긴 칸의 번호 합",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 1칸, 아래로 2칸 밀면 색칠한 칸의 번호의 합은 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "114",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"28\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 16, 17, 24, 25, 32입니다.",
              "16+17+24+25+32=114입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 2칸, 아래로 2칸 밀면 색칠한 칸의 번호의 합은 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "119",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 17, 18, 25, 26, 33입니다.",
              "17+18+25+26+33=119입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 2칸 밀면 색칠한 칸의 번호의 합은 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "124",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 18, 19, 26, 27, 34입니다.",
              "18+19+26+27+34=124입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 4칸, 아래로 2칸 밀면 색칠한 칸의 번호의 합은 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "155",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 19, 20, 27, 28, 35, 26입니다.",
              "19+20+27+28+35+26=155입니다."
            ]
          }
        ]
      },
      "33": {
        "id": "transfer-42-0-v2-1-33",
        "name": "옮긴 모양의 겹침",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "한 줄에 13칸을 이어서 색칠했습니다. 색칠한 부분을 오른쪽으로 6칸 밀어 처음 모양 위에 겹칩니다. 처음에만 색칠된 칸과 옮긴 뒤에만 색칠된 칸은 합하여 몇 칸인가요?",
            "a": "12칸",
            "steps": [
              "겹친 부분은 13−6=7(칸)입니다.",
              "양쪽 끝에 겹치지 않는 칸이 6칸씩 있습니다.",
              "6×2=12(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 14칸을 이어서 색칠했습니다. 색칠한 부분을 오른쪽으로 7칸 밀어 처음 모양 위에 겹칩니다. 처음에만 색칠된 칸과 옮긴 뒤에만 색칠된 칸은 합하여 몇 칸인가요?",
            "a": "14칸",
            "steps": [
              "겹친 부분은 14−7=7(칸)입니다.",
              "양쪽 끝에 겹치지 않는 칸이 7칸씩 있습니다.",
              "7×2=14(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 15칸을 이어서 색칠했습니다. 색칠한 부분을 오른쪽으로 8칸 밀어 처음 모양 위에 겹칩니다. 처음에만 색칠된 칸과 옮긴 뒤에만 색칠된 칸은 합하여 몇 칸인가요?",
            "a": "16칸",
            "steps": [
              "겹친 부분은 15−8=7(칸)입니다.",
              "양쪽 끝에 겹치지 않는 칸이 8칸씩 있습니다.",
              "8×2=16(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 19칸을 이어서 색칠했습니다. 색칠한 부분을 오른쪽으로 12칸 밀어 처음 모양 위에 겹칩니다. 처음에만 색칠된 칸과 옮긴 뒤에만 색칠된 칸은 합하여 몇 칸인가요?",
            "a": "24칸",
            "steps": [
              "겹친 부분은 19−12=7(칸)입니다.",
              "양쪽 끝에 겹치지 않는 칸이 12칸씩 있습니다.",
              "12×2=24(칸)입니다."
            ]
          }
        ]
      },
      "34": {
        "id": "transfer-42-0-v2-1-34",
        "name": "두 모둠 사이의 이동",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 모둠의 인원입니다. 라 모둠에서 가 모둠으로 2명이 옮겨 갔습니다. 옮긴 뒤 인원이 가장 많은 모둠과 가장 적은 모둠의 차는 몇 명인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 6명, 나 10명, 다 8명, 라 12명\"><text x=\"5\" y=\"14\">(명)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">4</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">8</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">12</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">16</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">20</text><rect x=\"52\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "2명",
            "steps": [
              "가 모둠은 6+2=8(명)입니다.",
              "라 모둠은 12−2=10(명)입니다.",
              "10−8=2(명)입니다."
            ]
          },
          {
            "p": "네 모둠의 인원입니다. 라 모둠에서 가 모둠으로 3명이 옮겨 갔습니다. 옮긴 뒤 인원이 가장 많은 모둠과 가장 적은 모둠의 차는 몇 명인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 9명, 나 15명, 다 12명, 라 18명\"><text x=\"5\" y=\"14\">(명)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">6</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">12</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">18</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">24</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">30</text><rect x=\"52\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "3명",
            "steps": [
              "가 모둠은 9+3=12(명)입니다.",
              "라 모둠은 18−3=15(명)입니다.",
              "15−12=3(명)입니다."
            ]
          },
          {
            "p": "네 모둠의 인원입니다. 라 모둠에서 가 모둠으로 4명이 옮겨 갔습니다. 옮긴 뒤 인원이 가장 많은 모둠과 가장 적은 모둠의 차는 몇 명인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 12명, 나 20명, 다 16명, 라 24명\"><text x=\"5\" y=\"14\">(명)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "4명",
            "steps": [
              "가 모둠은 12+4=16(명)입니다.",
              "라 모둠은 24−4=20(명)입니다.",
              "20−16=4(명)입니다."
            ]
          },
          {
            "p": "네 모둠의 인원입니다. 라 모둠에서 가 모둠으로 8명이 옮겨 갔습니다. 옮긴 뒤 인원이 가장 많은 모둠과 가장 적은 모둠의 차는 몇 명인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 24명, 나 40명, 다 32명, 라 48명\"><text x=\"5\" y=\"14\">(명)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "8명",
            "steps": [
              "가 모둠은 24+8=32(명)입니다.",
              "라 모둠은 48−8=40(명)입니다.",
              "40−32=8(명)입니다."
            ]
          }
        ]
      },
      "35": {
        "id": "transfer-42-0-v2-1-35",
        "name": "네 날에 똑같이 나누기",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "막대그래프는 네 날에 만든 종이학 수입니다. 네 날에 똑같은 수씩 만들었다면 하루에 몇 마리씩 만든 셈인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 4마리, 화 8마리, 수 10마리, 목 10마리\"><text x=\"5\" y=\"14\">(마리)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">4</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">8</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">12</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">16</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">20</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "8마리",
            "steps": [
              "4+8+10+10=32(마리)입니다.",
              "32÷4=8(마리)입니다."
            ]
          },
          {
            "p": "막대그래프는 네 날에 만든 종이학 수입니다. 네 날에 똑같은 수씩 만들었다면 하루에 몇 마리씩 만든 셈인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 6마리, 화 12마리, 수 15마리, 목 15마리\"><text x=\"5\" y=\"14\">(마리)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">6</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">12</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">18</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">24</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">30</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "12마리",
            "steps": [
              "6+12+15+15=48(마리)입니다.",
              "48÷4=12(마리)입니다."
            ]
          },
          {
            "p": "막대그래프는 네 날에 만든 종이학 수입니다. 네 날에 똑같은 수씩 만들었다면 하루에 몇 마리씩 만든 셈인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 8마리, 화 16마리, 수 20마리, 목 20마리\"><text x=\"5\" y=\"14\">(마리)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "16마리",
            "steps": [
              "8+16+20+20=64(마리)입니다.",
              "64÷4=16(마리)입니다."
            ]
          },
          {
            "p": "막대그래프는 네 날에 만든 종이학 수입니다. 네 날에 똑같은 수씩 만들었다면 하루에 몇 마리씩 만든 셈인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 16마리, 화 32마리, 수 40마리, 목 40마리\"><text x=\"5\" y=\"14\">(마리)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "32마리",
            "steps": [
              "16+32+40+40=128(마리)입니다.",
              "128÷4=32(마리)입니다."
            ]
          }
        ]
      },
      "36": {
        "id": "transfer-42-0-v2-1-36",
        "name": "두 막대의 총량과 차이",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "두 막대의 높이는 6칸과 8칸이고 두 막대가 나타내는 수의 합은 112명입니다. 두 막대가 나타내는 수는 몇 명 차이인가요?",
            "a": "16명",
            "steps": [
              "한 칸은 112÷14=8(명)입니다.",
              "높이의 차이는 8−6=2(칸)입니다.",
              "8×2=16(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 7칸과 9칸이고 두 막대가 나타내는 수의 합은 144명입니다. 두 막대가 나타내는 수는 몇 명 차이인가요?",
            "a": "18명",
            "steps": [
              "한 칸은 144÷16=9(명)입니다.",
              "높이의 차이는 9−7=2(칸)입니다.",
              "9×2=18(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 8칸과 10칸이고 두 막대가 나타내는 수의 합은 180명입니다. 두 막대가 나타내는 수는 몇 명 차이인가요?",
            "a": "20명",
            "steps": [
              "한 칸은 180÷18=10(명)입니다.",
              "높이의 차이는 10−8=2(칸)입니다.",
              "10×2=20(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 12칸과 14칸이고 두 막대가 나타내는 수의 합은 364명입니다. 두 막대가 나타내는 수는 몇 명 차이인가요?",
            "a": "28명",
            "steps": [
              "한 칸은 364÷26=14(명)입니다.",
              "높이의 차이는 14−12=2(칸)입니다.",
              "14×2=28(명)입니다."
            ]
          }
        ]
      },
      "37": {
        "id": "transfer-42-0-v2-1-37",
        "name": "바둑돌 테두리",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "바둑돌을 정사각형의 테두리에만 놓습니다. 한 변에 놓인 바둑돌이 꼭짓점의 돌을 포함해 3개라면 바둑돌은 모두 몇 개인가요?",
            "a": "8개",
            "steps": [
              "네 변을 따로 세면 꼭짓점의 돌을 두 번씩 셉니다.",
              "3×4−4=8(개)입니다."
            ]
          },
          {
            "p": "바둑돌을 정사각형의 테두리에만 놓습니다. 한 변에 놓인 바둑돌이 꼭짓점의 돌을 포함해 4개라면 바둑돌은 모두 몇 개인가요?",
            "a": "12개",
            "steps": [
              "네 변을 따로 세면 꼭짓점의 돌을 두 번씩 셉니다.",
              "4×4−4=12(개)입니다."
            ]
          },
          {
            "p": "바둑돌을 정사각형의 테두리에만 놓습니다. 한 변에 놓인 바둑돌이 꼭짓점의 돌을 포함해 5개라면 바둑돌은 모두 몇 개인가요?",
            "a": "16개",
            "steps": [
              "네 변을 따로 세면 꼭짓점의 돌을 두 번씩 셉니다.",
              "5×4−4=16(개)입니다."
            ]
          },
          {
            "p": "바둑돌을 정사각형의 테두리에만 놓습니다. 한 변에 놓인 바둑돌이 꼭짓점의 돌을 포함해 9개라면 바둑돌은 모두 몇 개인가요?",
            "a": "32개",
            "steps": [
              "네 변을 따로 세면 꼭짓점의 돌을 두 번씩 셉니다.",
              "9×4−4=32(개)입니다."
            ]
          }
        ]
      },
      "38": {
        "id": "transfer-42-0-v2-1-38",
        "name": "묶음에 따라 바뀌는 끝 수",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "1부터 자연수를 차례로 쓰되 첫째 줄에는 1개, 둘째 줄에는 2개, 셋째 줄에는 3개처럼 한 줄에 1개씩 더 씁니다. 10번째 줄의 마지막 수는 얼마인가요?",
            "a": "55",
            "steps": [
              "마지막 수는 지금까지 쓴 수의 개수입니다.",
              "1부터 10까지의 합을 구합니다.",
              "10×11÷2=55입니다."
            ]
          },
          {
            "p": "1부터 자연수를 차례로 쓰되 첫째 줄에는 1개, 둘째 줄에는 2개, 셋째 줄에는 3개처럼 한 줄에 1개씩 더 씁니다. 11번째 줄의 마지막 수는 얼마인가요?",
            "a": "66",
            "steps": [
              "마지막 수는 지금까지 쓴 수의 개수입니다.",
              "1부터 11까지의 합을 구합니다.",
              "11×12÷2=66입니다."
            ]
          },
          {
            "p": "1부터 자연수를 차례로 쓰되 첫째 줄에는 1개, 둘째 줄에는 2개, 셋째 줄에는 3개처럼 한 줄에 1개씩 더 씁니다. 12번째 줄의 마지막 수는 얼마인가요?",
            "a": "78",
            "steps": [
              "마지막 수는 지금까지 쓴 수의 개수입니다.",
              "1부터 12까지의 합을 구합니다.",
              "12×13÷2=78입니다."
            ]
          },
          {
            "p": "1부터 자연수를 차례로 쓰되 첫째 줄에는 1개, 둘째 줄에는 2개, 셋째 줄에는 3개처럼 한 줄에 1개씩 더 씁니다. 16번째 줄의 마지막 수는 얼마인가요?",
            "a": "136",
            "steps": [
              "마지막 수는 지금까지 쓴 수의 개수입니다.",
              "1부터 16까지의 합을 구합니다.",
              "16×17÷2=136입니다."
            ]
          }
        ]
      },
      "39": {
        "id": "transfer-42-0-v2-1-39",
        "name": "계단에 놓인 타일",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "계단의 첫째 칸에 2장, 둘째 칸에 4장, 셋째 칸에 6장처럼 타일을 놓습니다. 5번째 칸까지 놓은 타일은 모두 몇 장인가요?",
            "a": "30장",
            "steps": [
              "각 칸에 놓인 수는 칸 번호의 2배입니다.",
              "2×(1+2+…+5)=5×6=30(장)입니다."
            ]
          },
          {
            "p": "계단의 첫째 칸에 2장, 둘째 칸에 4장, 셋째 칸에 6장처럼 타일을 놓습니다. 6번째 칸까지 놓은 타일은 모두 몇 장인가요?",
            "a": "42장",
            "steps": [
              "각 칸에 놓인 수는 칸 번호의 2배입니다.",
              "2×(1+2+…+6)=6×7=42(장)입니다."
            ]
          },
          {
            "p": "계단의 첫째 칸에 2장, 둘째 칸에 4장, 셋째 칸에 6장처럼 타일을 놓습니다. 7번째 칸까지 놓은 타일은 모두 몇 장인가요?",
            "a": "56장",
            "steps": [
              "각 칸에 놓인 수는 칸 번호의 2배입니다.",
              "2×(1+2+…+7)=7×8=56(장)입니다."
            ]
          },
          {
            "p": "계단의 첫째 칸에 2장, 둘째 칸에 4장, 셋째 칸에 6장처럼 타일을 놓습니다. 11번째 칸까지 놓은 타일은 모두 몇 장인가요?",
            "a": "132장",
            "steps": [
              "각 칸에 놓인 수는 칸 번호의 2배입니다.",
              "2×(1+2+…+11)=11×12=132(장)입니다."
            ]
          }
        ]
      }
    },
    {
      "3": {
        "id": "transfer-42-0-v2-2-3",
        "name": "두 종류의 입장권",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "어린이 입장권은 2400원, 어른 입장권은 어린이 입장권보다 300원 비쌉니다. 어린이 12명과 어른 4명의 입장료는 모두 얼마인가요?",
            "a": "39600원",
            "steps": [
              "모두 어린이 요금으로 계산하면 16×2400=38400(원)입니다.",
              "어른 요금 차액은 4×300=1200(원)입니다.",
              "38400+1200=39600(원)입니다."
            ]
          },
          {
            "p": "어린이 입장권은 2500원, 어른 입장권은 어린이 입장권보다 400원 비쌉니다. 어린이 13명과 어른 5명의 입장료는 모두 얼마인가요?",
            "a": "47000원",
            "steps": [
              "모두 어린이 요금으로 계산하면 18×2500=45000(원)입니다.",
              "어른 요금 차액은 5×400=2000(원)입니다.",
              "45000+2000=47000(원)입니다."
            ]
          },
          {
            "p": "어린이 입장권은 2600원, 어른 입장권은 어린이 입장권보다 500원 비쌉니다. 어린이 14명과 어른 6명의 입장료는 모두 얼마인가요?",
            "a": "55000원",
            "steps": [
              "모두 어린이 요금으로 계산하면 20×2600=52000(원)입니다.",
              "어른 요금 차액은 6×500=3000(원)입니다.",
              "52000+3000=55000(원)입니다."
            ]
          },
          {
            "p": "어린이 입장권은 3000원, 어른 입장권은 어린이 입장권보다 900원 비쌉니다. 어린이 18명과 어른 10명의 입장료는 모두 얼마인가요?",
            "a": "93000원",
            "steps": [
              "모두 어린이 요금으로 계산하면 28×3000=84000(원)입니다.",
              "어른 요금 차액은 10×900=9000(원)입니다.",
              "84000+9000=93000(원)입니다."
            ]
          }
        ]
      },
      "4": {
        "id": "transfer-42-0-v2-2-4",
        "name": "몫의 범위에서 최댓값 구하기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "어떤 자연수를 8로 나눈 몫은 10입니다. 이 자연수 중 가장 큰 수를 구하세요.",
            "a": "87",
            "steps": [
              "나머지는 나누는 수보다 작아야 하므로 가장 큰 나머지는 7입니다.",
              "8×10+7=87입니다."
            ]
          },
          {
            "p": "어떤 자연수를 9로 나눈 몫은 11입니다. 이 자연수 중 가장 큰 수를 구하세요.",
            "a": "107",
            "steps": [
              "나머지는 나누는 수보다 작아야 하므로 가장 큰 나머지는 8입니다.",
              "9×11+8=107입니다."
            ]
          },
          {
            "p": "어떤 자연수를 10으로 나눈 몫은 12입니다. 이 자연수 중 가장 큰 수를 구하세요.",
            "a": "129",
            "steps": [
              "나머지는 나누는 수보다 작아야 하므로 가장 큰 나머지는 9입니다.",
              "10×12+9=129입니다."
            ]
          },
          {
            "p": "어떤 자연수를 14로 나눈 몫은 16입니다. 이 자연수 중 가장 큰 수를 구하세요.",
            "a": "237",
            "steps": [
              "나머지는 나누는 수보다 작아야 하므로 가장 큰 나머지는 13입니다.",
              "14×16+13=237입니다."
            ]
          }
        ]
      },
      "5": {
        "id": "transfer-42-0-v2-2-5",
        "name": "같은 양을 더한 뒤의 관계",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "쌀이 각각 15kg, 6kg씩 담긴 두 자루가 있습니다. 두 자루에 같은 양의 쌀을 더 담았더니 큰 자루에 담긴 쌀의 양이 작은 자루의 2배가 되었습니다. 더 담은 쌀은 한 자루에 몇 kg인가요?",
            "a": "3kg",
            "steps": [
              "같은 양을 더해도 두 자루의 차는 15−6=9(kg)입니다.",
              "큰 자루가 작은 자루의 2배이면 차가 작은 자루의 양과 같습니다.",
              "9−6=3(kg)입니다."
            ]
          },
          {
            "p": "쌀이 각각 18kg, 7kg씩 담긴 두 자루가 있습니다. 두 자루에 같은 양의 쌀을 더 담았더니 큰 자루에 담긴 쌀의 양이 작은 자루의 2배가 되었습니다. 더 담은 쌀은 한 자루에 몇 kg인가요?",
            "a": "4kg",
            "steps": [
              "같은 양을 더해도 두 자루의 차는 18−7=11(kg)입니다.",
              "큰 자루가 작은 자루의 2배이면 차가 작은 자루의 양과 같습니다.",
              "11−7=4(kg)입니다."
            ]
          },
          {
            "p": "쌀이 각각 21kg, 8kg씩 담긴 두 자루가 있습니다. 두 자루에 같은 양의 쌀을 더 담았더니 큰 자루에 담긴 쌀의 양이 작은 자루의 2배가 되었습니다. 더 담은 쌀은 한 자루에 몇 kg인가요?",
            "a": "5kg",
            "steps": [
              "같은 양을 더해도 두 자루의 차는 21−8=13(kg)입니다.",
              "큰 자루가 작은 자루의 2배이면 차가 작은 자루의 양과 같습니다.",
              "13−8=5(kg)입니다."
            ]
          },
          {
            "p": "쌀이 각각 30kg, 12kg씩 담긴 두 자루가 있습니다. 두 자루에 같은 양의 쌀을 더 담았더니 큰 자루에 담긴 쌀의 양이 작은 자루의 2배가 되었습니다. 더 담은 쌀은 한 자루에 몇 kg인가요?",
            "a": "6kg",
            "steps": [
              "같은 양을 더해도 두 자루의 차는 30−12=18(kg)입니다.",
              "큰 자루가 작은 자루의 2배이면 차가 작은 자루의 양과 같습니다.",
              "18−12=6(kg)입니다."
            ]
          }
        ]
      },
      "6": {
        "id": "transfer-42-0-v2-2-6",
        "name": "나머지에 1을 더한 결과",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "어떤 자연수를 5로 나누었더니 몫은 12가고 나머지는 4입니다. 어떤 수에 1을 더하면 5의 몇 배인가요?",
            "a": "13배",
            "steps": [
              "나머지 4에 1을 더하면 5가 됩니다.",
              "한 묶음이 늘어 12+1=13(배)입니다."
            ]
          },
          {
            "p": "어떤 자연수를 6으로 나누었더니 몫은 13이고 나머지는 5입니다. 어떤 수에 1을 더하면 6의 몇 배인가요?",
            "a": "14배",
            "steps": [
              "나머지 5에 1을 더하면 6이 됩니다.",
              "한 묶음이 늘어 13+1=14(배)입니다."
            ]
          },
          {
            "p": "어떤 자연수를 7로 나누었더니 몫은 14가고 나머지는 6입니다. 어떤 수에 1을 더하면 7의 몇 배인가요?",
            "a": "15배",
            "steps": [
              "나머지 6에 1을 더하면 7이 됩니다.",
              "한 묶음이 늘어 14+1=15(배)입니다."
            ]
          },
          {
            "p": "어떤 자연수를 11로 나누었더니 몫은 18이고 나머지는 10입니다. 어떤 수에 1을 더하면 11의 몇 배인가요?",
            "a": "19배",
            "steps": [
              "나머지 10에 1을 더하면 11이 됩니다.",
              "한 묶음이 늘어 18+1=19(배)입니다."
            ]
          }
        ]
      },
      "10": {
        "id": "transfer-42-0-v2-2-10",
        "name": "접은 종이의 각",
        "unit": "각도",
        "variants": [
          {
            "p": "직각인 종이의 두 변 사이로 한 변을 접었습니다. 접은 선과 원래 그 변이 이루는 각이 31°일 때, 접힌 변과 다른 변 사이의 작은 각은 몇 도인가요?",
            "a": "28°",
            "steps": [
              "접은 선 양쪽의 각은 같습니다.",
              "31°×2=62°입니다.",
              "90°−62°=28°입니다."
            ]
          },
          {
            "p": "직각인 종이의 두 변 사이로 한 변을 접었습니다. 접은 선과 원래 그 변이 이루는 각이 33°일 때, 접힌 변과 다른 변 사이의 작은 각은 몇 도인가요?",
            "a": "24°",
            "steps": [
              "접은 선 양쪽의 각은 같습니다.",
              "33°×2=66°입니다.",
              "90°−66°=24°입니다."
            ]
          },
          {
            "p": "직각인 종이의 두 변 사이로 한 변을 접었습니다. 접은 선과 원래 그 변이 이루는 각이 35°일 때, 접힌 변과 다른 변 사이의 작은 각은 몇 도인가요?",
            "a": "20°",
            "steps": [
              "접은 선 양쪽의 각은 같습니다.",
              "35°×2=70°입니다.",
              "90°−70°=20°입니다."
            ]
          },
          {
            "p": "직각인 종이의 두 변 사이로 한 변을 접었습니다. 접은 선과 원래 그 변이 이루는 각이 29°일 때, 접힌 변과 다른 변 사이의 작은 각은 몇 도인가요?",
            "a": "32°",
            "steps": [
              "접은 선 양쪽의 각은 같습니다.",
              "29°×2=58°입니다.",
              "90°−58°=32°입니다."
            ]
          }
        ]
      },
      "12": {
        "id": "transfer-42-0-v2-2-12",
        "name": "회전 후 화살표의 방향",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "위쪽을 가리키는 화살표를 시계 방향으로 90°씩 13번 돌렸습니다. 어느 방향을 가리키나요?",
            "a": "오른쪽",
            "steps": [
              "네 번 돌면 위쪽으로 돌아옵니다.",
              "13÷4=3 나머지 1입니다.",
              "따라서 오른쪽입니다."
            ]
          },
          {
            "p": "위쪽을 가리키는 화살표를 시계 방향으로 90°씩 14번 돌렸습니다. 어느 방향을 가리키나요?",
            "a": "아래쪽",
            "steps": [
              "네 번 돌면 위쪽으로 돌아옵니다.",
              "14÷4=3 나머지 2입니다.",
              "따라서 아래쪽입니다."
            ]
          },
          {
            "p": "위쪽을 가리키는 화살표를 시계 방향으로 90°씩 15번 돌렸습니다. 어느 방향을 가리키나요?",
            "a": "왼쪽",
            "steps": [
              "네 번 돌면 위쪽으로 돌아옵니다.",
              "15÷4=3 나머지 3입니다.",
              "따라서 왼쪽입니다."
            ]
          },
          {
            "p": "위쪽을 가리키는 화살표를 시계 방향으로 90°씩 19번 돌렸습니다. 어느 방향을 가리키나요?",
            "a": "왼쪽",
            "steps": [
              "네 번 돌면 위쪽으로 돌아옵니다.",
              "19÷4=4 나머지 3입니다.",
              "따라서 왼쪽입니다."
            ]
          }
        ]
      },
      "13": {
        "id": "transfer-42-0-v2-2-13",
        "name": "밀기 전 빈칸 수",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "한 줄에 11칸이 있습니다. 왼쪽에서 5번째 칸의 단추를 오른쪽으로 4칸 밀었습니다. 단추의 오른쪽에는 빈칸이 몇 칸 있나요?",
            "a": "2칸",
            "steps": [
              "단추는 왼쪽에서 9번째에 있습니다.",
              "11−9=2(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 13칸이 있습니다. 왼쪽에서 6번째 칸의 단추를 오른쪽으로 4칸 밀었습니다. 단추의 오른쪽에는 빈칸이 몇 칸 있나요?",
            "a": "3칸",
            "steps": [
              "단추는 왼쪽에서 10번째에 있습니다.",
              "13−10=3(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 15칸이 있습니다. 왼쪽에서 7번째 칸의 단추를 오른쪽으로 4칸 밀었습니다. 단추의 오른쪽에는 빈칸이 몇 칸 있나요?",
            "a": "4칸",
            "steps": [
              "단추는 왼쪽에서 11번째에 있습니다.",
              "15−11=4(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 20칸이 있습니다. 왼쪽에서 11번째 칸의 단추를 오른쪽으로 4칸 밀었습니다. 단추의 오른쪽에는 빈칸이 몇 칸 있나요?",
            "a": "5칸",
            "steps": [
              "단추는 왼쪽에서 15번째에 있습니다.",
              "20−15=5(칸)입니다."
            ]
          }
        ]
      },
      "15": {
        "id": "transfer-42-0-v2-2-15",
        "name": "막대 높이의 비와 차",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "두 막대의 높이는 각각 5칸과 8칸입니다. 두 막대가 나타내는 수의 차는 9명입니다. 두 막대가 나타내는 인원은 모두 몇 명인가요?",
            "a": "39명",
            "steps": [
              "높이의 차는 3칸이므로 한 칸은 9÷3=3(명)입니다.",
              "13×3=39(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 각각 6칸과 9칸입니다. 두 막대가 나타내는 수의 차는 12명입니다. 두 막대가 나타내는 인원은 모두 몇 명인가요?",
            "a": "60명",
            "steps": [
              "높이의 차는 3칸이므로 한 칸은 12÷3=4(명)입니다.",
              "15×4=60(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 각각 7칸과 10칸입니다. 두 막대가 나타내는 수의 차는 15명입니다. 두 막대가 나타내는 인원은 모두 몇 명인가요?",
            "a": "85명",
            "steps": [
              "높이의 차는 3칸이므로 한 칸은 15÷3=5(명)입니다.",
              "17×5=85(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 각각 11칸과 14칸입니다. 두 막대가 나타내는 수의 차는 27명입니다. 두 막대가 나타내는 인원은 모두 몇 명인가요?",
            "a": "225명",
            "steps": [
              "높이의 차는 3칸이므로 한 칸은 27÷3=9(명)입니다.",
              "25×9=225(명)입니다."
            ]
          }
        ]
      },
      "21": {
        "id": "transfer-42-0-v2-2-21",
        "name": "단위를 바꾸어 비교",
        "unit": "큰 수",
        "variants": [
          {
            "p": "한 상자에 4만 장씩 넣은 카드 12상자와 44만 장을 비교하면 몇 장 차이인가요?",
            "a": "40000장",
            "steps": [
              "4만×12=48만입니다.",
              "48만−44만=4만이므로 40000장입니다."
            ]
          },
          {
            "p": "한 상자에 5만 장씩 넣은 카드 14상자와 65만 장을 비교하면 몇 장 차이인가요?",
            "a": "50000장",
            "steps": [
              "5만×14=70만입니다.",
              "70만−65만=5만이므로 50000장입니다."
            ]
          },
          {
            "p": "한 상자에 6만 장씩 넣은 카드 16상자와 90만 장을 비교하면 몇 장 차이인가요?",
            "a": "60000장",
            "steps": [
              "6만×16=96만입니다.",
              "96만−90만=6만이므로 60000장입니다."
            ]
          },
          {
            "p": "한 상자에 10만 장씩 넣은 카드 24상자와 230만 장을 비교하면 몇 장 차이인가요?",
            "a": "100000장",
            "steps": [
              "10만×24=240만입니다.",
              "240만−230만=10만이므로 100000장입니다."
            ]
          }
        ]
      },
      "23": {
        "id": "transfer-42-0-v2-2-23",
        "name": "거스름돈에서 개수 찾기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 개에 700원인 공책과 한 개에 500원인 연필 2개를 샀습니다. 9000원을 내고 1000원을 거슬러 받았다면 공책은 몇 권인가요?",
            "a": "10권",
            "steps": [
              "실제로 쓴 돈은 9000−1000=8000(원)입니다.",
              "연필 값은 500×2=1000(원)입니다.",
              "(8000−1000)÷700=10(권)입니다."
            ]
          },
          {
            "p": "한 개에 800원인 공책과 한 개에 600원인 연필 3개를 샀습니다. 11600원을 내고 1000원을 거슬러 받았다면 공책은 몇 권인가요?",
            "a": "11권",
            "steps": [
              "실제로 쓴 돈은 11600−1000=10600(원)입니다.",
              "연필 값은 600×3=1800(원)입니다.",
              "(10600−1800)÷800=11(권)입니다."
            ]
          },
          {
            "p": "한 개에 900원인 공책과 한 개에 700원인 연필 4개를 샀습니다. 14600원을 내고 1000원을 거슬러 받았다면 공책은 몇 권인가요?",
            "a": "12권",
            "steps": [
              "실제로 쓴 돈은 14600−1000=13600(원)입니다.",
              "연필 값은 700×4=2800(원)입니다.",
              "(13600−2800)÷900=12(권)입니다."
            ]
          },
          {
            "p": "한 개에 1300원인 공책과 한 개에 1100원인 연필 8개를 샀습니다. 30600원을 내고 1000원을 거슬러 받았다면 공책은 몇 권인가요?",
            "a": "16권",
            "steps": [
              "실제로 쓴 돈은 30600−1000=29600(원)입니다.",
              "연필 값은 1100×8=8800(원)입니다.",
              "(29600−8800)÷1300=16(권)입니다."
            ]
          }
        ]
      },
      "26": {
        "id": "transfer-42-0-v2-2-26",
        "name": "두 수의 곱을 비교하는 방법",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "두 곱 10×14와 12×12의 차는 얼마인가요?",
            "a": "4",
            "steps": [
              "10×14=140입니다.",
              "12×12=144입니다.",
              "144−140=4입니다."
            ]
          },
          {
            "p": "두 곱 11×15와 13×13의 차는 얼마인가요?",
            "a": "4",
            "steps": [
              "11×15=165입니다.",
              "13×13=169입니다.",
              "169−165=4입니다."
            ]
          },
          {
            "p": "두 곱 12×16와 14×14의 차는 얼마인가요?",
            "a": "4",
            "steps": [
              "12×16=192입니다.",
              "14×14=196입니다.",
              "196−192=4입니다."
            ]
          },
          {
            "p": "두 곱 16×20와 18×18의 차는 얼마인가요?",
            "a": "4",
            "steps": [
              "16×20=320입니다.",
              "18×18=324입니다.",
              "324−320=4입니다."
            ]
          }
        ]
      },
      "28": {
        "id": "transfer-42-0-v2-2-28",
        "name": "각도기의 눈금 읽기",
        "unit": "각도",
        "variants": [
          {
            "p": "반원 모양 각도기의 같은 쪽 눈금에서 두 변은 15°와 121°를 가리킵니다. 두 변이 이루는 각을 반으로 나누면 한 각의 크기는 몇 도인가요?",
            "a": "53°",
            "steps": [
              "두 눈금의 차를 구합니다.",
              "121°−15°=106°입니다.",
              "106°÷2=53°입니다."
            ]
          },
          {
            "p": "반원 모양 각도기의 같은 쪽 눈금에서 두 변은 16°와 124°를 가리킵니다. 두 변이 이루는 각을 반으로 나누면 한 각의 크기는 몇 도인가요?",
            "a": "54°",
            "steps": [
              "두 눈금의 차를 구합니다.",
              "124°−16°=108°입니다.",
              "108°÷2=54°입니다."
            ]
          },
          {
            "p": "반원 모양 각도기의 같은 쪽 눈금에서 두 변은 17°와 127°를 가리킵니다. 두 변이 이루는 각을 반으로 나누면 한 각의 크기는 몇 도인가요?",
            "a": "55°",
            "steps": [
              "두 눈금의 차를 구합니다.",
              "127°−17°=110°입니다.",
              "110°÷2=55°입니다."
            ]
          },
          {
            "p": "반원 모양 각도기의 같은 쪽 눈금에서 두 변은 21°와 139°를 가리킵니다. 두 변이 이루는 각을 반으로 나누면 한 각의 크기는 몇 도인가요?",
            "a": "59°",
            "steps": [
              "두 눈금의 차를 구합니다.",
              "139°−21°=118°입니다.",
              "118°÷2=59°입니다."
            ]
          }
        ]
      },
      "31": {
        "id": "transfer-42-0-v2-2-31",
        "name": "위아래 뒤집은 뒤 색칠된 칸",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 위아래로 뒤집고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "12칸",
            "steps": [
              "처음 색칠된 칸은 8개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 4개입니다.",
              "8×2−4=12(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 위아래로 뒤집고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "16칸",
            "steps": [
              "처음 색칠된 칸은 9개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "9×2−2=16(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 위아래로 뒤집고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "18칸",
            "steps": [
              "처음 색칠된 칸은 10개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "10×2−2=18(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 위아래로 뒤집고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "20칸",
            "steps": [
              "처음 색칠된 칸은 11개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "11×2−2=20(칸)입니다."
            ]
          }
        ]
      },
      "32": {
        "id": "transfer-42-0-v2-2-32",
        "name": "밀어 옮긴 뒤 대각선 위의 칸",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 1칸, 아래로 2칸 밀면 왼쪽 위에서 오른쪽 아래로 이어지는 대각선 위의 색칠한 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "2칸",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"28\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 16, 17, 24, 25, 32입니다.",
              "대각선 위의 번호는 1, 9, 17, 25, 33, 41, 49입니다. 이 중 2칸입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 2칸, 아래로 2칸 밀면 왼쪽 위에서 오른쪽 아래로 이어지는 대각선 위의 색칠한 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "3칸",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 17, 18, 25, 26, 33입니다.",
              "대각선 위의 번호는 1, 9, 17, 25, 33, 41, 49입니다. 이 중 3칸입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 2칸 밀면 왼쪽 위에서 오른쪽 아래로 이어지는 대각선 위의 색칠한 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "0칸",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 18, 19, 26, 27, 34입니다.",
              "대각선 위의 번호는 1, 9, 17, 25, 33, 41, 49입니다. 이 중 0칸입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 4칸, 아래로 2칸 밀면 왼쪽 위에서 오른쪽 아래로 이어지는 대각선 위의 색칠한 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "0칸",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 19, 20, 27, 28, 35, 26입니다.",
              "대각선 위의 번호는 1, 9, 17, 25, 33, 41, 49입니다. 이 중 0칸입니다."
            ]
          }
        ]
      },
      "33": {
        "id": "transfer-42-0-v2-2-33",
        "name": "돌려 만든 무늬 수",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "정사각형 종이의 네 모서리에 서로 다른 색의 점이 하나씩 있습니다. 처음 모양을 포함해 시계 방향으로 90°씩 13번 돌리는 동안 서로 다른 모양은 모두 몇 가지인가요?",
            "a": "4",
            "steps": [
              "점의 색이 모두 달라 90°씩 돌릴 때마다 다른 모양이 됩니다.",
              "네 번 돌면 처음 모양이 다시 나옵니다.",
              "따라서 서로 다른 모양은 4가지입니다."
            ]
          },
          {
            "p": "정사각형 종이의 네 모서리에 서로 다른 색의 점이 하나씩 있습니다. 처음 모양을 포함해 시계 방향으로 90°씩 14번 돌리는 동안 서로 다른 모양은 모두 몇 가지인가요?",
            "a": "4",
            "steps": [
              "점의 색이 모두 달라 90°씩 돌릴 때마다 다른 모양이 됩니다.",
              "네 번 돌면 처음 모양이 다시 나옵니다.",
              "따라서 서로 다른 모양은 4가지입니다."
            ]
          },
          {
            "p": "정사각형 종이의 네 모서리에 서로 다른 색의 점이 하나씩 있습니다. 처음 모양을 포함해 시계 방향으로 90°씩 15번 돌리는 동안 서로 다른 모양은 모두 몇 가지인가요?",
            "a": "4",
            "steps": [
              "점의 색이 모두 달라 90°씩 돌릴 때마다 다른 모양이 됩니다.",
              "네 번 돌면 처음 모양이 다시 나옵니다.",
              "따라서 서로 다른 모양은 4가지입니다."
            ]
          },
          {
            "p": "정사각형 종이의 네 모서리에 서로 다른 색의 점이 하나씩 있습니다. 처음 모양을 포함해 시계 방향으로 90°씩 19번 돌리는 동안 서로 다른 모양은 모두 몇 가지인가요?",
            "a": "4",
            "steps": [
              "점의 색이 모두 달라 90°씩 돌릴 때마다 다른 모양이 됩니다.",
              "네 번 돌면 처음 모양이 다시 나옵니다.",
              "따라서 서로 다른 모양은 4가지입니다."
            ]
          }
        ]
      },
      "34": {
        "id": "transfer-42-0-v2-2-34",
        "name": "막대에서 목표까지 부족한 양",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 반에서 모은 캔 수입니다. 각 반의 목표가 12개일 때, 목표에 못 미친 반에서 더 모아야 할 캔은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 8개, 나 12개, 다 6개, 라 14개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">4</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">8</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">12</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">16</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">20</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "10개",
            "steps": [
              "가 반은 12−8=4(개) 부족합니다.",
              "다 반은 12−6=6(개) 부족합니다.",
              "4+6=10(개)입니다."
            ]
          },
          {
            "p": "네 반에서 모은 캔 수입니다. 각 반의 목표가 18개일 때, 목표에 못 미친 반에서 더 모아야 할 캔은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 12개, 나 18개, 다 9개, 라 21개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">6</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">12</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">18</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">24</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">30</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "15개",
            "steps": [
              "가 반은 18−12=6(개) 부족합니다.",
              "다 반은 18−9=9(개) 부족합니다.",
              "6+9=15(개)입니다."
            ]
          },
          {
            "p": "네 반에서 모은 캔 수입니다. 각 반의 목표가 24개일 때, 목표에 못 미친 반에서 더 모아야 할 캔은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 16개, 나 24개, 다 12개, 라 28개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "20개",
            "steps": [
              "가 반은 24−16=8(개) 부족합니다.",
              "다 반은 24−12=12(개) 부족합니다.",
              "8+12=20(개)입니다."
            ]
          },
          {
            "p": "네 반에서 모은 캔 수입니다. 각 반의 목표가 48개일 때, 목표에 못 미친 반에서 더 모아야 할 캔은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 32개, 나 48개, 다 24개, 라 56개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "40개",
            "steps": [
              "가 반은 48−32=16(개) 부족합니다.",
              "다 반은 48−24=24(개) 부족합니다.",
              "16+24=40(개)입니다."
            ]
          }
        ]
      },
      "35": {
        "id": "transfer-42-0-v2-2-35",
        "name": "막대의 일부만 합치기",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 모둠이 모은 카드 수입니다. 가와 다 모둠은 모은 것 중 절반을, 나와 라 모둠은 모두 냈습니다. 낸 카드는 모두 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 12장, 나 8장, 다 4장, 라 16장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">4</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">8</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">12</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">16</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">20</text><rect x=\"52\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "32장",
            "steps": [
              "가와 다 모둠은 (12+4)÷2=8(장)입니다.",
              "나와 라 모둠은 8+16=24(장)입니다.",
              "8+24=32(장)입니다."
            ]
          },
          {
            "p": "네 모둠이 모은 카드 수입니다. 가와 다 모둠은 모은 것 중 절반을, 나와 라 모둠은 모두 냈습니다. 낸 카드는 모두 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 18장, 나 12장, 다 6장, 라 24장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">6</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">12</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">18</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">24</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">30</text><rect x=\"52\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "48장",
            "steps": [
              "가와 다 모둠은 (18+6)÷2=12(장)입니다.",
              "나와 라 모둠은 12+24=36(장)입니다.",
              "12+36=48(장)입니다."
            ]
          },
          {
            "p": "네 모둠이 모은 카드 수입니다. 가와 다 모둠은 모은 것 중 절반을, 나와 라 모둠은 모두 냈습니다. 낸 카드는 모두 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 24장, 나 16장, 다 8장, 라 32장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "64장",
            "steps": [
              "가와 다 모둠은 (24+8)÷2=16(장)입니다.",
              "나와 라 모둠은 16+32=48(장)입니다.",
              "16+48=64(장)입니다."
            ]
          },
          {
            "p": "네 모둠이 모은 카드 수입니다. 가와 다 모둠은 모은 것 중 절반을, 나와 라 모둠은 모두 냈습니다. 낸 카드는 모두 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 48장, 나 32장, 다 16장, 라 64장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "128장",
            "steps": [
              "가와 다 모둠은 (48+16)÷2=32(장)입니다.",
              "나와 라 모둠은 32+64=96(장)입니다.",
              "32+96=128(장)입니다."
            ]
          }
        ]
      },
      "36": {
        "id": "transfer-42-0-v2-2-36",
        "name": "자료가 빠진 막대의 높이",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "세 막대의 높이가 각각 6칸, 8칸, 4칸입니다. 가장 높은 막대가 104개를 나타낸다면 나머지 두 막대가 나타내는 수의 합은 얼마인가요?",
            "a": "130개",
            "steps": [
              "104÷8=13이므로 한 칸은 13개입니다.",
              "(6+4)×13=130(개)입니다."
            ]
          },
          {
            "p": "세 막대의 높이가 각각 7칸, 9칸, 5칸입니다. 가장 높은 막대가 126개를 나타낸다면 나머지 두 막대가 나타내는 수의 합은 얼마인가요?",
            "a": "168개",
            "steps": [
              "126÷9=14가므로 한 칸은 14개입니다.",
              "(7+5)×14=168(개)입니다."
            ]
          },
          {
            "p": "세 막대의 높이가 각각 8칸, 10칸, 6칸입니다. 가장 높은 막대가 150개를 나타낸다면 나머지 두 막대가 나타내는 수의 합은 얼마인가요?",
            "a": "210개",
            "steps": [
              "150÷10=15가므로 한 칸은 15개입니다.",
              "(8+6)×15=210(개)입니다."
            ]
          },
          {
            "p": "세 막대의 높이가 각각 12칸, 14칸, 10칸입니다. 가장 높은 막대가 266개를 나타낸다면 나머지 두 막대가 나타내는 수의 합은 얼마인가요?",
            "a": "418개",
            "steps": [
              "266÷14=19가므로 한 칸은 19개입니다.",
              "(12+10)×19=418(개)입니다."
            ]
          }
        ]
      },
      "37": {
        "id": "transfer-42-0-v2-2-37",
        "name": "정사각형을 이어 붙인 성냥개비",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "성냥개비로 정사각형을 가로로 10개 이어 붙입니다. 이웃한 두 정사각형은 한 변을 함께 씁니다. 성냥개비는 모두 몇 개인가요?",
            "a": "31개",
            "steps": [
              "처음에는 4개가 필요합니다.",
              "다음부터는 한 변을 함께 쓰므로 3개씩 더 필요합니다.",
              "4+3×9=31(개)입니다."
            ]
          },
          {
            "p": "성냥개비로 정사각형을 가로로 11개 이어 붙입니다. 이웃한 두 정사각형은 한 변을 함께 씁니다. 성냥개비는 모두 몇 개인가요?",
            "a": "34개",
            "steps": [
              "처음에는 4개가 필요합니다.",
              "다음부터는 한 변을 함께 쓰므로 3개씩 더 필요합니다.",
              "4+3×10=34(개)입니다."
            ]
          },
          {
            "p": "성냥개비로 정사각형을 가로로 12개 이어 붙입니다. 이웃한 두 정사각형은 한 변을 함께 씁니다. 성냥개비는 모두 몇 개인가요?",
            "a": "37개",
            "steps": [
              "처음에는 4개가 필요합니다.",
              "다음부터는 한 변을 함께 쓰므로 3개씩 더 필요합니다.",
              "4+3×11=37(개)입니다."
            ]
          },
          {
            "p": "성냥개비로 정사각형을 가로로 16개 이어 붙입니다. 이웃한 두 정사각형은 한 변을 함께 씁니다. 성냥개비는 모두 몇 개인가요?",
            "a": "49개",
            "steps": [
              "처음에는 4개가 필요합니다.",
              "다음부터는 한 변을 함께 쓰므로 3개씩 더 필요합니다.",
              "4+3×15=49(개)입니다."
            ]
          }
        ]
      },
      "38": {
        "id": "transfer-42-0-v2-2-38",
        "name": "두 약속을 차례로 적용하기",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "어떤 수에 3을 더하고 2를 곱하는 일을 두 번 했더니 34가 되었습니다. 처음 수를 구하세요.",
            "a": "4",
            "steps": [
              "마지막에 한 일을 거꾸로 되돌립니다.",
              "34÷2−3=14입니다.",
              "14÷2−3=4입니다."
            ]
          },
          {
            "p": "어떤 수에 3을 더하고 2를 곱하는 일을 두 번 했더니 38이 되었습니다. 처음 수를 구하세요.",
            "a": "5",
            "steps": [
              "마지막에 한 일을 거꾸로 되돌립니다.",
              "38÷2−3=16입니다.",
              "16÷2−3=5입니다."
            ]
          },
          {
            "p": "어떤 수에 3을 더하고 2를 곱하는 일을 두 번 했더니 42가 되었습니다. 처음 수를 구하세요.",
            "a": "6",
            "steps": [
              "마지막에 한 일을 거꾸로 되돌립니다.",
              "42÷2−3=18입니다.",
              "18÷2−3=6입니다."
            ]
          },
          {
            "p": "어떤 수에 3을 더하고 2를 곱하는 일을 두 번 했더니 58이 되었습니다. 처음 수를 구하세요.",
            "a": "10",
            "steps": [
              "마지막에 한 일을 거꾸로 되돌립니다.",
              "58÷2−3=26입니다.",
              "26÷2−3=10입니다."
            ]
          }
        ]
      },
      "40": {
        "id": "transfer-42-0-v2-2-40",
        "name": "곱셈표에서 빈칸 찾기",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "곱셈표에서 가로로 이웃한 세 칸에 15, □, 25가 차례로 있습니다. □에 들어갈 수는 얼마인가요?",
            "a": "20",
            "steps": [
              "이웃한 칸 사이의 차는 같습니다.",
              "(25−15)÷2=5입니다.",
              "15+5=20입니다."
            ]
          },
          {
            "p": "곱셈표에서 가로로 이웃한 세 칸에 24, □, 36이 차례로 있습니다. □에 들어갈 수는 얼마인가요?",
            "a": "30",
            "steps": [
              "이웃한 칸 사이의 차는 같습니다.",
              "(36−24)÷2=6입니다.",
              "24+6=30입니다."
            ]
          },
          {
            "p": "곱셈표에서 가로로 이웃한 세 칸에 35, □, 49가 차례로 있습니다. □에 들어갈 수는 얼마인가요?",
            "a": "42",
            "steps": [
              "이웃한 칸 사이의 차는 같습니다.",
              "(49−35)÷2=7입니다.",
              "35+7=42입니다."
            ]
          },
          {
            "p": "곱셈표에서 가로로 이웃한 세 칸에 99, □, 121이 차례로 있습니다. □에 들어갈 수는 얼마인가요?",
            "a": "110",
            "steps": [
              "이웃한 칸 사이의 차는 같습니다.",
              "(121−99)÷2=11입니다.",
              "99+11=110입니다."
            ]
          }
        ]
      }
    },
    {
      "3": {
        "id": "transfer-42-0-v2-3-3",
        "name": "남는 묶음의 재포장",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "귤 115개를 11개씩 봉지에 담고 남은 귤은 낱개로 둡니다. 봉지 4개를 풀어 낱개와 합친 뒤 5개씩 담으면 가득 찬 봉지는 몇 개인가요?",
            "a": "9개",
            "steps": [
              "처음에 남은 낱개는 5개입니다.",
              "11×4+5=49(개)입니다.",
              "49÷5=9 나머지 4가므로 9개입니다."
            ]
          },
          {
            "p": "귤 137개를 12개씩 봉지에 담고 남은 귤은 낱개로 둡니다. 봉지 5개를 풀어 낱개와 합친 뒤 5개씩 담으면 가득 찬 봉지는 몇 개인가요?",
            "a": "13개",
            "steps": [
              "처음에 남은 낱개는 5개입니다.",
              "12×5+5=65(개)입니다.",
              "65÷5=13 나머지 0이므로 13개입니다."
            ]
          },
          {
            "p": "귤 161개를 13개씩 봉지에 담고 남은 귤은 낱개로 둡니다. 봉지 6개를 풀어 낱개와 합친 뒤 5개씩 담으면 가득 찬 봉지는 몇 개인가요?",
            "a": "16개",
            "steps": [
              "처음에 남은 낱개는 5개입니다.",
              "13×6+5=83(개)입니다.",
              "83÷5=16 나머지 3이므로 16개입니다."
            ]
          },
          {
            "p": "귤 277개를 17개씩 봉지에 담고 남은 귤은 낱개로 둡니다. 봉지 10개를 풀어 낱개와 합친 뒤 5개씩 담으면 가득 찬 봉지는 몇 개인가요?",
            "a": "35개",
            "steps": [
              "처음에 남은 낱개는 5개입니다.",
              "17×10+5=175(개)입니다.",
              "175÷5=35 나머지 0이므로 35개입니다."
            ]
          }
        ]
      },
      "4": {
        "id": "transfer-42-0-v2-3-4",
        "name": "두 나눗셈의 몫 비교",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "같은 수를 18로 나누면 몫은 10이고 나머지는 9입니다. 이 수를 9로 나눈 몫을 구하세요.",
            "a": "21",
            "steps": [
              "18×10+9=189입니다.",
              "189÷9=21 나머지 0입니다."
            ]
          },
          {
            "p": "같은 수를 19로 나누면 몫은 11이고 나머지는 10입니다. 이 수를 10으로 나눈 몫을 구하세요.",
            "a": "21",
            "steps": [
              "19×11+10=219입니다.",
              "219÷10=21 나머지 9입니다."
            ]
          },
          {
            "p": "같은 수를 20으로 나누면 몫은 12가고 나머지는 11입니다. 이 수를 11로 나눈 몫을 구하세요.",
            "a": "22",
            "steps": [
              "20×12+11=251입니다.",
              "251÷11=22 나머지 9입니다."
            ]
          },
          {
            "p": "같은 수를 24로 나누면 몫은 16이고 나머지는 15입니다. 이 수를 15로 나눈 몫을 구하세요.",
            "a": "26",
            "steps": [
              "24×16+15=399입니다.",
              "399÷15=26 나머지 9입니다."
            ]
          }
        ]
      },
      "5": {
        "id": "transfer-42-0-v2-3-5",
        "name": "두 기계의 작업 시간",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 시간에 5개를 만드는 기계와 12개를 만드는 기계를 함께 켰습니다. 51개를 만들려면 몇 시간이 걸리나요?",
            "a": "3시간",
            "steps": [
              "두 기계가 한 시간에 만드는 수는 5+12=17(개)입니다.",
              "51÷17=3(시간)입니다."
            ]
          },
          {
            "p": "한 시간에 6개를 만드는 기계와 13개를 만드는 기계를 함께 켰습니다. 76개를 만들려면 몇 시간이 걸리나요?",
            "a": "4시간",
            "steps": [
              "두 기계가 한 시간에 만드는 수는 6+13=19(개)입니다.",
              "76÷19=4(시간)입니다."
            ]
          },
          {
            "p": "한 시간에 7개를 만드는 기계와 14개를 만드는 기계를 함께 켰습니다. 105개를 만들려면 몇 시간이 걸리나요?",
            "a": "5시간",
            "steps": [
              "두 기계가 한 시간에 만드는 수는 7+14=21(개)입니다.",
              "105÷21=5(시간)입니다."
            ]
          },
          {
            "p": "한 시간에 11개를 만드는 기계와 18개를 만드는 기계를 함께 켰습니다. 261개를 만들려면 몇 시간이 걸리나요?",
            "a": "9시간",
            "steps": [
              "두 기계가 한 시간에 만드는 수는 11+18=29(개)입니다.",
              "261÷29=9(시간)입니다."
            ]
          }
        ]
      },
      "6": {
        "id": "transfer-42-0-v2-3-6",
        "name": "두 번 나누어 주고 남은 수",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "색종이를 6명에게 8장씩 나누어 주고 남은 16장을 다시 3명에게 똑같이 나누어 주고 남은 것은 따로 두었습니다. 두 번째에 한 명이 받은 수를 첫 번째에 한 명이 받은 수와 합하면 몇 장인가요?",
            "a": "13장",
            "steps": [
              "두 번째에는 3명에게 나누어 줍니다.",
              "16÷3=5 나머지 1입니다.",
              "8+5=13(장)입니다."
            ]
          },
          {
            "p": "색종이를 7명에게 9장씩 나누어 주고 남은 17장을 다시 3명에게 똑같이 나누어 주고 남은 것은 따로 두었습니다. 두 번째에 한 명이 받은 수를 첫 번째에 한 명이 받은 수와 합하면 몇 장인가요?",
            "a": "14장",
            "steps": [
              "두 번째에는 3명에게 나누어 줍니다.",
              "17÷3=5 나머지 2입니다.",
              "9+5=14(장)입니다."
            ]
          },
          {
            "p": "색종이를 8명에게 10장씩 나누어 주고 남은 18장을 다시 3명에게 똑같이 나누어 주고 남은 것은 따로 두었습니다. 두 번째에 한 명이 받은 수를 첫 번째에 한 명이 받은 수와 합하면 몇 장인가요?",
            "a": "16장",
            "steps": [
              "두 번째에는 3명에게 나누어 줍니다.",
              "18÷3=6 나머지 0입니다.",
              "10+6=16(장)입니다."
            ]
          },
          {
            "p": "색종이를 12명에게 14장씩 나누어 주고 남은 22장을 다시 3명에게 똑같이 나누어 주고 남은 것은 따로 두었습니다. 두 번째에 한 명이 받은 수를 첫 번째에 한 명이 받은 수와 합하면 몇 장인가요?",
            "a": "21장",
            "steps": [
              "두 번째에는 3명에게 나누어 줍니다.",
              "22÷3=7 나머지 1입니다.",
              "14+7=21(장)입니다."
            ]
          }
        ]
      },
      "10": {
        "id": "transfer-42-0-v2-3-10",
        "name": "평각을 나눈 세 각의 차",
        "unit": "각도",
        "variants": [
          {
            "p": "평각을 세 각으로 나누었습니다. 첫째 각은 35°이고 둘째 각은 첫째 각의 2배입니다. 셋째 각과 첫째 각의 크기 차이는 몇 도인가요?",
            "a": "40°",
            "steps": [
              "둘째 각은 35°×2=70°입니다.",
              "셋째 각은 180°−35°−70°=75°입니다.",
              "75°−35°=40°입니다."
            ]
          },
          {
            "p": "평각을 세 각으로 나누었습니다. 첫째 각은 36°이고 둘째 각은 첫째 각의 2배입니다. 셋째 각과 첫째 각의 크기 차이는 몇 도인가요?",
            "a": "36°",
            "steps": [
              "둘째 각은 36°×2=72°입니다.",
              "셋째 각은 180°−36°−72°=72°입니다.",
              "72°−36°=36°입니다."
            ]
          },
          {
            "p": "평각을 세 각으로 나누었습니다. 첫째 각은 37°이고 둘째 각은 첫째 각의 2배입니다. 셋째 각과 첫째 각의 크기 차이는 몇 도인가요?",
            "a": "32°",
            "steps": [
              "둘째 각은 37°×2=74°입니다.",
              "셋째 각은 180°−37°−74°=69°입니다.",
              "69°−37°=32°입니다."
            ]
          },
          {
            "p": "평각을 세 각으로 나누었습니다. 첫째 각은 41°이고 둘째 각은 첫째 각의 2배입니다. 셋째 각과 첫째 각의 크기 차이는 몇 도인가요?",
            "a": "16°",
            "steps": [
              "둘째 각은 41°×2=82°입니다.",
              "셋째 각은 180°−41°−82°=57°입니다.",
              "57°−41°=16°입니다."
            ]
          }
        ]
      },
      "11": {
        "id": "transfer-42-0-v2-3-11",
        "name": "반 바퀴 돌린 별 사이의 간격",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "한 줄에 12개의 칸이 있습니다. 왼쪽에서 3번째 칸과 5번째 칸에 별이 있습니다. 종이를 180° 돌리면 별 사이에는 빈칸이 몇 칸 있나요?",
            "a": "1칸",
            "steps": [
              "돌려도 두 별 사이의 칸 수는 같습니다.",
              "5−3−1=1(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 13개의 칸이 있습니다. 왼쪽에서 4번째 칸과 7번째 칸에 별이 있습니다. 종이를 180° 돌리면 별 사이에는 빈칸이 몇 칸 있나요?",
            "a": "2칸",
            "steps": [
              "돌려도 두 별 사이의 칸 수는 같습니다.",
              "7−4−1=2(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 14개의 칸이 있습니다. 왼쪽에서 5번째 칸과 9번째 칸에 별이 있습니다. 종이를 180° 돌리면 별 사이에는 빈칸이 몇 칸 있나요?",
            "a": "3칸",
            "steps": [
              "돌려도 두 별 사이의 칸 수는 같습니다.",
              "9−5−1=3(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 18개의 칸이 있습니다. 왼쪽에서 9번째 칸과 14번째 칸에 별이 있습니다. 종이를 180° 돌리면 별 사이에는 빈칸이 몇 칸 있나요?",
            "a": "4칸",
            "steps": [
              "돌려도 두 별 사이의 칸 수는 같습니다.",
              "14−9−1=4(칸)입니다."
            ]
          }
        ]
      },
      "13": {
        "id": "transfer-42-0-v2-3-13",
        "name": "뒤집은 뒤의 글자 순서",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "한 줄로 놓인 11장의 카드에 왼쪽부터 1부터 11까지 번호를 썼습니다. 카드의 순서를 좌우로 뒤집으면 왼쪽에서 4번째 카드의 번호는 얼마인가요?",
            "a": "8",
            "steps": [
              "왼쪽에서 4번째는 원래 오른쪽에서 4번째입니다.",
              "11−4+1=8입니다."
            ]
          },
          {
            "p": "한 줄로 놓인 13장의 카드에 왼쪽부터 1부터 13까지 번호를 썼습니다. 카드의 순서를 좌우로 뒤집으면 왼쪽에서 5번째 카드의 번호는 얼마인가요?",
            "a": "9",
            "steps": [
              "왼쪽에서 5번째는 원래 오른쪽에서 5번째입니다.",
              "13−5+1=9입니다."
            ]
          },
          {
            "p": "한 줄로 놓인 15장의 카드에 왼쪽부터 1부터 15까지 번호를 썼습니다. 카드의 순서를 좌우로 뒤집으면 왼쪽에서 6번째 카드의 번호는 얼마인가요?",
            "a": "10",
            "steps": [
              "왼쪽에서 6번째는 원래 오른쪽에서 6번째입니다.",
              "15−6+1=10입니다."
            ]
          },
          {
            "p": "한 줄로 놓인 23장의 카드에 왼쪽부터 1부터 23까지 번호를 썼습니다. 카드의 순서를 좌우로 뒤집으면 왼쪽에서 10번째 카드의 번호는 얼마인가요?",
            "a": "14",
            "steps": [
              "왼쪽에서 10번째는 원래 오른쪽에서 10번째입니다.",
              "23−10+1=14입니다."
            ]
          }
        ]
      },
      "16": {
        "id": "transfer-42-0-v2-3-16",
        "name": "그림에서 눈금의 생략",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "두 막대의 높이가 각각 5칸과 13칸입니다. 첫째 막대는 15개를 나타냅니다. 둘째 막대는 첫째 막대보다 몇 개 더 많나요?",
            "a": "24개",
            "steps": [
              "한 칸은 15÷5=3(개)입니다.",
              "(13−5)×3=24(개)입니다."
            ]
          },
          {
            "p": "두 막대의 높이가 각각 6칸과 14칸입니다. 첫째 막대는 24개를 나타냅니다. 둘째 막대는 첫째 막대보다 몇 개 더 많나요?",
            "a": "32개",
            "steps": [
              "한 칸은 24÷6=4(개)입니다.",
              "(14−6)×4=32(개)입니다."
            ]
          },
          {
            "p": "두 막대의 높이가 각각 7칸과 15칸입니다. 첫째 막대는 35개를 나타냅니다. 둘째 막대는 첫째 막대보다 몇 개 더 많나요?",
            "a": "40개",
            "steps": [
              "한 칸은 35÷7=5(개)입니다.",
              "(15−7)×5=40(개)입니다."
            ]
          },
          {
            "p": "두 막대의 높이가 각각 11칸과 19칸입니다. 첫째 막대는 99개를 나타냅니다. 둘째 막대는 첫째 막대보다 몇 개 더 많나요?",
            "a": "72개",
            "steps": [
              "한 칸은 99÷11=9(개)입니다.",
              "(19−11)×9=72(개)입니다."
            ]
          }
        ]
      },
      "21": {
        "id": "transfer-42-0-v2-3-21",
        "name": "큰 수에서 빠진 자릿값",
        "unit": "큰 수",
        "variants": [
          {
            "p": "어떤 수에서 25만을 빼야 할 것을 7만을 빼서 10억이 되었습니다. 바르게 계산한 수를 만 단위로 나타내세요.",
            "a": "99982만",
            "steps": [
              "10억은 100000만입니다.",
              "처음 수는 100000만+7만=100007만입니다.",
              "100007만−25만=99982만입니다."
            ]
          },
          {
            "p": "어떤 수에서 26만을 빼야 할 것을 8만을 빼서 11억이 되었습니다. 바르게 계산한 수를 만 단위로 나타내세요.",
            "a": "109982만",
            "steps": [
              "11억은 110000만입니다.",
              "처음 수는 110000만+8만=110008만입니다.",
              "110008만−26만=109982만입니다."
            ]
          },
          {
            "p": "어떤 수에서 27만을 빼야 할 것을 9만을 빼서 12억이 되었습니다. 바르게 계산한 수를 만 단위로 나타내세요.",
            "a": "119982만",
            "steps": [
              "12억은 120000만입니다.",
              "처음 수는 120000만+9만=120009만입니다.",
              "120009만−27만=119982만입니다."
            ]
          },
          {
            "p": "어떤 수에서 31만을 빼야 할 것을 13만을 빼서 16억이 되었습니다. 바르게 계산한 수를 만 단위로 나타내세요.",
            "a": "159982만",
            "steps": [
              "16억은 160000만입니다.",
              "처음 수는 160000만+13만=160013만입니다.",
              "160013만−31만=159982만입니다."
            ]
          }
        ]
      },
      "23": {
        "id": "transfer-42-0-v2-3-23",
        "name": "모둠별 자리 수",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "학생 63명이 한 모둠에 6명씩 앉습니다. 한 모둠에 책상 2개씩을 놓는다면 책상은 적어도 몇 개인가요?",
            "a": "22개",
            "steps": [
              "63÷6=10 나머지 3입니다.",
              "남는 3명도 한 모둠이므로 11모둠입니다.",
              "11×2=22(개)입니다."
            ]
          },
          {
            "p": "학생 69명이 한 모둠에 6명씩 앉습니다. 한 모둠에 책상 2개씩을 놓는다면 책상은 적어도 몇 개인가요?",
            "a": "24개",
            "steps": [
              "69÷6=11 나머지 3입니다.",
              "남는 3명도 한 모둠이므로 12모둠입니다.",
              "12×2=24(개)입니다."
            ]
          },
          {
            "p": "학생 75명이 한 모둠에 6명씩 앉습니다. 한 모둠에 책상 2개씩을 놓는다면 책상은 적어도 몇 개인가요?",
            "a": "26개",
            "steps": [
              "75÷6=12 나머지 3입니다.",
              "남는 3명도 한 모둠이므로 13모둠입니다.",
              "13×2=26(개)입니다."
            ]
          },
          {
            "p": "학생 99명이 한 모둠에 6명씩 앉습니다. 한 모둠에 책상 2개씩을 놓는다면 책상은 적어도 몇 개인가요?",
            "a": "34개",
            "steps": [
              "99÷6=16 나머지 3입니다.",
              "남는 3명도 한 모둠이므로 17모둠입니다.",
              "17×2=34(개)입니다."
            ]
          }
        ]
      },
      "26": {
        "id": "transfer-42-0-v2-3-26",
        "name": "같은 양을 옮겨 담기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "큰 통에 10L, 작은 통에 2L의 물이 있습니다. 큰 통에서 작은 통으로 몇 L를 옮기면 두 통에 물이 똑같이 남나요?",
            "a": "4L",
            "steps": [
              "두 통의 물의 차는 10−2=8(L)입니다.",
              "1L를 옮기면 차가 2L 줄어듭니다.",
              "8÷2=4(L)입니다."
            ]
          },
          {
            "p": "큰 통에 11L, 작은 통에 3L의 물이 있습니다. 큰 통에서 작은 통으로 몇 L를 옮기면 두 통에 물이 똑같이 남나요?",
            "a": "4L",
            "steps": [
              "두 통의 물의 차는 11−3=8(L)입니다.",
              "1L를 옮기면 차가 2L 줄어듭니다.",
              "8÷2=4(L)입니다."
            ]
          },
          {
            "p": "큰 통에 12L, 작은 통에 4L의 물이 있습니다. 큰 통에서 작은 통으로 몇 L를 옮기면 두 통에 물이 똑같이 남나요?",
            "a": "4L",
            "steps": [
              "두 통의 물의 차는 12−4=8(L)입니다.",
              "1L를 옮기면 차가 2L 줄어듭니다.",
              "8÷2=4(L)입니다."
            ]
          },
          {
            "p": "큰 통에 16L, 작은 통에 8L의 물이 있습니다. 큰 통에서 작은 통으로 몇 L를 옮기면 두 통에 물이 똑같이 남나요?",
            "a": "4L",
            "steps": [
              "두 통의 물의 차는 16−8=8(L)입니다.",
              "1L를 옮기면 차가 2L 줄어듭니다.",
              "8÷2=4(L)입니다."
            ]
          }
        ]
      },
      "28": {
        "id": "transfer-42-0-v2-3-28",
        "name": "삼각형의 바깥 각과 안쪽 각",
        "unit": "각도",
        "variants": [
          {
            "p": "삼각형의 한 꼭짓점에서 한 변을 연장했더니 바깥 각이 125°입니다. 이 꼭짓점이 아닌 다른 꼭짓점의 안쪽 각이 60°라면 남은 안쪽 각은 몇 도인가요?",
            "a": "65°",
            "steps": [
              "연장한 곳의 안쪽 각은 180°−125°=55°입니다.",
              "180°−55°−60°=65°입니다."
            ]
          },
          {
            "p": "삼각형의 한 꼭짓점에서 한 변을 연장했더니 바깥 각이 126°입니다. 이 꼭짓점이 아닌 다른 꼭짓점의 안쪽 각이 62°라면 남은 안쪽 각은 몇 도인가요?",
            "a": "64°",
            "steps": [
              "연장한 곳의 안쪽 각은 180°−126°=54°입니다.",
              "180°−54°−62°=64°입니다."
            ]
          },
          {
            "p": "삼각형의 한 꼭짓점에서 한 변을 연장했더니 바깥 각이 127°입니다. 이 꼭짓점이 아닌 다른 꼭짓점의 안쪽 각이 64°라면 남은 안쪽 각은 몇 도인가요?",
            "a": "63°",
            "steps": [
              "연장한 곳의 안쪽 각은 180°−127°=53°입니다.",
              "180°−53°−64°=63°입니다."
            ]
          },
          {
            "p": "삼각형의 한 꼭짓점에서 한 변을 연장했더니 바깥 각이 131°입니다. 이 꼭짓점이 아닌 다른 꼭짓점의 안쪽 각이 72°라면 남은 안쪽 각은 몇 도인가요?",
            "a": "59°",
            "steps": [
              "연장한 곳의 안쪽 각은 180°−131°=49°입니다.",
              "180°−49°−72°=59°입니다."
            ]
          }
        ]
      },
      "31": {
        "id": "transfer-42-0-v2-3-31",
        "name": "회전한 도형의 겹친 칸",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 시계 방향으로 90° 돌리고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "4칸",
            "steps": [
              "처음 색칠된 칸은 8개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 4개입니다.",
              "답은 4칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 시계 방향으로 90° 돌리고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "4칸",
            "steps": [
              "처음 색칠된 칸은 9개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 4개입니다.",
              "답은 4칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 시계 방향으로 90° 돌리고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "4칸",
            "steps": [
              "처음 색칠된 칸은 10개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 4개입니다.",
              "답은 4칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 시계 방향으로 90° 돌리고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "4칸",
            "steps": [
              "처음 색칠된 칸은 11개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"196\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 4개입니다.",
              "답은 4칸입니다."
            ]
          }
        ]
      },
      "32": {
        "id": "transfer-42-0-v2-3-32",
        "name": "밀기와 가장 큰 번호",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 1칸, 아래로 2칸 밀면 색칠한 칸 중 가장 큰 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "32",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"28\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 16, 17, 24, 25, 32입니다.",
              "가장 큰 수는 32입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 2칸, 아래로 2칸 밀면 색칠한 칸 중 가장 큰 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "33",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 17, 18, 25, 26, 33입니다.",
              "가장 큰 수는 33입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 2칸 밀면 색칠한 칸 중 가장 큰 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "34",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 18, 19, 26, 27, 34입니다.",
              "가장 큰 수는 34입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 4칸, 아래로 2칸 밀면 색칠한 칸 중 가장 큰 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "35",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 19, 20, 27, 28, 35, 26입니다.",
              "가장 큰 수는 35입니다."
            ]
          }
        ]
      },
      "33": {
        "id": "transfer-42-0-v2-3-33",
        "name": "회전한 도형의 방향",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "오른쪽을 향한 화살표를 시계 반대 방향으로 90°씩 12번 돌렸습니다. 마지막에 어느 방향을 가리키나요?",
            "a": "오른쪽",
            "steps": [
              "네 번 돌면 처음 방향입니다.",
              "12÷4=3 나머지 0입니다.",
              "따라서 오른쪽입니다."
            ]
          },
          {
            "p": "오른쪽을 향한 화살표를 시계 반대 방향으로 90°씩 13번 돌렸습니다. 마지막에 어느 방향을 가리키나요?",
            "a": "위쪽",
            "steps": [
              "네 번 돌면 처음 방향입니다.",
              "13÷4=3 나머지 1입니다.",
              "따라서 위쪽입니다."
            ]
          },
          {
            "p": "오른쪽을 향한 화살표를 시계 반대 방향으로 90°씩 14번 돌렸습니다. 마지막에 어느 방향을 가리키나요?",
            "a": "왼쪽",
            "steps": [
              "네 번 돌면 처음 방향입니다.",
              "14÷4=3 나머지 2입니다.",
              "따라서 왼쪽입니다."
            ]
          },
          {
            "p": "오른쪽을 향한 화살표를 시계 반대 방향으로 90°씩 18번 돌렸습니다. 마지막에 어느 방향을 가리키나요?",
            "a": "왼쪽",
            "steps": [
              "네 번 돌면 처음 방향입니다.",
              "18÷4=4 나머지 2입니다.",
              "따라서 왼쪽입니다."
            ]
          }
        ]
      },
      "34": {
        "id": "transfer-42-0-v2-3-34",
        "name": "막대의 값과 묶음 판매",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "반별로 만든 비누를 한 상자에 3개씩 담습니다. 네 반의 비누를 모두 합쳐 담으면 가득 찬 상자는 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 4개, 나 10개, 다 14개, 라 12개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">4</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">8</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">12</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">16</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">20</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "13개",
            "steps": [
              "4+10+14+12=40(개)입니다.",
              "40÷3=13 나머지 1입니다."
            ]
          },
          {
            "p": "반별로 만든 비누를 한 상자에 4개씩 담습니다. 네 반의 비누를 모두 합쳐 담으면 가득 찬 상자는 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 6개, 나 15개, 다 21개, 라 18개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">6</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">12</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">18</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">24</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">30</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "15개",
            "steps": [
              "6+15+21+18=60(개)입니다.",
              "60÷4=15 나머지 0입니다."
            ]
          },
          {
            "p": "반별로 만든 비누를 한 상자에 5개씩 담습니다. 네 반의 비누를 모두 합쳐 담으면 가득 찬 상자는 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 8개, 나 20개, 다 28개, 라 24개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "16개",
            "steps": [
              "8+20+28+24=80(개)입니다.",
              "80÷5=16 나머지 0입니다."
            ]
          },
          {
            "p": "반별로 만든 비누를 한 상자에 9개씩 담습니다. 네 반의 비누를 모두 합쳐 담으면 가득 찬 상자는 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 16개, 나 40개, 다 56개, 라 48개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "17개",
            "steps": [
              "16+40+56+48=160(개)입니다.",
              "160÷9=17 나머지 7입니다."
            ]
          }
        ]
      },
      "35": {
        "id": "transfer-42-0-v2-3-35",
        "name": "두 날의 합 비교",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "월요일부터 목요일까지 모은 우표 수입니다. 연속한 이틀 동안 모은 수가 가장 많을 때 그 이틀의 합은 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 8장, 화 4장, 수 12장, 목 16장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">4</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">8</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">12</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">16</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">20</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "28장",
            "steps": [
              "월·화는 12장, 화·수는 16장입니다.",
              "수·목은 12+16=28(장)으로 가장 많습니다."
            ]
          },
          {
            "p": "월요일부터 목요일까지 모은 우표 수입니다. 연속한 이틀 동안 모은 수가 가장 많을 때 그 이틀의 합은 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 12장, 화 6장, 수 18장, 목 24장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">6</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">12</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">18</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">24</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">30</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "42장",
            "steps": [
              "월·화는 18장, 화·수는 24장입니다.",
              "수·목은 18+24=42(장)으로 가장 많습니다."
            ]
          },
          {
            "p": "월요일부터 목요일까지 모은 우표 수입니다. 연속한 이틀 동안 모은 수가 가장 많을 때 그 이틀의 합은 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 16장, 화 8장, 수 24장, 목 32장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "56장",
            "steps": [
              "월·화는 24장, 화·수는 32장입니다.",
              "수·목은 24+32=56(장)으로 가장 많습니다."
            ]
          },
          {
            "p": "월요일부터 목요일까지 모은 우표 수입니다. 연속한 이틀 동안 모은 수가 가장 많을 때 그 이틀의 합은 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 32장, 화 16장, 수 48장, 목 64장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "112장",
            "steps": [
              "월·화는 48장, 화·수는 64장입니다.",
              "수·목은 48+64=112(장)으로 가장 많습니다."
            ]
          }
        ]
      },
      "36": {
        "id": "transfer-42-0-v2-3-36",
        "name": "바뀐 눈금의 막대 길이",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "막대그래프에서 한 칸은 6명, 가장 긴 막대의 높이는 16칸입니다. 같은 자료를 한 칸이 12명인 막대그래프로 다시 그릴 때 가장 긴 막대는 몇 칸이 되나요?",
            "a": "8칸",
            "steps": [
              "가장 긴 막대의 인원은 6×16=96(명)입니다.",
              "96÷12=8(칸)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸은 7명, 가장 긴 막대의 높이는 18칸입니다. 같은 자료를 한 칸이 14명인 막대그래프로 다시 그릴 때 가장 긴 막대는 몇 칸이 되나요?",
            "a": "9칸",
            "steps": [
              "가장 긴 막대의 인원은 7×18=126(명)입니다.",
              "126÷14=9(칸)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸은 8명, 가장 긴 막대의 높이는 20칸입니다. 같은 자료를 한 칸이 16명인 막대그래프로 다시 그릴 때 가장 긴 막대는 몇 칸이 되나요?",
            "a": "10칸",
            "steps": [
              "가장 긴 막대의 인원은 8×20=160(명)입니다.",
              "160÷16=10(칸)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸은 12명, 가장 긴 막대의 높이는 28칸입니다. 같은 자료를 한 칸이 24명인 막대그래프로 다시 그릴 때 가장 긴 막대는 몇 칸이 되나요?",
            "a": "14칸",
            "steps": [
              "가장 긴 막대의 인원은 12×28=336(명)입니다.",
              "336÷24=14(칸)입니다."
            ]
          }
        ]
      },
      "37": {
        "id": "transfer-42-0-v2-3-37",
        "name": "반복 무늬에 들어 있는 색",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "빨강 2개, 파랑 3개, 노랑 1개 순서로 구슬을 꿉니다. 처음부터 64개를 꿰었을 때 파랑은 몇 개인가요?",
            "a": "32개",
            "steps": [
              "64÷6=10 나머지 4입니다.",
              "남는 네 개는 빨강 2개와 파랑 2개입니다.",
              "10×3+2=32(개)입니다."
            ]
          },
          {
            "p": "빨강 2개, 파랑 3개, 노랑 1개 순서로 구슬을 꿉니다. 처음부터 70개를 꿰었을 때 파랑은 몇 개인가요?",
            "a": "35개",
            "steps": [
              "70÷6=11 나머지 4입니다.",
              "남는 네 개는 빨강 2개와 파랑 2개입니다.",
              "11×3+2=35(개)입니다."
            ]
          },
          {
            "p": "빨강 2개, 파랑 3개, 노랑 1개 순서로 구슬을 꿉니다. 처음부터 76개를 꿰었을 때 파랑은 몇 개인가요?",
            "a": "38개",
            "steps": [
              "76÷6=12 나머지 4입니다.",
              "남는 네 개는 빨강 2개와 파랑 2개입니다.",
              "12×3+2=38(개)입니다."
            ]
          },
          {
            "p": "빨강 2개, 파랑 3개, 노랑 1개 순서로 구슬을 꿉니다. 처음부터 100개를 꿰었을 때 파랑은 몇 개인가요?",
            "a": "50개",
            "steps": [
              "100÷6=16 나머지 4입니다.",
              "남는 네 개는 빨강 2개와 파랑 2개입니다.",
              "16×3+2=50(개)입니다."
            ]
          }
        ]
      },
      "38": {
        "id": "transfer-42-0-v2-3-38",
        "name": "숫자 표에서 가운데 수 찾기",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "한 줄에 8개씩 1부터 자연수를 차례로 씁니다. 서로 붙은 3줄 3칸의 아홉 수를 더했더니 234입니다. 가운데 수를 구하세요.",
            "a": "26",
            "steps": [
              "가운데를 기준으로 마주 보는 두 수의 합은 가운데 수의 2배입니다.",
              "아홉 수의 합은 가운데 수의 9배입니다.",
              "234÷9=26입니다."
            ]
          },
          {
            "p": "한 줄에 8개씩 1부터 자연수를 차례로 씁니다. 서로 붙은 3줄 3칸의 아홉 수를 더했더니 243입니다. 가운데 수를 구하세요.",
            "a": "27",
            "steps": [
              "가운데를 기준으로 마주 보는 두 수의 합은 가운데 수의 2배입니다.",
              "아홉 수의 합은 가운데 수의 9배입니다.",
              "243÷9=27입니다."
            ]
          },
          {
            "p": "한 줄에 8개씩 1부터 자연수를 차례로 씁니다. 서로 붙은 3줄 3칸의 아홉 수를 더했더니 252입니다. 가운데 수를 구하세요.",
            "a": "28",
            "steps": [
              "가운데를 기준으로 마주 보는 두 수의 합은 가운데 수의 2배입니다.",
              "아홉 수의 합은 가운데 수의 9배입니다.",
              "252÷9=28입니다."
            ]
          },
          {
            "p": "한 줄에 8개씩 1부터 자연수를 차례로 씁니다. 서로 붙은 3줄 3칸의 아홉 수를 더했더니 306입니다. 가운데 수를 구하세요.",
            "a": "34",
            "steps": [
              "가운데를 기준으로 마주 보는 두 수의 합은 가운데 수의 2배입니다.",
              "아홉 수의 합은 가운데 수의 9배입니다.",
              "306÷9=34입니다."
            ]
          }
        ]
      },
      "39": {
        "id": "transfer-42-0-v2-3-39",
        "name": "날짜 배열에서 세로줄 읽기",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "달력에서 세로로 이웃한 세 날짜의 합은 36입니다. 세 날짜 중 가장 늦은 날은 며칠인가요?",
            "a": "19일",
            "steps": [
              "세 날짜는 7씩 차이가 나므로 가운데 날짜는 36÷3=12(일)입니다.",
              "12+7=19(일)입니다."
            ]
          },
          {
            "p": "달력에서 세로로 이웃한 세 날짜의 합은 39입니다. 세 날짜 중 가장 늦은 날은 며칠인가요?",
            "a": "20일",
            "steps": [
              "세 날짜는 7씩 차이가 나므로 가운데 날짜는 39÷3=13(일)입니다.",
              "13+7=20(일)입니다."
            ]
          },
          {
            "p": "달력에서 세로로 이웃한 세 날짜의 합은 42입니다. 세 날짜 중 가장 늦은 날은 며칠인가요?",
            "a": "21일",
            "steps": [
              "세 날짜는 7씩 차이가 나므로 가운데 날짜는 42÷3=14(일)입니다.",
              "14+7=21(일)입니다."
            ]
          },
          {
            "p": "달력에서 세로로 이웃한 세 날짜의 합은 54입니다. 세 날짜 중 가장 늦은 날은 며칠인가요?",
            "a": "25일",
            "steps": [
              "세 날짜는 7씩 차이가 나므로 가운데 날짜는 54÷3=18(일)입니다.",
              "18+7=25(일)입니다."
            ]
          }
        ]
      }
    },
    {
      "3": {
        "id": "transfer-42-0-v2-4-3",
        "name": "남은 돈을 균등하게 나누기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 사람당 1300원씩 10명이 돈을 모았습니다. 11400원어치 재료를 사고 남은 돈을 4명에게 똑같이 나누어 주면 한 명당 얼마인가요?",
            "a": "400원",
            "steps": [
              "1300×10=13000(원)입니다.",
              "13000−11400=1600(원)입니다.",
              "1600÷4=400(원)입니다."
            ]
          },
          {
            "p": "한 사람당 1400원씩 11명이 돈을 모았습니다. 12900원어치 재료를 사고 남은 돈을 5명에게 똑같이 나누어 주면 한 명당 얼마인가요?",
            "a": "500원",
            "steps": [
              "1400×11=15400(원)입니다.",
              "15400−12900=2500(원)입니다.",
              "2500÷5=500(원)입니다."
            ]
          },
          {
            "p": "한 사람당 1500원씩 12명이 돈을 모았습니다. 14400원어치 재료를 사고 남은 돈을 6명에게 똑같이 나누어 주면 한 명당 얼마인가요?",
            "a": "600원",
            "steps": [
              "1500×12=18000(원)입니다.",
              "18000−14400=3600(원)입니다.",
              "3600÷6=600(원)입니다."
            ]
          },
          {
            "p": "한 사람당 1900원씩 16명이 돈을 모았습니다. 20400원어치 재료를 사고 남은 돈을 10명에게 똑같이 나누어 주면 한 명당 얼마인가요?",
            "a": "1000원",
            "steps": [
              "1900×16=30400(원)입니다.",
              "30400−20400=10000(원)입니다.",
              "10000÷10=1000(원)입니다."
            ]
          }
        ]
      },
      "4": {
        "id": "transfer-42-0-v2-4-4",
        "name": "나누는 수와 나머지의 관계",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "어떤 수를 24로 나누면 몫과 나머지가 같습니다. 이 수가 세 자리일 때 가장 큰 수를 구하세요.",
            "a": "575",
            "steps": [
              "나머지는 24보다 작으므로 가장 큰 나머지는 23입니다.",
              "몫도 23이므로 24×23+23=575입니다."
            ]
          },
          {
            "p": "어떤 수를 25로 나누면 몫과 나머지가 같습니다. 이 수가 세 자리일 때 가장 큰 수를 구하세요.",
            "a": "624",
            "steps": [
              "나머지는 25보다 작으므로 가장 큰 나머지는 24입니다.",
              "몫도 24가므로 25×24+24=624입니다."
            ]
          },
          {
            "p": "어떤 수를 26으로 나누면 몫과 나머지가 같습니다. 이 수가 세 자리일 때 가장 큰 수를 구하세요.",
            "a": "675",
            "steps": [
              "나머지는 26보다 작으므로 가장 큰 나머지는 25입니다.",
              "몫도 25가므로 26×25+25=675입니다."
            ]
          },
          {
            "p": "어떤 수를 30으로 나누면 몫과 나머지가 같습니다. 이 수가 세 자리일 때 가장 큰 수를 구하세요.",
            "a": "899",
            "steps": [
              "나머지는 30보다 작으므로 가장 큰 나머지는 29입니다.",
              "몫도 29가므로 30×29+29=899입니다."
            ]
          }
        ]
      },
      "5": {
        "id": "transfer-42-0-v2-4-5",
        "name": "세 가지 묶음으로 나누기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "종이 74장을 6묶음에 8장씩 나눠 놓았습니다. 남은 종이를 2묶음에 똑같이 나누면 새 묶음 하나는 처음 묶음 하나보다 몇 장 더 많나요?",
            "a": "5장",
            "steps": [
              "남은 종이는 74−6×8=26(장)입니다.",
              "26÷2=13(장)입니다.",
              "13−8=5(장)입니다."
            ]
          },
          {
            "p": "종이 91장을 7묶음에 9장씩 나눠 놓았습니다. 남은 종이를 2묶음에 똑같이 나누면 새 묶음 하나는 처음 묶음 하나보다 몇 장 더 많나요?",
            "a": "5장",
            "steps": [
              "남은 종이는 91−7×9=28(장)입니다.",
              "28÷2=14(장)입니다.",
              "14−9=5(장)입니다."
            ]
          },
          {
            "p": "종이 110장을 8묶음에 10장씩 나눠 놓았습니다. 남은 종이를 2묶음에 똑같이 나누면 새 묶음 하나는 처음 묶음 하나보다 몇 장 더 많나요?",
            "a": "5장",
            "steps": [
              "남은 종이는 110−8×10=30(장)입니다.",
              "30÷2=15(장)입니다.",
              "15−10=5(장)입니다."
            ]
          },
          {
            "p": "종이 206장을 12묶음에 14장씩 나눠 놓았습니다. 남은 종이를 2묶음에 똑같이 나누면 새 묶음 하나는 처음 묶음 하나보다 몇 장 더 많나요?",
            "a": "5장",
            "steps": [
              "남은 종이는 206−12×14=38(장)입니다.",
              "38÷2=19(장)입니다.",
              "19−14=5(장)입니다."
            ]
          }
        ]
      },
      "6": {
        "id": "transfer-42-0-v2-4-6",
        "name": "나눗셈의 나머지로 묶음 수 찾기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "연필 63자루를 5자루씩 묶고 남은 것을 3명에게 나누어 주었습니다. 묶은 연필은 낱개로 몇 자루인가요?",
            "a": "60자루",
            "steps": [
              "63÷5=12 나머지 3입니다.",
              "5×12=60(자루)입니다."
            ]
          },
          {
            "p": "연필 82자루를 6자루씩 묶고 남은 것을 4명에게 나누어 주었습니다. 묶은 연필은 낱개로 몇 자루인가요?",
            "a": "78자루",
            "steps": [
              "82÷6=13 나머지 4입니다.",
              "6×13=78(자루)입니다."
            ]
          },
          {
            "p": "연필 103자루를 7자루씩 묶고 남은 것을 5명에게 나누어 주었습니다. 묶은 연필은 낱개로 몇 자루인가요?",
            "a": "98자루",
            "steps": [
              "103÷7=14 나머지 5입니다.",
              "7×14=98(자루)입니다."
            ]
          },
          {
            "p": "연필 207자루를 11자루씩 묶고 남은 것을 9명에게 나누어 주었습니다. 묶은 연필은 낱개로 몇 자루인가요?",
            "a": "198자루",
            "steps": [
              "207÷11=18 나머지 9입니다.",
              "11×18=198(자루)입니다."
            ]
          }
        ]
      },
      "10": {
        "id": "transfer-42-0-v2-4-10",
        "name": "두 직각삼각형의 각 비교",
        "unit": "각도",
        "variants": [
          {
            "p": "두 직각삼각형의 작은 예각은 각각 31°와 36°입니다. 두 삼각형에서 큰 예각끼리 더하면 몇 도인가요?",
            "a": "113°",
            "steps": [
              "첫째 큰 예각은 90°−31°=59°입니다.",
              "둘째 큰 예각은 90°−36°=54°입니다.",
              "59°+54°=113°입니다."
            ]
          },
          {
            "p": "두 직각삼각형의 작은 예각은 각각 32°와 37°입니다. 두 삼각형에서 큰 예각끼리 더하면 몇 도인가요?",
            "a": "111°",
            "steps": [
              "첫째 큰 예각은 90°−32°=58°입니다.",
              "둘째 큰 예각은 90°−37°=53°입니다.",
              "58°+53°=111°입니다."
            ]
          },
          {
            "p": "두 직각삼각형의 작은 예각은 각각 33°와 38°입니다. 두 삼각형에서 큰 예각끼리 더하면 몇 도인가요?",
            "a": "109°",
            "steps": [
              "첫째 큰 예각은 90°−33°=57°입니다.",
              "둘째 큰 예각은 90°−38°=52°입니다.",
              "57°+52°=109°입니다."
            ]
          },
          {
            "p": "두 직각삼각형의 작은 예각은 각각 37°와 42°입니다. 두 삼각형에서 큰 예각끼리 더하면 몇 도인가요?",
            "a": "101°",
            "steps": [
              "첫째 큰 예각은 90°−37°=53°입니다.",
              "둘째 큰 예각은 90°−42°=48°입니다.",
              "53°+48°=101°입니다."
            ]
          }
        ]
      },
      "12": {
        "id": "transfer-42-0-v2-4-12",
        "name": "접은 종이에서 구멍 수 찾기",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "직사각형 종이를 반으로 접은 뒤 접힌 선을 피해서 서로 다른 곳에 3개의 구멍을 뚫었습니다. 펼치면 구멍이 몇 개인가요?",
            "a": "6개",
            "steps": [
              "접은 종이는 두 겹입니다.",
              "한 번에 두 곳에 구멍이 뚫리므로 3×2=6(개)입니다."
            ]
          },
          {
            "p": "직사각형 종이를 반으로 접은 뒤 접힌 선을 피해서 서로 다른 곳에 4개의 구멍을 뚫었습니다. 펼치면 구멍이 몇 개인가요?",
            "a": "8개",
            "steps": [
              "접은 종이는 두 겹입니다.",
              "한 번에 두 곳에 구멍이 뚫리므로 4×2=8(개)입니다."
            ]
          },
          {
            "p": "직사각형 종이를 반으로 접은 뒤 접힌 선을 피해서 서로 다른 곳에 5개의 구멍을 뚫었습니다. 펼치면 구멍이 몇 개인가요?",
            "a": "10개",
            "steps": [
              "접은 종이는 두 겹입니다.",
              "한 번에 두 곳에 구멍이 뚫리므로 5×2=10(개)입니다."
            ]
          },
          {
            "p": "직사각형 종이를 반으로 접은 뒤 접힌 선을 피해서 서로 다른 곳에 9개의 구멍을 뚫었습니다. 펼치면 구멍이 몇 개인가요?",
            "a": "18개",
            "steps": [
              "접은 종이는 두 겹입니다.",
              "한 번에 두 곳에 구멍이 뚫리므로 9×2=18(개)입니다."
            ]
          }
        ]
      },
      "13": {
        "id": "transfer-42-0-v2-4-13",
        "name": "무늬가 겹치는 최소 회전",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "정사각형 모양의 종이에 무늬가 있습니다. 처음과 같은 모양이 되는 가장 작은 회전각은 180°입니다. 시계 방향으로 43번 90°씩 돌렸을 때 처음과 같아지는지 쓰고, 총 몇 바퀴와 몇 도를 돌았는지 구하세요.",
            "a": "10바퀴와 270°, 다른 모양",
            "steps": [
              "4번 돌면 한 바퀴입니다.",
              "43÷4=10 나머지 3입니다.",
              "총 10바퀴와 270°를 돌았습니다. 180°마다 겹치므로 270°를 더 돌린 모양은 처음과 다릅니다."
            ]
          },
          {
            "p": "정사각형 모양의 종이에 무늬가 있습니다. 처음과 같은 모양이 되는 가장 작은 회전각은 180°입니다. 시계 방향으로 47번 90°씩 돌렸을 때 처음과 같아지는지 쓰고, 총 몇 바퀴와 몇 도를 돌았는지 구하세요.",
            "a": "11바퀴와 270°, 다른 모양",
            "steps": [
              "4번 돌면 한 바퀴입니다.",
              "47÷4=11 나머지 3입니다.",
              "총 11바퀴와 270°를 돌았습니다. 180°마다 겹치므로 270°를 더 돌린 모양은 처음과 다릅니다."
            ]
          },
          {
            "p": "정사각형 모양의 종이에 무늬가 있습니다. 처음과 같은 모양이 되는 가장 작은 회전각은 180°입니다. 시계 방향으로 51번 90°씩 돌렸을 때 처음과 같아지는지 쓰고, 총 몇 바퀴와 몇 도를 돌았는지 구하세요.",
            "a": "12바퀴와 270°, 다른 모양",
            "steps": [
              "4번 돌면 한 바퀴입니다.",
              "51÷4=12 나머지 3입니다.",
              "총 12바퀴와 270°를 돌았습니다. 180°마다 겹치므로 270°를 더 돌린 모양은 처음과 다릅니다."
            ]
          },
          {
            "p": "정사각형 모양의 종이에 무늬가 있습니다. 처음과 같은 모양이 되는 가장 작은 회전각은 180°입니다. 시계 방향으로 67번 90°씩 돌렸을 때 처음과 같아지는지 쓰고, 총 몇 바퀴와 몇 도를 돌았는지 구하세요.",
            "a": "16바퀴와 270°, 다른 모양",
            "steps": [
              "4번 돌면 한 바퀴입니다.",
              "67÷4=16 나머지 3입니다.",
              "총 16바퀴와 270°를 돌았습니다. 180°마다 겹치므로 270°를 더 돌린 모양은 처음과 다릅니다."
            ]
          }
        ]
      },
      "15": {
        "id": "transfer-42-0-v2-4-15",
        "name": "막대의 눈금 간격",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "막대그래프에서 한 칸이 5개입니다. 막대가 3칸 더 길어지면 나타내는 수는 몇 개 늘어나나요?",
            "a": "15개",
            "steps": [
              "한 칸이 늘 때마다 5개씩 늘어납니다.",
              "5×3=15(개)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸이 6개입니다. 막대가 4칸 더 길어지면 나타내는 수는 몇 개 늘어나나요?",
            "a": "24개",
            "steps": [
              "한 칸이 늘 때마다 6개씩 늘어납니다.",
              "6×4=24(개)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸이 7개입니다. 막대가 5칸 더 길어지면 나타내는 수는 몇 개 늘어나나요?",
            "a": "35개",
            "steps": [
              "한 칸이 늘 때마다 7개씩 늘어납니다.",
              "7×5=35(개)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸이 11개입니다. 막대가 9칸 더 길어지면 나타내는 수는 몇 개 늘어나나요?",
            "a": "99개",
            "steps": [
              "한 칸이 늘 때마다 11개씩 늘어납니다.",
              "11×9=99(개)입니다."
            ]
          }
        ]
      },
      "21": {
        "id": "transfer-42-0-v2-4-21",
        "name": "묶음 단위의 차",
        "unit": "큰 수",
        "variants": [
          {
            "p": "한 묶음에 10만 장씩 든 종이 10묶음이 있습니다. 1억 장을 쓰려면 몇 만 장이 더 필요한가요?",
            "a": "9900만 장",
            "steps": [
              "1억 장은 10000만 장입니다.",
              "10×10=100(만 장)입니다.",
              "10000−100=9900(만 장)입니다."
            ]
          },
          {
            "p": "한 묶음에 11만 장씩 든 종이 11묶음이 있습니다. 1억 장을 쓰려면 몇 만 장이 더 필요한가요?",
            "a": "9879만 장",
            "steps": [
              "1억 장은 10000만 장입니다.",
              "11×11=121(만 장)입니다.",
              "10000−121=9879(만 장)입니다."
            ]
          },
          {
            "p": "한 묶음에 12만 장씩 든 종이 12묶음이 있습니다. 1억 장을 쓰려면 몇 만 장이 더 필요한가요?",
            "a": "9856만 장",
            "steps": [
              "1억 장은 10000만 장입니다.",
              "12×12=144(만 장)입니다.",
              "10000−144=9856(만 장)입니다."
            ]
          },
          {
            "p": "한 묶음에 16만 장씩 든 종이 16묶음이 있습니다. 1억 장을 쓰려면 몇 만 장이 더 필요한가요?",
            "a": "9744만 장",
            "steps": [
              "1억 장은 10000만 장입니다.",
              "16×16=256(만 장)입니다.",
              "10000−256=9744(만 장)입니다."
            ]
          }
        ]
      },
      "23": {
        "id": "transfer-42-0-v2-4-23",
        "name": "두 가지 크기의 상자",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "작은 상자는 4개, 큰 상자는 9개의 공을 담습니다. 상자 10개에 50개의 공을 빈자리 없이 담았다면 큰 상자는 몇 개인가요?",
            "a": "2개",
            "steps": [
              "모두 작은 상자라면 10×4=40(개)입니다.",
              "큰 상자로 한 개 바꿀 때마다 5개씩 더 담습니다.",
              "(50−40)÷5=2(개)입니다."
            ]
          },
          {
            "p": "작은 상자는 5개, 큰 상자는 10개의 공을 담습니다. 상자 11개에 70개의 공을 빈자리 없이 담았다면 큰 상자는 몇 개인가요?",
            "a": "3개",
            "steps": [
              "모두 작은 상자라면 11×5=55(개)입니다.",
              "큰 상자로 한 개 바꿀 때마다 5개씩 더 담습니다.",
              "(70−55)÷5=3(개)입니다."
            ]
          },
          {
            "p": "작은 상자는 6개, 큰 상자는 11개의 공을 담습니다. 상자 12개에 92개의 공을 빈자리 없이 담았다면 큰 상자는 몇 개인가요?",
            "a": "4개",
            "steps": [
              "모두 작은 상자라면 12×6=72(개)입니다.",
              "큰 상자로 한 개 바꿀 때마다 5개씩 더 담습니다.",
              "(92−72)÷5=4(개)입니다."
            ]
          },
          {
            "p": "작은 상자는 10개, 큰 상자는 15개의 공을 담습니다. 상자 16개에 200개의 공을 빈자리 없이 담았다면 큰 상자는 몇 개인가요?",
            "a": "8개",
            "steps": [
              "모두 작은 상자라면 16×10=160(개)입니다.",
              "큰 상자로 한 개 바꿀 때마다 5개씩 더 담습니다.",
              "(200−160)÷5=8(개)입니다."
            ]
          }
        ]
      },
      "26": {
        "id": "transfer-42-0-v2-4-26",
        "name": "생산량을 비교해 부족한 날수 찾기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 기계가 하루에 10개씩 10일 동안 만든 물건을 다른 기계는 하루에 4개씩 만듭니다. 두 번째 기계가 같은 수 이상 만들려면 며칠이 필요한가요?",
            "a": "25일",
            "steps": [
              "10×10=100(개)입니다.",
              "100÷4=25 나머지 0입니다.",
              "나머지가 없으므로 25일입니다."
            ]
          },
          {
            "p": "한 기계가 하루에 11개씩 11일 동안 만든 물건을 다른 기계는 하루에 5개씩 만듭니다. 두 번째 기계가 같은 수 이상 만들려면 며칠이 필요한가요?",
            "a": "25일",
            "steps": [
              "11×11=121(개)입니다.",
              "121÷5=24 나머지 1입니다.",
              "남는 물건을 만들 하루가 더 필요해 25일입니다."
            ]
          },
          {
            "p": "한 기계가 하루에 12개씩 12일 동안 만든 물건을 다른 기계는 하루에 6개씩 만듭니다. 두 번째 기계가 같은 수 이상 만들려면 며칠이 필요한가요?",
            "a": "24일",
            "steps": [
              "12×12=144(개)입니다.",
              "144÷6=24 나머지 0입니다.",
              "나머지가 없으므로 24일입니다."
            ]
          },
          {
            "p": "한 기계가 하루에 16개씩 16일 동안 만든 물건을 다른 기계는 하루에 10개씩 만듭니다. 두 번째 기계가 같은 수 이상 만들려면 며칠이 필요한가요?",
            "a": "26일",
            "steps": [
              "16×16=256(개)입니다.",
              "256÷10=25 나머지 6입니다.",
              "남는 물건을 만들 하루가 더 필요해 26일입니다."
            ]
          }
        ]
      },
      "28": {
        "id": "transfer-42-0-v2-4-28",
        "name": "한 각을 같은 크기로 나누기",
        "unit": "각도",
        "variants": [
          {
            "p": "크기가 60°인 각을 6등분했습니다. 처음 세 조각을 합친 각과 마지막 두 조각을 합친 각의 차는 몇 도인가요?",
            "a": "10°",
            "steps": [
              "한 조각은 60°÷6=10°입니다.",
              "세 조각과 두 조각의 차는 한 조각이므로 10°입니다."
            ]
          },
          {
            "p": "크기가 66°인 각을 6등분했습니다. 처음 세 조각을 합친 각과 마지막 두 조각을 합친 각의 차는 몇 도인가요?",
            "a": "11°",
            "steps": [
              "한 조각은 66°÷6=11°입니다.",
              "세 조각과 두 조각의 차는 한 조각이므로 11°입니다."
            ]
          },
          {
            "p": "크기가 72°인 각을 6등분했습니다. 처음 세 조각을 합친 각과 마지막 두 조각을 합친 각의 차는 몇 도인가요?",
            "a": "12°",
            "steps": [
              "한 조각은 72°÷6=12°입니다.",
              "세 조각과 두 조각의 차는 한 조각이므로 12°입니다."
            ]
          },
          {
            "p": "크기가 96°인 각을 6등분했습니다. 처음 세 조각을 합친 각과 마지막 두 조각을 합친 각의 차는 몇 도인가요?",
            "a": "16°",
            "steps": [
              "한 조각은 96°÷6=16°입니다.",
              "세 조각과 두 조각의 차는 한 조각이므로 16°입니다."
            ]
          }
        ]
      },
      "31": {
        "id": "transfer-42-0-v2-4-31",
        "name": "반 바퀴 돌린 뒤 색칠된 칸",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 180° 돌리고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "12칸",
            "steps": [
              "처음 색칠된 칸은 8개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 4개입니다.",
              "8×2−4=12(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 180° 돌리고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "16칸",
            "steps": [
              "처음 색칠된 칸은 9개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "9×2−2=16(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 180° 돌리고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "18칸",
            "steps": [
              "처음 색칠된 칸은 10개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "10×2−2=18(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 180° 돌리고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "20칸",
            "steps": [
              "처음 색칠된 칸은 11개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"196\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "11×2−2=20(칸)입니다."
            ]
          }
        ]
      },
      "32": {
        "id": "transfer-42-0-v2-4-32",
        "name": "밀기와 가장 작은 번호",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 1칸, 아래로 2칸 밀면 색칠한 칸 중 가장 작은 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "16",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"28\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 16, 17, 24, 25, 32입니다.",
              "가장 작은 수는 16입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 2칸, 아래로 2칸 밀면 색칠한 칸 중 가장 작은 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "17",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 17, 18, 25, 26, 33입니다.",
              "가장 작은 수는 17입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 2칸 밀면 색칠한 칸 중 가장 작은 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "18",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 18, 19, 26, 27, 34입니다.",
              "가장 작은 수는 18입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 4칸, 아래로 2칸 밀면 색칠한 칸 중 가장 작은 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "19",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 19, 20, 27, 28, 35, 26입니다.",
              "가장 작은 수는 19입니다."
            ]
          }
        ]
      },
      "33": {
        "id": "transfer-42-0-v2-4-33",
        "name": "두 번 뒤집은 모양",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "정사각형 모눈에 왼쪽 위부터 한 줄에 6개씩 36개 칸에 번호를 써 놓았습니다. 왼쪽 위 칸에 놓인 단추가 있습니다. 모눈을 좌우로 한 번, 위아래로 한 번 뒤집으면 단추가 놓인 자리는 원래 몇 번 칸인가요?",
            "a": "36",
            "steps": [
              "좌우로 뒤집으면 오른쪽 위로 갑니다.",
              "다시 위아래로 뒤집으면 오른쪽 아래로 갑니다.",
              "오른쪽 아래는 마지막 칸인 36번입니다."
            ]
          },
          {
            "p": "정사각형 모눈에 왼쪽 위부터 한 줄에 7개씩 49개 칸에 번호를 써 놓았습니다. 왼쪽 위 칸에 놓인 단추가 있습니다. 모눈을 좌우로 한 번, 위아래로 한 번 뒤집으면 단추가 놓인 자리는 원래 몇 번 칸인가요?",
            "a": "49",
            "steps": [
              "좌우로 뒤집으면 오른쪽 위로 갑니다.",
              "다시 위아래로 뒤집으면 오른쪽 아래로 갑니다.",
              "오른쪽 아래는 마지막 칸인 49번입니다."
            ]
          },
          {
            "p": "정사각형 모눈에 왼쪽 위부터 한 줄에 8개씩 64개 칸에 번호를 써 놓았습니다. 왼쪽 위 칸에 놓인 단추가 있습니다. 모눈을 좌우로 한 번, 위아래로 한 번 뒤집으면 단추가 놓인 자리는 원래 몇 번 칸인가요?",
            "a": "64",
            "steps": [
              "좌우로 뒤집으면 오른쪽 위로 갑니다.",
              "다시 위아래로 뒤집으면 오른쪽 아래로 갑니다.",
              "오른쪽 아래는 마지막 칸인 64번입니다."
            ]
          },
          {
            "p": "정사각형 모눈에 왼쪽 위부터 한 줄에 12개씩 144개 칸에 번호를 써 놓았습니다. 왼쪽 위 칸에 놓인 단추가 있습니다. 모눈을 좌우로 한 번, 위아래로 한 번 뒤집으면 단추가 놓인 자리는 원래 몇 번 칸인가요?",
            "a": "144",
            "steps": [
              "좌우로 뒤집으면 오른쪽 위로 갑니다.",
              "다시 위아래로 뒤집으면 오른쪽 아래로 갑니다.",
              "오른쪽 아래는 마지막 칸인 144번입니다."
            ]
          }
        ]
      },
      "34": {
        "id": "transfer-42-0-v2-4-34",
        "name": "막대의 차를 맞추는 방법",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 반이 모은 동전 수입니다. 가장 많이 모은 반에서 가장 적게 모은 반으로 몇 개를 옮기면 두 반의 동전 수가 같아지나요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 8개, 나 14개, 다 10개, 라 16개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">4</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">8</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">12</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">16</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">20</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "4개",
            "steps": [
              "라 반과 가 반의 차는 16−8=8(개)입니다.",
              "한 개 옮길 때 차이가 2개씩 줄어듭니다.",
              "8÷2=4(개)입니다."
            ]
          },
          {
            "p": "네 반이 모은 동전 수입니다. 가장 많이 모은 반에서 가장 적게 모은 반으로 몇 개를 옮기면 두 반의 동전 수가 같아지나요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 12개, 나 21개, 다 15개, 라 24개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">6</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">12</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">18</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">24</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">30</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "6개",
            "steps": [
              "라 반과 가 반의 차는 24−12=12(개)입니다.",
              "한 개 옮길 때 차이가 2개씩 줄어듭니다.",
              "12÷2=6(개)입니다."
            ]
          },
          {
            "p": "네 반이 모은 동전 수입니다. 가장 많이 모은 반에서 가장 적게 모은 반으로 몇 개를 옮기면 두 반의 동전 수가 같아지나요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 16개, 나 28개, 다 20개, 라 32개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "8개",
            "steps": [
              "라 반과 가 반의 차는 32−16=16(개)입니다.",
              "한 개 옮길 때 차이가 2개씩 줄어듭니다.",
              "16÷2=8(개)입니다."
            ]
          },
          {
            "p": "네 반이 모은 동전 수입니다. 가장 많이 모은 반에서 가장 적게 모은 반으로 몇 개를 옮기면 두 반의 동전 수가 같아지나요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 32개, 나 56개, 다 40개, 라 64개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "16개",
            "steps": [
              "라 반과 가 반의 차는 64−32=32(개)입니다.",
              "한 개 옮길 때 차이가 2개씩 줄어듭니다.",
              "32÷2=16(개)입니다."
            ]
          }
        ]
      },
      "35": {
        "id": "transfer-42-0-v2-4-35",
        "name": "막대그래프에서 조건에 맞는 합",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 모둠의 독서량 중 10권보다 많이 읽은 모둠만 골라 합하면 몇 권인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 10권, 나 14권, 다 8권, 라 16권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">4</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">8</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">12</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">16</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">20</text><rect x=\"52\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "30권",
            "steps": [
              "기준보다 높은 막대는 나와 라입니다.",
              "가 모둠은 기준과 같으므로 뺍니다.",
              "14+16=30(권)입니다."
            ]
          },
          {
            "p": "네 모둠의 독서량 중 15권보다 많이 읽은 모둠만 골라 합하면 몇 권인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 15권, 나 21권, 다 12권, 라 24권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">6</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">12</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">18</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">24</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">30</text><rect x=\"52\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "45권",
            "steps": [
              "기준보다 높은 막대는 나와 라입니다.",
              "가 모둠은 기준과 같으므로 뺍니다.",
              "21+24=45(권)입니다."
            ]
          },
          {
            "p": "네 모둠의 독서량 중 20권보다 많이 읽은 모둠만 골라 합하면 몇 권인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 20권, 나 28권, 다 16권, 라 32권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">8</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">16</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">24</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">32</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">40</text><rect x=\"52\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "60권",
            "steps": [
              "기준보다 높은 막대는 나와 라입니다.",
              "가 모둠은 기준과 같으므로 뺍니다.",
              "28+32=60(권)입니다."
            ]
          },
          {
            "p": "네 모둠의 독서량 중 40권보다 많이 읽은 모둠만 골라 합하면 몇 권인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 40권, 나 56권, 다 32권, 라 64권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "120권",
            "steps": [
              "기준보다 높은 막대는 나와 라입니다.",
              "가 모둠은 기준과 같으므로 뺍니다.",
              "56+64=120(권)입니다."
            ]
          }
        ]
      },
      "36": {
        "id": "transfer-42-0-v2-4-36",
        "name": "눈금이 다른 그래프 비교",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "두 그래프에서 한 칸은 각각 6명, 8명입니다. 첫 그래프의 막대는 13칸, 둘째 그래프의 막대는 11칸일 때 나타내는 인원은 몇 명 차이인가요?",
            "a": "10명",
            "steps": [
              "첫 그래프는 6×13=78(명)입니다.",
              "둘째 그래프는 8×11=88(명)입니다.",
              "88−78=10(명)입니다."
            ]
          },
          {
            "p": "두 그래프에서 한 칸은 각각 7명, 9명입니다. 첫 그래프의 막대는 14칸, 둘째 그래프의 막대는 12칸일 때 나타내는 인원은 몇 명 차이인가요?",
            "a": "10명",
            "steps": [
              "첫 그래프는 7×14=98(명)입니다.",
              "둘째 그래프는 9×12=108(명)입니다.",
              "108−98=10(명)입니다."
            ]
          },
          {
            "p": "두 그래프에서 한 칸은 각각 8명, 10명입니다. 첫 그래프의 막대는 15칸, 둘째 그래프의 막대는 13칸일 때 나타내는 인원은 몇 명 차이인가요?",
            "a": "10명",
            "steps": [
              "첫 그래프는 8×15=120(명)입니다.",
              "둘째 그래프는 10×13=130(명)입니다.",
              "130−120=10(명)입니다."
            ]
          },
          {
            "p": "두 그래프에서 한 칸은 각각 12명, 14명입니다. 첫 그래프의 막대는 19칸, 둘째 그래프의 막대는 17칸일 때 나타내는 인원은 몇 명 차이인가요?",
            "a": "10명",
            "steps": [
              "첫 그래프는 12×19=228(명)입니다.",
              "둘째 그래프는 14×17=238(명)입니다.",
              "238−228=10(명)입니다."
            ]
          }
        ]
      },
      "37": {
        "id": "transfer-42-0-v2-4-37",
        "name": "두 줄에서 번갈아 고른 수",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "첫째 줄에 4부터 3씩 커지는 수, 둘째 줄에 2부터 5씩 커지는 수를 적었습니다. 두 줄에서 차례로 한 수씩 번갈아 골라 첫째 줄부터 새 줄에 적습니다. 새 줄의 20번째 수는 얼마인가요?",
            "a": "47",
            "steps": [
              "짝수 번째에는 둘째 줄의 수가 옵니다.",
              "20÷2=10이므로 둘째 줄의 10번째 수입니다.",
              "2+5×9=47입니다."
            ]
          },
          {
            "p": "첫째 줄에 5부터 3씩 커지는 수, 둘째 줄에 3부터 5씩 커지는 수를 적었습니다. 두 줄에서 차례로 한 수씩 번갈아 골라 첫째 줄부터 새 줄에 적습니다. 새 줄의 22번째 수는 얼마인가요?",
            "a": "53",
            "steps": [
              "짝수 번째에는 둘째 줄의 수가 옵니다.",
              "22÷2=11이므로 둘째 줄의 11번째 수입니다.",
              "3+5×10=53입니다."
            ]
          },
          {
            "p": "첫째 줄에 6부터 3씩 커지는 수, 둘째 줄에 4부터 5씩 커지는 수를 적었습니다. 두 줄에서 차례로 한 수씩 번갈아 골라 첫째 줄부터 새 줄에 적습니다. 새 줄의 24번째 수는 얼마인가요?",
            "a": "59",
            "steps": [
              "짝수 번째에는 둘째 줄의 수가 옵니다.",
              "24÷2=12가므로 둘째 줄의 12번째 수입니다.",
              "4+5×11=59입니다."
            ]
          },
          {
            "p": "첫째 줄에 10부터 3씩 커지는 수, 둘째 줄에 8부터 5씩 커지는 수를 적었습니다. 두 줄에서 차례로 한 수씩 번갈아 골라 첫째 줄부터 새 줄에 적습니다. 새 줄의 32번째 수는 얼마인가요?",
            "a": "83",
            "steps": [
              "짝수 번째에는 둘째 줄의 수가 옵니다.",
              "32÷2=16이므로 둘째 줄의 16번째 수입니다.",
              "8+5×15=83입니다."
            ]
          }
        ]
      },
      "38": {
        "id": "transfer-42-0-v2-4-38",
        "name": "한 줄에 놓은 물건의 가운데 가격",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "한 줄에 놓은 물건 21개의 가격은 왼쪽부터 20원씩 비싸집니다. 전체 가격이 21000원이라면 가운데 물건의 가격은 얼마인가요?",
            "a": "1000원",
            "steps": [
              "가운데에서 같은 거리만큼 떨어진 두 물건의 가격 합은 가운데 가격의 2배입니다.",
              "모든 가격의 합은 가운데 가격의 21배입니다.",
              "21000÷21=1000(원)입니다."
            ]
          },
          {
            "p": "한 줄에 놓은 물건 23개의 가격은 왼쪽부터 20원씩 비싸집니다. 전체 가격이 25300원이라면 가운데 물건의 가격은 얼마인가요?",
            "a": "1100원",
            "steps": [
              "가운데에서 같은 거리만큼 떨어진 두 물건의 가격 합은 가운데 가격의 2배입니다.",
              "모든 가격의 합은 가운데 가격의 23배입니다.",
              "25300÷23=1100(원)입니다."
            ]
          },
          {
            "p": "한 줄에 놓은 물건 25개의 가격은 왼쪽부터 20원씩 비싸집니다. 전체 가격이 30000원이라면 가운데 물건의 가격은 얼마인가요?",
            "a": "1200원",
            "steps": [
              "가운데에서 같은 거리만큼 떨어진 두 물건의 가격 합은 가운데 가격의 2배입니다.",
              "모든 가격의 합은 가운데 가격의 25배입니다.",
              "30000÷25=1200(원)입니다."
            ]
          },
          {
            "p": "한 줄에 놓은 물건 33개의 가격은 왼쪽부터 20원씩 비싸집니다. 전체 가격이 52800원이라면 가운데 물건의 가격은 얼마인가요?",
            "a": "1600원",
            "steps": [
              "가운데에서 같은 거리만큼 떨어진 두 물건의 가격 합은 가운데 가격의 2배입니다.",
              "모든 가격의 합은 가운데 가격의 33배입니다.",
              "52800÷33=1600(원)입니다."
            ]
          }
        ]
      },
      "40": {
        "id": "transfer-42-0-v2-4-40",
        "name": "반복되는 도형의 위치",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "삼각형 3개와 사각형 5개를 차례로 놓는 일을 반복합니다. 99번째 도형은 무엇인가요?",
            "a": "삼각형",
            "steps": [
              "한 묶음은 8개입니다.",
              "99÷8=12 나머지 3입니다.",
              "한 묶음의 3번째는 마지막 삼각형입니다."
            ]
          },
          {
            "p": "삼각형 4개와 사각형 6개를 차례로 놓는 일을 반복합니다. 134번째 도형은 무엇인가요?",
            "a": "삼각형",
            "steps": [
              "한 묶음은 10개입니다.",
              "134÷10=13 나머지 4입니다.",
              "한 묶음의 4번째는 마지막 삼각형입니다."
            ]
          },
          {
            "p": "삼각형 5개와 사각형 7개를 차례로 놓는 일을 반복합니다. 173번째 도형은 무엇인가요?",
            "a": "삼각형",
            "steps": [
              "한 묶음은 12개입니다.",
              "173÷12=14 나머지 5입니다.",
              "한 묶음의 5번째는 마지막 삼각형입니다."
            ]
          },
          {
            "p": "삼각형 9개와 사각형 11개를 차례로 놓는 일을 반복합니다. 369번째 도형은 무엇인가요?",
            "a": "삼각형",
            "steps": [
              "한 묶음은 20개입니다.",
              "369÷20=18 나머지 9입니다.",
              "한 묶음의 9번째는 마지막 삼각형입니다."
            ]
          }
        ]
      }
    }
  ],
  [
    {
      "26": {
        "id": "transfer-42-1-v2-0-26",
        "name": "나머지가 바뀌는 최소 보충량",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "구슬을 7개씩 담으면 5개가 남습니다. 구슬을 더해 7개씩 나누었을 때 나머지가 1개가 되려면 적어도 몇 개를 더해야 하나요?",
            "a": "3개",
            "steps": [
              "남은 5개에 2개를 더하면 한 묶음이 됩니다.",
              "나머지를 1개로 만들려면 1개를 더 보탭니다.",
              "2+1=3(개)입니다."
            ]
          },
          {
            "p": "구슬을 8개씩 담으면 6개가 남습니다. 구슬을 더해 8개씩 나누었을 때 나머지가 2개가 되려면 적어도 몇 개를 더해야 하나요?",
            "a": "4개",
            "steps": [
              "남은 6개에 2개를 더하면 한 묶음이 됩니다.",
              "나머지를 2개로 만들려면 2개를 더 보탭니다.",
              "2+2=4(개)입니다."
            ]
          },
          {
            "p": "구슬을 9개씩 담으면 7개가 남습니다. 구슬을 더해 9개씩 나누었을 때 나머지가 3개가 되려면 적어도 몇 개를 더해야 하나요?",
            "a": "5개",
            "steps": [
              "남은 7개에 2개를 더하면 한 묶음이 됩니다.",
              "나머지를 3개로 만들려면 3개를 더 보탭니다.",
              "2+3=5(개)입니다."
            ]
          },
          {
            "p": "구슬을 11개씩 담으면 9개가 남습니다. 구슬을 더해 11개씩 나누었을 때 나머지가 4개가 되려면 적어도 몇 개를 더해야 하나요?",
            "a": "6개",
            "steps": [
              "남은 9개에 2개를 더하면 한 묶음이 됩니다.",
              "나머지를 4개로 만들려면 4개를 더 보탭니다.",
              "2+4=6(개)입니다."
            ]
          }
        ]
      },
      "35": {
        "id": "transfer-42-1-v2-0-35",
        "name": "막대의 절반과 남은 양",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "각 반에서 모은 병뚜껑 중 나 반은 절반을, 나머지 반은 각각 4개씩 꺼냈습니다. 남은 병뚜껑은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 28개, 나 60개, 다 32개, 라 30개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"89\" width=\"28\" height=\"35\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"49\" width=\"28\" height=\"75\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"86.5\" width=\"28\" height=\"37.5\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "108개",
            "steps": [
              "나 반에는 60÷2=30(개)가 남습니다.",
              "다른 세 반은 28+32+30=90(개)입니다.",
              "90−4×3+30=108(개)입니다."
            ]
          },
          {
            "p": "각 반에서 모은 병뚜껑 중 나 반은 절반을, 나머지 반은 각각 4개씩 꺼냈습니다. 남은 병뚜껑은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 30개, 나 64개, 다 34개, 라 32개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"86.5\" width=\"28\" height=\"37.5\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"81.5\" width=\"28\" height=\"42.5\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "116개",
            "steps": [
              "나 반에는 64÷2=32(개)가 남습니다.",
              "다른 세 반은 30+34+32=96(개)입니다.",
              "96−4×3+32=116(개)입니다."
            ]
          },
          {
            "p": "각 반에서 모은 병뚜껑 중 나 반은 절반을, 나머지 반은 각각 4개씩 꺼냈습니다. 남은 병뚜껑은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 32개, 나 68개, 다 36개, 라 34개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"39\" width=\"28\" height=\"85\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"79\" width=\"28\" height=\"45\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"81.5\" width=\"28\" height=\"42.5\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "124개",
            "steps": [
              "나 반에는 68÷2=34(개)가 남습니다.",
              "다른 세 반은 32+36+34=102(개)입니다.",
              "102−4×3+34=124(개)입니다."
            ]
          },
          {
            "p": "각 반에서 모은 병뚜껑 중 나 반은 절반을, 나머지 반은 각각 4개씩 꺼냈습니다. 남은 병뚜껑은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 36개, 나 76개, 다 40개, 라 38개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">16</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">32</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">48</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">64</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">80</text><rect x=\"52\" y=\"79\" width=\"28\" height=\"45\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"29\" width=\"28\" height=\"95\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"76.5\" width=\"28\" height=\"47.5\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "140개",
            "steps": [
              "나 반에는 76÷2=38(개)가 남습니다.",
              "다른 세 반은 36+40+38=114(개)입니다.",
              "114−4×3+38=140(개)입니다."
            ]
          }
        ]
      },
      "38": {
        "id": "transfer-42-1-v2-0-38",
        "name": "두 줄의 어긋난 배열",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "두 줄에 수를 적습니다. 윗줄은 9부터 4씩, 아랫줄은 12부터 7씩 커집니다. 같은 자리의 두 수의 차가 36인 곳은 몇 번째인가요?",
            "a": "12번째",
            "steps": [
              "처음 두 수의 차는 3입니다.",
              "한 칸씩 갈 때마다 차는 7−4=3씩 커집니다.",
              "36÷3=12가므로 12번째입니다."
            ]
          },
          {
            "p": "두 줄에 수를 적습니다. 윗줄은 10부터 4씩, 아랫줄은 13부터 7씩 커집니다. 같은 자리의 두 수의 차가 39인 곳은 몇 번째인가요?",
            "a": "13번째",
            "steps": [
              "처음 두 수의 차는 3입니다.",
              "한 칸씩 갈 때마다 차는 7−4=3씩 커집니다.",
              "39÷3=13이므로 13번째입니다."
            ]
          },
          {
            "p": "두 줄에 수를 적습니다. 윗줄은 11부터 4씩, 아랫줄은 14부터 7씩 커집니다. 같은 자리의 두 수의 차가 42인 곳은 몇 번째인가요?",
            "a": "14번째",
            "steps": [
              "처음 두 수의 차는 3입니다.",
              "한 칸씩 갈 때마다 차는 7−4=3씩 커집니다.",
              "42÷3=14가므로 14번째입니다."
            ]
          },
          {
            "p": "두 줄에 수를 적습니다. 윗줄은 13부터 4씩, 아랫줄은 16부터 7씩 커집니다. 같은 자리의 두 수의 차가 48인 곳은 몇 번째인가요?",
            "a": "16번째",
            "steps": [
              "처음 두 수의 차는 3입니다.",
              "한 칸씩 갈 때마다 차는 7−4=3씩 커집니다.",
              "48÷3=16이므로 16번째입니다."
            ]
          }
        ]
      }
    },
    {
      "3": {
        "id": "transfer-42-1-v2-1-3",
        "name": "묶음의 포장 순서",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 봉지에 11개씩 담은 과자 50봉지를 상자에 5봉지씩 넣었습니다. 상자 5개와 낱봉지 2봉지를 팔면 남은 과자는 몇 개인가요?",
            "a": "253개",
            "steps": [
              "판 과자는 5×5+2=27(봉지)입니다.",
              "50−27=23(봉지)가 남습니다.",
              "23×11=253(개)입니다."
            ]
          },
          {
            "p": "한 봉지에 12개씩 담은 과자 60봉지를 상자에 5봉지씩 넣었습니다. 상자 6개와 낱봉지 2봉지를 팔면 남은 과자는 몇 개인가요?",
            "a": "336개",
            "steps": [
              "판 과자는 6×5+2=32(봉지)입니다.",
              "60−32=28(봉지)가 남습니다.",
              "28×12=336(개)입니다."
            ]
          },
          {
            "p": "한 봉지에 13개씩 담은 과자 70봉지를 상자에 5봉지씩 넣었습니다. 상자 7개와 낱봉지 2봉지를 팔면 남은 과자는 몇 개인가요?",
            "a": "429개",
            "steps": [
              "판 과자는 7×5+2=37(봉지)입니다.",
              "70−37=33(봉지)가 남습니다.",
              "33×13=429(개)입니다."
            ]
          },
          {
            "p": "한 봉지에 15개씩 담은 과자 90봉지를 상자에 5봉지씩 넣었습니다. 상자 9개와 낱봉지 2봉지를 팔면 남은 과자는 몇 개인가요?",
            "a": "645개",
            "steps": [
              "판 과자는 9×5+2=47(봉지)입니다.",
              "90−47=43(봉지)가 남습니다.",
              "43×15=645(개)입니다."
            ]
          }
        ]
      },
      "4": {
        "id": "transfer-42-1-v2-1-4",
        "name": "몫과 나머지의 복원",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "어떤 수를 23으로 나누면 몫은 13, 나머지는 7입니다. 이 수에 19를 더한 뒤 다시 23으로 나눈 몫은 얼마인가요?",
            "a": "14",
            "steps": [
              "나머지에 더하면 7+19=26입니다.",
              "23이 한 묶음 더 생기고 3이 남습니다.",
              "13+1=14입니다."
            ]
          },
          {
            "p": "어떤 수를 24로 나누면 몫은 14, 나머지는 8입니다. 이 수에 19를 더한 뒤 다시 24로 나눈 몫은 얼마인가요?",
            "a": "15",
            "steps": [
              "나머지에 더하면 8+19=27입니다.",
              "24가 한 묶음 더 생기고 3이 남습니다.",
              "14+1=15입니다."
            ]
          },
          {
            "p": "어떤 수를 25로 나누면 몫은 15, 나머지는 9입니다. 이 수에 19를 더한 뒤 다시 25로 나눈 몫은 얼마인가요?",
            "a": "16",
            "steps": [
              "나머지에 더하면 9+19=28입니다.",
              "25가 한 묶음 더 생기고 3이 남습니다.",
              "15+1=16입니다."
            ]
          },
          {
            "p": "어떤 수를 27로 나누면 몫은 17, 나머지는 11입니다. 이 수에 19를 더한 뒤 다시 27로 나눈 몫은 얼마인가요?",
            "a": "18",
            "steps": [
              "나머지에 더하면 11+19=30입니다.",
              "27이 한 묶음 더 생기고 3이 남습니다.",
              "17+1=18입니다."
            ]
          }
        ]
      },
      "6": {
        "id": "transfer-42-1-v2-1-6",
        "name": "두 종류의 동전",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "100원짜리와 500원짜리 동전이 모두 16개이고 금액은 5200원입니다. 100원짜리 동전은 몇 개인가요?",
            "a": "7개",
            "steps": [
              "모두 100원짜리라면 1600원입니다.",
              "5200−1600=3600(원)입니다.",
              "500원짜리 한 개마다 400원씩 늘어납니다.",
              "16−3600÷400=7(개)입니다."
            ]
          },
          {
            "p": "100원짜리와 500원짜리 동전이 모두 17개이고 금액은 5700원입니다. 100원짜리 동전은 몇 개인가요?",
            "a": "7개",
            "steps": [
              "모두 100원짜리라면 1700원입니다.",
              "5700−1700=4000(원)입니다.",
              "500원짜리 한 개마다 400원씩 늘어납니다.",
              "17−4000÷400=7(개)입니다."
            ]
          },
          {
            "p": "100원짜리와 500원짜리 동전이 모두 18개이고 금액은 6200원입니다. 100원짜리 동전은 몇 개인가요?",
            "a": "7개",
            "steps": [
              "모두 100원짜리라면 1800원입니다.",
              "6200−1800=4400(원)입니다.",
              "500원짜리 한 개마다 400원씩 늘어납니다.",
              "18−4400÷400=7(개)입니다."
            ]
          },
          {
            "p": "100원짜리와 500원짜리 동전이 모두 20개이고 금액은 7200원입니다. 100원짜리 동전은 몇 개인가요?",
            "a": "7개",
            "steps": [
              "모두 100원짜리라면 2000원입니다.",
              "7200−2000=5200(원)입니다.",
              "500원짜리 한 개마다 400원씩 늘어납니다.",
              "20−5200÷400=7(개)입니다."
            ]
          }
        ]
      },
      "10": {
        "id": "transfer-42-1-v2-1-10",
        "name": "삼각형의 서로 다른 두 각",
        "unit": "각도",
        "variants": [
          {
            "p": "삼각형에서 한 각은 46°이고, 다른 두 각의 크기 차이는 20°입니다. 가장 큰 각은 몇 도인가요?",
            "a": "77°",
            "steps": [
              "나머지 두 각의 합은 180°−46°=134°입니다.",
              "큰 각에서 20°를 빼면 두 각이 같습니다.",
              "(134°−20°)÷2+20°=77°입니다."
            ]
          },
          {
            "p": "삼각형에서 한 각은 48°이고, 다른 두 각의 크기 차이는 20°입니다. 가장 큰 각은 몇 도인가요?",
            "a": "76°",
            "steps": [
              "나머지 두 각의 합은 180°−48°=132°입니다.",
              "큰 각에서 20°를 빼면 두 각이 같습니다.",
              "(132°−20°)÷2+20°=76°입니다."
            ]
          },
          {
            "p": "삼각형에서 한 각은 50°이고, 다른 두 각의 크기 차이는 20°입니다. 가장 큰 각은 몇 도인가요?",
            "a": "75°",
            "steps": [
              "나머지 두 각의 합은 180°−50°=130°입니다.",
              "큰 각에서 20°를 빼면 두 각이 같습니다.",
              "(130°−20°)÷2+20°=75°입니다."
            ]
          },
          {
            "p": "삼각형에서 한 각은 54°이고, 다른 두 각의 크기 차이는 20°입니다. 가장 큰 각은 몇 도인가요?",
            "a": "73°",
            "steps": [
              "나머지 두 각의 합은 180°−54°=126°입니다.",
              "큰 각에서 20°를 빼면 두 각이 같습니다.",
              "(126°−20°)÷2+20°=73°입니다."
            ]
          }
        ]
      },
      "11": {
        "id": "transfer-42-1-v2-1-11",
        "name": "뒤집어도 같은 칸의 수",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "가로 8칸, 세로 15칸인 모눈종이를 좌우로 뒤집습니다. 처음과 자리가 같은 칸은 몇 칸인가요?",
            "a": "0칸",
            "steps": [
              "가로 칸 수가 짝수라서 가운데 한 줄이 없습니다.",
              "모든 칸의 자리가 바뀌므로 0칸입니다."
            ]
          },
          {
            "p": "가로 9칸, 세로 16칸인 모눈종이를 좌우로 뒤집습니다. 처음과 자리가 같은 칸은 몇 칸인가요?",
            "a": "16칸",
            "steps": [
              "가로 칸 수가 홀수이므로 가운데 한 줄의 칸만 그대로입니다.",
              "그 줄은 세로로 16칸입니다."
            ]
          },
          {
            "p": "가로 10칸, 세로 17칸인 모눈종이를 좌우로 뒤집습니다. 처음과 자리가 같은 칸은 몇 칸인가요?",
            "a": "0칸",
            "steps": [
              "가로 칸 수가 짝수라서 가운데 한 줄이 없습니다.",
              "모든 칸의 자리가 바뀌므로 0칸입니다."
            ]
          },
          {
            "p": "가로 12칸, 세로 19칸인 모눈종이를 좌우로 뒤집습니다. 처음과 자리가 같은 칸은 몇 칸인가요?",
            "a": "0칸",
            "steps": [
              "가로 칸 수가 짝수라서 가운데 한 줄이 없습니다.",
              "모든 칸의 자리가 바뀌므로 0칸입니다."
            ]
          }
        ]
      },
      "13": {
        "id": "transfer-42-1-v2-1-13",
        "name": "정사각형 무늬의 반복",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "정사각형 무늬를 시계 방향으로 90°씩 돌립니다. 처음과 같은 모양이 되는 가장 작은 회전각이 180°일 때, 11번 돌린 모양과 같아지려면 처음 무늬를 시계 방향으로 최소 몇 도 돌려야 하나요?",
            "a": "90°",
            "steps": [
              "두 번씩 돌리면 처음 모양으로 돌아옵니다.",
              "11÷2=5 나머지 1이므로 한 번만 돌리면 됩니다.",
              "90°입니다."
            ]
          },
          {
            "p": "정사각형 무늬를 시계 방향으로 90°씩 돌립니다. 처음과 같은 모양이 되는 가장 작은 회전각이 180°일 때, 13번 돌린 모양과 같아지려면 처음 무늬를 시계 방향으로 최소 몇 도 돌려야 하나요?",
            "a": "90°",
            "steps": [
              "두 번씩 돌리면 처음 모양으로 돌아옵니다.",
              "13÷2=6 나머지 1이므로 한 번만 돌리면 됩니다.",
              "90°입니다."
            ]
          },
          {
            "p": "정사각형 무늬를 시계 방향으로 90°씩 돌립니다. 처음과 같은 모양이 되는 가장 작은 회전각이 180°일 때, 15번 돌린 모양과 같아지려면 처음 무늬를 시계 방향으로 최소 몇 도 돌려야 하나요?",
            "a": "90°",
            "steps": [
              "두 번씩 돌리면 처음 모양으로 돌아옵니다.",
              "15÷2=7 나머지 1이므로 한 번만 돌리면 됩니다.",
              "90°입니다."
            ]
          },
          {
            "p": "정사각형 무늬를 시계 방향으로 90°씩 돌립니다. 처음과 같은 모양이 되는 가장 작은 회전각이 180°일 때, 19번 돌린 모양과 같아지려면 처음 무늬를 시계 방향으로 최소 몇 도 돌려야 하나요?",
            "a": "90°",
            "steps": [
              "두 번씩 돌리면 처음 모양으로 돌아옵니다.",
              "19÷2=9 나머지 1이므로 한 번만 돌리면 됩니다.",
              "90°입니다."
            ]
          }
        ]
      },
      "16": {
        "id": "transfer-42-1-v2-1-16",
        "name": "막대그래프의 항목 비교",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 모둠이 합쳐 32장 모았습니다. 가 모둠은 15장, 나 모둠은 7장, 다 모둠은 6장, 라 모둠의 막대는 가려져 있습니다. 한 칸이 1장일 때 가와 라의 막대는 몇 칸 차이인가요?",
            "a": "11칸",
            "steps": [
              "라 모둠은 32−(15+7+6)=4장입니다.",
              "가와 라는 각각 15장과 4장입니다.",
              "두 수의 차는 11장이므로 11칸입니다."
            ]
          },
          {
            "p": "네 모둠이 합쳐 36장 모았습니다. 가 모둠은 16장, 나 모둠은 8장, 다 모둠은 7장, 라 모둠의 막대는 가려져 있습니다. 한 칸이 1장일 때 가와 라의 막대는 몇 칸 차이인가요?",
            "a": "11칸",
            "steps": [
              "라 모둠은 36−(16+8+7)=5장입니다.",
              "가와 라는 각각 16장과 5장입니다.",
              "두 수의 차는 11장이므로 11칸입니다."
            ]
          },
          {
            "p": "네 모둠이 합쳐 40장 모았습니다. 가 모둠은 17장, 나 모둠은 9장, 다 모둠은 8장, 라 모둠의 막대는 가려져 있습니다. 한 칸이 1장일 때 가와 라의 막대는 몇 칸 차이인가요?",
            "a": "11칸",
            "steps": [
              "라 모둠은 40−(17+9+8)=6장입니다.",
              "가와 라는 각각 17장과 6장입니다.",
              "두 수의 차는 11장이므로 11칸입니다."
            ]
          },
          {
            "p": "네 모둠이 합쳐 48장 모았습니다. 가 모둠은 19장, 나 모둠은 11장, 다 모둠은 10장, 라 모둠의 막대는 가려져 있습니다. 한 칸이 1장일 때 가와 라의 막대는 몇 칸 차이인가요?",
            "a": "11칸",
            "steps": [
              "라 모둠은 48−(19+11+10)=8장입니다.",
              "가와 라는 각각 19장과 8장입니다.",
              "두 수의 차는 11장이므로 11칸입니다."
            ]
          }
        ]
      },
      "21": {
        "id": "transfer-42-1-v2-1-21",
        "name": "뛰어 센 수의 차",
        "unit": "큰 수",
        "variants": [
          {
            "p": "두 사람이 같은 수에서 출발해 각각 29만씩, 7만씩 13번 뛰어 세었습니다. 두 사람이 마지막에 말한 수의 차는 얼마인가요?",
            "a": "286만",
            "steps": [
              "한 번 뛸 때마다 차가 29만−7만=22만씩 벌어집니다.",
              "22만×13=286만입니다."
            ]
          },
          {
            "p": "두 사람이 같은 수에서 출발해 각각 32만씩, 8만씩 14번 뛰어 세었습니다. 두 사람이 마지막에 말한 수의 차는 얼마인가요?",
            "a": "336만",
            "steps": [
              "한 번 뛸 때마다 차가 32만−8만=24만씩 벌어집니다.",
              "24만×14=336만입니다."
            ]
          },
          {
            "p": "두 사람이 같은 수에서 출발해 각각 35만씩, 9만씩 15번 뛰어 세었습니다. 두 사람이 마지막에 말한 수의 차는 얼마인가요?",
            "a": "390만",
            "steps": [
              "한 번 뛸 때마다 차가 35만−9만=26만씩 벌어집니다.",
              "26만×15=390만입니다."
            ]
          },
          {
            "p": "두 사람이 같은 수에서 출발해 각각 41만씩, 11만씩 17번 뛰어 세었습니다. 두 사람이 마지막에 말한 수의 차는 얼마인가요?",
            "a": "510만",
            "steps": [
              "한 번 뛸 때마다 차가 41만−11만=30만씩 벌어집니다.",
              "30만×17=510만입니다."
            ]
          }
        ]
      },
      "22": {
        "id": "transfer-42-1-v2-1-22",
        "name": "큰 수의 자리 바꾸기",
        "unit": "큰 수",
        "variants": [
          {
            "p": "십만의 자리 숫자가 6이고 천의 자리 숫자가 1인 수에서 두 숫자의 자리를 서로 바꾸었습니다. 처음 수보다 얼마나 작아지나요?",
            "a": "495000",
            "steps": [
              "십만의 자리에서는 50만이 줄어듭니다.",
              "천의 자리에서는 5천이 늘어납니다.",
              "500000−5000=495000입니다."
            ]
          },
          {
            "p": "십만의 자리 숫자가 7이고 천의 자리 숫자가 1인 수에서 두 숫자의 자리를 서로 바꾸었습니다. 처음 수보다 얼마나 작아지나요?",
            "a": "594000",
            "steps": [
              "십만의 자리에서는 60만이 줄어듭니다.",
              "천의 자리에서는 6천이 늘어납니다.",
              "600000−6000=594000입니다."
            ]
          },
          {
            "p": "십만의 자리 숫자가 8이고 천의 자리 숫자가 1인 수에서 두 숫자의 자리를 서로 바꾸었습니다. 처음 수보다 얼마나 작아지나요?",
            "a": "693000",
            "steps": [
              "십만의 자리에서는 70만이 줄어듭니다.",
              "천의 자리에서는 7천이 늘어납니다.",
              "700000−7000=693000입니다."
            ]
          },
          {
            "p": "십만의 자리 숫자가 10이고 천의 자리 숫자가 1인 수에서 두 숫자의 자리를 서로 바꾸었습니다. 처음 수보다 얼마나 작아지나요?",
            "a": "891000",
            "steps": [
              "십만의 자리에서는 90만이 줄어듭니다.",
              "천의 자리에서는 9천이 늘어납니다.",
              "900000−9000=891000입니다."
            ]
          }
        ]
      },
      "23": {
        "id": "transfer-42-1-v2-1-23",
        "name": "줄을 자를 때 버리는 길이",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "길이가 281cm인 줄에서 21cm씩 잘라 냅니다. 남는 부분은 버립니다. 같은 줄 7개를 각각 잘랐을 때 버린 길이의 합은 몇 cm인가요?",
            "a": "56cm",
            "steps": [
              "281÷21=13 나머지 8입니다.",
              "줄 한 개마다 8cm씩 남으므로 8×7=56(cm)입니다."
            ]
          },
          {
            "p": "길이가 331cm인 줄에서 23cm씩 잘라 냅니다. 남는 부분은 버립니다. 같은 줄 8개를 각각 잘랐을 때 버린 길이의 합은 몇 cm인가요?",
            "a": "72cm",
            "steps": [
              "331÷23=14 나머지 9입니다.",
              "줄 한 개마다 9cm씩 남으므로 9×8=72(cm)입니다."
            ]
          },
          {
            "p": "길이가 385cm인 줄에서 25cm씩 잘라 냅니다. 남는 부분은 버립니다. 같은 줄 9개를 각각 잘랐을 때 버린 길이의 합은 몇 cm인가요?",
            "a": "90cm",
            "steps": [
              "385÷25=15 나머지 10입니다.",
              "줄 한 개마다 10cm씩 남으므로 10×9=90(cm)입니다."
            ]
          },
          {
            "p": "길이가 505cm인 줄에서 29cm씩 잘라 냅니다. 남는 부분은 버립니다. 같은 줄 11개를 각각 잘랐을 때 버린 길이의 합은 몇 cm인가요?",
            "a": "132cm",
            "steps": [
              "505÷29=17 나머지 12입니다.",
              "줄 한 개마다 12cm씩 남으므로 12×11=132(cm)입니다."
            ]
          }
        ]
      },
      "26": {
        "id": "transfer-42-1-v2-1-26",
        "name": "휴식 시간을 포함한 소요 시간",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 바퀴 도는 데 8분이 걸리는 길을 13바퀴 돕니다. 세 바퀴를 돌 때마다 2분씩 쉬되 마지막에는 쉬지 않습니다. 모두 몇 분 걸리나요?",
            "a": "112분",
            "steps": [
              "걷는 시간은 13×8=104(분)입니다.",
              "마지막을 빼면 쉬는 횟수는 4번입니다.",
              "104+4×2=112(분)입니다."
            ]
          },
          {
            "p": "한 바퀴 도는 데 9분이 걸리는 길을 14바퀴 돕니다. 세 바퀴를 돌 때마다 2분씩 쉬되 마지막에는 쉬지 않습니다. 모두 몇 분 걸리나요?",
            "a": "134분",
            "steps": [
              "걷는 시간은 14×9=126(분)입니다.",
              "마지막을 빼면 쉬는 횟수는 4번입니다.",
              "126+4×2=134(분)입니다."
            ]
          },
          {
            "p": "한 바퀴 도는 데 10분이 걸리는 길을 15바퀴 돕니다. 세 바퀴를 돌 때마다 2분씩 쉬되 마지막에는 쉬지 않습니다. 모두 몇 분 걸리나요?",
            "a": "158분",
            "steps": [
              "걷는 시간은 15×10=150(분)입니다.",
              "마지막을 빼면 쉬는 횟수는 4번입니다.",
              "150+4×2=158(분)입니다."
            ]
          },
          {
            "p": "한 바퀴 도는 데 12분이 걸리는 길을 17바퀴 돕니다. 세 바퀴를 돌 때마다 2분씩 쉬되 마지막에는 쉬지 않습니다. 모두 몇 분 걸리나요?",
            "a": "214분",
            "steps": [
              "걷는 시간은 17×12=204(분)입니다.",
              "마지막을 빼면 쉬는 횟수는 5번입니다.",
              "204+5×2=214(분)입니다."
            ]
          }
        ]
      },
      "28": {
        "id": "transfer-42-1-v2-1-28",
        "name": "한 바퀴에서 남은 각",
        "unit": "각도",
        "variants": [
          {
            "p": "한 점에서 뻗은 네 반직선이 한 바퀴를 네 각으로 나눕니다. 두 각은 78°와 88°이고 나머지 두 각은 같습니다. 같은 두 각 중 하나는 몇 도인가요?",
            "a": "97°",
            "steps": [
              "한 바퀴의 크기는 360°입니다.",
              "360°−78°−88°=194°입니다.",
              "194°÷2=97°입니다."
            ]
          },
          {
            "p": "한 점에서 뻗은 네 반직선이 한 바퀴를 네 각으로 나눕니다. 두 각은 79°와 89°이고 나머지 두 각은 같습니다. 같은 두 각 중 하나는 몇 도인가요?",
            "a": "96°",
            "steps": [
              "한 바퀴의 크기는 360°입니다.",
              "360°−79°−89°=192°입니다.",
              "192°÷2=96°입니다."
            ]
          },
          {
            "p": "한 점에서 뻗은 네 반직선이 한 바퀴를 네 각으로 나눕니다. 두 각은 80°와 90°이고 나머지 두 각은 같습니다. 같은 두 각 중 하나는 몇 도인가요?",
            "a": "95°",
            "steps": [
              "한 바퀴의 크기는 360°입니다.",
              "360°−80°−90°=190°입니다.",
              "190°÷2=95°입니다."
            ]
          },
          {
            "p": "한 점에서 뻗은 네 반직선이 한 바퀴를 네 각으로 나눕니다. 두 각은 82°와 92°이고 나머지 두 각은 같습니다. 같은 두 각 중 하나는 몇 도인가요?",
            "a": "93°",
            "steps": [
              "한 바퀴의 크기는 360°입니다.",
              "360°−82°−92°=186°입니다.",
              "186°÷2=93°입니다."
            ]
          }
        ]
      },
      "31": {
        "id": "transfer-42-1-v2-1-31",
        "name": "좌우 뒤집기와 겹치는 칸",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 좌우로 뒤집고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "6칸",
            "steps": [
              "처음 색칠된 칸은 10개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 6개입니다.",
              "답은 6칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 좌우로 뒤집고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "6칸",
            "steps": [
              "처음 색칠된 칸은 11개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 6개입니다.",
              "답은 6칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 좌우로 뒤집고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "7칸",
            "steps": [
              "처음 색칠된 칸은 12개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 7개입니다.",
              "답은 7칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 좌우로 뒤집고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "8칸",
            "steps": [
              "처음 색칠된 칸은 13개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"196\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 8개입니다.",
              "답은 8칸입니다."
            ]
          }
        ]
      },
      "32": {
        "id": "transfer-42-1-v2-1-32",
        "name": "밀어 옮긴 칸의 번호 합",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 1칸, 아래로 3칸 밀면 색칠한 칸의 번호의 합은 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "242",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"28\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 23, 24, 31, 32, 39, 46, 47입니다.",
              "23+24+31+32+39+46+47=242입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 2칸, 아래로 3칸 밀면 색칠한 칸의 번호의 합은 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "249",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 24, 25, 32, 33, 40, 47, 48입니다.",
              "24+25+32+33+40+47+48=249입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 3칸 밀면 색칠한 칸의 번호의 합은 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "256",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 25, 26, 33, 34, 41, 48, 49입니다.",
              "25+26+33+34+41+48+49=256입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 3칸 밀면 색칠한 칸의 번호의 합은 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "288",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 25, 26, 33, 34, 41, 48, 49, 32입니다.",
              "25+26+33+34+41+48+49+32=288입니다."
            ]
          }
        ]
      },
      "33": {
        "id": "transfer-42-1-v2-1-33",
        "name": "옮긴 모양의 겹침",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "한 줄에 16칸을 이어서 색칠했습니다. 색칠한 부분을 오른쪽으로 9칸 밀어 처음 모양 위에 겹칩니다. 처음에만 색칠된 칸과 옮긴 뒤에만 색칠된 칸은 합하여 몇 칸인가요?",
            "a": "18칸",
            "steps": [
              "겹친 부분은 16−9=7(칸)입니다.",
              "양쪽 끝에 겹치지 않는 칸이 9칸씩 있습니다.",
              "9×2=18(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 17칸을 이어서 색칠했습니다. 색칠한 부분을 오른쪽으로 10칸 밀어 처음 모양 위에 겹칩니다. 처음에만 색칠된 칸과 옮긴 뒤에만 색칠된 칸은 합하여 몇 칸인가요?",
            "a": "20칸",
            "steps": [
              "겹친 부분은 17−10=7(칸)입니다.",
              "양쪽 끝에 겹치지 않는 칸이 10칸씩 있습니다.",
              "10×2=20(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 18칸을 이어서 색칠했습니다. 색칠한 부분을 오른쪽으로 11칸 밀어 처음 모양 위에 겹칩니다. 처음에만 색칠된 칸과 옮긴 뒤에만 색칠된 칸은 합하여 몇 칸인가요?",
            "a": "22칸",
            "steps": [
              "겹친 부분은 18−11=7(칸)입니다.",
              "양쪽 끝에 겹치지 않는 칸이 11칸씩 있습니다.",
              "11×2=22(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 20칸을 이어서 색칠했습니다. 색칠한 부분을 오른쪽으로 13칸 밀어 처음 모양 위에 겹칩니다. 처음에만 색칠된 칸과 옮긴 뒤에만 색칠된 칸은 합하여 몇 칸인가요?",
            "a": "26칸",
            "steps": [
              "겹친 부분은 20−13=7(칸)입니다.",
              "양쪽 끝에 겹치지 않는 칸이 13칸씩 있습니다.",
              "13×2=26(칸)입니다."
            ]
          }
        ]
      },
      "34": {
        "id": "transfer-42-1-v2-1-34",
        "name": "두 모둠 사이의 이동",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 모둠의 인원입니다. 라 모둠에서 가 모둠으로 5명이 옮겨 갔습니다. 옮긴 뒤 인원이 가장 많은 모둠과 가장 적은 모둠의 차는 몇 명인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 15명, 나 25명, 다 20명, 라 30명\"><text x=\"5\" y=\"14\">(명)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">10</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">20</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">30</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">40</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">50</text><rect x=\"52\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "5명",
            "steps": [
              "가 모둠은 15+5=20(명)입니다.",
              "라 모둠은 30−5=25(명)입니다.",
              "25−20=5(명)입니다."
            ]
          },
          {
            "p": "네 모둠의 인원입니다. 라 모둠에서 가 모둠으로 6명이 옮겨 갔습니다. 옮긴 뒤 인원이 가장 많은 모둠과 가장 적은 모둠의 차는 몇 명인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 18명, 나 30명, 다 24명, 라 36명\"><text x=\"5\" y=\"14\">(명)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">12</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">24</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">36</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">48</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">60</text><rect x=\"52\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "6명",
            "steps": [
              "가 모둠은 18+6=24(명)입니다.",
              "라 모둠은 36−6=30(명)입니다.",
              "30−24=6(명)입니다."
            ]
          },
          {
            "p": "네 모둠의 인원입니다. 라 모둠에서 가 모둠으로 7명이 옮겨 갔습니다. 옮긴 뒤 인원이 가장 많은 모둠과 가장 적은 모둠의 차는 몇 명인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 21명, 나 35명, 다 28명, 라 42명\"><text x=\"5\" y=\"14\">(명)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">14</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">28</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">42</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">56</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">70</text><rect x=\"52\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "7명",
            "steps": [
              "가 모둠은 21+7=28(명)입니다.",
              "라 모둠은 42−7=35(명)입니다.",
              "35−28=7(명)입니다."
            ]
          },
          {
            "p": "네 모둠의 인원입니다. 라 모둠에서 가 모둠으로 9명이 옮겨 갔습니다. 옮긴 뒤 인원이 가장 많은 모둠과 가장 적은 모둠의 차는 몇 명인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 27명, 나 45명, 다 36명, 라 54명\"><text x=\"5\" y=\"14\">(명)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">18</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">36</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">54</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">72</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">90</text><rect x=\"52\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "9명",
            "steps": [
              "가 모둠은 27+9=36(명)입니다.",
              "라 모둠은 54−9=45(명)입니다.",
              "45−36=9(명)입니다."
            ]
          }
        ]
      },
      "35": {
        "id": "transfer-42-1-v2-1-35",
        "name": "네 날에 똑같이 나누기",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "막대그래프는 네 날에 만든 종이학 수입니다. 네 날에 똑같은 수씩 만들었다면 하루에 몇 마리씩 만든 셈인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 10마리, 화 20마리, 수 25마리, 목 25마리\"><text x=\"5\" y=\"14\">(마리)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">10</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">20</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">30</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">40</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">50</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "20마리",
            "steps": [
              "10+20+25+25=80(마리)입니다.",
              "80÷4=20(마리)입니다."
            ]
          },
          {
            "p": "막대그래프는 네 날에 만든 종이학 수입니다. 네 날에 똑같은 수씩 만들었다면 하루에 몇 마리씩 만든 셈인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 12마리, 화 24마리, 수 30마리, 목 30마리\"><text x=\"5\" y=\"14\">(마리)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">12</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">24</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">36</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">48</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">60</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "24마리",
            "steps": [
              "12+24+30+30=96(마리)입니다.",
              "96÷4=24(마리)입니다."
            ]
          },
          {
            "p": "막대그래프는 네 날에 만든 종이학 수입니다. 네 날에 똑같은 수씩 만들었다면 하루에 몇 마리씩 만든 셈인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 14마리, 화 28마리, 수 35마리, 목 35마리\"><text x=\"5\" y=\"14\">(마리)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">14</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">28</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">42</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">56</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">70</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "28마리",
            "steps": [
              "14+28+35+35=112(마리)입니다.",
              "112÷4=28(마리)입니다."
            ]
          },
          {
            "p": "막대그래프는 네 날에 만든 종이학 수입니다. 네 날에 똑같은 수씩 만들었다면 하루에 몇 마리씩 만든 셈인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 18마리, 화 36마리, 수 45마리, 목 45마리\"><text x=\"5\" y=\"14\">(마리)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">18</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">36</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">54</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">72</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">90</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "36마리",
            "steps": [
              "18+36+45+45=144(마리)입니다.",
              "144÷4=36(마리)입니다."
            ]
          }
        ]
      },
      "36": {
        "id": "transfer-42-1-v2-1-36",
        "name": "두 막대의 총량과 차이",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "두 막대의 높이는 9칸과 11칸이고 두 막대가 나타내는 수의 합은 220명입니다. 두 막대가 나타내는 수는 몇 명 차이인가요?",
            "a": "22명",
            "steps": [
              "한 칸은 220÷20=11(명)입니다.",
              "높이의 차이는 11−9=2(칸)입니다.",
              "11×2=22(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 10칸과 12칸이고 두 막대가 나타내는 수의 합은 264명입니다. 두 막대가 나타내는 수는 몇 명 차이인가요?",
            "a": "24명",
            "steps": [
              "한 칸은 264÷22=12(명)입니다.",
              "높이의 차이는 12−10=2(칸)입니다.",
              "12×2=24(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 11칸과 13칸이고 두 막대가 나타내는 수의 합은 312명입니다. 두 막대가 나타내는 수는 몇 명 차이인가요?",
            "a": "26명",
            "steps": [
              "한 칸은 312÷24=13(명)입니다.",
              "높이의 차이는 13−11=2(칸)입니다.",
              "13×2=26(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 13칸과 15칸이고 두 막대가 나타내는 수의 합은 420명입니다. 두 막대가 나타내는 수는 몇 명 차이인가요?",
            "a": "30명",
            "steps": [
              "한 칸은 420÷28=15(명)입니다.",
              "높이의 차이는 15−13=2(칸)입니다.",
              "15×2=30(명)입니다."
            ]
          }
        ]
      },
      "37": {
        "id": "transfer-42-1-v2-1-37",
        "name": "바둑돌 테두리",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "바둑돌을 정사각형의 테두리에만 놓습니다. 한 변에 놓인 바둑돌이 꼭짓점의 돌을 포함해 6개라면 바둑돌은 모두 몇 개인가요?",
            "a": "20개",
            "steps": [
              "네 변을 따로 세면 꼭짓점의 돌을 두 번씩 셉니다.",
              "6×4−4=20(개)입니다."
            ]
          },
          {
            "p": "바둑돌을 정사각형의 테두리에만 놓습니다. 한 변에 놓인 바둑돌이 꼭짓점의 돌을 포함해 7개라면 바둑돌은 모두 몇 개인가요?",
            "a": "24개",
            "steps": [
              "네 변을 따로 세면 꼭짓점의 돌을 두 번씩 셉니다.",
              "7×4−4=24(개)입니다."
            ]
          },
          {
            "p": "바둑돌을 정사각형의 테두리에만 놓습니다. 한 변에 놓인 바둑돌이 꼭짓점의 돌을 포함해 8개라면 바둑돌은 모두 몇 개인가요?",
            "a": "28개",
            "steps": [
              "네 변을 따로 세면 꼭짓점의 돌을 두 번씩 셉니다.",
              "8×4−4=28(개)입니다."
            ]
          },
          {
            "p": "바둑돌을 정사각형의 테두리에만 놓습니다. 한 변에 놓인 바둑돌이 꼭짓점의 돌을 포함해 10개라면 바둑돌은 모두 몇 개인가요?",
            "a": "36개",
            "steps": [
              "네 변을 따로 세면 꼭짓점의 돌을 두 번씩 셉니다.",
              "10×4−4=36(개)입니다."
            ]
          }
        ]
      },
      "38": {
        "id": "transfer-42-1-v2-1-38",
        "name": "묶음에 따라 바뀌는 끝 수",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "1부터 자연수를 차례로 쓰되 첫째 줄에는 1개, 둘째 줄에는 2개, 셋째 줄에는 3개처럼 한 줄에 1개씩 더 씁니다. 13번째 줄의 마지막 수는 얼마인가요?",
            "a": "91",
            "steps": [
              "마지막 수는 지금까지 쓴 수의 개수입니다.",
              "1부터 13까지의 합을 구합니다.",
              "13×14÷2=91입니다."
            ]
          },
          {
            "p": "1부터 자연수를 차례로 쓰되 첫째 줄에는 1개, 둘째 줄에는 2개, 셋째 줄에는 3개처럼 한 줄에 1개씩 더 씁니다. 14번째 줄의 마지막 수는 얼마인가요?",
            "a": "105",
            "steps": [
              "마지막 수는 지금까지 쓴 수의 개수입니다.",
              "1부터 14까지의 합을 구합니다.",
              "14×15÷2=105입니다."
            ]
          },
          {
            "p": "1부터 자연수를 차례로 쓰되 첫째 줄에는 1개, 둘째 줄에는 2개, 셋째 줄에는 3개처럼 한 줄에 1개씩 더 씁니다. 15번째 줄의 마지막 수는 얼마인가요?",
            "a": "120",
            "steps": [
              "마지막 수는 지금까지 쓴 수의 개수입니다.",
              "1부터 15까지의 합을 구합니다.",
              "15×16÷2=120입니다."
            ]
          },
          {
            "p": "1부터 자연수를 차례로 쓰되 첫째 줄에는 1개, 둘째 줄에는 2개, 셋째 줄에는 3개처럼 한 줄에 1개씩 더 씁니다. 17번째 줄의 마지막 수는 얼마인가요?",
            "a": "153",
            "steps": [
              "마지막 수는 지금까지 쓴 수의 개수입니다.",
              "1부터 17까지의 합을 구합니다.",
              "17×18÷2=153입니다."
            ]
          }
        ]
      },
      "39": {
        "id": "transfer-42-1-v2-1-39",
        "name": "계단에 놓인 타일",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "계단의 첫째 칸에 2장, 둘째 칸에 4장, 셋째 칸에 6장처럼 타일을 놓습니다. 8번째 칸까지 놓은 타일은 모두 몇 장인가요?",
            "a": "72장",
            "steps": [
              "각 칸에 놓인 수는 칸 번호의 2배입니다.",
              "2×(1+2+…+8)=8×9=72(장)입니다."
            ]
          },
          {
            "p": "계단의 첫째 칸에 2장, 둘째 칸에 4장, 셋째 칸에 6장처럼 타일을 놓습니다. 9번째 칸까지 놓은 타일은 모두 몇 장인가요?",
            "a": "90장",
            "steps": [
              "각 칸에 놓인 수는 칸 번호의 2배입니다.",
              "2×(1+2+…+9)=9×10=90(장)입니다."
            ]
          },
          {
            "p": "계단의 첫째 칸에 2장, 둘째 칸에 4장, 셋째 칸에 6장처럼 타일을 놓습니다. 10번째 칸까지 놓은 타일은 모두 몇 장인가요?",
            "a": "110장",
            "steps": [
              "각 칸에 놓인 수는 칸 번호의 2배입니다.",
              "2×(1+2+…+10)=10×11=110(장)입니다."
            ]
          },
          {
            "p": "계단의 첫째 칸에 2장, 둘째 칸에 4장, 셋째 칸에 6장처럼 타일을 놓습니다. 12번째 칸까지 놓은 타일은 모두 몇 장인가요?",
            "a": "156장",
            "steps": [
              "각 칸에 놓인 수는 칸 번호의 2배입니다.",
              "2×(1+2+…+12)=12×13=156(장)입니다."
            ]
          }
        ]
      }
    },
    {
      "3": {
        "id": "transfer-42-1-v2-2-3",
        "name": "두 종류의 입장권",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "어린이 입장권은 2700원, 어른 입장권은 어린이 입장권보다 600원 비쌉니다. 어린이 15명과 어른 7명의 입장료는 모두 얼마인가요?",
            "a": "63600원",
            "steps": [
              "모두 어린이 요금으로 계산하면 22×2700=59400(원)입니다.",
              "어른 요금 차액은 7×600=4200(원)입니다.",
              "59400+4200=63600(원)입니다."
            ]
          },
          {
            "p": "어린이 입장권은 2800원, 어른 입장권은 어린이 입장권보다 700원 비쌉니다. 어린이 16명과 어른 8명의 입장료는 모두 얼마인가요?",
            "a": "72800원",
            "steps": [
              "모두 어린이 요금으로 계산하면 24×2800=67200(원)입니다.",
              "어른 요금 차액은 8×700=5600(원)입니다.",
              "67200+5600=72800(원)입니다."
            ]
          },
          {
            "p": "어린이 입장권은 2900원, 어른 입장권은 어린이 입장권보다 800원 비쌉니다. 어린이 17명과 어른 9명의 입장료는 모두 얼마인가요?",
            "a": "82600원",
            "steps": [
              "모두 어린이 요금으로 계산하면 26×2900=75400(원)입니다.",
              "어른 요금 차액은 9×800=7200(원)입니다.",
              "75400+7200=82600(원)입니다."
            ]
          },
          {
            "p": "어린이 입장권은 3100원, 어른 입장권은 어린이 입장권보다 1000원 비쌉니다. 어린이 19명과 어른 11명의 입장료는 모두 얼마인가요?",
            "a": "104000원",
            "steps": [
              "모두 어린이 요금으로 계산하면 30×3100=93000(원)입니다.",
              "어른 요금 차액은 11×1000=11000(원)입니다.",
              "93000+11000=104000(원)입니다."
            ]
          }
        ]
      },
      "4": {
        "id": "transfer-42-1-v2-2-4",
        "name": "몫의 범위에서 최댓값 구하기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "어떤 자연수를 11로 나눈 몫은 13입니다. 이 자연수 중 가장 큰 수를 구하세요.",
            "a": "153",
            "steps": [
              "나머지는 나누는 수보다 작아야 하므로 가장 큰 나머지는 10입니다.",
              "11×13+10=153입니다."
            ]
          },
          {
            "p": "어떤 자연수를 12로 나눈 몫은 14입니다. 이 자연수 중 가장 큰 수를 구하세요.",
            "a": "179",
            "steps": [
              "나머지는 나누는 수보다 작아야 하므로 가장 큰 나머지는 11입니다.",
              "12×14+11=179입니다."
            ]
          },
          {
            "p": "어떤 자연수를 13으로 나눈 몫은 15입니다. 이 자연수 중 가장 큰 수를 구하세요.",
            "a": "207",
            "steps": [
              "나머지는 나누는 수보다 작아야 하므로 가장 큰 나머지는 12입니다.",
              "13×15+12=207입니다."
            ]
          },
          {
            "p": "어떤 자연수를 15로 나눈 몫은 17입니다. 이 자연수 중 가장 큰 수를 구하세요.",
            "a": "269",
            "steps": [
              "나머지는 나누는 수보다 작아야 하므로 가장 큰 나머지는 14입니다.",
              "15×17+14=269입니다."
            ]
          }
        ]
      },
      "5": {
        "id": "transfer-42-1-v2-2-5",
        "name": "같은 양을 더한 뒤의 관계",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "쌀이 각각 21kg, 9kg씩 담긴 두 자루가 있습니다. 두 자루에 같은 양의 쌀을 더 담았더니 큰 자루에 담긴 쌀의 양이 작은 자루의 2배가 되었습니다. 더 담은 쌀은 한 자루에 몇 kg인가요?",
            "a": "3kg",
            "steps": [
              "같은 양을 더해도 두 자루의 차는 21−9=12(kg)입니다.",
              "큰 자루가 작은 자루의 2배이면 차가 작은 자루의 양과 같습니다.",
              "12−9=3(kg)입니다."
            ]
          },
          {
            "p": "쌀이 각각 24kg, 10kg씩 담긴 두 자루가 있습니다. 두 자루에 같은 양의 쌀을 더 담았더니 큰 자루에 담긴 쌀의 양이 작은 자루의 2배가 되었습니다. 더 담은 쌀은 한 자루에 몇 kg인가요?",
            "a": "4kg",
            "steps": [
              "같은 양을 더해도 두 자루의 차는 24−10=14(kg)입니다.",
              "큰 자루가 작은 자루의 2배이면 차가 작은 자루의 양과 같습니다.",
              "14−10=4(kg)입니다."
            ]
          },
          {
            "p": "쌀이 각각 27kg, 11kg씩 담긴 두 자루가 있습니다. 두 자루에 같은 양의 쌀을 더 담았더니 큰 자루에 담긴 쌀의 양이 작은 자루의 2배가 되었습니다. 더 담은 쌀은 한 자루에 몇 kg인가요?",
            "a": "5kg",
            "steps": [
              "같은 양을 더해도 두 자루의 차는 27−11=16(kg)입니다.",
              "큰 자루가 작은 자루의 2배이면 차가 작은 자루의 양과 같습니다.",
              "16−11=5(kg)입니다."
            ]
          },
          {
            "p": "쌀이 각각 32kg, 13kg씩 담긴 두 자루가 있습니다. 두 자루에 같은 양의 쌀을 더 담았더니 큰 자루에 담긴 쌀의 양이 작은 자루의 2배가 되었습니다. 더 담은 쌀은 한 자루에 몇 kg인가요?",
            "a": "6kg",
            "steps": [
              "같은 양을 더해도 두 자루의 차는 32−13=19(kg)입니다.",
              "큰 자루가 작은 자루의 2배이면 차가 작은 자루의 양과 같습니다.",
              "19−13=6(kg)입니다."
            ]
          }
        ]
      },
      "6": {
        "id": "transfer-42-1-v2-2-6",
        "name": "나머지에 1을 더한 결과",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "어떤 자연수를 8로 나누었더니 몫은 15가고 나머지는 7입니다. 어떤 수에 1을 더하면 8의 몇 배인가요?",
            "a": "16배",
            "steps": [
              "나머지 7에 1을 더하면 8이 됩니다.",
              "한 묶음이 늘어 15+1=16(배)입니다."
            ]
          },
          {
            "p": "어떤 자연수를 9로 나누었더니 몫은 16이고 나머지는 8입니다. 어떤 수에 1을 더하면 9의 몇 배인가요?",
            "a": "17배",
            "steps": [
              "나머지 8에 1을 더하면 9가 됩니다.",
              "한 묶음이 늘어 16+1=17(배)입니다."
            ]
          },
          {
            "p": "어떤 자연수를 10으로 나누었더니 몫은 17이고 나머지는 9입니다. 어떤 수에 1을 더하면 10의 몇 배인가요?",
            "a": "18배",
            "steps": [
              "나머지 9에 1을 더하면 10이 됩니다.",
              "한 묶음이 늘어 17+1=18(배)입니다."
            ]
          },
          {
            "p": "어떤 자연수를 12로 나누었더니 몫은 19가고 나머지는 11입니다. 어떤 수에 1을 더하면 12의 몇 배인가요?",
            "a": "20배",
            "steps": [
              "나머지 11에 1을 더하면 12가 됩니다.",
              "한 묶음이 늘어 19+1=20(배)입니다."
            ]
          }
        ]
      },
      "10": {
        "id": "transfer-42-1-v2-2-10",
        "name": "접은 종이의 각",
        "unit": "각도",
        "variants": [
          {
            "p": "직각인 종이의 두 변 사이로 한 변을 접었습니다. 접은 선과 원래 그 변이 이루는 각이 37°일 때, 접힌 변과 다른 변 사이의 작은 각은 몇 도인가요?",
            "a": "16°",
            "steps": [
              "접은 선 양쪽의 각은 같습니다.",
              "37°×2=74°입니다.",
              "90°−74°=16°입니다."
            ]
          },
          {
            "p": "직각인 종이의 두 변 사이로 한 변을 접었습니다. 접은 선과 원래 그 변이 이루는 각이 39°일 때, 접힌 변과 다른 변 사이의 작은 각은 몇 도인가요?",
            "a": "12°",
            "steps": [
              "접은 선 양쪽의 각은 같습니다.",
              "39°×2=78°입니다.",
              "90°−78°=12°입니다."
            ]
          },
          {
            "p": "직각인 종이의 두 변 사이로 한 변을 접었습니다. 접은 선과 원래 그 변이 이루는 각이 41°일 때, 접힌 변과 다른 변 사이의 작은 각은 몇 도인가요?",
            "a": "8°",
            "steps": [
              "접은 선 양쪽의 각은 같습니다.",
              "41°×2=82°입니다.",
              "90°−82°=8°입니다."
            ]
          },
          {
            "p": "직각인 종이의 두 변 사이로 한 변을 접었습니다. 접은 선과 원래 그 변이 이루는 각이 30°일 때, 접힌 변과 다른 변 사이의 작은 각은 몇 도인가요?",
            "a": "30°",
            "steps": [
              "접은 선 양쪽의 각은 같습니다.",
              "30°×2=60°입니다.",
              "90°−60°=30°입니다."
            ]
          }
        ]
      },
      "12": {
        "id": "transfer-42-1-v2-2-12",
        "name": "회전 후 화살표의 방향",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "위쪽을 가리키는 화살표를 시계 방향으로 90°씩 16번 돌렸습니다. 어느 방향을 가리키나요?",
            "a": "위쪽",
            "steps": [
              "네 번 돌면 위쪽으로 돌아옵니다.",
              "16÷4=4 나머지 0입니다.",
              "따라서 위쪽입니다."
            ]
          },
          {
            "p": "위쪽을 가리키는 화살표를 시계 방향으로 90°씩 17번 돌렸습니다. 어느 방향을 가리키나요?",
            "a": "오른쪽",
            "steps": [
              "네 번 돌면 위쪽으로 돌아옵니다.",
              "17÷4=4 나머지 1입니다.",
              "따라서 오른쪽입니다."
            ]
          },
          {
            "p": "위쪽을 가리키는 화살표를 시계 방향으로 90°씩 18번 돌렸습니다. 어느 방향을 가리키나요?",
            "a": "아래쪽",
            "steps": [
              "네 번 돌면 위쪽으로 돌아옵니다.",
              "18÷4=4 나머지 2입니다.",
              "따라서 아래쪽입니다."
            ]
          },
          {
            "p": "위쪽을 가리키는 화살표를 시계 방향으로 90°씩 20번 돌렸습니다. 어느 방향을 가리키나요?",
            "a": "위쪽",
            "steps": [
              "네 번 돌면 위쪽으로 돌아옵니다.",
              "20÷4=5 나머지 0입니다.",
              "따라서 위쪽입니다."
            ]
          }
        ]
      },
      "13": {
        "id": "transfer-42-1-v2-2-13",
        "name": "밀기 전 빈칸 수",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "한 줄에 15칸이 있습니다. 왼쪽에서 8번째 칸의 단추를 오른쪽으로 4칸 밀었습니다. 단추의 오른쪽에는 빈칸이 몇 칸 있나요?",
            "a": "3칸",
            "steps": [
              "단추는 왼쪽에서 12번째에 있습니다.",
              "15−12=3(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 17칸이 있습니다. 왼쪽에서 9번째 칸의 단추를 오른쪽으로 4칸 밀었습니다. 단추의 오른쪽에는 빈칸이 몇 칸 있나요?",
            "a": "4칸",
            "steps": [
              "단추는 왼쪽에서 13번째에 있습니다.",
              "17−13=4(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 19칸이 있습니다. 왼쪽에서 10번째 칸의 단추를 오른쪽으로 4칸 밀었습니다. 단추의 오른쪽에는 빈칸이 몇 칸 있나요?",
            "a": "5칸",
            "steps": [
              "단추는 왼쪽에서 14번째에 있습니다.",
              "19−14=5(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 22칸이 있습니다. 왼쪽에서 12번째 칸의 단추를 오른쪽으로 4칸 밀었습니다. 단추의 오른쪽에는 빈칸이 몇 칸 있나요?",
            "a": "6칸",
            "steps": [
              "단추는 왼쪽에서 16번째에 있습니다.",
              "22−16=6(칸)입니다."
            ]
          }
        ]
      },
      "15": {
        "id": "transfer-42-1-v2-2-15",
        "name": "막대 높이의 비와 차",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "두 막대의 높이는 각각 8칸과 11칸입니다. 두 막대가 나타내는 수의 차는 18명입니다. 두 막대가 나타내는 인원은 모두 몇 명인가요?",
            "a": "114명",
            "steps": [
              "높이의 차는 3칸이므로 한 칸은 18÷3=6(명)입니다.",
              "19×6=114(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 각각 9칸과 12칸입니다. 두 막대가 나타내는 수의 차는 21명입니다. 두 막대가 나타내는 인원은 모두 몇 명인가요?",
            "a": "147명",
            "steps": [
              "높이의 차는 3칸이므로 한 칸은 21÷3=7(명)입니다.",
              "21×7=147(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 각각 10칸과 13칸입니다. 두 막대가 나타내는 수의 차는 24명입니다. 두 막대가 나타내는 인원은 모두 몇 명인가요?",
            "a": "184명",
            "steps": [
              "높이의 차는 3칸이므로 한 칸은 24÷3=8(명)입니다.",
              "23×8=184(명)입니다."
            ]
          },
          {
            "p": "두 막대의 높이는 각각 12칸과 15칸입니다. 두 막대가 나타내는 수의 차는 30명입니다. 두 막대가 나타내는 인원은 모두 몇 명인가요?",
            "a": "270명",
            "steps": [
              "높이의 차는 3칸이므로 한 칸은 30÷3=10(명)입니다.",
              "27×10=270(명)입니다."
            ]
          }
        ]
      },
      "21": {
        "id": "transfer-42-1-v2-2-21",
        "name": "단위를 바꾸어 비교",
        "unit": "큰 수",
        "variants": [
          {
            "p": "한 상자에 7만 장씩 넣은 카드 18상자와 119만 장을 비교하면 몇 장 차이인가요?",
            "a": "70000장",
            "steps": [
              "7만×18=126만입니다.",
              "126만−119만=7만이므로 70000장입니다."
            ]
          },
          {
            "p": "한 상자에 8만 장씩 넣은 카드 20상자와 152만 장을 비교하면 몇 장 차이인가요?",
            "a": "80000장",
            "steps": [
              "8만×20=160만입니다.",
              "160만−152만=8만이므로 80000장입니다."
            ]
          },
          {
            "p": "한 상자에 9만 장씩 넣은 카드 22상자와 189만 장을 비교하면 몇 장 차이인가요?",
            "a": "90000장",
            "steps": [
              "9만×22=198만입니다.",
              "198만−189만=9만이므로 90000장입니다."
            ]
          },
          {
            "p": "한 상자에 11만 장씩 넣은 카드 26상자와 275만 장을 비교하면 몇 장 차이인가요?",
            "a": "110000장",
            "steps": [
              "11만×26=286만입니다.",
              "286만−275만=11만이므로 110000장입니다."
            ]
          }
        ]
      },
      "23": {
        "id": "transfer-42-1-v2-2-23",
        "name": "거스름돈에서 개수 찾기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 개에 1000원인 공책과 한 개에 800원인 연필 5개를 샀습니다. 18000원을 내고 1000원을 거슬러 받았다면 공책은 몇 권인가요?",
            "a": "13권",
            "steps": [
              "실제로 쓴 돈은 18000−1000=17000(원)입니다.",
              "연필 값은 800×5=4000(원)입니다.",
              "(17000−4000)÷1000=13(권)입니다."
            ]
          },
          {
            "p": "한 개에 1100원인 공책과 한 개에 900원인 연필 6개를 샀습니다. 21800원을 내고 1000원을 거슬러 받았다면 공책은 몇 권인가요?",
            "a": "14권",
            "steps": [
              "실제로 쓴 돈은 21800−1000=20800(원)입니다.",
              "연필 값은 900×6=5400(원)입니다.",
              "(20800−5400)÷1100=14(권)입니다."
            ]
          },
          {
            "p": "한 개에 1200원인 공책과 한 개에 1000원인 연필 7개를 샀습니다. 26000원을 내고 1000원을 거슬러 받았다면 공책은 몇 권인가요?",
            "a": "15권",
            "steps": [
              "실제로 쓴 돈은 26000−1000=25000(원)입니다.",
              "연필 값은 1000×7=7000(원)입니다.",
              "(25000−7000)÷1200=15(권)입니다."
            ]
          },
          {
            "p": "한 개에 1400원인 공책과 한 개에 1200원인 연필 9개를 샀습니다. 35600원을 내고 1000원을 거슬러 받았다면 공책은 몇 권인가요?",
            "a": "17권",
            "steps": [
              "실제로 쓴 돈은 35600−1000=34600(원)입니다.",
              "연필 값은 1200×9=10800(원)입니다.",
              "(34600−10800)÷1400=17(권)입니다."
            ]
          }
        ]
      },
      "26": {
        "id": "transfer-42-1-v2-2-26",
        "name": "두 수의 곱을 비교하는 방법",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "두 곱 13×17와 15×15의 차는 얼마인가요?",
            "a": "4",
            "steps": [
              "13×17=221입니다.",
              "15×15=225입니다.",
              "225−221=4입니다."
            ]
          },
          {
            "p": "두 곱 14×18와 16×16의 차는 얼마인가요?",
            "a": "4",
            "steps": [
              "14×18=252입니다.",
              "16×16=256입니다.",
              "256−252=4입니다."
            ]
          },
          {
            "p": "두 곱 15×19와 17×17의 차는 얼마인가요?",
            "a": "4",
            "steps": [
              "15×19=285입니다.",
              "17×17=289입니다.",
              "289−285=4입니다."
            ]
          },
          {
            "p": "두 곱 17×21와 19×19의 차는 얼마인가요?",
            "a": "4",
            "steps": [
              "17×21=357입니다.",
              "19×19=361입니다.",
              "361−357=4입니다."
            ]
          }
        ]
      },
      "28": {
        "id": "transfer-42-1-v2-2-28",
        "name": "각도기의 눈금 읽기",
        "unit": "각도",
        "variants": [
          {
            "p": "반원 모양 각도기의 같은 쪽 눈금에서 두 변은 18°와 130°를 가리킵니다. 두 변이 이루는 각을 반으로 나누면 한 각의 크기는 몇 도인가요?",
            "a": "56°",
            "steps": [
              "두 눈금의 차를 구합니다.",
              "130°−18°=112°입니다.",
              "112°÷2=56°입니다."
            ]
          },
          {
            "p": "반원 모양 각도기의 같은 쪽 눈금에서 두 변은 19°와 133°를 가리킵니다. 두 변이 이루는 각을 반으로 나누면 한 각의 크기는 몇 도인가요?",
            "a": "57°",
            "steps": [
              "두 눈금의 차를 구합니다.",
              "133°−19°=114°입니다.",
              "114°÷2=57°입니다."
            ]
          },
          {
            "p": "반원 모양 각도기의 같은 쪽 눈금에서 두 변은 20°와 136°를 가리킵니다. 두 변이 이루는 각을 반으로 나누면 한 각의 크기는 몇 도인가요?",
            "a": "58°",
            "steps": [
              "두 눈금의 차를 구합니다.",
              "136°−20°=116°입니다.",
              "116°÷2=58°입니다."
            ]
          },
          {
            "p": "반원 모양 각도기의 같은 쪽 눈금에서 두 변은 22°와 142°를 가리킵니다. 두 변이 이루는 각을 반으로 나누면 한 각의 크기는 몇 도인가요?",
            "a": "60°",
            "steps": [
              "두 눈금의 차를 구합니다.",
              "142°−22°=120°입니다.",
              "120°÷2=60°입니다."
            ]
          }
        ]
      },
      "31": {
        "id": "transfer-42-1-v2-2-31",
        "name": "위아래 뒤집은 뒤 색칠된 칸",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 위아래로 뒤집고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "15칸",
            "steps": [
              "처음 색칠된 칸은 10개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 5개입니다.",
              "10×2−5=15(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 위아래로 뒤집고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "20칸",
            "steps": [
              "처음 색칠된 칸은 11개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "11×2−2=20(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 위아래로 뒤집고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "22칸",
            "steps": [
              "처음 색칠된 칸은 12개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "12×2−2=22(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 위아래로 뒤집고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "24칸",
            "steps": [
              "처음 색칠된 칸은 13개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "13×2−2=24(칸)입니다."
            ]
          }
        ]
      },
      "32": {
        "id": "transfer-42-1-v2-2-32",
        "name": "밀어 옮긴 뒤 대각선 위의 칸",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 1칸, 아래로 3칸 밀면 왼쪽 위에서 오른쪽 아래로 이어지는 대각선 위의 색칠한 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "0칸",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"28\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 23, 24, 31, 32, 39, 46, 47입니다.",
              "대각선 위의 번호는 1, 9, 17, 25, 33, 41, 49입니다. 이 중 0칸입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 2칸, 아래로 3칸 밀면 왼쪽 위에서 오른쪽 아래로 이어지는 대각선 위의 색칠한 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "2칸",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 24, 25, 32, 33, 40, 47, 48입니다.",
              "대각선 위의 번호는 1, 9, 17, 25, 33, 41, 49입니다. 이 중 2칸입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 3칸 밀면 왼쪽 위에서 오른쪽 아래로 이어지는 대각선 위의 색칠한 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "4칸",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 25, 26, 33, 34, 41, 48, 49입니다.",
              "대각선 위의 번호는 1, 9, 17, 25, 33, 41, 49입니다. 이 중 4칸입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 3칸 밀면 왼쪽 위에서 오른쪽 아래로 이어지는 대각선 위의 색칠한 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "4칸",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 25, 26, 33, 34, 41, 48, 49, 32입니다.",
              "대각선 위의 번호는 1, 9, 17, 25, 33, 41, 49입니다. 이 중 4칸입니다."
            ]
          }
        ]
      },
      "33": {
        "id": "transfer-42-1-v2-2-33",
        "name": "돌려 만든 무늬 수",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "정사각형 종이의 네 모서리에 서로 다른 색의 점이 하나씩 있습니다. 처음 모양을 포함해 시계 방향으로 90°씩 16번 돌리는 동안 서로 다른 모양은 모두 몇 가지인가요?",
            "a": "4",
            "steps": [
              "점의 색이 모두 달라 90°씩 돌릴 때마다 다른 모양이 됩니다.",
              "네 번 돌면 처음 모양이 다시 나옵니다.",
              "따라서 서로 다른 모양은 4가지입니다."
            ]
          },
          {
            "p": "정사각형 종이의 네 모서리에 서로 다른 색의 점이 하나씩 있습니다. 처음 모양을 포함해 시계 방향으로 90°씩 17번 돌리는 동안 서로 다른 모양은 모두 몇 가지인가요?",
            "a": "4",
            "steps": [
              "점의 색이 모두 달라 90°씩 돌릴 때마다 다른 모양이 됩니다.",
              "네 번 돌면 처음 모양이 다시 나옵니다.",
              "따라서 서로 다른 모양은 4가지입니다."
            ]
          },
          {
            "p": "정사각형 종이의 네 모서리에 서로 다른 색의 점이 하나씩 있습니다. 처음 모양을 포함해 시계 방향으로 90°씩 18번 돌리는 동안 서로 다른 모양은 모두 몇 가지인가요?",
            "a": "4",
            "steps": [
              "점의 색이 모두 달라 90°씩 돌릴 때마다 다른 모양이 됩니다.",
              "네 번 돌면 처음 모양이 다시 나옵니다.",
              "따라서 서로 다른 모양은 4가지입니다."
            ]
          },
          {
            "p": "정사각형 종이의 네 모서리에 서로 다른 색의 점이 하나씩 있습니다. 처음 모양을 포함해 시계 방향으로 90°씩 20번 돌리는 동안 서로 다른 모양은 모두 몇 가지인가요?",
            "a": "4",
            "steps": [
              "점의 색이 모두 달라 90°씩 돌릴 때마다 다른 모양이 됩니다.",
              "네 번 돌면 처음 모양이 다시 나옵니다.",
              "따라서 서로 다른 모양은 4가지입니다."
            ]
          }
        ]
      },
      "34": {
        "id": "transfer-42-1-v2-2-34",
        "name": "막대에서 목표까지 부족한 양",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 반에서 모은 캔 수입니다. 각 반의 목표가 30개일 때, 목표에 못 미친 반에서 더 모아야 할 캔은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 20개, 나 30개, 다 15개, 라 35개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">10</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">20</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">30</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">40</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">50</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "25개",
            "steps": [
              "가 반은 30−20=10(개) 부족합니다.",
              "다 반은 30−15=15(개) 부족합니다.",
              "10+15=25(개)입니다."
            ]
          },
          {
            "p": "네 반에서 모은 캔 수입니다. 각 반의 목표가 36개일 때, 목표에 못 미친 반에서 더 모아야 할 캔은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 24개, 나 36개, 다 18개, 라 42개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">12</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">24</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">36</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">48</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">60</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "30개",
            "steps": [
              "가 반은 36−24=12(개) 부족합니다.",
              "다 반은 36−18=18(개) 부족합니다.",
              "12+18=30(개)입니다."
            ]
          },
          {
            "p": "네 반에서 모은 캔 수입니다. 각 반의 목표가 42개일 때, 목표에 못 미친 반에서 더 모아야 할 캔은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 28개, 나 42개, 다 21개, 라 49개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">14</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">28</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">42</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">56</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">70</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "35개",
            "steps": [
              "가 반은 42−28=14(개) 부족합니다.",
              "다 반은 42−21=21(개) 부족합니다.",
              "14+21=35(개)입니다."
            ]
          },
          {
            "p": "네 반에서 모은 캔 수입니다. 각 반의 목표가 54개일 때, 목표에 못 미친 반에서 더 모아야 할 캔은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 36개, 나 54개, 다 27개, 라 63개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">18</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">36</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">54</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">72</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">90</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"94\" width=\"28\" height=\"30\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "45개",
            "steps": [
              "가 반은 54−36=18(개) 부족합니다.",
              "다 반은 54−27=27(개) 부족합니다.",
              "18+27=45(개)입니다."
            ]
          }
        ]
      },
      "35": {
        "id": "transfer-42-1-v2-2-35",
        "name": "막대의 일부만 합치기",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 모둠이 모은 카드 수입니다. 가와 다 모둠은 모은 것 중 절반을, 나와 라 모둠은 모두 냈습니다. 낸 카드는 모두 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 30장, 나 20장, 다 10장, 라 40장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">10</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">20</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">30</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">40</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">50</text><rect x=\"52\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "80장",
            "steps": [
              "가와 다 모둠은 (30+10)÷2=20(장)입니다.",
              "나와 라 모둠은 20+40=60(장)입니다.",
              "20+60=80(장)입니다."
            ]
          },
          {
            "p": "네 모둠이 모은 카드 수입니다. 가와 다 모둠은 모은 것 중 절반을, 나와 라 모둠은 모두 냈습니다. 낸 카드는 모두 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 36장, 나 24장, 다 12장, 라 48장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">12</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">24</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">36</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">48</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">60</text><rect x=\"52\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "96장",
            "steps": [
              "가와 다 모둠은 (36+12)÷2=24(장)입니다.",
              "나와 라 모둠은 24+48=72(장)입니다.",
              "24+72=96(장)입니다."
            ]
          },
          {
            "p": "네 모둠이 모은 카드 수입니다. 가와 다 모둠은 모은 것 중 절반을, 나와 라 모둠은 모두 냈습니다. 낸 카드는 모두 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 42장, 나 28장, 다 14장, 라 56장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">14</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">28</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">42</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">56</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">70</text><rect x=\"52\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "112장",
            "steps": [
              "가와 다 모둠은 (42+14)÷2=28(장)입니다.",
              "나와 라 모둠은 28+56=84(장)입니다.",
              "28+84=112(장)입니다."
            ]
          },
          {
            "p": "네 모둠이 모은 카드 수입니다. 가와 다 모둠은 모은 것 중 절반을, 나와 라 모둠은 모두 냈습니다. 낸 카드는 모두 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 54장, 나 36장, 다 18장, 라 72장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">18</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">36</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">54</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">72</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">90</text><rect x=\"52\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "144장",
            "steps": [
              "가와 다 모둠은 (54+18)÷2=36(장)입니다.",
              "나와 라 모둠은 36+72=108(장)입니다.",
              "36+108=144(장)입니다."
            ]
          }
        ]
      },
      "36": {
        "id": "transfer-42-1-v2-2-36",
        "name": "자료가 빠진 막대의 높이",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "세 막대의 높이가 각각 9칸, 11칸, 7칸입니다. 가장 높은 막대가 176개를 나타낸다면 나머지 두 막대가 나타내는 수의 합은 얼마인가요?",
            "a": "256개",
            "steps": [
              "176÷11=16이므로 한 칸은 16개입니다.",
              "(9+7)×16=256(개)입니다."
            ]
          },
          {
            "p": "세 막대의 높이가 각각 10칸, 12칸, 8칸입니다. 가장 높은 막대가 204개를 나타낸다면 나머지 두 막대가 나타내는 수의 합은 얼마인가요?",
            "a": "306개",
            "steps": [
              "204÷12=17이므로 한 칸은 17개입니다.",
              "(10+8)×17=306(개)입니다."
            ]
          },
          {
            "p": "세 막대의 높이가 각각 11칸, 13칸, 9칸입니다. 가장 높은 막대가 234개를 나타낸다면 나머지 두 막대가 나타내는 수의 합은 얼마인가요?",
            "a": "360개",
            "steps": [
              "234÷13=18이므로 한 칸은 18개입니다.",
              "(11+9)×18=360(개)입니다."
            ]
          },
          {
            "p": "세 막대의 높이가 각각 13칸, 15칸, 11칸입니다. 가장 높은 막대가 300개를 나타낸다면 나머지 두 막대가 나타내는 수의 합은 얼마인가요?",
            "a": "480개",
            "steps": [
              "300÷15=20이므로 한 칸은 20개입니다.",
              "(13+11)×20=480(개)입니다."
            ]
          }
        ]
      },
      "37": {
        "id": "transfer-42-1-v2-2-37",
        "name": "정사각형을 이어 붙인 성냥개비",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "성냥개비로 정사각형을 가로로 13개 이어 붙입니다. 이웃한 두 정사각형은 한 변을 함께 씁니다. 성냥개비는 모두 몇 개인가요?",
            "a": "40개",
            "steps": [
              "처음에는 4개가 필요합니다.",
              "다음부터는 한 변을 함께 쓰므로 3개씩 더 필요합니다.",
              "4+3×12=40(개)입니다."
            ]
          },
          {
            "p": "성냥개비로 정사각형을 가로로 14개 이어 붙입니다. 이웃한 두 정사각형은 한 변을 함께 씁니다. 성냥개비는 모두 몇 개인가요?",
            "a": "43개",
            "steps": [
              "처음에는 4개가 필요합니다.",
              "다음부터는 한 변을 함께 쓰므로 3개씩 더 필요합니다.",
              "4+3×13=43(개)입니다."
            ]
          },
          {
            "p": "성냥개비로 정사각형을 가로로 15개 이어 붙입니다. 이웃한 두 정사각형은 한 변을 함께 씁니다. 성냥개비는 모두 몇 개인가요?",
            "a": "46개",
            "steps": [
              "처음에는 4개가 필요합니다.",
              "다음부터는 한 변을 함께 쓰므로 3개씩 더 필요합니다.",
              "4+3×14=46(개)입니다."
            ]
          },
          {
            "p": "성냥개비로 정사각형을 가로로 17개 이어 붙입니다. 이웃한 두 정사각형은 한 변을 함께 씁니다. 성냥개비는 모두 몇 개인가요?",
            "a": "52개",
            "steps": [
              "처음에는 4개가 필요합니다.",
              "다음부터는 한 변을 함께 쓰므로 3개씩 더 필요합니다.",
              "4+3×16=52(개)입니다."
            ]
          }
        ]
      },
      "38": {
        "id": "transfer-42-1-v2-2-38",
        "name": "두 약속을 차례로 적용하기",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "어떤 수에 3을 더하고 2를 곱하는 일을 두 번 했더니 46이 되었습니다. 처음 수를 구하세요.",
            "a": "7",
            "steps": [
              "마지막에 한 일을 거꾸로 되돌립니다.",
              "46÷2−3=20입니다.",
              "20÷2−3=7입니다."
            ]
          },
          {
            "p": "어떤 수에 3을 더하고 2를 곱하는 일을 두 번 했더니 50이 되었습니다. 처음 수를 구하세요.",
            "a": "8",
            "steps": [
              "마지막에 한 일을 거꾸로 되돌립니다.",
              "50÷2−3=22입니다.",
              "22÷2−3=8입니다."
            ]
          },
          {
            "p": "어떤 수에 3을 더하고 2를 곱하는 일을 두 번 했더니 54가 되었습니다. 처음 수를 구하세요.",
            "a": "9",
            "steps": [
              "마지막에 한 일을 거꾸로 되돌립니다.",
              "54÷2−3=24입니다.",
              "24÷2−3=9입니다."
            ]
          },
          {
            "p": "어떤 수에 3을 더하고 2를 곱하는 일을 두 번 했더니 62가 되었습니다. 처음 수를 구하세요.",
            "a": "11",
            "steps": [
              "마지막에 한 일을 거꾸로 되돌립니다.",
              "62÷2−3=28입니다.",
              "28÷2−3=11입니다."
            ]
          }
        ]
      },
      "40": {
        "id": "transfer-42-1-v2-2-40",
        "name": "곱셈표에서 빈칸 찾기",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "곱셈표에서 가로로 이웃한 세 칸에 48, □, 64가 차례로 있습니다. □에 들어갈 수는 얼마인가요?",
            "a": "56",
            "steps": [
              "이웃한 칸 사이의 차는 같습니다.",
              "(64−48)÷2=8입니다.",
              "48+8=56입니다."
            ]
          },
          {
            "p": "곱셈표에서 가로로 이웃한 세 칸에 63, □, 81이 차례로 있습니다. □에 들어갈 수는 얼마인가요?",
            "a": "72",
            "steps": [
              "이웃한 칸 사이의 차는 같습니다.",
              "(81−63)÷2=9입니다.",
              "63+9=72입니다."
            ]
          },
          {
            "p": "곱셈표에서 가로로 이웃한 세 칸에 80, □, 100이 차례로 있습니다. □에 들어갈 수는 얼마인가요?",
            "a": "90",
            "steps": [
              "이웃한 칸 사이의 차는 같습니다.",
              "(100−80)÷2=10입니다.",
              "80+10=90입니다."
            ]
          },
          {
            "p": "곱셈표에서 가로로 이웃한 세 칸에 120, □, 144가 차례로 있습니다. □에 들어갈 수는 얼마인가요?",
            "a": "132",
            "steps": [
              "이웃한 칸 사이의 차는 같습니다.",
              "(144−120)÷2=12입니다.",
              "120+12=132입니다."
            ]
          }
        ]
      }
    },
    {
      "3": {
        "id": "transfer-42-1-v2-3-3",
        "name": "남는 묶음의 재포장",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "귤 187개를 14개씩 봉지에 담고 남은 귤은 낱개로 둡니다. 봉지 7개를 풀어 낱개와 합친 뒤 5개씩 담으면 가득 찬 봉지는 몇 개인가요?",
            "a": "20개",
            "steps": [
              "처음에 남은 낱개는 5개입니다.",
              "14×7+5=103(개)입니다.",
              "103÷5=20 나머지 3이므로 20개입니다."
            ]
          },
          {
            "p": "귤 215개를 15개씩 봉지에 담고 남은 귤은 낱개로 둡니다. 봉지 8개를 풀어 낱개와 합친 뒤 5개씩 담으면 가득 찬 봉지는 몇 개인가요?",
            "a": "25개",
            "steps": [
              "처음에 남은 낱개는 5개입니다.",
              "15×8+5=125(개)입니다.",
              "125÷5=25 나머지 0이므로 25개입니다."
            ]
          },
          {
            "p": "귤 245개를 16개씩 봉지에 담고 남은 귤은 낱개로 둡니다. 봉지 9개를 풀어 낱개와 합친 뒤 5개씩 담으면 가득 찬 봉지는 몇 개인가요?",
            "a": "29개",
            "steps": [
              "처음에 남은 낱개는 5개입니다.",
              "16×9+5=149(개)입니다.",
              "149÷5=29 나머지 4가므로 29개입니다."
            ]
          },
          {
            "p": "귤 311개를 18개씩 봉지에 담고 남은 귤은 낱개로 둡니다. 봉지 11개를 풀어 낱개와 합친 뒤 5개씩 담으면 가득 찬 봉지는 몇 개인가요?",
            "a": "40개",
            "steps": [
              "처음에 남은 낱개는 5개입니다.",
              "18×11+5=203(개)입니다.",
              "203÷5=40 나머지 3이므로 40개입니다."
            ]
          }
        ]
      },
      "4": {
        "id": "transfer-42-1-v2-3-4",
        "name": "두 나눗셈의 몫 비교",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "같은 수를 21로 나누면 몫은 13이고 나머지는 12입니다. 이 수를 12로 나눈 몫을 구하세요.",
            "a": "23",
            "steps": [
              "21×13+12=285입니다.",
              "285÷12=23 나머지 9입니다."
            ]
          },
          {
            "p": "같은 수를 22로 나누면 몫은 14가고 나머지는 13입니다. 이 수를 13으로 나눈 몫을 구하세요.",
            "a": "24",
            "steps": [
              "22×14+13=321입니다.",
              "321÷13=24 나머지 9입니다."
            ]
          },
          {
            "p": "같은 수를 23으로 나누면 몫은 15가고 나머지는 14입니다. 이 수를 14로 나눈 몫을 구하세요.",
            "a": "25",
            "steps": [
              "23×15+14=359입니다.",
              "359÷14=25 나머지 9입니다."
            ]
          },
          {
            "p": "같은 수를 25로 나누면 몫은 17이고 나머지는 16입니다. 이 수를 16으로 나눈 몫을 구하세요.",
            "a": "27",
            "steps": [
              "25×17+16=441입니다.",
              "441÷16=27 나머지 9입니다."
            ]
          }
        ]
      },
      "5": {
        "id": "transfer-42-1-v2-3-5",
        "name": "두 기계의 작업 시간",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 시간에 8개를 만드는 기계와 15개를 만드는 기계를 함께 켰습니다. 138개를 만들려면 몇 시간이 걸리나요?",
            "a": "6시간",
            "steps": [
              "두 기계가 한 시간에 만드는 수는 8+15=23(개)입니다.",
              "138÷23=6(시간)입니다."
            ]
          },
          {
            "p": "한 시간에 9개를 만드는 기계와 16개를 만드는 기계를 함께 켰습니다. 175개를 만들려면 몇 시간이 걸리나요?",
            "a": "7시간",
            "steps": [
              "두 기계가 한 시간에 만드는 수는 9+16=25(개)입니다.",
              "175÷25=7(시간)입니다."
            ]
          },
          {
            "p": "한 시간에 10개를 만드는 기계와 17개를 만드는 기계를 함께 켰습니다. 216개를 만들려면 몇 시간이 걸리나요?",
            "a": "8시간",
            "steps": [
              "두 기계가 한 시간에 만드는 수는 10+17=27(개)입니다.",
              "216÷27=8(시간)입니다."
            ]
          },
          {
            "p": "한 시간에 12개를 만드는 기계와 19개를 만드는 기계를 함께 켰습니다. 310개를 만들려면 몇 시간이 걸리나요?",
            "a": "10시간",
            "steps": [
              "두 기계가 한 시간에 만드는 수는 12+19=31(개)입니다.",
              "310÷31=10(시간)입니다."
            ]
          }
        ]
      },
      "6": {
        "id": "transfer-42-1-v2-3-6",
        "name": "두 번 나누어 주고 남은 수",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "색종이를 9명에게 11장씩 나누어 주고 남은 19장을 다시 3명에게 똑같이 나누어 주고 남은 것은 따로 두었습니다. 두 번째에 한 명이 받은 수를 첫 번째에 한 명이 받은 수와 합하면 몇 장인가요?",
            "a": "17장",
            "steps": [
              "두 번째에는 3명에게 나누어 줍니다.",
              "19÷3=6 나머지 1입니다.",
              "11+6=17(장)입니다."
            ]
          },
          {
            "p": "색종이를 10명에게 12장씩 나누어 주고 남은 20장을 다시 3명에게 똑같이 나누어 주고 남은 것은 따로 두었습니다. 두 번째에 한 명이 받은 수를 첫 번째에 한 명이 받은 수와 합하면 몇 장인가요?",
            "a": "18장",
            "steps": [
              "두 번째에는 3명에게 나누어 줍니다.",
              "20÷3=6 나머지 2입니다.",
              "12+6=18(장)입니다."
            ]
          },
          {
            "p": "색종이를 11명에게 13장씩 나누어 주고 남은 21장을 다시 3명에게 똑같이 나누어 주고 남은 것은 따로 두었습니다. 두 번째에 한 명이 받은 수를 첫 번째에 한 명이 받은 수와 합하면 몇 장인가요?",
            "a": "20장",
            "steps": [
              "두 번째에는 3명에게 나누어 줍니다.",
              "21÷3=7 나머지 0입니다.",
              "13+7=20(장)입니다."
            ]
          },
          {
            "p": "색종이를 13명에게 15장씩 나누어 주고 남은 23장을 다시 3명에게 똑같이 나누어 주고 남은 것은 따로 두었습니다. 두 번째에 한 명이 받은 수를 첫 번째에 한 명이 받은 수와 합하면 몇 장인가요?",
            "a": "22장",
            "steps": [
              "두 번째에는 3명에게 나누어 줍니다.",
              "23÷3=7 나머지 2입니다.",
              "15+7=22(장)입니다."
            ]
          }
        ]
      },
      "10": {
        "id": "transfer-42-1-v2-3-10",
        "name": "평각을 나눈 세 각의 차",
        "unit": "각도",
        "variants": [
          {
            "p": "평각을 세 각으로 나누었습니다. 첫째 각은 38°이고 둘째 각은 첫째 각의 2배입니다. 셋째 각과 첫째 각의 크기 차이는 몇 도인가요?",
            "a": "28°",
            "steps": [
              "둘째 각은 38°×2=76°입니다.",
              "셋째 각은 180°−38°−76°=66°입니다.",
              "66°−38°=28°입니다."
            ]
          },
          {
            "p": "평각을 세 각으로 나누었습니다. 첫째 각은 39°이고 둘째 각은 첫째 각의 2배입니다. 셋째 각과 첫째 각의 크기 차이는 몇 도인가요?",
            "a": "24°",
            "steps": [
              "둘째 각은 39°×2=78°입니다.",
              "셋째 각은 180°−39°−78°=63°입니다.",
              "63°−39°=24°입니다."
            ]
          },
          {
            "p": "평각을 세 각으로 나누었습니다. 첫째 각은 40°이고 둘째 각은 첫째 각의 2배입니다. 셋째 각과 첫째 각의 크기 차이는 몇 도인가요?",
            "a": "20°",
            "steps": [
              "둘째 각은 40°×2=80°입니다.",
              "셋째 각은 180°−40°−80°=60°입니다.",
              "60°−40°=20°입니다."
            ]
          },
          {
            "p": "평각을 세 각으로 나누었습니다. 첫째 각은 42°이고 둘째 각은 첫째 각의 2배입니다. 셋째 각과 첫째 각의 크기 차이는 몇 도인가요?",
            "a": "12°",
            "steps": [
              "둘째 각은 42°×2=84°입니다.",
              "셋째 각은 180°−42°−84°=54°입니다.",
              "54°−42°=12°입니다."
            ]
          }
        ]
      },
      "11": {
        "id": "transfer-42-1-v2-3-11",
        "name": "반 바퀴 돌린 별 사이의 간격",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "한 줄에 15개의 칸이 있습니다. 왼쪽에서 6번째 칸과 9번째 칸에 별이 있습니다. 종이를 180° 돌리면 별 사이에는 빈칸이 몇 칸 있나요?",
            "a": "2칸",
            "steps": [
              "돌려도 두 별 사이의 칸 수는 같습니다.",
              "9−6−1=2(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 16개의 칸이 있습니다. 왼쪽에서 7번째 칸과 11번째 칸에 별이 있습니다. 종이를 180° 돌리면 별 사이에는 빈칸이 몇 칸 있나요?",
            "a": "3칸",
            "steps": [
              "돌려도 두 별 사이의 칸 수는 같습니다.",
              "11−7−1=3(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 17개의 칸이 있습니다. 왼쪽에서 8번째 칸과 13번째 칸에 별이 있습니다. 종이를 180° 돌리면 별 사이에는 빈칸이 몇 칸 있나요?",
            "a": "4칸",
            "steps": [
              "돌려도 두 별 사이의 칸 수는 같습니다.",
              "13−8−1=4(칸)입니다."
            ]
          },
          {
            "p": "한 줄에 19개의 칸이 있습니다. 왼쪽에서 10번째 칸과 16번째 칸에 별이 있습니다. 종이를 180° 돌리면 별 사이에는 빈칸이 몇 칸 있나요?",
            "a": "5칸",
            "steps": [
              "돌려도 두 별 사이의 칸 수는 같습니다.",
              "16−10−1=5(칸)입니다."
            ]
          }
        ]
      },
      "13": {
        "id": "transfer-42-1-v2-3-13",
        "name": "뒤집은 뒤의 글자 순서",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "한 줄로 놓인 17장의 카드에 왼쪽부터 1부터 17까지 번호를 썼습니다. 카드의 순서를 좌우로 뒤집으면 왼쪽에서 7번째 카드의 번호는 얼마인가요?",
            "a": "11",
            "steps": [
              "왼쪽에서 7번째는 원래 오른쪽에서 7번째입니다.",
              "17−7+1=11입니다."
            ]
          },
          {
            "p": "한 줄로 놓인 19장의 카드에 왼쪽부터 1부터 19까지 번호를 썼습니다. 카드의 순서를 좌우로 뒤집으면 왼쪽에서 8번째 카드의 번호는 얼마인가요?",
            "a": "12",
            "steps": [
              "왼쪽에서 8번째는 원래 오른쪽에서 8번째입니다.",
              "19−8+1=12입니다."
            ]
          },
          {
            "p": "한 줄로 놓인 21장의 카드에 왼쪽부터 1부터 21까지 번호를 썼습니다. 카드의 순서를 좌우로 뒤집으면 왼쪽에서 9번째 카드의 번호는 얼마인가요?",
            "a": "13",
            "steps": [
              "왼쪽에서 9번째는 원래 오른쪽에서 9번째입니다.",
              "21−9+1=13입니다."
            ]
          },
          {
            "p": "한 줄로 놓인 25장의 카드에 왼쪽부터 1부터 25까지 번호를 썼습니다. 카드의 순서를 좌우로 뒤집으면 왼쪽에서 11번째 카드의 번호는 얼마인가요?",
            "a": "15",
            "steps": [
              "왼쪽에서 11번째는 원래 오른쪽에서 11번째입니다.",
              "25−11+1=15입니다."
            ]
          }
        ]
      },
      "16": {
        "id": "transfer-42-1-v2-3-16",
        "name": "그림에서 눈금의 생략",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "두 막대의 높이가 각각 8칸과 16칸입니다. 첫째 막대는 48개를 나타냅니다. 둘째 막대는 첫째 막대보다 몇 개 더 많나요?",
            "a": "48개",
            "steps": [
              "한 칸은 48÷8=6(개)입니다.",
              "(16−8)×6=48(개)입니다."
            ]
          },
          {
            "p": "두 막대의 높이가 각각 9칸과 17칸입니다. 첫째 막대는 63개를 나타냅니다. 둘째 막대는 첫째 막대보다 몇 개 더 많나요?",
            "a": "56개",
            "steps": [
              "한 칸은 63÷9=7(개)입니다.",
              "(17−9)×7=56(개)입니다."
            ]
          },
          {
            "p": "두 막대의 높이가 각각 10칸과 18칸입니다. 첫째 막대는 80개를 나타냅니다. 둘째 막대는 첫째 막대보다 몇 개 더 많나요?",
            "a": "64개",
            "steps": [
              "한 칸은 80÷10=8(개)입니다.",
              "(18−10)×8=64(개)입니다."
            ]
          },
          {
            "p": "두 막대의 높이가 각각 12칸과 20칸입니다. 첫째 막대는 120개를 나타냅니다. 둘째 막대는 첫째 막대보다 몇 개 더 많나요?",
            "a": "80개",
            "steps": [
              "한 칸은 120÷12=10(개)입니다.",
              "(20−12)×10=80(개)입니다."
            ]
          }
        ]
      },
      "21": {
        "id": "transfer-42-1-v2-3-21",
        "name": "큰 수에서 빠진 자릿값",
        "unit": "큰 수",
        "variants": [
          {
            "p": "어떤 수에서 28만을 빼야 할 것을 10만을 빼서 13억이 되었습니다. 바르게 계산한 수를 만 단위로 나타내세요.",
            "a": "129982만",
            "steps": [
              "13억은 130000만입니다.",
              "처음 수는 130000만+10만=130010만입니다.",
              "130010만−28만=129982만입니다."
            ]
          },
          {
            "p": "어떤 수에서 29만을 빼야 할 것을 11만을 빼서 14억이 되었습니다. 바르게 계산한 수를 만 단위로 나타내세요.",
            "a": "139982만",
            "steps": [
              "14억은 140000만입니다.",
              "처음 수는 140000만+11만=140011만입니다.",
              "140011만−29만=139982만입니다."
            ]
          },
          {
            "p": "어떤 수에서 30만을 빼야 할 것을 12만을 빼서 15억이 되었습니다. 바르게 계산한 수를 만 단위로 나타내세요.",
            "a": "149982만",
            "steps": [
              "15억은 150000만입니다.",
              "처음 수는 150000만+12만=150012만입니다.",
              "150012만−30만=149982만입니다."
            ]
          },
          {
            "p": "어떤 수에서 32만을 빼야 할 것을 14만을 빼서 17억이 되었습니다. 바르게 계산한 수를 만 단위로 나타내세요.",
            "a": "169982만",
            "steps": [
              "17억은 170000만입니다.",
              "처음 수는 170000만+14만=170014만입니다.",
              "170014만−32만=169982만입니다."
            ]
          }
        ]
      },
      "23": {
        "id": "transfer-42-1-v2-3-23",
        "name": "모둠별 자리 수",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "학생 81명이 한 모둠에 6명씩 앉습니다. 한 모둠에 책상 2개씩을 놓는다면 책상은 적어도 몇 개인가요?",
            "a": "28개",
            "steps": [
              "81÷6=13 나머지 3입니다.",
              "남는 3명도 한 모둠이므로 14모둠입니다.",
              "14×2=28(개)입니다."
            ]
          },
          {
            "p": "학생 87명이 한 모둠에 6명씩 앉습니다. 한 모둠에 책상 2개씩을 놓는다면 책상은 적어도 몇 개인가요?",
            "a": "30개",
            "steps": [
              "87÷6=14 나머지 3입니다.",
              "남는 3명도 한 모둠이므로 15모둠입니다.",
              "15×2=30(개)입니다."
            ]
          },
          {
            "p": "학생 93명이 한 모둠에 6명씩 앉습니다. 한 모둠에 책상 2개씩을 놓는다면 책상은 적어도 몇 개인가요?",
            "a": "32개",
            "steps": [
              "93÷6=15 나머지 3입니다.",
              "남는 3명도 한 모둠이므로 16모둠입니다.",
              "16×2=32(개)입니다."
            ]
          },
          {
            "p": "학생 105명이 한 모둠에 6명씩 앉습니다. 한 모둠에 책상 2개씩을 놓는다면 책상은 적어도 몇 개인가요?",
            "a": "36개",
            "steps": [
              "105÷6=17 나머지 3입니다.",
              "남는 3명도 한 모둠이므로 18모둠입니다.",
              "18×2=36(개)입니다."
            ]
          }
        ]
      },
      "26": {
        "id": "transfer-42-1-v2-3-26",
        "name": "같은 양을 옮겨 담기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "큰 통에 13L, 작은 통에 5L의 물이 있습니다. 큰 통에서 작은 통으로 몇 L를 옮기면 두 통에 물이 똑같이 남나요?",
            "a": "4L",
            "steps": [
              "두 통의 물의 차는 13−5=8(L)입니다.",
              "1L를 옮기면 차가 2L 줄어듭니다.",
              "8÷2=4(L)입니다."
            ]
          },
          {
            "p": "큰 통에 14L, 작은 통에 6L의 물이 있습니다. 큰 통에서 작은 통으로 몇 L를 옮기면 두 통에 물이 똑같이 남나요?",
            "a": "4L",
            "steps": [
              "두 통의 물의 차는 14−6=8(L)입니다.",
              "1L를 옮기면 차가 2L 줄어듭니다.",
              "8÷2=4(L)입니다."
            ]
          },
          {
            "p": "큰 통에 15L, 작은 통에 7L의 물이 있습니다. 큰 통에서 작은 통으로 몇 L를 옮기면 두 통에 물이 똑같이 남나요?",
            "a": "4L",
            "steps": [
              "두 통의 물의 차는 15−7=8(L)입니다.",
              "1L를 옮기면 차가 2L 줄어듭니다.",
              "8÷2=4(L)입니다."
            ]
          },
          {
            "p": "큰 통에 17L, 작은 통에 9L의 물이 있습니다. 큰 통에서 작은 통으로 몇 L를 옮기면 두 통에 물이 똑같이 남나요?",
            "a": "4L",
            "steps": [
              "두 통의 물의 차는 17−9=8(L)입니다.",
              "1L를 옮기면 차가 2L 줄어듭니다.",
              "8÷2=4(L)입니다."
            ]
          }
        ]
      },
      "28": {
        "id": "transfer-42-1-v2-3-28",
        "name": "삼각형의 바깥 각과 안쪽 각",
        "unit": "각도",
        "variants": [
          {
            "p": "삼각형의 한 꼭짓점에서 한 변을 연장했더니 바깥 각이 128°입니다. 이 꼭짓점이 아닌 다른 꼭짓점의 안쪽 각이 66°라면 남은 안쪽 각은 몇 도인가요?",
            "a": "62°",
            "steps": [
              "연장한 곳의 안쪽 각은 180°−128°=52°입니다.",
              "180°−52°−66°=62°입니다."
            ]
          },
          {
            "p": "삼각형의 한 꼭짓점에서 한 변을 연장했더니 바깥 각이 129°입니다. 이 꼭짓점이 아닌 다른 꼭짓점의 안쪽 각이 68°라면 남은 안쪽 각은 몇 도인가요?",
            "a": "61°",
            "steps": [
              "연장한 곳의 안쪽 각은 180°−129°=51°입니다.",
              "180°−51°−68°=61°입니다."
            ]
          },
          {
            "p": "삼각형의 한 꼭짓점에서 한 변을 연장했더니 바깥 각이 130°입니다. 이 꼭짓점이 아닌 다른 꼭짓점의 안쪽 각이 70°라면 남은 안쪽 각은 몇 도인가요?",
            "a": "60°",
            "steps": [
              "연장한 곳의 안쪽 각은 180°−130°=50°입니다.",
              "180°−50°−70°=60°입니다."
            ]
          },
          {
            "p": "삼각형의 한 꼭짓점에서 한 변을 연장했더니 바깥 각이 132°입니다. 이 꼭짓점이 아닌 다른 꼭짓점의 안쪽 각이 74°라면 남은 안쪽 각은 몇 도인가요?",
            "a": "58°",
            "steps": [
              "연장한 곳의 안쪽 각은 180°−132°=48°입니다.",
              "180°−48°−74°=58°입니다."
            ]
          }
        ]
      },
      "31": {
        "id": "transfer-42-1-v2-3-31",
        "name": "회전한 도형의 겹친 칸",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 시계 방향으로 90° 돌리고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "5칸",
            "steps": [
              "처음 색칠된 칸은 10개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 5개입니다.",
              "답은 5칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 시계 방향으로 90° 돌리고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "4칸",
            "steps": [
              "처음 색칠된 칸은 11개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 4개입니다.",
              "답은 4칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 시계 방향으로 90° 돌리고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "4칸",
            "steps": [
              "처음 색칠된 칸은 12개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 4개입니다.",
              "답은 4칸입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 시계 방향으로 90° 돌리고 처음 모양과 겹쳤습니다. 두 모양에 모두 색칠된 칸은 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "4칸",
            "steps": [
              "처음 색칠된 칸은 13개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"196\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 4개입니다.",
              "답은 4칸입니다."
            ]
          }
        ]
      },
      "32": {
        "id": "transfer-42-1-v2-3-32",
        "name": "밀기와 가장 큰 번호",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 1칸, 아래로 3칸 밀면 색칠한 칸 중 가장 큰 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "47",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"28\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 23, 24, 31, 32, 39, 46, 47입니다.",
              "가장 큰 수는 47입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 2칸, 아래로 3칸 밀면 색칠한 칸 중 가장 큰 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "48",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 24, 25, 32, 33, 40, 47, 48입니다.",
              "가장 큰 수는 48입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 3칸 밀면 색칠한 칸 중 가장 큰 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "49",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 25, 26, 33, 34, 41, 48, 49입니다.",
              "가장 큰 수는 49입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 3칸 밀면 색칠한 칸 중 가장 큰 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "49",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 25, 26, 33, 34, 41, 48, 49, 32입니다.",
              "가장 큰 수는 49입니다."
            ]
          }
        ]
      },
      "33": {
        "id": "transfer-42-1-v2-3-33",
        "name": "회전한 도형의 방향",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "오른쪽을 향한 화살표를 시계 반대 방향으로 90°씩 15번 돌렸습니다. 마지막에 어느 방향을 가리키나요?",
            "a": "아래쪽",
            "steps": [
              "네 번 돌면 처음 방향입니다.",
              "15÷4=3 나머지 3입니다.",
              "따라서 아래쪽입니다."
            ]
          },
          {
            "p": "오른쪽을 향한 화살표를 시계 반대 방향으로 90°씩 16번 돌렸습니다. 마지막에 어느 방향을 가리키나요?",
            "a": "오른쪽",
            "steps": [
              "네 번 돌면 처음 방향입니다.",
              "16÷4=4 나머지 0입니다.",
              "따라서 오른쪽입니다."
            ]
          },
          {
            "p": "오른쪽을 향한 화살표를 시계 반대 방향으로 90°씩 17번 돌렸습니다. 마지막에 어느 방향을 가리키나요?",
            "a": "위쪽",
            "steps": [
              "네 번 돌면 처음 방향입니다.",
              "17÷4=4 나머지 1입니다.",
              "따라서 위쪽입니다."
            ]
          },
          {
            "p": "오른쪽을 향한 화살표를 시계 반대 방향으로 90°씩 19번 돌렸습니다. 마지막에 어느 방향을 가리키나요?",
            "a": "아래쪽",
            "steps": [
              "네 번 돌면 처음 방향입니다.",
              "19÷4=4 나머지 3입니다.",
              "따라서 아래쪽입니다."
            ]
          }
        ]
      },
      "34": {
        "id": "transfer-42-1-v2-3-34",
        "name": "막대의 값과 묶음 판매",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "반별로 만든 비누를 한 상자에 6개씩 담습니다. 네 반의 비누를 모두 합쳐 담으면 가득 찬 상자는 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 10개, 나 25개, 다 35개, 라 30개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">10</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">20</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">30</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">40</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">50</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "16개",
            "steps": [
              "10+25+35+30=100(개)입니다.",
              "100÷6=16 나머지 4입니다."
            ]
          },
          {
            "p": "반별로 만든 비누를 한 상자에 7개씩 담습니다. 네 반의 비누를 모두 합쳐 담으면 가득 찬 상자는 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 12개, 나 30개, 다 42개, 라 36개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">12</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">24</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">36</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">48</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">60</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "17개",
            "steps": [
              "12+30+42+36=120(개)입니다.",
              "120÷7=17 나머지 1입니다."
            ]
          },
          {
            "p": "반별로 만든 비누를 한 상자에 8개씩 담습니다. 네 반의 비누를 모두 합쳐 담으면 가득 찬 상자는 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 14개, 나 35개, 다 49개, 라 42개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">14</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">28</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">42</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">56</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">70</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "17개",
            "steps": [
              "14+35+49+42=140(개)입니다.",
              "140÷8=17 나머지 4입니다."
            ]
          },
          {
            "p": "반별로 만든 비누를 한 상자에 10개씩 담습니다. 네 반의 비누를 모두 합쳐 담으면 가득 찬 상자는 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 18개, 나 45개, 다 63개, 라 54개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">18</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">36</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">54</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">72</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">90</text><rect x=\"52\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "18개",
            "steps": [
              "18+45+63+54=180(개)입니다.",
              "180÷10=18 나머지 0입니다."
            ]
          }
        ]
      },
      "35": {
        "id": "transfer-42-1-v2-3-35",
        "name": "두 날의 합 비교",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "월요일부터 목요일까지 모은 우표 수입니다. 연속한 이틀 동안 모은 수가 가장 많을 때 그 이틀의 합은 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 20장, 화 10장, 수 30장, 목 40장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">10</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">20</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">30</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">40</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">50</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "70장",
            "steps": [
              "월·화는 30장, 화·수는 40장입니다.",
              "수·목은 30+40=70(장)으로 가장 많습니다."
            ]
          },
          {
            "p": "월요일부터 목요일까지 모은 우표 수입니다. 연속한 이틀 동안 모은 수가 가장 많을 때 그 이틀의 합은 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 24장, 화 12장, 수 36장, 목 48장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">12</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">24</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">36</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">48</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">60</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "84장",
            "steps": [
              "월·화는 36장, 화·수는 48장입니다.",
              "수·목은 36+48=84(장)으로 가장 많습니다."
            ]
          },
          {
            "p": "월요일부터 목요일까지 모은 우표 수입니다. 연속한 이틀 동안 모은 수가 가장 많을 때 그 이틀의 합은 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 28장, 화 14장, 수 42장, 목 56장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">14</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">28</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">42</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">56</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">70</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "98장",
            "steps": [
              "월·화는 42장, 화·수는 56장입니다.",
              "수·목은 42+56=98(장)으로 가장 많습니다."
            ]
          },
          {
            "p": "월요일부터 목요일까지 모은 우표 수입니다. 연속한 이틀 동안 모은 수가 가장 많을 때 그 이틀의 합은 몇 장인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"월 36장, 화 18장, 수 54장, 목 72장\"><text x=\"5\" y=\"14\">(장)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">18</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">36</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">54</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">72</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">90</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">월</text><rect x=\"102\" y=\"104\" width=\"28\" height=\"20\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">화</text><rect x=\"152\" y=\"64\" width=\"28\" height=\"60\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">수</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">목</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "126장",
            "steps": [
              "월·화는 54장, 화·수는 72장입니다.",
              "수·목은 54+72=126(장)으로 가장 많습니다."
            ]
          }
        ]
      },
      "36": {
        "id": "transfer-42-1-v2-3-36",
        "name": "바뀐 눈금의 막대 길이",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "막대그래프에서 한 칸은 9명, 가장 긴 막대의 높이는 22칸입니다. 같은 자료를 한 칸이 18명인 막대그래프로 다시 그릴 때 가장 긴 막대는 몇 칸이 되나요?",
            "a": "11칸",
            "steps": [
              "가장 긴 막대의 인원은 9×22=198(명)입니다.",
              "198÷18=11(칸)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸은 10명, 가장 긴 막대의 높이는 24칸입니다. 같은 자료를 한 칸이 20명인 막대그래프로 다시 그릴 때 가장 긴 막대는 몇 칸이 되나요?",
            "a": "12칸",
            "steps": [
              "가장 긴 막대의 인원은 10×24=240(명)입니다.",
              "240÷20=12(칸)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸은 11명, 가장 긴 막대의 높이는 26칸입니다. 같은 자료를 한 칸이 22명인 막대그래프로 다시 그릴 때 가장 긴 막대는 몇 칸이 되나요?",
            "a": "13칸",
            "steps": [
              "가장 긴 막대의 인원은 11×26=286(명)입니다.",
              "286÷22=13(칸)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸은 13명, 가장 긴 막대의 높이는 30칸입니다. 같은 자료를 한 칸이 26명인 막대그래프로 다시 그릴 때 가장 긴 막대는 몇 칸이 되나요?",
            "a": "15칸",
            "steps": [
              "가장 긴 막대의 인원은 13×30=390(명)입니다.",
              "390÷26=15(칸)입니다."
            ]
          }
        ]
      },
      "37": {
        "id": "transfer-42-1-v2-3-37",
        "name": "반복 무늬에 들어 있는 색",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "빨강 2개, 파랑 3개, 노랑 1개 순서로 구슬을 꿉니다. 처음부터 82개를 꿰었을 때 파랑은 몇 개인가요?",
            "a": "41개",
            "steps": [
              "82÷6=13 나머지 4입니다.",
              "남는 네 개는 빨강 2개와 파랑 2개입니다.",
              "13×3+2=41(개)입니다."
            ]
          },
          {
            "p": "빨강 2개, 파랑 3개, 노랑 1개 순서로 구슬을 꿉니다. 처음부터 88개를 꿰었을 때 파랑은 몇 개인가요?",
            "a": "44개",
            "steps": [
              "88÷6=14 나머지 4입니다.",
              "남는 네 개는 빨강 2개와 파랑 2개입니다.",
              "14×3+2=44(개)입니다."
            ]
          },
          {
            "p": "빨강 2개, 파랑 3개, 노랑 1개 순서로 구슬을 꿉니다. 처음부터 94개를 꿰었을 때 파랑은 몇 개인가요?",
            "a": "47개",
            "steps": [
              "94÷6=15 나머지 4입니다.",
              "남는 네 개는 빨강 2개와 파랑 2개입니다.",
              "15×3+2=47(개)입니다."
            ]
          },
          {
            "p": "빨강 2개, 파랑 3개, 노랑 1개 순서로 구슬을 꿉니다. 처음부터 106개를 꿰었을 때 파랑은 몇 개인가요?",
            "a": "53개",
            "steps": [
              "106÷6=17 나머지 4입니다.",
              "남는 네 개는 빨강 2개와 파랑 2개입니다.",
              "17×3+2=53(개)입니다."
            ]
          }
        ]
      },
      "38": {
        "id": "transfer-42-1-v2-3-38",
        "name": "숫자 표에서 가운데 수 찾기",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "한 줄에 8개씩 1부터 자연수를 차례로 씁니다. 서로 붙은 3줄 3칸의 아홉 수를 더했더니 261입니다. 가운데 수를 구하세요.",
            "a": "29",
            "steps": [
              "가운데를 기준으로 마주 보는 두 수의 합은 가운데 수의 2배입니다.",
              "아홉 수의 합은 가운데 수의 9배입니다.",
              "261÷9=29입니다."
            ]
          },
          {
            "p": "한 줄에 8개씩 1부터 자연수를 차례로 씁니다. 서로 붙은 3줄 3칸의 아홉 수를 더했더니 270입니다. 가운데 수를 구하세요.",
            "a": "30",
            "steps": [
              "가운데를 기준으로 마주 보는 두 수의 합은 가운데 수의 2배입니다.",
              "아홉 수의 합은 가운데 수의 9배입니다.",
              "270÷9=30입니다."
            ]
          },
          {
            "p": "한 줄에 8개씩 1부터 자연수를 차례로 씁니다. 서로 붙은 3줄 3칸의 아홉 수를 더했더니 279입니다. 가운데 수를 구하세요.",
            "a": "31",
            "steps": [
              "가운데를 기준으로 마주 보는 두 수의 합은 가운데 수의 2배입니다.",
              "아홉 수의 합은 가운데 수의 9배입니다.",
              "279÷9=31입니다."
            ]
          },
          {
            "p": "한 줄에 8개씩 1부터 자연수를 차례로 씁니다. 서로 붙은 3줄 3칸의 아홉 수를 더했더니 315입니다. 가운데 수를 구하세요.",
            "a": "35",
            "steps": [
              "가운데를 기준으로 마주 보는 두 수의 합은 가운데 수의 2배입니다.",
              "아홉 수의 합은 가운데 수의 9배입니다.",
              "315÷9=35입니다."
            ]
          }
        ]
      },
      "39": {
        "id": "transfer-42-1-v2-3-39",
        "name": "날짜 배열에서 세로줄 읽기",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "달력에서 세로로 이웃한 세 날짜의 합은 45입니다. 세 날짜 중 가장 늦은 날은 며칠인가요?",
            "a": "22일",
            "steps": [
              "세 날짜는 7씩 차이가 나므로 가운데 날짜는 45÷3=15(일)입니다.",
              "15+7=22(일)입니다."
            ]
          },
          {
            "p": "달력에서 세로로 이웃한 세 날짜의 합은 48입니다. 세 날짜 중 가장 늦은 날은 며칠인가요?",
            "a": "23일",
            "steps": [
              "세 날짜는 7씩 차이가 나므로 가운데 날짜는 48÷3=16(일)입니다.",
              "16+7=23(일)입니다."
            ]
          },
          {
            "p": "달력에서 세로로 이웃한 세 날짜의 합은 51입니다. 세 날짜 중 가장 늦은 날은 며칠인가요?",
            "a": "24일",
            "steps": [
              "세 날짜는 7씩 차이가 나므로 가운데 날짜는 51÷3=17(일)입니다.",
              "17+7=24(일)입니다."
            ]
          },
          {
            "p": "달력에서 세로로 이웃한 세 날짜의 합은 57입니다. 세 날짜 중 가장 늦은 날은 며칠인가요?",
            "a": "26일",
            "steps": [
              "세 날짜는 7씩 차이가 나므로 가운데 날짜는 57÷3=19(일)입니다.",
              "19+7=26(일)입니다."
            ]
          }
        ]
      }
    },
    {
      "3": {
        "id": "transfer-42-1-v2-4-3",
        "name": "남은 돈을 균등하게 나누기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 사람당 1600원씩 13명이 돈을 모았습니다. 15900원어치 재료를 사고 남은 돈을 7명에게 똑같이 나누어 주면 한 명당 얼마인가요?",
            "a": "700원",
            "steps": [
              "1600×13=20800(원)입니다.",
              "20800−15900=4900(원)입니다.",
              "4900÷7=700(원)입니다."
            ]
          },
          {
            "p": "한 사람당 1700원씩 14명이 돈을 모았습니다. 17400원어치 재료를 사고 남은 돈을 8명에게 똑같이 나누어 주면 한 명당 얼마인가요?",
            "a": "800원",
            "steps": [
              "1700×14=23800(원)입니다.",
              "23800−17400=6400(원)입니다.",
              "6400÷8=800(원)입니다."
            ]
          },
          {
            "p": "한 사람당 1800원씩 15명이 돈을 모았습니다. 18900원어치 재료를 사고 남은 돈을 9명에게 똑같이 나누어 주면 한 명당 얼마인가요?",
            "a": "900원",
            "steps": [
              "1800×15=27000(원)입니다.",
              "27000−18900=8100(원)입니다.",
              "8100÷9=900(원)입니다."
            ]
          },
          {
            "p": "한 사람당 2000원씩 17명이 돈을 모았습니다. 21900원어치 재료를 사고 남은 돈을 11명에게 똑같이 나누어 주면 한 명당 얼마인가요?",
            "a": "1100원",
            "steps": [
              "2000×17=34000(원)입니다.",
              "34000−21900=12100(원)입니다.",
              "12100÷11=1100(원)입니다."
            ]
          }
        ]
      },
      "4": {
        "id": "transfer-42-1-v2-4-4",
        "name": "나누는 수와 나머지의 관계",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "어떤 수를 27로 나누면 몫과 나머지가 같습니다. 이 수가 세 자리일 때 가장 큰 수를 구하세요.",
            "a": "728",
            "steps": [
              "나머지는 27보다 작으므로 가장 큰 나머지는 26입니다.",
              "몫도 26이므로 27×26+26=728입니다."
            ]
          },
          {
            "p": "어떤 수를 28로 나누면 몫과 나머지가 같습니다. 이 수가 세 자리일 때 가장 큰 수를 구하세요.",
            "a": "783",
            "steps": [
              "나머지는 28보다 작으므로 가장 큰 나머지는 27입니다.",
              "몫도 27이므로 28×27+27=783입니다."
            ]
          },
          {
            "p": "어떤 수를 29로 나누면 몫과 나머지가 같습니다. 이 수가 세 자리일 때 가장 큰 수를 구하세요.",
            "a": "840",
            "steps": [
              "나머지는 29보다 작으므로 가장 큰 나머지는 28입니다.",
              "몫도 28이므로 29×28+28=840입니다."
            ]
          },
          {
            "p": "어떤 수를 31로 나누면 몫과 나머지가 같습니다. 이 수가 세 자리일 때 가장 큰 수를 구하세요.",
            "a": "960",
            "steps": [
              "나머지는 31보다 작으므로 가장 큰 나머지는 30입니다.",
              "몫도 30이므로 31×30+30=960입니다."
            ]
          }
        ]
      },
      "5": {
        "id": "transfer-42-1-v2-4-5",
        "name": "세 가지 묶음으로 나누기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "종이 131장을 9묶음에 11장씩 나눠 놓았습니다. 남은 종이를 2묶음에 똑같이 나누면 새 묶음 하나는 처음 묶음 하나보다 몇 장 더 많나요?",
            "a": "5장",
            "steps": [
              "남은 종이는 131−9×11=32(장)입니다.",
              "32÷2=16(장)입니다.",
              "16−11=5(장)입니다."
            ]
          },
          {
            "p": "종이 154장을 10묶음에 12장씩 나눠 놓았습니다. 남은 종이를 2묶음에 똑같이 나누면 새 묶음 하나는 처음 묶음 하나보다 몇 장 더 많나요?",
            "a": "5장",
            "steps": [
              "남은 종이는 154−10×12=34(장)입니다.",
              "34÷2=17(장)입니다.",
              "17−12=5(장)입니다."
            ]
          },
          {
            "p": "종이 179장을 11묶음에 13장씩 나눠 놓았습니다. 남은 종이를 2묶음에 똑같이 나누면 새 묶음 하나는 처음 묶음 하나보다 몇 장 더 많나요?",
            "a": "5장",
            "steps": [
              "남은 종이는 179−11×13=36(장)입니다.",
              "36÷2=18(장)입니다.",
              "18−13=5(장)입니다."
            ]
          },
          {
            "p": "종이 235장을 13묶음에 15장씩 나눠 놓았습니다. 남은 종이를 2묶음에 똑같이 나누면 새 묶음 하나는 처음 묶음 하나보다 몇 장 더 많나요?",
            "a": "5장",
            "steps": [
              "남은 종이는 235−13×15=40(장)입니다.",
              "40÷2=20(장)입니다.",
              "20−15=5(장)입니다."
            ]
          }
        ]
      },
      "6": {
        "id": "transfer-42-1-v2-4-6",
        "name": "나눗셈의 나머지로 묶음 수 찾기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "연필 126자루를 8자루씩 묶고 남은 것을 6명에게 나누어 주었습니다. 묶은 연필은 낱개로 몇 자루인가요?",
            "a": "120자루",
            "steps": [
              "126÷8=15 나머지 6입니다.",
              "8×15=120(자루)입니다."
            ]
          },
          {
            "p": "연필 151자루를 9자루씩 묶고 남은 것을 7명에게 나누어 주었습니다. 묶은 연필은 낱개로 몇 자루인가요?",
            "a": "144자루",
            "steps": [
              "151÷9=16 나머지 7입니다.",
              "9×16=144(자루)입니다."
            ]
          },
          {
            "p": "연필 178자루를 10자루씩 묶고 남은 것을 8명에게 나누어 주었습니다. 묶은 연필은 낱개로 몇 자루인가요?",
            "a": "170자루",
            "steps": [
              "178÷10=17 나머지 8입니다.",
              "10×17=170(자루)입니다."
            ]
          },
          {
            "p": "연필 238자루를 12자루씩 묶고 남은 것을 10명에게 나누어 주었습니다. 묶은 연필은 낱개로 몇 자루인가요?",
            "a": "228자루",
            "steps": [
              "238÷12=19 나머지 10입니다.",
              "12×19=228(자루)입니다."
            ]
          }
        ]
      },
      "10": {
        "id": "transfer-42-1-v2-4-10",
        "name": "두 직각삼각형의 각 비교",
        "unit": "각도",
        "variants": [
          {
            "p": "두 직각삼각형의 작은 예각은 각각 34°와 39°입니다. 두 삼각형에서 큰 예각끼리 더하면 몇 도인가요?",
            "a": "107°",
            "steps": [
              "첫째 큰 예각은 90°−34°=56°입니다.",
              "둘째 큰 예각은 90°−39°=51°입니다.",
              "56°+51°=107°입니다."
            ]
          },
          {
            "p": "두 직각삼각형의 작은 예각은 각각 35°와 40°입니다. 두 삼각형에서 큰 예각끼리 더하면 몇 도인가요?",
            "a": "105°",
            "steps": [
              "첫째 큰 예각은 90°−35°=55°입니다.",
              "둘째 큰 예각은 90°−40°=50°입니다.",
              "55°+50°=105°입니다."
            ]
          },
          {
            "p": "두 직각삼각형의 작은 예각은 각각 36°와 41°입니다. 두 삼각형에서 큰 예각끼리 더하면 몇 도인가요?",
            "a": "103°",
            "steps": [
              "첫째 큰 예각은 90°−36°=54°입니다.",
              "둘째 큰 예각은 90°−41°=49°입니다.",
              "54°+49°=103°입니다."
            ]
          },
          {
            "p": "두 직각삼각형의 작은 예각은 각각 38°와 43°입니다. 두 삼각형에서 큰 예각끼리 더하면 몇 도인가요?",
            "a": "99°",
            "steps": [
              "첫째 큰 예각은 90°−38°=52°입니다.",
              "둘째 큰 예각은 90°−43°=47°입니다.",
              "52°+47°=99°입니다."
            ]
          }
        ]
      },
      "12": {
        "id": "transfer-42-1-v2-4-12",
        "name": "접은 종이에서 구멍 수 찾기",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "직사각형 종이를 반으로 접은 뒤 접힌 선을 피해서 서로 다른 곳에 6개의 구멍을 뚫었습니다. 펼치면 구멍이 몇 개인가요?",
            "a": "12개",
            "steps": [
              "접은 종이는 두 겹입니다.",
              "한 번에 두 곳에 구멍이 뚫리므로 6×2=12(개)입니다."
            ]
          },
          {
            "p": "직사각형 종이를 반으로 접은 뒤 접힌 선을 피해서 서로 다른 곳에 7개의 구멍을 뚫었습니다. 펼치면 구멍이 몇 개인가요?",
            "a": "14개",
            "steps": [
              "접은 종이는 두 겹입니다.",
              "한 번에 두 곳에 구멍이 뚫리므로 7×2=14(개)입니다."
            ]
          },
          {
            "p": "직사각형 종이를 반으로 접은 뒤 접힌 선을 피해서 서로 다른 곳에 8개의 구멍을 뚫었습니다. 펼치면 구멍이 몇 개인가요?",
            "a": "16개",
            "steps": [
              "접은 종이는 두 겹입니다.",
              "한 번에 두 곳에 구멍이 뚫리므로 8×2=16(개)입니다."
            ]
          },
          {
            "p": "직사각형 종이를 반으로 접은 뒤 접힌 선을 피해서 서로 다른 곳에 10개의 구멍을 뚫었습니다. 펼치면 구멍이 몇 개인가요?",
            "a": "20개",
            "steps": [
              "접은 종이는 두 겹입니다.",
              "한 번에 두 곳에 구멍이 뚫리므로 10×2=20(개)입니다."
            ]
          }
        ]
      },
      "13": {
        "id": "transfer-42-1-v2-4-13",
        "name": "무늬가 겹치는 최소 회전",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "정사각형 모양의 종이에 무늬가 있습니다. 처음과 같은 모양이 되는 가장 작은 회전각은 180°입니다. 시계 방향으로 55번 90°씩 돌렸을 때 처음과 같아지는지 쓰고, 총 몇 바퀴와 몇 도를 돌았는지 구하세요.",
            "a": "13바퀴와 270°, 다른 모양",
            "steps": [
              "4번 돌면 한 바퀴입니다.",
              "55÷4=13 나머지 3입니다.",
              "총 13바퀴와 270°를 돌았습니다. 180°마다 겹치므로 270°를 더 돌린 모양은 처음과 다릅니다."
            ]
          },
          {
            "p": "정사각형 모양의 종이에 무늬가 있습니다. 처음과 같은 모양이 되는 가장 작은 회전각은 180°입니다. 시계 방향으로 59번 90°씩 돌렸을 때 처음과 같아지는지 쓰고, 총 몇 바퀴와 몇 도를 돌았는지 구하세요.",
            "a": "14바퀴와 270°, 다른 모양",
            "steps": [
              "4번 돌면 한 바퀴입니다.",
              "59÷4=14 나머지 3입니다.",
              "총 14바퀴와 270°를 돌았습니다. 180°마다 겹치므로 270°를 더 돌린 모양은 처음과 다릅니다."
            ]
          },
          {
            "p": "정사각형 모양의 종이에 무늬가 있습니다. 처음과 같은 모양이 되는 가장 작은 회전각은 180°입니다. 시계 방향으로 63번 90°씩 돌렸을 때 처음과 같아지는지 쓰고, 총 몇 바퀴와 몇 도를 돌았는지 구하세요.",
            "a": "15바퀴와 270°, 다른 모양",
            "steps": [
              "4번 돌면 한 바퀴입니다.",
              "63÷4=15 나머지 3입니다.",
              "총 15바퀴와 270°를 돌았습니다. 180°마다 겹치므로 270°를 더 돌린 모양은 처음과 다릅니다."
            ]
          },
          {
            "p": "정사각형 모양의 종이에 무늬가 있습니다. 처음과 같은 모양이 되는 가장 작은 회전각은 180°입니다. 시계 방향으로 71번 90°씩 돌렸을 때 처음과 같아지는지 쓰고, 총 몇 바퀴와 몇 도를 돌았는지 구하세요.",
            "a": "17바퀴와 270°, 다른 모양",
            "steps": [
              "4번 돌면 한 바퀴입니다.",
              "71÷4=17 나머지 3입니다.",
              "총 17바퀴와 270°를 돌았습니다. 180°마다 겹치므로 270°를 더 돌린 모양은 처음과 다릅니다."
            ]
          }
        ]
      },
      "15": {
        "id": "transfer-42-1-v2-4-15",
        "name": "막대의 눈금 간격",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "막대그래프에서 한 칸이 8개입니다. 막대가 6칸 더 길어지면 나타내는 수는 몇 개 늘어나나요?",
            "a": "48개",
            "steps": [
              "한 칸이 늘 때마다 8개씩 늘어납니다.",
              "8×6=48(개)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸이 9개입니다. 막대가 7칸 더 길어지면 나타내는 수는 몇 개 늘어나나요?",
            "a": "63개",
            "steps": [
              "한 칸이 늘 때마다 9개씩 늘어납니다.",
              "9×7=63(개)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸이 10개입니다. 막대가 8칸 더 길어지면 나타내는 수는 몇 개 늘어나나요?",
            "a": "80개",
            "steps": [
              "한 칸이 늘 때마다 10개씩 늘어납니다.",
              "10×8=80(개)입니다."
            ]
          },
          {
            "p": "막대그래프에서 한 칸이 12개입니다. 막대가 10칸 더 길어지면 나타내는 수는 몇 개 늘어나나요?",
            "a": "120개",
            "steps": [
              "한 칸이 늘 때마다 12개씩 늘어납니다.",
              "12×10=120(개)입니다."
            ]
          }
        ]
      },
      "21": {
        "id": "transfer-42-1-v2-4-21",
        "name": "묶음 단위의 차",
        "unit": "큰 수",
        "variants": [
          {
            "p": "한 묶음에 13만 장씩 든 종이 13묶음이 있습니다. 1억 장을 쓰려면 몇 만 장이 더 필요한가요?",
            "a": "9831만 장",
            "steps": [
              "1억 장은 10000만 장입니다.",
              "13×13=169(만 장)입니다.",
              "10000−169=9831(만 장)입니다."
            ]
          },
          {
            "p": "한 묶음에 14만 장씩 든 종이 14묶음이 있습니다. 1억 장을 쓰려면 몇 만 장이 더 필요한가요?",
            "a": "9804만 장",
            "steps": [
              "1억 장은 10000만 장입니다.",
              "14×14=196(만 장)입니다.",
              "10000−196=9804(만 장)입니다."
            ]
          },
          {
            "p": "한 묶음에 15만 장씩 든 종이 15묶음이 있습니다. 1억 장을 쓰려면 몇 만 장이 더 필요한가요?",
            "a": "9775만 장",
            "steps": [
              "1억 장은 10000만 장입니다.",
              "15×15=225(만 장)입니다.",
              "10000−225=9775(만 장)입니다."
            ]
          },
          {
            "p": "한 묶음에 17만 장씩 든 종이 17묶음이 있습니다. 1억 장을 쓰려면 몇 만 장이 더 필요한가요?",
            "a": "9711만 장",
            "steps": [
              "1억 장은 10000만 장입니다.",
              "17×17=289(만 장)입니다.",
              "10000−289=9711(만 장)입니다."
            ]
          }
        ]
      },
      "23": {
        "id": "transfer-42-1-v2-4-23",
        "name": "두 가지 크기의 상자",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "작은 상자는 7개, 큰 상자는 12개의 공을 담습니다. 상자 13개에 116개의 공을 빈자리 없이 담았다면 큰 상자는 몇 개인가요?",
            "a": "5개",
            "steps": [
              "모두 작은 상자라면 13×7=91(개)입니다.",
              "큰 상자로 한 개 바꿀 때마다 5개씩 더 담습니다.",
              "(116−91)÷5=5(개)입니다."
            ]
          },
          {
            "p": "작은 상자는 8개, 큰 상자는 13개의 공을 담습니다. 상자 14개에 142개의 공을 빈자리 없이 담았다면 큰 상자는 몇 개인가요?",
            "a": "6개",
            "steps": [
              "모두 작은 상자라면 14×8=112(개)입니다.",
              "큰 상자로 한 개 바꿀 때마다 5개씩 더 담습니다.",
              "(142−112)÷5=6(개)입니다."
            ]
          },
          {
            "p": "작은 상자는 9개, 큰 상자는 14개의 공을 담습니다. 상자 15개에 170개의 공을 빈자리 없이 담았다면 큰 상자는 몇 개인가요?",
            "a": "7개",
            "steps": [
              "모두 작은 상자라면 15×9=135(개)입니다.",
              "큰 상자로 한 개 바꿀 때마다 5개씩 더 담습니다.",
              "(170−135)÷5=7(개)입니다."
            ]
          },
          {
            "p": "작은 상자는 11개, 큰 상자는 16개의 공을 담습니다. 상자 17개에 232개의 공을 빈자리 없이 담았다면 큰 상자는 몇 개인가요?",
            "a": "9개",
            "steps": [
              "모두 작은 상자라면 17×11=187(개)입니다.",
              "큰 상자로 한 개 바꿀 때마다 5개씩 더 담습니다.",
              "(232−187)÷5=9(개)입니다."
            ]
          }
        ]
      },
      "26": {
        "id": "transfer-42-1-v2-4-26",
        "name": "생산량을 비교해 부족한 날수 찾기",
        "unit": "곱셈과 나눗셈",
        "variants": [
          {
            "p": "한 기계가 하루에 13개씩 13일 동안 만든 물건을 다른 기계는 하루에 7개씩 만듭니다. 두 번째 기계가 같은 수 이상 만들려면 며칠이 필요한가요?",
            "a": "25일",
            "steps": [
              "13×13=169(개)입니다.",
              "169÷7=24 나머지 1입니다.",
              "남는 물건을 만들 하루가 더 필요해 25일입니다."
            ]
          },
          {
            "p": "한 기계가 하루에 14개씩 14일 동안 만든 물건을 다른 기계는 하루에 8개씩 만듭니다. 두 번째 기계가 같은 수 이상 만들려면 며칠이 필요한가요?",
            "a": "25일",
            "steps": [
              "14×14=196(개)입니다.",
              "196÷8=24 나머지 4입니다.",
              "남는 물건을 만들 하루가 더 필요해 25일입니다."
            ]
          },
          {
            "p": "한 기계가 하루에 15개씩 15일 동안 만든 물건을 다른 기계는 하루에 9개씩 만듭니다. 두 번째 기계가 같은 수 이상 만들려면 며칠이 필요한가요?",
            "a": "25일",
            "steps": [
              "15×15=225(개)입니다.",
              "225÷9=25 나머지 0입니다.",
              "나머지가 없으므로 25일입니다."
            ]
          },
          {
            "p": "한 기계가 하루에 17개씩 17일 동안 만든 물건을 다른 기계는 하루에 11개씩 만듭니다. 두 번째 기계가 같은 수 이상 만들려면 며칠이 필요한가요?",
            "a": "27일",
            "steps": [
              "17×17=289(개)입니다.",
              "289÷11=26 나머지 3입니다.",
              "남는 물건을 만들 하루가 더 필요해 27일입니다."
            ]
          }
        ]
      },
      "28": {
        "id": "transfer-42-1-v2-4-28",
        "name": "한 각을 같은 크기로 나누기",
        "unit": "각도",
        "variants": [
          {
            "p": "크기가 78°인 각을 6등분했습니다. 처음 세 조각을 합친 각과 마지막 두 조각을 합친 각의 차는 몇 도인가요?",
            "a": "13°",
            "steps": [
              "한 조각은 78°÷6=13°입니다.",
              "세 조각과 두 조각의 차는 한 조각이므로 13°입니다."
            ]
          },
          {
            "p": "크기가 84°인 각을 6등분했습니다. 처음 세 조각을 합친 각과 마지막 두 조각을 합친 각의 차는 몇 도인가요?",
            "a": "14°",
            "steps": [
              "한 조각은 84°÷6=14°입니다.",
              "세 조각과 두 조각의 차는 한 조각이므로 14°입니다."
            ]
          },
          {
            "p": "크기가 90°인 각을 6등분했습니다. 처음 세 조각을 합친 각과 마지막 두 조각을 합친 각의 차는 몇 도인가요?",
            "a": "15°",
            "steps": [
              "한 조각은 90°÷6=15°입니다.",
              "세 조각과 두 조각의 차는 한 조각이므로 15°입니다."
            ]
          },
          {
            "p": "크기가 102°인 각을 6등분했습니다. 처음 세 조각을 합친 각과 마지막 두 조각을 합친 각의 차는 몇 도인가요?",
            "a": "17°",
            "steps": [
              "한 조각은 102°÷6=17°입니다.",
              "세 조각과 두 조각의 차는 한 조각이므로 17°입니다."
            ]
          }
        ]
      },
      "31": {
        "id": "transfer-42-1-v2-4-31",
        "name": "반 바퀴 돌린 뒤 색칠된 칸",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 180° 돌리고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "15칸",
            "steps": [
              "처음 색칠된 칸은 10개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 144 144\" width=\"140\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H140 M0 0V140 M0 28H140 M28 0V140 M0 56H140 M56 0V140 M0 84H140 M84 0V140 M0 112H140 M112 0V140 M0 140H140 M140 0V140\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 5개입니다.",
              "10×2−5=15(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 180° 돌리고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "20칸",
            "steps": [
              "처음 색칠된 칸은 11개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 172 172\" width=\"168\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H168 M0 0V168 M0 28H168 M28 0V168 M0 56H168 M56 0V168 M0 84H168 M84 0V168 M0 112H168 M112 0V168 M0 140H168 M140 0V168 M0 168H168 M168 0V168\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "11×2−2=20(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 180° 돌리고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "22칸",
            "steps": [
              "처음 색칠된 칸은 12개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "12×2−2=22(칸)입니다."
            ]
          },
          {
            "p": "색칠한 모눈 전체를 중심을 기준으로 180° 돌리고 처음 모양과 겹쳤습니다. 둘 중 하나라도 색칠된 칸은 모두 몇 개인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "24칸",
            "steps": [
              "처음 색칠된 칸은 13개입니다.",
              "움직인 모양은 다음과 같습니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 228 228\" width=\"224\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"196\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"196\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"196\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H224 M0 0V224 M0 28H224 M28 0V224 M0 56H224 M56 0V224 M0 84H224 M84 0V224 M0 112H224 M112 0V224 M0 140H224 M140 0V224 M0 168H224 M168 0V224 M0 196H224 M196 0V224 M0 224H224 M224 0V224\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "겹친 칸은 2개입니다.",
              "13×2−2=24(칸)입니다."
            ]
          }
        ]
      },
      "32": {
        "id": "transfer-42-1-v2-4-32",
        "name": "밀기와 가장 작은 번호",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 1칸, 아래로 3칸 밀면 색칠한 칸 중 가장 작은 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "23",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"28\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 23, 24, 31, 32, 39, 46, 47입니다.",
              "가장 작은 수는 23입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 2칸, 아래로 3칸 밀면 색칠한 칸 중 가장 작은 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "24",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 24, 25, 32, 33, 40, 47, 48입니다.",
              "가장 작은 수는 24입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 3칸 밀면 색칠한 칸 중 가장 작은 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "25",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 25, 26, 33, 34, 41, 48, 49입니다.",
              "가장 작은 수는 25입니다."
            ]
          },
          {
            "p": "왼쪽 위부터 가로로 1부터 49까지 차례로 번호를 붙인 모눈입니다. 색칠한 모양을 오른쪽으로 3칸, 아래로 3칸 밀면 색칠한 칸 중 가장 작은 번호는 얼마인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"56\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
            "a": "25",
            "steps": [
              "오른쪽으로 한 칸 가면 1, 아래로 한 칸 가면 7이 커집니다.",
              "옮긴 모양입니다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 200 200\" width=\"196\" style=\"display:block;max-width:100%;height:auto;margin:6px auto\" aria-label=\"색칠한 모눈\" role=\"img\"><rect x=\"84\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"84\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"112\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"140\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"140\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"168\" y=\"168\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><rect x=\"84\" y=\"112\" width=\"28\" height=\"28\" fill=\"#97c9db\"/><path d=\"M0 0H196 M0 0V196 M0 28H196 M28 0V196 M0 56H196 M56 0V196 M0 84H196 M84 0V196 M0 112H196 M112 0V196 M0 140H196 M140 0V196 M0 168H196 M168 0V196 M0 196H196 M196 0V196\" fill=\"none\" stroke=\"#333\" stroke-width=\".85\"/></svg>",
              "색칠한 번호는 25, 26, 33, 34, 41, 48, 49, 32입니다.",
              "가장 작은 수는 25입니다."
            ]
          }
        ]
      },
      "33": {
        "id": "transfer-42-1-v2-4-33",
        "name": "두 번 뒤집은 모양",
        "unit": "평면도형의 이동",
        "variants": [
          {
            "p": "정사각형 모눈에 왼쪽 위부터 한 줄에 9개씩 81개 칸에 번호를 써 놓았습니다. 왼쪽 위 칸에 놓인 단추가 있습니다. 모눈을 좌우로 한 번, 위아래로 한 번 뒤집으면 단추가 놓인 자리는 원래 몇 번 칸인가요?",
            "a": "81",
            "steps": [
              "좌우로 뒤집으면 오른쪽 위로 갑니다.",
              "다시 위아래로 뒤집으면 오른쪽 아래로 갑니다.",
              "오른쪽 아래는 마지막 칸인 81번입니다."
            ]
          },
          {
            "p": "정사각형 모눈에 왼쪽 위부터 한 줄에 10개씩 100개 칸에 번호를 써 놓았습니다. 왼쪽 위 칸에 놓인 단추가 있습니다. 모눈을 좌우로 한 번, 위아래로 한 번 뒤집으면 단추가 놓인 자리는 원래 몇 번 칸인가요?",
            "a": "100",
            "steps": [
              "좌우로 뒤집으면 오른쪽 위로 갑니다.",
              "다시 위아래로 뒤집으면 오른쪽 아래로 갑니다.",
              "오른쪽 아래는 마지막 칸인 100번입니다."
            ]
          },
          {
            "p": "정사각형 모눈에 왼쪽 위부터 한 줄에 11개씩 121개 칸에 번호를 써 놓았습니다. 왼쪽 위 칸에 놓인 단추가 있습니다. 모눈을 좌우로 한 번, 위아래로 한 번 뒤집으면 단추가 놓인 자리는 원래 몇 번 칸인가요?",
            "a": "121",
            "steps": [
              "좌우로 뒤집으면 오른쪽 위로 갑니다.",
              "다시 위아래로 뒤집으면 오른쪽 아래로 갑니다.",
              "오른쪽 아래는 마지막 칸인 121번입니다."
            ]
          },
          {
            "p": "정사각형 모눈에 왼쪽 위부터 한 줄에 13개씩 169개 칸에 번호를 써 놓았습니다. 왼쪽 위 칸에 놓인 단추가 있습니다. 모눈을 좌우로 한 번, 위아래로 한 번 뒤집으면 단추가 놓인 자리는 원래 몇 번 칸인가요?",
            "a": "169",
            "steps": [
              "좌우로 뒤집으면 오른쪽 위로 갑니다.",
              "다시 위아래로 뒤집으면 오른쪽 아래로 갑니다.",
              "오른쪽 아래는 마지막 칸인 169번입니다."
            ]
          }
        ]
      },
      "34": {
        "id": "transfer-42-1-v2-4-34",
        "name": "막대의 차를 맞추는 방법",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 반이 모은 동전 수입니다. 가장 많이 모은 반에서 가장 적게 모은 반으로 몇 개를 옮기면 두 반의 동전 수가 같아지나요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 20개, 나 35개, 다 25개, 라 40개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">10</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">20</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">30</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">40</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">50</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "10개",
            "steps": [
              "라 반과 가 반의 차는 40−20=20(개)입니다.",
              "한 개 옮길 때 차이가 2개씩 줄어듭니다.",
              "20÷2=10(개)입니다."
            ]
          },
          {
            "p": "네 반이 모은 동전 수입니다. 가장 많이 모은 반에서 가장 적게 모은 반으로 몇 개를 옮기면 두 반의 동전 수가 같아지나요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 24개, 나 42개, 다 30개, 라 48개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">12</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">24</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">36</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">48</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">60</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "12개",
            "steps": [
              "라 반과 가 반의 차는 48−24=24(개)입니다.",
              "한 개 옮길 때 차이가 2개씩 줄어듭니다.",
              "24÷2=12(개)입니다."
            ]
          },
          {
            "p": "네 반이 모은 동전 수입니다. 가장 많이 모은 반에서 가장 적게 모은 반으로 몇 개를 옮기면 두 반의 동전 수가 같아지나요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 28개, 나 49개, 다 35개, 라 56개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">14</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">28</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">42</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">56</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">70</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "14개",
            "steps": [
              "라 반과 가 반의 차는 56−28=28(개)입니다.",
              "한 개 옮길 때 차이가 2개씩 줄어듭니다.",
              "28÷2=14(개)입니다."
            ]
          },
          {
            "p": "네 반이 모은 동전 수입니다. 가장 많이 모은 반에서 가장 적게 모은 반으로 몇 개를 옮기면 두 반의 동전 수가 같아지나요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 36개, 나 63개, 다 45개, 라 72개\"><text x=\"5\" y=\"14\">(개)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">18</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">36</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">54</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">72</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">90</text><rect x=\"52\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "18개",
            "steps": [
              "라 반과 가 반의 차는 72−36=36(개)입니다.",
              "한 개 옮길 때 차이가 2개씩 줄어듭니다.",
              "36÷2=18(개)입니다."
            ]
          }
        ]
      },
      "35": {
        "id": "transfer-42-1-v2-4-35",
        "name": "막대그래프에서 조건에 맞는 합",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "네 모둠의 독서량 중 25권보다 많이 읽은 모둠만 골라 합하면 몇 권인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 25권, 나 35권, 다 20권, 라 40권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">10</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">20</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">30</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">40</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">50</text><rect x=\"52\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "75권",
            "steps": [
              "기준보다 높은 막대는 나와 라입니다.",
              "가 모둠은 기준과 같으므로 뺍니다.",
              "35+40=75(권)입니다."
            ]
          },
          {
            "p": "네 모둠의 독서량 중 30권보다 많이 읽은 모둠만 골라 합하면 몇 권인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 30권, 나 42권, 다 24권, 라 48권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">12</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">24</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">36</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">48</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">60</text><rect x=\"52\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "90권",
            "steps": [
              "기준보다 높은 막대는 나와 라입니다.",
              "가 모둠은 기준과 같으므로 뺍니다.",
              "42+48=90(권)입니다."
            ]
          },
          {
            "p": "네 모둠의 독서량 중 35권보다 많이 읽은 모둠만 골라 합하면 몇 권인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 35권, 나 49권, 다 28권, 라 56권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">14</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">28</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">42</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">56</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">70</text><rect x=\"52\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "105권",
            "steps": [
              "기준보다 높은 막대는 나와 라입니다.",
              "가 모둠은 기준과 같으므로 뺍니다.",
              "49+56=105(권)입니다."
            ]
          },
          {
            "p": "네 모둠의 독서량 중 45권보다 많이 읽은 모둠만 골라 합하면 몇 권인가요?<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258 152\" width=\"258\" style=\"display:block;max-width:100%;height:auto;margin:4px auto\" font-size=\"12\" font-family=\"sans-serif\" role=\"img\" aria-label=\"가 45권, 나 63권, 다 36권, 라 72권\"><text x=\"5\" y=\"14\">(권)</text><path d=\"M38 124H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"128\" text-anchor=\"end\">0</text><path d=\"M38 114H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 104H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"108\" text-anchor=\"end\">18</text><path d=\"M38 94H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 84H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"88\" text-anchor=\"end\">36</text><path d=\"M38 74H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 64H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"68\" text-anchor=\"end\">54</text><path d=\"M38 54H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 44H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"48\" text-anchor=\"end\">72</text><path d=\"M38 34H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><path d=\"M38 24H248\" stroke=\"#c6c7ca\" stroke-width=\".6\"/><text x=\"31\" y=\"28\" text-anchor=\"end\">90</text><rect x=\"52\" y=\"74\" width=\"28\" height=\"50\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"66\" y=\"142\" text-anchor=\"middle\">가</text><rect x=\"102\" y=\"54\" width=\"28\" height=\"70\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"116\" y=\"142\" text-anchor=\"middle\">나</text><rect x=\"152\" y=\"84\" width=\"28\" height=\"40\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"166\" y=\"142\" text-anchor=\"middle\">다</text><rect x=\"202\" y=\"44\" width=\"28\" height=\"80\" fill=\"#b9ddda\" stroke=\"#235453\" stroke-width=\".75\"/><text x=\"216\" y=\"142\" text-anchor=\"middle\">라</text><path d=\"M38 24V124H248\" stroke=\"#333\" fill=\"none\"/></svg>",
            "a": "135권",
            "steps": [
              "기준보다 높은 막대는 나와 라입니다.",
              "가 모둠은 기준과 같으므로 뺍니다.",
              "63+72=135(권)입니다."
            ]
          }
        ]
      },
      "36": {
        "id": "transfer-42-1-v2-4-36",
        "name": "눈금이 다른 그래프 비교",
        "unit": "막대그래프",
        "variants": [
          {
            "p": "두 그래프에서 한 칸은 각각 9명, 11명입니다. 첫 그래프의 막대는 16칸, 둘째 그래프의 막대는 14칸일 때 나타내는 인원은 몇 명 차이인가요?",
            "a": "10명",
            "steps": [
              "첫 그래프는 9×16=144(명)입니다.",
              "둘째 그래프는 11×14=154(명)입니다.",
              "154−144=10(명)입니다."
            ]
          },
          {
            "p": "두 그래프에서 한 칸은 각각 10명, 12명입니다. 첫 그래프의 막대는 17칸, 둘째 그래프의 막대는 15칸일 때 나타내는 인원은 몇 명 차이인가요?",
            "a": "10명",
            "steps": [
              "첫 그래프는 10×17=170(명)입니다.",
              "둘째 그래프는 12×15=180(명)입니다.",
              "180−170=10(명)입니다."
            ]
          },
          {
            "p": "두 그래프에서 한 칸은 각각 11명, 13명입니다. 첫 그래프의 막대는 18칸, 둘째 그래프의 막대는 16칸일 때 나타내는 인원은 몇 명 차이인가요?",
            "a": "10명",
            "steps": [
              "첫 그래프는 11×18=198(명)입니다.",
              "둘째 그래프는 13×16=208(명)입니다.",
              "208−198=10(명)입니다."
            ]
          },
          {
            "p": "두 그래프에서 한 칸은 각각 13명, 15명입니다. 첫 그래프의 막대는 20칸, 둘째 그래프의 막대는 18칸일 때 나타내는 인원은 몇 명 차이인가요?",
            "a": "10명",
            "steps": [
              "첫 그래프는 13×20=260(명)입니다.",
              "둘째 그래프는 15×18=270(명)입니다.",
              "270−260=10(명)입니다."
            ]
          }
        ]
      },
      "37": {
        "id": "transfer-42-1-v2-4-37",
        "name": "두 줄에서 번갈아 고른 수",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "첫째 줄에 7부터 3씩 커지는 수, 둘째 줄에 5부터 5씩 커지는 수를 적었습니다. 두 줄에서 차례로 한 수씩 번갈아 골라 첫째 줄부터 새 줄에 적습니다. 새 줄의 26번째 수는 얼마인가요?",
            "a": "65",
            "steps": [
              "짝수 번째에는 둘째 줄의 수가 옵니다.",
              "26÷2=13이므로 둘째 줄의 13번째 수입니다.",
              "5+5×12=65입니다."
            ]
          },
          {
            "p": "첫째 줄에 8부터 3씩 커지는 수, 둘째 줄에 6부터 5씩 커지는 수를 적었습니다. 두 줄에서 차례로 한 수씩 번갈아 골라 첫째 줄부터 새 줄에 적습니다. 새 줄의 28번째 수는 얼마인가요?",
            "a": "71",
            "steps": [
              "짝수 번째에는 둘째 줄의 수가 옵니다.",
              "28÷2=14가므로 둘째 줄의 14번째 수입니다.",
              "6+5×13=71입니다."
            ]
          },
          {
            "p": "첫째 줄에 9부터 3씩 커지는 수, 둘째 줄에 7부터 5씩 커지는 수를 적었습니다. 두 줄에서 차례로 한 수씩 번갈아 골라 첫째 줄부터 새 줄에 적습니다. 새 줄의 30번째 수는 얼마인가요?",
            "a": "77",
            "steps": [
              "짝수 번째에는 둘째 줄의 수가 옵니다.",
              "30÷2=15가므로 둘째 줄의 15번째 수입니다.",
              "7+5×14=77입니다."
            ]
          },
          {
            "p": "첫째 줄에 11부터 3씩 커지는 수, 둘째 줄에 9부터 5씩 커지는 수를 적었습니다. 두 줄에서 차례로 한 수씩 번갈아 골라 첫째 줄부터 새 줄에 적습니다. 새 줄의 34번째 수는 얼마인가요?",
            "a": "89",
            "steps": [
              "짝수 번째에는 둘째 줄의 수가 옵니다.",
              "34÷2=17이므로 둘째 줄의 17번째 수입니다.",
              "9+5×16=89입니다."
            ]
          }
        ]
      },
      "38": {
        "id": "transfer-42-1-v2-4-38",
        "name": "한 줄에 놓은 물건의 가운데 가격",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "한 줄에 놓은 물건 27개의 가격은 왼쪽부터 20원씩 비싸집니다. 전체 가격이 35100원이라면 가운데 물건의 가격은 얼마인가요?",
            "a": "1300원",
            "steps": [
              "가운데에서 같은 거리만큼 떨어진 두 물건의 가격 합은 가운데 가격의 2배입니다.",
              "모든 가격의 합은 가운데 가격의 27배입니다.",
              "35100÷27=1300(원)입니다."
            ]
          },
          {
            "p": "한 줄에 놓은 물건 29개의 가격은 왼쪽부터 20원씩 비싸집니다. 전체 가격이 40600원이라면 가운데 물건의 가격은 얼마인가요?",
            "a": "1400원",
            "steps": [
              "가운데에서 같은 거리만큼 떨어진 두 물건의 가격 합은 가운데 가격의 2배입니다.",
              "모든 가격의 합은 가운데 가격의 29배입니다.",
              "40600÷29=1400(원)입니다."
            ]
          },
          {
            "p": "한 줄에 놓은 물건 31개의 가격은 왼쪽부터 20원씩 비싸집니다. 전체 가격이 46500원이라면 가운데 물건의 가격은 얼마인가요?",
            "a": "1500원",
            "steps": [
              "가운데에서 같은 거리만큼 떨어진 두 물건의 가격 합은 가운데 가격의 2배입니다.",
              "모든 가격의 합은 가운데 가격의 31배입니다.",
              "46500÷31=1500(원)입니다."
            ]
          },
          {
            "p": "한 줄에 놓은 물건 35개의 가격은 왼쪽부터 20원씩 비싸집니다. 전체 가격이 59500원이라면 가운데 물건의 가격은 얼마인가요?",
            "a": "1700원",
            "steps": [
              "가운데에서 같은 거리만큼 떨어진 두 물건의 가격 합은 가운데 가격의 2배입니다.",
              "모든 가격의 합은 가운데 가격의 35배입니다.",
              "59500÷35=1700(원)입니다."
            ]
          }
        ]
      },
      "40": {
        "id": "transfer-42-1-v2-4-40",
        "name": "반복되는 도형의 위치",
        "unit": "규칙 찾기",
        "variants": [
          {
            "p": "삼각형 6개와 사각형 8개를 차례로 놓는 일을 반복합니다. 216번째 도형은 무엇인가요?",
            "a": "삼각형",
            "steps": [
              "한 묶음은 14개입니다.",
              "216÷14=15 나머지 6입니다.",
              "한 묶음의 6번째는 마지막 삼각형입니다."
            ]
          },
          {
            "p": "삼각형 7개와 사각형 9개를 차례로 놓는 일을 반복합니다. 263번째 도형은 무엇인가요?",
            "a": "삼각형",
            "steps": [
              "한 묶음은 16개입니다.",
              "263÷16=16 나머지 7입니다.",
              "한 묶음의 7번째는 마지막 삼각형입니다."
            ]
          },
          {
            "p": "삼각형 8개와 사각형 10개를 차례로 놓는 일을 반복합니다. 314번째 도형은 무엇인가요?",
            "a": "삼각형",
            "steps": [
              "한 묶음은 18개입니다.",
              "314÷18=17 나머지 8입니다.",
              "한 묶음의 8번째는 마지막 삼각형입니다."
            ]
          },
          {
            "p": "삼각형 10개와 사각형 12개를 차례로 놓는 일을 반복합니다. 428번째 도형은 무엇인가요?",
            "a": "삼각형",
            "steps": [
              "한 묶음은 22개입니다.",
              "428÷22=19 나머지 10입니다.",
              "한 묶음의 10번째는 마지막 삼각형입니다."
            ]
          }
        ]
      }
    }
  ]
]
const extraPractice = [
  {
    "3": {
      "p": "아파트에서 한 층을 올라갈 때마다 계단 16개를 밟습니다. 1층에서 집까지 올라갔다가 다시 1층으로 내려오면서 계단을 모두 384개 밟았습니다. 집은 몇 층인가요?",
      "a": "13층",
      "steps": [
        "올라갈 때 밟은 계단은 384÷2=192(개)입니다.",
        "192÷16=12이므로 12개 층을 올라갔습니다.",
        "1층에서 출발했으므로 1+12=13(층)입니다."
      ]
    },
    "4": {
      "p": "어떤 수에 24를 곱해야 할 것을 잘못하여 24로 나누었더니 몫이 17이고 나머지가 13이었습니다. 바르게 계산한 값을 구하세요.",
      "a": "10104",
      "steps": [
        "처음 수는 24×17+13=421입니다.",
        "421×24=10104입니다."
      ]
    },
    "7": {
      "p": "<div class=\"source6-original\"><p>다음 그림은 직각을 크기가 같은 5개의 각으로 나눈 것이다. 한 변이 반직선 ㅇㄱ인 예각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 187.2 193.6\" style=\"width:100%;max-width:187px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직각을 같은 크기의 각으로 나눈 그림\"><line x1=\"17\" y1=\"173.4\" x2=\"17\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"17\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"17\" y1=\"173.4\" x2=\"63.3\" y2=\"30.7\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"66.7\" y=\"20.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"17\" y1=\"173.4\" x2=\"105.1\" y2=\"52\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"111.6\" y=\"43.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"17\" y1=\"173.4\" x2=\"138.3\" y2=\"85.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"147.2\" y=\"78.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"17\" y1=\"173.4\" x2=\"159.6\" y2=\"127\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"170.1\" y=\"123.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"17\" y1=\"173.4\" x2=\"167\" y2=\"173.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"178\" y=\"173.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><path d=\"M17 164.4 L26 164.4 L26 173.4\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><text x=\"9.2\" y=\"181.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg></div>",
      "a": "4개",
      "steps": [
        "ㅇㄱ과 짝이 되는 반직선은 ㅇㄴ, ㅇㄷ, ㅇㄹ, ㅇㅁ, ㅇㅂ입니다.",
        "각 ㄱㅇㅂ은 직각이므로 뺍니다.",
        "5−1=4(개)입니다."
      ]
    },
    "8": {
      "p": "<div class=\"source6-original\"><p>다음 그림에서 각 ㉮와 각 ㉯의 합를 구하세요.</p><svg viewBox=\"0 0 252.2 184.4\" style=\"width:100%;max-width:252px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"두 직선과 반직선 ㄱ\"><line x1=\"19.8\" y1=\"83\" x2=\"232.3\" y2=\"140\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"80.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"243\" y=\"142.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"221.3\" y1=\"56.5\" x2=\"30.8\" y2=\"166.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"230.9\" y=\"51\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"21.3\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"126.1\" y1=\"111.5\" x2=\"63\" y2=\"21.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"56.7\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><path d=\"M108.7 106.9 A18 18 0 0 0 110.5 120.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"88.4\" y=\"116.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">45°</text><path d=\"M147.3 117.2 A22 22 0 0 0 113.5 93.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"167.7\" y=\"106\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">140°</text><path d=\"M155.5 94.5 A34 34 0 0 0 106.6 83.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"136.9\" y=\"62.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉯</text><path d=\"M100.1 126.5 A30 30 0 0 0 155.1 119.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"131.6\" y=\"153.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉮</text></svg></div>",
      "a": "230°",
      "steps": [
        "각 ㉮는 45°와 합이 180°이므로 135°입니다.",
        "각 ㅁㅇㄹ은 45°와 맞꼭지각입니다.",
        "각 ㉯는 140°−45°=95°입니다.",
        "135°+95°=230°입니다."
      ]
    },
    "11": {
      "p": "<div class=\"source6-original\"><div style=\"display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px\"><p style=\"flex:1 1 300px;min-width:0;margin:0;word-break:keep-all\">오른쪽 도형을 왼쪽으로 7번 뒤집은 다음 시계 방향으로 180°만큼 돌린 모양은 오른쪽 도형을 어떤 방법으로 한 번 움직인 모양과 같은가?</p><div style=\"flex:0 1 160px;width:160px;min-width:0;max-width:100%\"><svg viewBox=\"0 0 160 158\" style=\"width:100%;max-width:160px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"주어진 도형\"><line x1=\"5\" y1=\"4\" x2=\"5\" y2=\"154\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"35\" y1=\"4\" x2=\"35\" y2=\"154\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"65\" y1=\"4\" x2=\"65\" y2=\"154\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"95\" y1=\"4\" x2=\"95\" y2=\"154\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"125\" y1=\"4\" x2=\"125\" y2=\"154\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"155\" y1=\"4\" x2=\"155\" y2=\"154\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"5\" y1=\"4\" x2=\"155\" y2=\"4\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"5\" y1=\"34\" x2=\"155\" y2=\"34\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"5\" y1=\"64\" x2=\"155\" y2=\"64\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"5\" y1=\"94\" x2=\"155\" y2=\"94\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"5\" y1=\"124\" x2=\"155\" y2=\"124\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><line x1=\"5\" y1=\"154\" x2=\"155\" y2=\"154\" style=\"stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5\"/><polygon points=\"35,4 95,4 95,34 125,34 125,64 155,64 155,94 95,94 95,154 65,154 65,94 35,94 35,64 65,64 65,34 35,34\" style=\"fill:none;stroke:#222;stroke-width:2px;stroke-linejoin:round\"/></svg></div></div></div>",
      "a": "위아래로 뒤집기",
      "steps": [
        "왼쪽으로 두 번 뒤집으면 처음 모양으로 돌아옵니다.",
        "7번 뒤집으면 좌우가 한 번 바뀐 모양입니다.",
        "180° 돌리면 좌우가 다시 바뀌고 위아래도 바뀝니다.",
        "위아래로 한 번 뒤집은 모양과 같습니다."
      ]
    },
    "12": {
      "p": "<div class=\"source6-original\"><p>그림의 대문자 중에서 좌우로 뒤집었을 때 처음 모양과 다른 것은 모두 몇 개인가요?</p><svg viewBox=\"0 0 308 100\" style=\"width:100%;max-width:308px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"대문자 목록\"><rect x=\"4\" y=\"4\" width=\"300\" height=\"92\" rx=\"8\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><text x=\"34\" y=\"30\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">A</text><text x=\"74\" y=\"30\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">B</text><text x=\"114\" y=\"30\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">C</text><text x=\"154\" y=\"30\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">D</text><text x=\"194\" y=\"30\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">E</text><text x=\"234\" y=\"30\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">F</text><text x=\"274\" y=\"30\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">G</text><text x=\"34\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">H</text><text x=\"74\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">I</text><text x=\"114\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">J</text><text x=\"154\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">K</text><text x=\"194\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">L</text><text x=\"234\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">M</text><text x=\"274\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:30px;font-family:inherit;fill:#222;font-weight:normal\">N</text></svg></div>",
      "a": "10개",
      "steps": [
        "좌우로 뒤집어도 같은 글자는 A, H, I, M입니다.",
        "전체 14개에서 4개를 빼면 14−4=10(개)입니다."
      ]
    },
    "14": {
      "p": "<div class=\"source6-original\"><p>다음은 민호가 매일 팔굽혀펴기를 한 횟수를 조사하여 나타낸 막대그래프입니다. 5일 동안 한 횟수가 모두 200번일 때 수요일에는 팔굽혀펴기를 몇 번 했나요?</p><svg viewBox=\"0 0 370 192\" style=\"width:100%;max-width:400px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"요일별 팔굽혀펴기 횟수 막대그래프(눈금 숫자는 0만 있음)\"><text x=\"184\" y=\"14\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;font-weight:700\">팔굽혀펴기 횟수</text><line x1=\"76\" y1=\"141\" x2=\"366\" y2=\"141\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"130\" x2=\"366\" y2=\"130\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"119\" x2=\"366\" y2=\"119\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"108\" x2=\"366\" y2=\"108\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"97\" x2=\"366\" y2=\"97\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"86\" x2=\"366\" y2=\"86\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"75\" x2=\"366\" y2=\"75\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"64\" x2=\"366\" y2=\"64\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"53\" x2=\"366\" y2=\"53\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"42\" x2=\"366\" y2=\"42\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"134\" y1=\"34\" x2=\"134\" y2=\"188\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"192\" y1=\"34\" x2=\"192\" y2=\"188\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"250\" y1=\"34\" x2=\"250\" y2=\"188\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"308\" y1=\"34\" x2=\"308\" y2=\"188\" style=\"stroke:#222;stroke-width:0.8px\"/><rect x=\"92.8\" y=\"97\" width=\"24.4\" height=\"55\" style=\"fill:#9a9a9a;stroke:#333;stroke-width:.8px\"/><rect x=\"150.8\" y=\"119\" width=\"24.4\" height=\"33\" style=\"fill:#9a9a9a;stroke:#333;stroke-width:.8px\"/><rect x=\"208.8\" y=\"75\" width=\"24.4\" height=\"77\" style=\"fill:#9a9a9a;stroke:#333;stroke-width:.8px\"/><rect x=\"266.8\" y=\"108\" width=\"24.4\" height=\"44\" style=\"fill:#9a9a9a;stroke:#333;stroke-width:.8px\"/><rect x=\"324.8\" y=\"86\" width=\"24.4\" height=\"66\" style=\"fill:#9a9a9a;stroke:#333;stroke-width:.8px\"/><line x1=\"2\" y1=\"152\" x2=\"366\" y2=\"152\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"76\" y1=\"34\" x2=\"76\" y2=\"188\" style=\"stroke:#222;stroke-width:1px\"/><rect x=\"2\" y=\"34\" width=\"364\" height=\"154\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><text x=\"8\" y=\"44\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222;font-weight:normal\">(번)</text><text x=\"71\" y=\"146\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">0</text><line x1=\"2\" y1=\"188\" x2=\"76\" y2=\"152\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"7\" y=\"162\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px;font-family:inherit;fill:#222;font-weight:normal\">횟수</text><text x=\"72\" y=\"179\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px;font-family:inherit;fill:#222;font-weight:normal\">요일</text><text x=\"105\" y=\"170\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">월</text><text x=\"163\" y=\"170\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">화</text><text x=\"221\" y=\"170\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">수</text><text x=\"279\" y=\"170\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">목</text><text x=\"337\" y=\"170\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">금</text></svg></div>",
      "a": "56번",
      "steps": [
        "다섯 막대의 높이를 합하면 5+3+7+4+6=25(칸)입니다.",
        "한 칸은 200÷25=8(번)입니다.",
        "수요일은 7칸이므로 7×8=56(번)입니다."
      ]
    },
    "15": {
      "p": "<div class=\"source6-original\"><p>다음은 도윤이네 학교 4학년 학생들이 좋아하는 동물을 조사하여 나타낸 막대그래프입니다. 토끼를 좋아하는 학생이 63명일 때, 도윤이네 학교 4학년 학생은 모두 몇 명인가요?</p><svg viewBox=\"0 0 312 214\" style=\"width:100%;max-width:400px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"좋아하는 동물별 학생 수 막대그래프(눈금 숫자는 0만 있음)\"><text x=\"155\" y=\"14\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;font-weight:700\">좋아하는 동물</text><line x1=\"76\" y1=\"163\" x2=\"308\" y2=\"163\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"152\" x2=\"308\" y2=\"152\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"141\" x2=\"308\" y2=\"141\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"130\" x2=\"308\" y2=\"130\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"119\" x2=\"308\" y2=\"119\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"108\" x2=\"308\" y2=\"108\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"97\" x2=\"308\" y2=\"97\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"86\" x2=\"308\" y2=\"86\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"75\" x2=\"308\" y2=\"75\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"64\" x2=\"308\" y2=\"64\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"53\" x2=\"308\" y2=\"53\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"76\" y1=\"42\" x2=\"308\" y2=\"42\" style=\"stroke:#bbb;stroke-width:0.7px\"/><line x1=\"134\" y1=\"34\" x2=\"134\" y2=\"210\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"192\" y1=\"34\" x2=\"192\" y2=\"210\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"250\" y1=\"34\" x2=\"250\" y2=\"210\" style=\"stroke:#222;stroke-width:0.8px\"/><rect x=\"92.8\" y=\"97\" width=\"24.4\" height=\"77\" style=\"fill:#9a9a9a;stroke:#333;stroke-width:.8px\"/><rect x=\"150.8\" y=\"108\" width=\"24.4\" height=\"66\" style=\"fill:#9a9a9a;stroke:#333;stroke-width:.8px\"/><rect x=\"208.8\" y=\"64\" width=\"24.4\" height=\"110\" style=\"fill:#9a9a9a;stroke:#333;stroke-width:.8px\"/><rect x=\"266.8\" y=\"75\" width=\"24.4\" height=\"99\" style=\"fill:#9a9a9a;stroke:#333;stroke-width:.8px\"/><line x1=\"2\" y1=\"174\" x2=\"308\" y2=\"174\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"76\" y1=\"34\" x2=\"76\" y2=\"210\" style=\"stroke:#222;stroke-width:1px\"/><rect x=\"2\" y=\"34\" width=\"306\" height=\"176\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><text x=\"8\" y=\"44\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222;font-weight:normal\">(명)</text><text x=\"71\" y=\"168\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">0</text><line x1=\"2\" y1=\"210\" x2=\"76\" y2=\"174\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"7\" y=\"184\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px;font-family:inherit;fill:#222;font-weight:normal\">학생 수</text><text x=\"72\" y=\"201\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px;font-family:inherit;fill:#222;font-weight:normal\">동물</text><text x=\"105\" y=\"192\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">사자</text><text x=\"163\" y=\"192\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">고양이</text><text x=\"221\" y=\"192\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">원숭이</text><text x=\"279\" y=\"192\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px;font-family:inherit;fill:#222;font-weight:normal\">토끼</text></svg></div>",
      "a": "224명",
      "steps": [
        "토끼는 9칸이므로 한 칸은 63÷9=7(명)입니다.",
        "막대 높이의 합은 7+6+10+9=32(칸)입니다.",
        "모두 32×7=224(명)입니다."
      ]
    },
    "17": {
      "p": "다음과 같이 분수를 나열합니다. 16번째 분수의 분모와 분자의 합을 구하세요.<br>4/13, 7/19, 10/25, 13/31, …",
      "a": "152",
      "steps": [
        "분자는 3씩, 분모는 6씩 커집니다.",
        "16번째 분자는 4+3×15=49입니다.",
        "16번째 분모는 13+6×15=103입니다.",
        "49+103=152입니다."
      ]
    },
    "18": {
      "p": "기호 ♥의 규칙을 찾아 13♥7의 값을 구하세요.<br>8♥3=55, 9♥5=56, 6♥4=20, 7♥2=45",
      "a": "120",
      "steps": [
        "8♥3=8×8−3×3=55입니다.",
        "9♥5도 9×9−5×5=56입니다.",
        "13♥7=13×13−7×7=169−49=120입니다."
      ]
    },
    "19": {
      "p": "아래와 같은 규칙으로 (4*9)⊙3의 값을 구하세요.<br>8*5=8, 2*7=7, 5*5=5<br>1⊙4=25, 2⊙5=49, 3⊙3=36",
      "a": "144",
      "steps": [
        "*는 두 수 중 큰 수를 고릅니다. 4*9=9입니다.",
        "⊙는 두 수를 더해 그 수를 두 번 곱합니다.",
        "9⊙3=(9+3)×(9+3)=144입니다."
      ]
    }
  },
  {
    "11": {
      "p": "<div class=\"source6-original\"><p>수 카드 <svg viewBox=\"0 0 100 54\" style=\"height:2.4em;width:auto;vertical-align:middle;display:inline-block\" role=\"img\" aria-label=\"수 카드 685\"><rect x=\"2\" y=\"2\" width=\"96\" height=\"50\" rx=\"3\" style=\"fill:#f3f3f3;stroke:#222;stroke-width:1.4px\"/><rect x=\"10\" y=\"10\" width=\"20\" height=\"4\" style=\"fill:#222\"/><rect x=\"10\" y=\"10\" width=\"4\" height=\"17\" style=\"fill:#222\"/><rect x=\"10\" y=\"25\" width=\"20\" height=\"4\" style=\"fill:#222\"/><rect x=\"10\" y=\"27\" width=\"4\" height=\"17\" style=\"fill:#222\"/><rect x=\"10\" y=\"40\" width=\"20\" height=\"4\" style=\"fill:#222\"/><rect x=\"26\" y=\"27\" width=\"4\" height=\"17\" style=\"fill:#222\"/><rect x=\"38\" y=\"10\" width=\"20\" height=\"4\" style=\"fill:#222\"/><rect x=\"54\" y=\"10\" width=\"4\" height=\"17\" style=\"fill:#222\"/><rect x=\"54\" y=\"27\" width=\"4\" height=\"17\" style=\"fill:#222\"/><rect x=\"38\" y=\"40\" width=\"20\" height=\"4\" style=\"fill:#222\"/><rect x=\"38\" y=\"27\" width=\"4\" height=\"17\" style=\"fill:#222\"/><rect x=\"38\" y=\"10\" width=\"4\" height=\"17\" style=\"fill:#222\"/><rect x=\"38\" y=\"25\" width=\"20\" height=\"4\" style=\"fill:#222\"/><rect x=\"66\" y=\"10\" width=\"20\" height=\"4\" style=\"fill:#222\"/><rect x=\"66\" y=\"10\" width=\"4\" height=\"17\" style=\"fill:#222\"/><rect x=\"66\" y=\"25\" width=\"20\" height=\"4\" style=\"fill:#222\"/><rect x=\"82\" y=\"27\" width=\"4\" height=\"17\" style=\"fill:#222\"/><rect x=\"66\" y=\"40\" width=\"20\" height=\"4\" style=\"fill:#222\"/></svg>에서 어떤 수를 빼야 할 것을 잘못하여, 수 카드를 시계 방향으로 180°만큼 돌렸을 때 만들어진 수에서 어떤 수를 뺐더니 240이 되었습니다. 바르게 계산하면 얼마인지 구하세요.</p></div>",
      "a": "336",
      "steps": [
        "수 카드 685를 180° 돌리면 589가 됩니다.",
        "뺀 수는 589−240=349입니다.",
        "바르게 계산하면 685−349=336입니다."
      ]
    },
    "19": {
      "p": "다음과 같이 규칙적으로 나열한 자연수가 있습니다. 처음 수부터 32번째 수까지의 합을 구하세요.<br>7, 12, 17, 22, …",
      "a": "2704",
      "steps": [
        "5씩 커지므로 32번째 수는 7+5×31=162입니다.",
        "처음과 끝을 짝지으면 7+162=169입니다.",
        "같은 합이 16쌍이므로 169×16=2704입니다."
      ]
    }
  }
]
