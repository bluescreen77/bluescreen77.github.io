# bluescreen.page

순수 HTML 사이트. 빌드 도구 없이 `main` 이 그대로 GitHub Pages 에 올라간다.

| 경로 | 무엇 |
|---|---|
| index.html | 첫 화면, 자료 모음 |
| 자료/<키워드>/index.html | 키워드별 자료 한 장 |
| 404.html | 없는 주소로 들어왔을 때 |
| assets/ | style.css, 글꼴(Pretendard, SIL OFL 1.1), 그림 |
| privacy/ | 개인정보처리방침 |

## 자료 하나 더하기
1. `자료/한도/` 를 복사해 `자료/<키워드>/index.html` 을 만든다. 직접 확인한 내용만, 기준 날짜와 출처 링크를 넣는다.
2. index.html 자료 모음에 카드를 한 장 더한다.

`CNAME`, `privacy/`, `k/` 는 지우지 않는다. `nav.css`, `edit/img/`, `img/og/` 는 이 페이지들이 쓴다.
