# 포트폴리오의 실무 사례 작성과 검증

## 분야별 첫 화면

`lib/site-data.ts`의 `focusSelections`에서 분야별 담당 범위, 소개 문장, 대표 프로젝트 순서를 정의합니다. 기존 이력서의 `?focus=platform`, `?focus=commerce`, `?focus=publishing` 주소를 유지합니다. 실무 성과는 대표 프로젝트의 `impact`에 작성해 순서와 상세 링크를 일치시킵니다. 퍼블리싱 분야의 인증 실적은 실제 심사에 대응한 이전 직장 사례로 연결합니다.

## 상세 페이지

- `scope`에는 직접 맡은 일, `teamSize`에는 협업 구성을 기록합니다.
- `caseStudy`의 `problem`, `decision`, `action`, `effect`에 사용자나 운영자가 겪은 문제, 선택 기준, 구현 내용, 확인된 변화를 순서대로 기록합니다. 판단에는 선택의 이유가 드러나도록 합니다.
- 실무와 개인 프로젝트 모두 `CaseOverview`에서 네 항목을 표시합니다. 세부 기술 선택과 적용 범위를 따로 펼치도록 해 첫 화면에서 같은 설명이 반복되는 일을 줄입니다.
- 수치에는 측정 범위를 함께 적습니다. 개인 프로젝트의 재현 실험은 실서비스 운영 성과와 구분합니다. 퍼블리싱 시트에 근거가 없는 성과나 결정 과정은 추정하지 않습니다.

## 변경 후 점검

`npm run dev`로 실행하고 각 분야 주소에서 대표 프로젝트, 상세 진입, 키보드로 세부 설명 펼치기, 목록 복귀를 확인합니다. 환경 변수 추가는 없습니다.

```powershell
npm run typecheck
npm run lint
npm run test:content
npm run build
node scripts/verify-links.cjs
```

GitHub Pages 경로도 점검할 때는 별도 PowerShell 세션에서 `$env:GITHUB_PAGES='1'`을 설정한 뒤 빌드와 링크 검사를 반복합니다. 빌드에는 퍼블리싱 목록을 제공하는 공개 시트 연결이 필요합니다.
