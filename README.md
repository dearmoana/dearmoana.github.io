# Moana Portfolio

기존 디자인을 유지하는 정적 HTML/CSS/JavaScript 포트폴리오입니다. PHP 실행 환경이나 Gulp/PostHTML 빌드가 필요하지 않습니다.

## VS Code에서 수정하기

1. ZIP을 풀고 VS Code에서 moana 폴더를 엽니다.
2. 페이지 본문은 루트 HTML, 제목·메타 태그·스타일 및 스크립트 로딩 목록은 `inc/head.js`, 헤더·메뉴는 `inc/header.js`, 푸터는 `inc/footer.js`에서 수정합니다. `head.js`는 메인 페이지와 서브페이지의 로딩 차이도 관리합니다.
3. `index.html`을 더블클릭해 확인합니다. VS Code Live Server로도 열 수 있습니다.
4. Codex에 요청할 때 AGENTS.md의 규칙이 적용되는지 확인하고 변경 사항을 검토합니다.

루트 HTML은 로컬 파일을 열 때 한글 인코딩을 유지하도록 UTF-8 BOM으로 저장합니다. `head.js`는 페이지를 읽는 도중 실행되므로 해당 스크립트에 `async`나 `defer`를 붙이지 않습니다. 자바스크립트를 실행하지 않는 공유 서비스는 Open Graph 태그를 읽지 못할 수 있습니다.

## 포트폴리오 이미지 추가

- data/uiuxdesign.js, maintenance.js, edit.js, etc.js, outfit.js 중 해당 파일을 엽니다.
- 기존 항목을 복사해 image(상세), cover(썸네일), caption(목록 설명), detailCaption(상세 설명)을 수정합니다.
- Outfit은 cover와 alt만 사용합니다.
- 배열 순서가 화면 순서입니다. HTML을 수정할 필요가 없습니다.
- 파일을 해당 img/ 폴더에 넣고 데이터의 상대 경로를 맞춥니다.
- 설명의 span 태그는 기존 디자인의 강조 형식을 유지하기 위한 것입니다. 신뢰하는 본인 콘텐츠만 입력합니다.
- 처음 8개 외 이미지는 네이티브 lazy loading을 사용합니다. 상세 이미지는 기존 LightGallery의 data-src를 유지합니다.

## Skill 데모

pub/ 폴더의 PHP 페이지를 104개의 독립 HTML 페이지로 변환했습니다. PHP include, 메뉴 활성화, 모바일 내비게이션, 일부 URL case 파라미터를 정적 HTML/CSS/JS로 대체했습니다.
기존 데모별 CSS/SCSS/JS는 최대한 유지했습니다. 공통 부분을 변경해야 한다면 해당 데모 내 HTML을 함께 수정합니다.

## GitHub Pages

GitHub 저장소에 moana 폴더 내부를 루트로 올립니다. ZIP 자체를 저장소에 넣지 않습니다.
Settings > Pages 에서 배포 브랜치와 /(root)를 설정합니다. .nojekyll은 정적 파일을 그대로 제공하기 위한 파일입니다.
무료 GitHub Pages는 공개 저장소가 필요하므로 공개 가능한 작업물과 개인정보만 포함되어 있는지 먼저 확인하세요.
저장소 및 배포는 아직 설정하지 않았습니다. VS Code에서 Git을 통해 업로드합니다.

## 검증 및 알려진 사항

- PHP 파일 0개, HTML 파일 115개, MP4는 whale.mp4만 남음.
- 169개 이미지 목록의 데이터와 실제 파일 경로, 공통 스크립트의 DOM 생성 로직 검사 완료.
- 썸네일 133개 무손실 WebP 변환. 상세 이미지 유지.
- 실제 브라우저 실행 파일 부족으로 PC/모바일의 화면 및 인터랙션 검증은 미완료.
- 기존 원본에 없던 favicon, pub/style1/plugins/materialize.js, pub/style2/pds/ci.zip 및 ci.png, 예시 홈페이지주소 등이 여전히 누락돼 있습니다. 새로 만든 자료는 아닙니다.
- 원본에 없는 style4 회원가입 페이지 링크는 비활성화했습니다.
- 사용되지 않는 Bootstrap 이메일 전송 PHP는 제거했고 해당 폼 스크립트는 전송 불가 안내로 변경했습니다. 로그인·예약·문의 등 데모의 서버 기능은 제공하지 않습니다.
- 삭제한 laptop/workspace 영상 링크는 원본 대체 JPG로 바꿨습니다.
- 외부 CDN 의존성, 폰트, 기타 미디어 및 중복 리소스는 기존 디자인에 대한 영향이 없어야 하므로 이번에 일괄 삭제하지 않았습니다.
