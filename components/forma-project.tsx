import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { forma } from '@/lib/forma-ui';

export function FormaProject() {
  return (
    <article id="forma-ui" tabIndex={-1} className="personal-project" aria-labelledby="forma-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12</p>
        <h2 id="forma-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={forma.detail}>Forma UI · React 디자인 시스템</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          숙소 예약과 시안 편집 예시에서 같은 입력 폼을 쓰도록 React 컴포넌트 12종을 만들었습니다.
          브랜드별 색상과 모서리는 CSS 토큰으로 바꾸고, 키보드 조작과 오류 안내는 공통으로 구현했습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">Playwright 테스트 33건 통과</p>
        <p className="text-sm text-[var(--muted-foreground)]">
          Storybook 스토리 20개 포함 · axe 자동 검사 범위 내 위반 0건
        </p>
        <DocumentLink href={forma.detail} className="all-projects my-1">
          컴포넌트 설계와 초점 복귀 과정 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={forma} />
      </div>
      <Image src={withBasePath(forma.stayflow)} width={1240} height={815}
        alt="StayFlow 테마의 탐색기에서 여행지 입력, 객실 선택과 예약 알림을 미리 보는 화면"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
