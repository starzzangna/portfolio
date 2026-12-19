const github = 'https://github.com/starzzangna/classflow';
const source = github + '/blob/e0160ae6cb5c9cbf6043010ea682a91a07a9afaf';

export const classflow = {
  title: 'ClassFlow',
  detail: '/projects/classflow',
  github,
  demo: 'https://classflow.starzzangna.chatgpt.site/',
  lesson: '/images/classflow/lesson.webp',
  attendance: '/images/classflow/attendance.webp',
  media: source + '/src/media.ts',
  recovery: source + '/src/useClass.ts',
  presence: source + '/shared/room.ts',
  benchmark: source + '/tests/recovery.spec.ts',
  checks: source + '/tests/class.spec.ts',
  full: 16380,
  delta: 2940,
} as const;

export const boardReduction = ((1 - classflow.delta / classflow.full) * 100).toFixed(1) + '%';
