const github = 'https://github.com/starzzangna/forma-ui';
const demo = 'https://starzzangna.github.io/forma-ui/';

export const forma = {
  title: 'Forma UI',
  detail: '/projects/forma-ui',
  github,
  demo,
  storybook: demo + 'storybook/index.html',
  examples: demo + '#examples',
  tests: github + '/blob/main/tests/forma.spec.ts',
  report: github + '/blob/main/docs/accessibility.md',
  run: github + '/actions/runs/50252030397',
  stayflow: '/images/forma-ui/stayflow.webp',
  canvas: '/images/forma-ui/canvas.webp',
  retry: '/images/forma-ui/retry.webp',
} as const;
