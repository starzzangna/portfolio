const github = 'https://github.com/starzzangna/relay-deploy-monitor';

export const relay = {
  title: 'Relay · 실시간 배포 모니터링',
  detail: '/projects/relay',
  article: 'https://starzzangna.github.io/starzzangna/relay/',
  demo: 'https://relay-deploy-monitor.starzzangna.chatgpt.site/',
  github,
  architecture: `${github}/blob/main/docs/architecture.md`,
  benchmark: `${github}/blob/main/docs/benchmark.json`,
  test: `${github}/blob/main/tests/dashboard.spec.ts`,
  dashboard: '/images/relay/dashboard.png',
  mobile: '/images/relay/mobile.png',
  normal: 312.1,
  virtual: 30.9,
};

export const reduction = ((1 - relay.virtual / relay.normal) * 100).toFixed(1);
