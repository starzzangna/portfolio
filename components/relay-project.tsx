import Image from 'next/image';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { withBasePath } from '@/lib/app-path';
import { reduction, relay } from '@/lib/relay';

export function RelayLinks() {
  return (
    <div className="relay-links">
      <a href={relay.demo} target="_blank" rel="noopener noreferrer">
        데모 실행 <ExternalLink size={16} aria-hidden="true" />
      </a>
      <a href={relay.github} target="_blank" rel="noopener noreferrer">
        <Github size={17} aria-hidden="true" /> GitHub
      </a>
    </div>
  );
}

export function RelayProject() {
  return (
    <article className="relay-project" aria-labelledby="relay-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12</p>
        <h2 id="relay-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={relay.detail}>{relay.title}</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          배포가 멈춘 걸까요, 로그만 끊긴 걸까요? 배포 결과와 연결 상태를 분리하고,
          SSE 신호가 끊기면 마지막으로 연속 수신한 로그 다음부터 다시 조회하도록 설계했습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">
          합성 로그 1만 건 표시 시간 {reduction}% 단축
        </p>
        <p className="text-sm text-[var(--muted-foreground)]">
          목록 가상화 전후 {relay.normal}ms → {relay.virtual}ms · 로컬 Chrome 각 5회 중앙값
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
          <RelayLinks />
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
