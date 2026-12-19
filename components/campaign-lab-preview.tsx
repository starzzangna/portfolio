'use client';

import Image from 'next/image';
import { useState } from 'react';

import { withBasePath } from '@/lib/app-path';
import { campaignLab } from '@/lib/campaign-lab';

export function CampaignLabPreview() {
  const [selected, setSelected] = useState(0);
  const brand = campaignLab.brands[selected];
  return (
    <figure>
      <div role="group" aria-label="비교할 브랜드" className="mb-4 flex gap-2">
        {campaignLab.brands.map(({ name }, index) => (
          <button key={name} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}
            className="min-h-11 rounded-lg border px-5 font-semibold aria-pressed:border-[var(--cta-bg)] aria-pressed:bg-[var(--cta-bg)] aria-pressed:text-[var(--cta-fg)]">
            {name}
          </button>
        ))}
      </div>
      <figcaption aria-live="polite" aria-atomic="true" className="mb-5">
        <strong>{brand.name}</strong> · {brand.description}
      </figcaption>
      <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_24%]">
        <div>
          <span className="mb-2 block text-sm font-semibold">PC 편집기 · 1,440px</span>
          <Image key={brand.desktop} src={withBasePath(brand.desktop)} width={1440} height={960}
            loading="eager" sizes="(max-width: 768px) 96vw, 860px" className="w-full rounded-lg border"
            alt={brand.name + '의 배너 문구와 섹션 구성 패널을 옆에 둔 PC 미리보기'} />
        </div>
        <div className="mx-auto w-full max-w-72">
          <span className="mb-2 block text-sm font-semibold">모바일 · 390px</span>
          <Image key={brand.mobile} src={withBasePath(brand.mobile)} width={390} height={844}
            alt={brand.name + ' 캠페인의 제목과 신청 버튼 아래에 제품 사진을 배치한 모바일 화면'}
            sizes="288px" className="w-full rounded-lg border" />
        </div>
      </div>
    </figure>
  );
}
