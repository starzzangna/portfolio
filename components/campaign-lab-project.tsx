import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { campaignLab, lcp, photos } from '@/lib/campaign-lab';

export function CampaignLabProject() {
  return (
    <article id="campaign-lab" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="campaign-lab-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · Vue 3 · TypeScript</p>
        <h2 id="campaign-lab-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={campaignLab.detail}>Campaign Lab · 반응형 캠페인 편집기</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          음료와 향수 캠페인의 배너·상품·신청 폼을 Vue 컴포넌트로 만들었습니다.
          브랜드마다 서체와 색상, 버튼 모양을 바꾸고 미리보기 폭에 맞춰 사진 구도와 상품 배열을 전환했습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">
          이미지 전송량 {photos.reduction} 절감 · LCP {lcp.reduction} 단축
        </p>
        <p className="text-sm text-[var(--muted-foreground)]">
          Morrow 사진 4장 · 로컬 Chrome 390px, 4Mbps · 조건별 5회, LCP 중앙값
        </p>
        <DocumentLink href={campaignLab.detail} className="all-projects my-1">
          두 브랜드의 화면과 측정 결과 비교 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={campaignLab} />
      </div>
      <Image src={withBasePath(campaignLab.brands[0].desktop)} width={1440} height={960}
        alt="왼쪽 패널에서 브랜드와 제목을 편집하고 오른쪽에서 Morrow 음료 캠페인을 확인하는 화면"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
