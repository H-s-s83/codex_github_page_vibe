# DEVFOLIO

채용 지원용 개발자 포트폴리오입니다. HTML, CSS, JavaScript로 구성해 빌드나 패키지 설치 없이 GitHub Pages에 게시할 수 있습니다.

## 미리보기

`index.html`을 브라우저로 열거나, Node.js 18 이상에서 아래 명령을 실행하세요. 의존성 설치는 필요하지 않습니다.

```sh
npm run dev
```

주소: http://127.0.0.1:4173

PowerShell 실행 정책으로 `npm`이 차단되면 `npm.cmd run dev` 또는 `node scripts/serve.mjs`를 사용하세요.

## 내 정보로 바꾸기

`portfolio.js`의 `window.PORTFOLIO`를 수정하세요.

| 항목 | 수정 내용 |
| --- | --- |
| `profile.name` | 이름, 페이지 제목 및 푸터 |
| `profile.role` | 개발 분야 |
| `profile.description` | 첫 화면 소개, `\n`으로 줄바꿈 |
| `profile.about` | 개발자로서의 소개 |
| `profile.email` | 실제 이메일 주소, 입력하면 메일 및 주소 복사 버튼 표시 |
| `profile.github`, `profile.blog` | `https://`로 시작하는 실제 주소 |
| `profile.resume` | 이력서 주소 또는 `./assets/resume.pdf` 같은 상대 경로 |
| `projects` | 실제 프로젝트, 역할, 해결 과정, 결과와 링크 |
| `skills` | 실제 사용 경험이 있는 기술 |

프로젝트는 **모두 구성 예시**입니다. 실제 서비스가 구현되어 있거나 연결되어 있는 것은 아닙니다. 상세 내용의 `role`, `problem`, `solution`, `learning`을 본인 경험으로 바꾸고, `github`와 `live`에 실제 주소를 입력하세요. 교체가 끝나면 해당 프로젝트의 `isSample`을 `false`로 설정하세요. 모든 프로젝트가 실제 콘텐츠이면 샘플 안내가 자동으로 사라집니다. 기술 스택을 바꾼 후 `index.html`의 기술 스택 샘플 안내 문구도 제거하세요.

외부 링크가 비어 있으면 해당 링크는 표시되지 않습니다. 이메일과 GitHub가 모두 비어 있으면 연락 영역의 버튼은 프로젝트 목록으로 이동합니다. 배포 전 연락처를 꼭 등록하세요.

`index.html`에서 첫 화면 제목, 문서 설명(`meta description`), 개발 태도 문구를 수정할 수 있습니다. 대표 이미지도 추가하려면 프로젝트 카드 생성 부분(`script.js`)과 스타일(`styles.css`)을 바꾸세요. 기본 미리보기는 외부 이미지 없이 CSS로 그린 장식입니다.

## GitHub Pages 배포

사이트: [DEVFOLIO 포트폴리오](https://h-s-s83.github.io/codex_github_page_vibe/)

1. 저장소의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정합니다. 현재 저장소에는 이 설정이 적용되어 있습니다.
2. 파일을 수정하고 `main` 브랜치에 push하면 `.github/workflows/pages.yml`이 정적 파일을 자동으로 배포합니다. 패키지 설치나 빌드는 필요하지 않습니다.
3. **Actions → Deploy portfolio to GitHub Pages**에서 실행 결과와 사이트 주소를 확인합니다.
4. 변경 없이 다시 배포하려면 같은 워크플로의 **Run workflow**를 실행합니다.

HTML, CSS, JavaScript, 아이콘과 `assets/` 폴더만 게시합니다. 이력서 PDF나 프로젝트 이미지는 `assets/`에 넣으세요.

프로젝트 저장소의 일반적인 주소는 `https://사용자명.github.io/저장소명/`입니다. `사용자명.github.io`라는 저장소를 사용하면 `https://사용자명.github.io/`에서 열립니다. 모든 사이트 리소스는 상대 경로로 연결되어 두 방식 모두 사용할 수 있습니다. `.nojekyll` 파일도 포함되어 있습니다.

설정 근거: [GitHub 공식 Pages 워크플로 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## 구성

```text
index.html          페이지 구조와 메타 정보
styles.css          데스크톱·태블릿·모바일 스타일
portfolio.js        개인 정보와 프로젝트 데이터
script.js           프로젝트 필터, 상세 모달, 메뉴, 연락처
favicon.svg         사이트 아이콘
.nojekyll           GitHub Pages 정적 파일 설정
scripts/serve.mjs   설치 없이 쓰는 로컬 미리보기 서버
.github/workflows/pages.yml  push 및 수동 재배포 워크플로
```

키보드 포커스, 본문 바로가기, 기본 dialog의 포커스 관리와 Escape 닫기, 모션 감소 설정을 반영했습니다. Google Fonts 연결이 없어도 시스템 글꼴로 표시됩니다. 서버, 데이터베이스, 비밀키는 필요하지 않습니다.
