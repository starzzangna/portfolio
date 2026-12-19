const github = 'https://github.com/starzzangna/campaign-lab';
const source = github + '/blob/555063dcd8e7989d97586dd6ea0d0ac0a28cba43';

export const campaignLab = {
  title: 'Campaign Lab',
  detail: '/projects/campaign-lab',
  github,
  demo: 'https://starzzangna.github.io/campaign-lab/',
  samples: source + '/docs/measurements.json',
  measure: source + '/scripts/measure.mjs',
  implementation: source + '/src/components/Campaign.vue',
  styles: source + '/src/campaign.css',
  tests: source + '/tests/editor.spec.ts',
  brands: [
    {
      name: 'Morrow',
      desktop: '/images/campaign-lab/morrow-1440.webp',
      mobile: '/images/campaign-lab/morrow-390.webp',
      description: '레몬색 바탕에 진녹색 고딕 제목과 둥근 버튼을 배치했습니다. 모바일에서는 레몬과 캔을 함께 담은 사진을 제목 아래로 옮겼습니다.',
    },
    {
      name: 'Nuage',
      desktop: '/images/campaign-lab/nuage-1440.webp',
      mobile: '/images/campaign-lab/nuage-390.webp',
      description: '옅은 장밋빛 배경에 명조 제목과 각진 버튼을 썼습니다. 모바일에서는 제목 위아래에 여백을 더 주고 향수병과 꽃이 보이도록 사진을 잘랐습니다.',
    },
  ],
} as const;

// Morrow 모바일 조건에서 얻은 사진 4장의 본문 합계와 조건별 LCP 중앙값입니다.
function metric(label: string, before: number, after: number, unit: string) {
  return { label, before, after, unit, reduction: ((1 - after / before) * 100).toFixed(1) + '%' };
}
export const photos = metric('이미지 전송량', 570870, 79300, '바이트');
export const lcp = metric('LCP 중앙값', 2348, 1380, 'ms');
