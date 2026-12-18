import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { canvasStudio as studio } from '@/lib/canvas-studio';

export function CanvasProject({ publishing = false }: { publishing?: boolean }) {
  return (
    <article id="canvas-studio" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="canvas-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · React · TypeScript</p>
        <h2 id="canvas-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={studio.detail}>Canvas Studio · 배너 편집기</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          {publishing
            ? '작은 글자나 도형을 마우스로 잡기 어려울 때 목록에서 레이어를 선택하고 방향키로 옮길 수 있게 했습니다. Forma UI 컴포넌트 9종을 적용하고 저장 충돌 안내에서 내보내기로 전환할 때 키보드 초점이 사라지는 문제를 해결했습니다.'
            : '드래그 중에는 프레임마다 최신 위치를 보여 주고, 놓을 때만 편집 이력을 남겼습니다. 두 탭의 저장 버전이 다르면 덮어쓰기를 막고 각 시안을 다시 편집할 수 있게 했습니다.'}
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">
          {publishing ? '키보드·터치 등 브라우저 테스트 22건 통과' : '드래그 이동 이벤트 60건 · 저장 1회 · 실행 취소 1단계'}
        </p>
        <p className="text-sm text-[var(--muted-foreground)]">
          {publishing ? 'axe 자동 검사에서 데스크톱·모바일 편집기와 모바일 내보내기 화면 위반 0건' : 'Chrome에서 같은 드래그를 5회 반복해 매번 확인했습니다.'}
        </p>
        <DocumentLink href={studio.detail} className="all-projects my-1">
          {publishing ? '키보드 편집과 접근성 검증 보기' : '드래그 처리와 저장 충돌 복구 과정 보기'} <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={studio} />
      </div>
      <Image src={withBasePath(studio.desktop)} width={1366} height={850}
        alt="레이어 목록에서 제주 포스터의 부제목을 선택하고 문구와 가로 좌표를 수정한 화면"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
