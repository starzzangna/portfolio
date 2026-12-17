const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { root, readData } = require('./content-data.cjs');

// 클라이언트 라우팅 전에 열리는 링크를 확인한다. 빌드 환경과 같은 접두 경로를 사용한다.
const pages = process.env.GITHUB_PAGES === '1';
const prefix = (process.env.NEXT_PUBLIC_BASE_PATH ?? (pages ? '/portfolio' : '')).replace(/\/+$/, '');
const dir = path.join(root, pages ? 'out' : '.next/server/app');
const fileFor = url => path.join(dir, pages || url === '/' ? url + '/index.html' : url + '.html');
const home = fs.readFileSync(fileFor('/'), 'utf8');
const projects = readData('feProjects');
const paths = ['/', '/projects', '/projects/fe', '/projects/publish',
  ...projects.map(item => '/projects/fe/' + item.slug)];
let checked = 0;
for (const url of paths) {
  const html = fs.readFileSync(fileFor(url), 'utf8');
  for (const [, href] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    if (!/^[/#]/.test(href) || href.startsWith('//')) continue;
    const [pathname, anchor] = href.split('#');
    if (pathname) assert.ok(pathname.startsWith(prefix + '/'), href);
    const target = pathname ? pathname.slice(prefix.length).replace(/\/$/, '') || '/' : url;
    assert.ok(paths.includes(target), url + ' → ' + href);
    if (anchor) assert.ok(fs.readFileSync(fileFor(target), 'utf8').includes('id="' + anchor + '"'), href);
    checked++;
  }
}
assert.ok(!home.includes('aria-label="Breadcrumb"'), '홈에 불필요한 경로가 노출됩니다.');
for (const slug of readData('featuredFeProjectSlugs')) {
  assert.ok(home.includes('href="' + prefix + '/projects/fe/' + slug + '"'), slug);
}
// 홈의 성과 링크와 구분해 실제 탭에 표시되는 순서와 상세 경로를 확인한다.
const serviceCards = [...home.matchAll(/<article\b[^>]*class="[^"]*service-case[^"]*"[^>]*>([\s\S]*?)<\/article>/g)];
const serviceOrder = ['daum-page-build', 'tourvis-common-rerenewal', 'common-ui-design-system'];
assert.equal(serviceCards.length, serviceOrder.length);
serviceOrder.forEach((slug, index) => {
  const html = serviceCards[index][1];
  const { period, serviceCase } = projects.find(item => item.slug === slug);
  assert.ok(html.includes('href="' + prefix + '/projects/fe/' + slug + '"'), slug);
  for (const text of [period, serviceCase.result, serviceCase.problem, serviceCase.solution]) {
    assert.ok(html.includes(text), slug + ' 카드 내용 누락');
  }
});
for (const item of projects.filter(item => item.spotlight)) {
  assert.ok(home.includes(item.spotlight.result));
  assert.ok(fs.readFileSync(fileFor('/projects/fe/' + item.slug), 'utf8').includes('href="#troubleshooting"'));
}
console.log('초기 HTML ' + paths.length + '개, 내부 링크 ' + checked + '개 검증 통과 (' + (prefix || '/') + ')');
