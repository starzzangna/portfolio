import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { photoReduction, stayflow } from '@/lib/stayflow';

export function StayFlowProject() {
  return (
    <article id="stayflow" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="stayflow-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · React · TypeScript</p>
        <h2 id="stayflow-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={stayflow.detail}>StayFlow · 제주 숙소 예약</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          두 탭에서 마지막 객실을 동시에 예약하자 양쪽에 완료가 표시됐습니다.
          재고 확인과 저장을 하나의 IndexedDB 트랜잭션으로 묶고, 응답이 끊기면 같은 요청 번호로 결과만 조회하도록 했습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">동시 예약 10회 모두 1건 확정 · 1건 품절</p>
        <p className="text-sm text-[var(--muted-foreground)]">
          모바일 첫 화면 사진 5장 전송량 {photoReduction(stayflow.photos[0])} 절감 · Chrome 390px, DPR 1
        </p>
        <DocumentLink href={stayflow.detail} className="all-projects my-1">
          예약 오류 재현과 복구 과정 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={stayflow} />
      </div>
      <Image src={withBasePath(stayflow.desktop)} width={1440} height={950}
        alt="제주 숙소 검색 결과에서 객실별 1박 평균과 2박 총액을 비교하는 StayFlow 화면"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
