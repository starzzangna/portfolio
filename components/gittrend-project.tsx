import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { bytes, savedPercent, studio } from '@/lib/gittrend-studio';

export function GitTrendProject() {
  return (
    <article id="gittrend-studio" tabIndex={-1} className="personal-project" aria-labelledby="gittrend-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12</p>
        <h2 id="gittrend-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={studio.detail}>{studio.title}</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          개발 도구를 고른 뒤 동료도 같은 조건으로 비교할 수 있도록 주차별 기록을 보관하고,
          두 주의 데이터 버전과 검색 조건, 후보를 공유 URL에 담았습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">첫 화면 JSON 조회량 {savedPercent}% 절감</p>
        <p className="text-sm text-[var(--muted-foreground)]">
          6주 전체 → 색인과 2주 상세 · 압축 전 {bytes(studio.archiveBytes)} → {bytes(studio.initialBytes)}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
          <PersonalLinks project={studio} />
          <DocumentLink className="all-projects" href={studio.detail}>
            조회 최적화와 상태 복원 <ArrowRight size={16} aria-hidden="true" />
          </DocumentLink>
        </div>
      </div>
      <Image src={withBasePath(studio.desktop)} width={1440} height={960}
        alt="GitTrend Studio의 6주간 스타 추이와 진입·연속 등장·이탈 필터, 저장소 순위 목록"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
