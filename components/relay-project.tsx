import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { ArticleLink, PersonalLinks } from '@/components/personal-links';
import { DocumentLink } from '@/components/document-link';
import { withBasePath } from '@/lib/app-path';
import { reduction, relay } from '@/lib/relay';

export function RelayProject() {
  return (
    <article className="personal-project" aria-labelledby="relay-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12</p>
        <h2 id="relay-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={relay.detail}>{relay.title}</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          모의 배포에서 SSE 신호가 3.2초간 끊기면 마지막으로 연속 수신한 로그 다음부터 다시 조회합니다.
          종료 로그가 먼저 와도 빠진 순번을 채운 뒤에 수신을 마칩니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">
          합성 로그 1만 건 표시 시간 {reduction}% 단축
        </p>
        <p className="text-sm text-[var(--muted-foreground)]">
          목록 가상화 전후 {relay.normal}ms → {relay.virtual}ms · 로컬 Chrome 각 5회 중앙값
        </p>
        <ArticleLink href={relay.article}>4번 로그가 먼저 오면 어디서부터 다시 받을까?</ArticleLink>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
          <PersonalLinks project={relay} />
          <DocumentLink className="all-projects" href={relay.detail}>
            복구 설계와 성능 검증 <ArrowRight size={16} aria-hidden="true" />
          </DocumentLink>
        </div>
      </div>
      <Image src={withBasePath(relay.dashboard)} width={1440} height={915}
        alt="Relay에서 배포 진행 단계와 실시간 로그, 장애 시뮬레이터를 함께 보는 화면"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
