# bluescreen.page

순수 HTML 사이트. 빌드 도구 없이 `main` 이 그대로 GitHub Pages 에 올라간다.

| 경로 | 무엇 |
|---|---|
| index.html | 첫 화면, 자료 모음 |
| 자료/목록.json | 첫 화면 카드와 검색이 읽는 자료 목록 |
| 자료/<키워드>/index.html | 키워드별 자료 한 장 |
| 404.html | 없는 주소로 들어왔을 때 |
| assets/ | style.css, library.js(카드·검색), 글꼴(Pretendard, SIL OFL 1.1), 그림 |
| privacy/ | 개인정보처리방침 |

## 자료 하나 더하기
1. `자료/한도/` 를 복사해 `자료/<키워드>/index.html` 을 만든다. 직접 확인한 내용만, 기준 날짜와 출처 링크를 넣는다.
2. `자료/목록.json` 맨 위에 한 칸 더한다. 적힌 순서대로 보인다.
   - `키워드` 는 폴더 이름과 같게, `확인` 은 내용을 확인한 날짜(YYYY-MM-DD).
   - `분류`: 처음 설정 · 막혔을 때 · 업무에 쓰기 · 새 기능
   - `대표`(wave · panic · check)와 `블루`(idle · point · mail · wow)는 썸네일 그림. 릴스 표지가 있으면 둘 대신 `"표지": "/assets/img/…"`.
3. DM 에 넣을 짧은 주소: `connector/index.html` 을 복사해 `<영어 이름>/index.html` 을 만들고 안의 주소를 바꾼다(한글 주소는 DM 에서 링크가 끊길 수 있음).

- 「예시 문장이에요, 직접 돌려 본 결과는 아니에요」 같은 안내 상자는 넣지 않는다(대표님 12-24).

`CNAME`, `privacy/`, `k/` 는 지우지 않는다. `nav.css`, `edit/img/`, `img/og/` 는 이 페이지들이 쓴다.
