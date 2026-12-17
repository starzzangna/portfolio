const github = 'https://github.com/starzzangna/gittrend-studio';
const demo = 'https://starzzangna.github.io/gittrend-studio/';

// 2026년 12월 14일 주차를 재현하도록 두 스냅샷 버전을 고정합니다.
export const studio = {
  title: 'GitTrend Studio · GitHub 주간 트렌드 비교',
  detail: '/projects/gittrend-studio',
  article: 'https://starzzangna.github.io/starzzangna/gittrend-studio/',
  github,
  demo,
  comparison: demo + '?week=2026-12-14&v=691b0aceb439ce17&base=84223509e52c7145&pick=mksglu%2Fcontext-mode%2CRinDig%2Ficm-architect&compare=1',
  architecture: github + '/blob/main/docs/architecture.md',
  tests: github + '/blob/main/tests/studio.spec.ts',
  run: github + '/actions/runs/50026677954',
  measurement: github + '/blob/d7efb868569768fb0532a77d6808486f2b065de9/scripts/measure.ts',
  evidence: github + '/blob/d7efb868569768fb0532a77d6808486f2b065de9/docs/verification.md',
  desktop: '/images/gittrend-studio/desktop.png',
  comparisonImage: '/images/gittrend-studio/compare.png',
  mobile: '/images/gittrend-studio/mobile-compare.png',
  archiveBytes: 212079,
  initialBytes: 49036,
};

export const savedPercent = ((1 - studio.initialBytes / studio.archiveBytes) * 100).toFixed(1);
export const bytes = (value: number) => value.toLocaleString('ko-KR') + ' B';
