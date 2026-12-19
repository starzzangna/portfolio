# 프론트엔드 개발 포트폴리오

React, Next.js, TypeScript로 제작한 개인 포트폴리오입니다. 여행 서비스와 운영 도구를 개발하면서 해결한 문제, 기술을 선택한 이유, 검증 결과를 프로젝트별로 정리했습니다.

[포트폴리오 보기](https://portfolio-haseon.vercel.app/) · [GitHub Pages에서 보기](https://starzzangna.github.io/portfolio/)

## 분야별 포트폴리오

| 분야 | 이력서 연결 주소 | 대표 실무 프로젝트 | 먼저 소개하는 개인 프로젝트 |
| --- | --- | --- | --- |
| 플랫폼·자동화 | [A형](https://portfolio-haseon.vercel.app/?focus=platform) | 프로모션 배포 관리자, AI Builder, TideBuilder | ClassFlow |
| 여행·커머스 | [B형](https://portfolio-haseon.vercel.app/?focus=commerce) | 프리비아 호텔 객실 비교, 맞춤여행 견적, USJ 상담 | StayFlow |
| 퍼블리싱·UI | [C형](https://portfolio-haseon.vercel.app/?focus=publishing) | 공통 UI 디자인 시스템, 투어비스 공통 메뉴, TideBuilder | Campaign Lab |

C형은 웹 접근성 인증을 받은 두 사이트와 배포 관리자의 키보드 탐색 개선을 구분해 소개합니다. 첫 화면에서 인증 성과를 선택하면 해당 사례로 이동합니다. 상품 카드와 공통 메뉴 그림은 구현 내용을 설명하기 위한 예시와 구조도입니다. C형 이력서의 개별 프로젝트 링크에도 `?focus=publishing`을 붙여 상세 페이지에서 C형 홈으로 돌아올 수 있습니다.

홈 상단의 설계 과정 링크는 각 분야의 첫 번째 실무 프로젝트로 연결됩니다. 홈과 FE 목록은 실무 사례를 먼저 보여 주며, 개인 프로젝트에는 데모와 함께 기술 글이나 검증 기록을 제공합니다. 상단에서 분야를 전환할 수 있습니다. 주소의 `focus` 값은 홈, 프로젝트 목록, 상세 화면 사이를 이동할 때 유지됩니다. 별도 설정이 없거나 값이 잘못되었거나 중복되면 종합 화면을 표시합니다. 외부 데모와 GitHub 주소는 그대로 사용합니다.

GitHub Pages 정적 배포와 기존 상세 주소를 함께 지원하기 위해 브라우저에서 URL을 읽습니다. 초기 HTML은 종합 화면이며 자바스크립트 실행 후 선택한 분야를 반영합니다. 이전 방문의 선택이 다른 이력서에 영향을 주지 않도록 쿠키나 로컬 저장소에는 저장하지 않습니다. 로컬에서는 `/?focus=platform`, `/?focus=commerce`, `/?focus=publishing`을 각각 열고 대표 카드, 상세 페이지의 홈 링크, 새로고침과 뒤로 가기를 확인합니다.

## Campaign Lab · 반응형 캠페인 편집기

C형에서는 실무 사례에 이어 Campaign Lab, Forma UI, Canvas Studio 순으로 소개합니다. 배너와 상품, 신청 폼을 Vue 3로 구현하고 두 브랜드의 타이포그래피와 사진 배치를 비교할 수 있게 구성했습니다.

Morrow에서 모바일용 WebP를 적용해 사진 4장의 응답 본문 합계를 570,870바이트에서 79,300바이트로 86.1% 줄였습니다. LCP 중앙값은 2,348ms에서 1,380ms로 41.2% 단축했습니다. 로컬 Chrome 390px, DPR 1, 4Mbps에서 조건별 5회 측정했습니다.

[브랜드 비교와 측정 조건](https://portfolio-haseon.vercel.app/projects/campaign-lab?focus=publishing) · [데모 실행](https://starzzangna.github.io/campaign-lab/) · [GitHub 저장소](https://github.com/starzzangna/campaign-lab)

## ClassFlow · 실시간 강의실

[재접속과 판서 전송량 측정](https://portfolio-haseon.vercel.app/projects/classflow?focus=platform) · [데모 실행](https://classflow.starzzangna.chatgpt.site/) · [GitHub 저장소](https://github.com/starzzangna/classflow)

WebRTC로 화상·음성과 화면을 공유하고, 재접속할 때 같은 탭의 복귀 키로 출석 기록을 이어갑니다. 로컬 Node.js 서버에서 조절점을 30회 이동했을 때 변경 메시지의 JSON 합계는 2,940바이트로, 매번 전체 상태를 보내는 기준값 16,380바이트보다 82.1% 작았습니다. 공개 데모는 버전이 바뀌면 수업 상태를 다시 받습니다.

## Canvas Studio · 배너 편집기

드래그 중 화면 갱신과 편집 이력을 분리했습니다. Chrome에서 이동 이벤트 60건을 발생시키는 드래그를 5회 반복했고, 매번 저장 1회와 실행 취소 1단계를 확인했습니다. 두 탭의 저장 버전이 다르면 덮어쓰기를 차단하고 작업 파일로 백업할 수 있습니다.

C형에서는 Forma UI 다음에 실제 편집기를 소개합니다. 공통 컴포넌트 9종을 적용하고 키보드로 레이어를 조작하는 과정을 확인했습니다. 데스크톱·모바일 편집기와 모바일 내보내기 화면에서 axe 자동 검사 위반은 0건이었습니다.

[데모 실행](https://starzzangna.github.io/canvas-studio/) · [GitHub 저장소](https://github.com/starzzangna/canvas-studio) · [검증 기록](https://github.com/starzzangna/canvas-studio/blob/ebab08a80fef393e9e42f7de4162898a843d18e3/docs/verification.md)

## Forma UI · React 디자인 시스템

숙소 예약과 시안 편집 예시에 공통으로 쓰는 React 컴포넌트 12종을 만들었습니다. 브랜드별 디자인 토큰을 분리하고 오류 발생 시 입력값을 유지하면서 키보드로 다시 시도할 수 있도록 구현했습니다. Playwright 테스트 33건에는 Storybook 스토리 20개가 포함됩니다. [접근성 검증 기록](https://github.com/starzzangna/forma-ui/blob/main/docs/accessibility.md)에서 자동 검사 범위와 남은 수동 검사 항목을 확인할 수 있습니다.

[설계와 키보드 동작](https://portfolio-haseon.vercel.app/projects/forma-ui?focus=publishing) · [데모 실행](https://starzzangna.github.io/forma-ui/) · [Storybook](https://starzzangna.github.io/forma-ui/storybook/index.html) · [GitHub 저장소](https://github.com/starzzangna/forma-ui)

## GitTrend Studio · GitHub 주간 트렌드 비교

GitHub 인기 프로젝트의 도입 조건을 비교하고, 두 주의 데이터 버전과 필터·후보를 URL로 공유하는 개인 프로젝트입니다. 주간 합계는 색인에서 읽고 비교할 두 주의 상세 자료만 불러옵니다. 6주치 전체를 읽을 때보다 첫 화면에 필요한 압축 전 JSON 용량이 212,079바이트에서 49,036바이트로 76.9% 줄었습니다.

[데모 실행](https://starzzangna.github.io/gittrend-studio/) · [두 도구 비교](https://starzzangna.github.io/gittrend-studio/?week=2026-12-14&v=691b0aceb439ce17&base=84223509e52c7145&pick=mksglu%2Fcontext-mode%2CRinDig%2Ficm-architect&compare=1) · [GitHub 저장소](https://github.com/starzzangna/gittrend-studio) · [측정 근거](https://github.com/starzzangna/gittrend-studio/blob/d7efb868569768fb0532a77d6808486f2b065de9/docs/verification.md)

## Relay · 실시간 배포 모니터링

배포 로그가 끊겼을 때 작업 실패와 통신 지연을 구분하는 개인 프로젝트입니다. 합성 데이터를 사용하며, 데모에서 **연결 중단**과 **연결 복구**를 차례로 선택하면 실시간 연결이 끊긴 동안 새 로그를 어떻게 가져오는지 확인하실 수 있습니다.

[복구 설계와 성능 측정](https://portfolio-haseon.vercel.app/projects/relay) · [데모 실행](https://relay-deploy-monitor.starzzangna.chatgpt.site/) · [GitHub 저장소](https://github.com/starzzangna/relay-deploy-monitor)

## 로컬 실행

```bash
npm ci
npm run dev -- --port 3210
```

개발 서버를 실행한 후 [로컬 포트폴리오](http://localhost:3210/)를 열어 주세요. 아래 명령으로 검증할 때는 같은 포트를 사용하는 개발 서버를 먼저 종료해 주세요.

## 검증과 프로덕션 빌드

```bash
npm audit --omit=dev
npm audit
npm run typecheck
npm run lint
npm run test:content
npm run build
node scripts/verify-links.cjs
npm run start -- --port 3210
```

- 종합 화면은 운영 도구와 고객 서비스 개발 경험을 함께 보여 주기 위해 프로모션 배포 관리자·AI Builder·프리비아 호텔 객실 비교를 먼저 소개합니다. 아래 프론트엔드 탭에는 USJ AI 챗봇·TideBuilder·공통 UI 디자인 시스템을 배치합니다. 두 영역은 `featuredFeProjectSlugs`의 지정 순서를 따릅니다. 퍼블리싱 탭과 전체 목록은 시작일이 최근인 순으로 정렬하고 시작일이 같으면 종료일을 비교합니다.
- 경력별 주요 업무는 시작일이 최근인 순서로 표시합니다. 시작일이 같으면 종료일을 비교합니다.
- 경력과 `/lab/resume`, `docs/resume-v2.md`는 해결 과제·담당 업무·품질 개선·성과 구성을 공유합니다. 문서 갱신은 `npm run resume:export`로 실행합니다.
- Engineering Lab 메뉴·홈 버튼은 제거했습니다. `/lab/resume` 내부 이력서 편집 도구는 유지합니다.
- 이력서 편집 도구는 일반 로컬 실행에서 제공하며 기존 설정대로 GitHub Pages 정적 배포에서는 숨깁니다.
- v1의 브라우저 저장 초안을 덮어쓰지 않도록 v2 저장 키를 사용합니다.

## 의존성 점검

저장소 루트에서 운영 의존성과 개발 도구를 포함한 전체 의존성을 각각 검사합니다. Vercel은 Next.js 서버와 이미지 최적화를 사용하고, GitHub Pages는 빌드한 정적 파일을 제공합니다. 업데이트 후 두 환경에서 빌드와 링크 검사를 실행하고 대표 이미지, 상세 갤러리, 퍼블리싱 탭, 모바일 메뉴를 확인합니다.

복원용 `beforeProject/v1`은 자체 잠금 파일을 사용하며 현재 앱의 설치와 배포에서 제외됩니다. 루트에서 `npm audit --prefix ./beforeProject/v1 --package-lock-only`로 별도 검사합니다. 실행할 때는 [v1 검증 방법](beforeProject/README.md)에 따라 별도 폴더를 사용합니다.

## GitHub Pages

GitHub Pages에서는 `/portfolio`를 기본 경로로 사용합니다. PowerShell에서 다음과 같이 설정하면 배포 환경과 같은 경로로 빌드하고 링크를 확인할 수 있습니다.

```powershell
$env:GITHUB_PAGES='1'
$env:NEXT_PUBLIC_BASE_PATH='/portfolio'
$env:NEXT_PUBLIC_SITE_URL='https://starzzangna.github.io/portfolio'
npm run build
node scripts/verify-links.cjs
```

일반 배포에서는 루트 경로를 사용합니다. 내부 링크와 이미지에만 빌드 설정의 접두 경로를 적용합니다. `node scripts/verify-links.cjs`는 홈, 프로젝트 목록, FE 상세와 개인 프로젝트 일곱 건의 내부 링크와 섹션 이동을 검사합니다. 외부 링크 주소와 이미지 경로도 함께 확인합니다.

정적 산출물은 `out/`에 생성합니다. `.github/workflows/deploy-github-pages.yml`은 main/master push 시 빌드 후 GitHub Pages에 배포합니다. 실제 배포 결과는 GitHub Actions 실행 내역에서 확인합니다.

## 원본 백업과 복원

이전 HTML·jQuery 소스는 `beforeProject/v0/`에, v2 전환 직전의 Next.js 소스와 보안 패치를 적용한 의존성은 `beforeProject/v1/`에 보관합니다. 커밋 전 변경 사항을 포함한 백업과 복원 절차는 [복원 안내](docs/rollback.md)에서 확인하실 수 있습니다. 운영 배포 브랜치는 `master`입니다.
