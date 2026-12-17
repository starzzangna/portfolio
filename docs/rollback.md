# 원본 복원 안내

## 보존 지점

2026년 10월 23일의 미커밋 변경까지 포함한 원본은 커밋 `5ba289c114ed8fe9a1605cec7d0e8c646f3ddebd`에 있습니다. 이 커밋은 `master` 이력에 포함되어 있습니다.

- 전환 전 master 커밋은 `800c89f696442941eb16c4070991fcdb06d1e1f5`입니다.
- 로컬 백업 브랜치는 `codex/backup-portfolio-before-v2-20261023`입니다.
- v2 작업 브랜치는 `codex/portfolio-v2`이고 현재 배포 브랜치는 `master`입니다.
- 현재 저장소의 `beforeProject/v0/`는 기존 HTML 소스입니다. `beforeProject/v1/`은 원본의 앱 소스를 유지하고 두 의존성 파일만 보안 업데이트한 실행용 사본입니다.

## 이전 화면을 실행할 때

[이전 버전 실행 절차](../beforeProject/README.md)에 따라 `beforeProject/v1/`을 별도 폴더에 복사합니다. 현재 앱과 다른 포트를 사용합니다. 원본 확인만 필요한 경우에는 아래 절차로 설치 없이 파일을 꺼냅니다.

## 당시 원본을 대조할 때

전체 이력이 있는 저장소 루트에서 다음 명령으로 새 ZIP 파일을 만듭니다. 기존 파일과 겹치지 않는 출력 경로를 선택합니다.

```bash
git archive --format=zip --output=../portfolio-original-copy.zip 5ba289c114ed8fe9a1605cec7d0e8c646f3ddebd
```

압축을 풀면 원본 앱이 루트에 있고 HTML 버전은 `beforeProject/`에 있습니다. 원본에는 취약한 의존성 버전이 포함되므로 대조용으로만 사용합니다. 현재 브랜치와 배포 파일은 바뀌지 않습니다.

## 로컬 저장소를 잃었을 때

원본 커밋에서 별도로 생성한 아래 두 파일은 로컬 보관용입니다. GitHub에 업로드하지 않습니다.

- `D:/project/portfolio-backups/portfolio-original-5ba289c.zip`은 당시 추적 파일을 담습니다.
- `D:/project/portfolio-backups/portfolio-original-5ba289c.bundle`은 해당 커밋까지의 Git 이력을 담습니다.

이전 문서에 기록된 `portfolio-before-v2-20261023.zip`과 `portfolio-before-v2-20261023.bundle`의 존재 여부와 관계없이 새 파일을 사용할 수 있습니다. Git 이력이 필요할 때는 bundle을 다른 빈 경로에 복제한 뒤 HEAD가 위 원본 커밋과 같은지 확인합니다.

```bash
git clone -b codex/backup-portfolio-before-v2-20261023 D:/project/portfolio-backups/portfolio-original-5ba289c.bundle D:/project/portfolio-restored
git -C D:/project/portfolio-restored rev-parse HEAD
```

복원은 로컬에서만 수행됩니다. 과거 버전의 화면을 운영에 다시 반영할 때는 보안 업데이트와 후속 변경을 보존한 새 커밋으로 검증합니다.
