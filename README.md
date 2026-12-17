# bluescreen.page — GitHub Pages 원본 (12-17 실장)

이 폴더 통째가 사이트 뿌리다. 노트북 클로드가 GitHub Pages 저장소에 옮겨 넣고 배포한다(push 는 대표님).

| 경로 | 무엇 |
|---|---|
| index.html | 첫 화면: 계정 한 줄 · 자료 모음(키워드 카드) · 지키는 것 3개 |
| 자료/한도/index.html | 키워드 「한도」 자료 7가지 — 근거 제작/E000_틀ABC/소재.md · 제작/E000_C틀/소재.md (12-17 검증) |
| 404.html | 없는 키워드로 들어왔을 때 |
| assets/style.css · fonts/(Pretendard, OFL) · img/(도트 블루, 우리가 그림) | |

## 자료 하나 더하기
1. `자료/<키워드>/index.html` — 한도 페이지를 복사해 내용만 바꾼다. 검증 칸이 「됨」인 것만, 기준 날짜·출처 링크 필수.
2. index.html 자료 모음에 카드 한 장(`<a class="card" href="/자료/<키워드>/">`).

## 옮길 때 주의
- 저장소에 있는 `CNAME`(bluescreen.page) 은 지우지 않는다.
- 주소가 한글이라 `/자료/한도/` 는 브라우저에서 `/%EC%9E%90%EB%A3%8C/...` 로 보일 수 있다. 정상.
- Clawd 그림은 쓰지 않았다(CC BY 출처 줄 필요 없음).
