import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { ArticleLink, PersonalLinks } from '@/components/personal-links';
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
          언어와 용도로 검색한 도구 2~3개를 비교합니다. 지난주 순위가 정정돼도 공유한 비교표가 달라지지 않도록
          두 주의 데이터 버전과 검색 조건, 후보를 URL에 담았습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">첫 화면 JSON 조회량 {savedPercent}% 절감</p>
        <p className="text-sm text-[var(--muted-foreground)]">
          6주 전체 → 색인과 2주 상세 · 압축 전 {bytes(studio.archiveBytes)} → {bytes(studio.initialBytes)}
        </p>
        <ArticleLink href={studio.article}>같은 비교표를 다시 열려면 URL에 무엇을 남겨야 할까?</ArticleLink>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
          <PersonalLinks project={studio} />
          <a className="all-projects" href={studio.comparison}>두 도구 비교 예시 <ArrowRight size={16} aria-hidden="true" /></a>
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
