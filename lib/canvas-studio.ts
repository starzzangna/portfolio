const github = 'https://github.com/starzzangna/canvas-studio';
const source = github + '/blob/ebab08a80fef393e9e42f7de4162898a843d18e3';

export const canvasStudio = {
  title: 'Canvas Studio',
  detail: '/projects/canvas-studio',
  github,
  demo: 'https://starzzangna.github.io/canvas-studio/',
  verification: source + '/docs/verification.md',
  editor: source + '/src/Board.tsx',
  storage: source + '/src/storage.ts',
  recovery: source + '/tests/recovery.spec.ts',
  checks: source + '/tests/edit.spec.ts',
  run: github + '/actions/runs/50275595370',
  desktop: '/images/canvas-studio/edited.webp',
  conflict: '/images/canvas-studio/conflict.webp',
  layers: '/images/canvas-studio/layers.webp',
  exported: '/images/canvas-studio/export.webp',
} as const;
