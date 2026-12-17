# portfolio

React·Next.js·TypeScript 기반 개인 포트폴리오입니다. 검토한 v2 내용을 기존 portfolio 저장소에 반영했습니다. 이전 HTML·jQuery 소스는 `beforeProject/v0/`, v2 전환 직전 Next.js 소스와 보안 패치를 적용한 의존성은 `beforeProject/v1/`에 보관합니다.

## 실행과 검증

```bash
npm ci
npm audit --omit=dev
npm audit
npm run dev -- --port 3210
npm run typecheck
npm run lint
npm run test:content
npm run build
node scripts/verify-links.cjs
npm run start -- --port 3210
```

- FE 상세 16건 중 홈에 배포 관리자·AI Builder·TideBuilder 3건과 공통 UI·서비스 개발 3건을 소개합니다. 서비스 개발 사례는 제휴 CMS, 공통 내비게이션, 디자인 시스템을 선정해 각 카드에 성과와 문제 해결 과정을 표시합니다. 선정한 사례와 퍼블리싱 탭, 전체 목록은 시작일이 최근인 순으로 정렬하고 시작일이 같으면 종료일을 비교합니다.
- 경력 주요 업무는 시작일·종료일 순으로 최신순 정렬합니다.
- 경력과 `/lab/resume`, `docs/resume-v2.md`는 해결 과제·담당 업무·품질 개선·성과 구성을 공유합니다. 문서 갱신은 `npm run resume:export`로 실행합니다.
- Engineering Lab 메뉴·홈 버튼은 제거했습니다. `/lab/resume` 내부 이력서 편집 도구는 유지합니다.
- 이력서 편집 도구는 일반 로컬 실행에서 제공하며 기존 설정대로 GitHub Pages 정적 배포에서는 숨깁니다.
- v1의 브라우저 저장 초안을 덮어쓰지 않도록 v2 저장 키를 사용합니다.

## 의존성 점검

저장소 루트에서 운영 의존성과 개발 도구를 포함한 전체 의존성을 각각 검사합니다. Vercel은 Next.js 서버와 이미지 최적화를 사용하고, GitHub Pages는 빌드한 정적 파일을 제공합니다. 업데이트 후 두 환경에서 빌드와 링크 검사를 실행하고 대표 이미지, 상세 갤러리, 퍼블리싱 탭, 모바일 메뉴를 확인합니다.

복원용 `beforeProject/v1`은 자체 잠금 파일을 사용하며 현재 앱의 설치와 배포에서 제외됩니다. 루트에서 `npm audit --prefix ./beforeProject/v1 --package-lock-only`로 별도 검사합니다. 실행할 때는 [v1 검증 방법](beforeProject/README.md)에 따라 별도 폴더를 사용합니다.

## GitHub Pages

기존 저장소 주소 `https://starzzangna.github.io/portfolio/`와 `/portfolio` 기본 경로를 유지합니다. 환경 변수를 새로 추가하지 않았습니다.

```powershell
$env:GITHUB_PAGES='1'
$env:NEXT_PUBLIC_BASE_PATH='/portfolio'
$env:NEXT_PUBLIC_SITE_URL='https://starzzangna.github.io/portfolio'
npm run build
node scripts/verify-links.cjs
```

일반 배포는 루트 경로를 사용합니다. 초기 HTML이 잘못된 `/index/projects` 주소를 만들지 않도록 현재 URL에서 경로를 추측하지 않고, 빌드 설정에 지정한 접두 경로만 내부 링크와 이미지에 붙입니다. 빌드와 같은 환경에서 `node scripts/verify-links.cjs`로 홈·목록·FE 상세의 초기 링크 및 섹션 이동을 확인합니다.

정적 산출물은 `out/`에 생성합니다. `.github/workflows/deploy-github-pages.yml`은 main/master push 시 빌드 후 GitHub Pages에 배포합니다. 실제 배포 결과는 GitHub Actions 실행 내역에서 확인합니다.

## 원본 백업과 복원

원본의 미커밋 변경까지 포함한 백업과 복원 절차는 [복원 안내](docs/rollback.md)에 기록했습니다. 운영 배포 브랜치는 `master`입니다.
