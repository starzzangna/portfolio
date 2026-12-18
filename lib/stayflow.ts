const github = 'https://github.com/starzzangna/stayflow';

export const stayflow = {
  title: 'StayFlow',
  detail: '/projects/stayflow',
  github,
  demo: 'https://starzzangna.github.io/stayflow/',
  tests: github + '/blob/main/tests/recovery.spec.ts',
  verification: github + '/blob/main/docs/verification.md',
  samples: github + '/blob/main/docs/image-samples.json',
  fix: github + '/commit/37e36a1f9923f572b7dd97b15073cdae100a6b54',
  run: github + '/actions/runs/50262124580',
  desktop: '/images/stayflow/desktop.webp',
  compare: '/images/stayflow/compare.webp',
  recover: '/images/stayflow/recover.webp',
  photos: [
    { width: 390, count: 5, before: 736108, after: 173682 },
    { width: 1440, count: 13, before: 1507584, after: 598188 },
  ],
} as const;

export function photoReduction({ before, after }: { before: number; after: number }) {
  return ((1 - after / before) * 100).toFixed(1) + '%';
}
