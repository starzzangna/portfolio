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
const paths = ['/', '/projects', '/projects/fe', '/projects/publish', '/projects/relay', '/projects/gittrend-studio',
  '/projects/forma-ui', '/projects/stayflow', '/projects/canvas-studio', '/projects/classflow', '/projects/campaign-lab', ...projects.map(item => '/projects/fe/' + item.slug)];
let checked = 0;
for (const url of paths) {
  const html = fs.readFileSync(fileFor(url), 'utf8');
  if (url.startsWith('/projects/') && !['/projects/fe', '/projects/publish'].includes(url)) {
    const overview = html.match(/<dl class="case-overview"[^>]*>([\s\S]*?)<\/dl>/)?.[1];
    assert.ok(overview, '문제 해결 과정 누락 ' + url);
    assert.deepEqual([...overview.matchAll(/<dt>(.*?)<\/dt>/g)].map(x => x[1]), ['문제','판단','구현','성과'], url);
    const project = projects.find(p => '/projects/fe/' + p.slug === url);
    if (project) {
      assert.ok(html.includes(project.scope) && html.includes(project.teamSize), '담당·협업 누락 ' + url);
      const content = overview.replace(/<[^>]+>/g, '');
      for (const key of ['problem','decision','action','effect']) assert.ok(content.includes(project.caseStudy[key]), url + ' ' + key);
      assert.ok(html.includes('<summary>기술 선택과 이유</summary>') && html.includes('href="#troubleshooting"'), url);
      if (project.detailGallery?.length) assert.ok(html.includes('href="#gallery"'), url);
    }
  }
  if (url === '/' || url === '/projects/fe') {
    const work = html.lastIndexOf('href="' + prefix + '/projects/fe/');
    const personal = html.indexOf('class="personal-project"');
    assert.ok(work !== -1 && personal > work, url + '에서 모든 실무 카드를 개인 프로젝트보다 먼저 노출해야 합니다.');
    if (url === '/') {
      const profile = html.match(/<section id="profile"[^>]*>([\s\S]*?)<\/section>/)?.[1];
      const first = readData('featuredFeProjectSlugs')[0];
      assert.ok(profile?.includes('href="' + prefix + '/projects/fe/' + first + '"') && profile.includes('설계 과정 보기'));
      assert.ok(html.indexOf('id="other-work"') > html.indexOf('id="selected-work"') && html.indexOf('id="other-work"') < work);
    }
  }
  if (['/', '/projects/fe', '/projects/campaign-lab'].includes(url)) {
    const repo = 'https://github.com/starzzangna/campaign-lab';
    const detail = url === '/projects/campaign-lab';
    const links = [repo, 'https://starzzangna.github.io/campaign-lab/', prefix + (detail ? '/#campaign-lab' : '/projects/campaign-lab')];
    if (detail) {
      for (const file of ['docs/measurements.json', 'scripts/measure.mjs', 'src/components/Campaign.vue', 'src/campaign.css', 'tests/editor.spec.ts']) {
        links.push(repo + '/blob/555063dcd8e7989d97586dd6ea0d0ac0a28cba43/' + file);
      }
      for (const text of ['570,870', '79,300', '2,348', '1,380', 'Morrow', 'Nuage', '620px']) assert.ok(html.includes(text), text);
    } else {
      assert.equal(html.match(/<article id="campaign-lab"/g)?.length, 1);
      assert.ok(html.indexOf('id="campaign-lab"') > html.lastIndexOf('href="' + prefix + '/projects/fe/'));
    }
    for (const text of ['86.1%', '41.2%', 'Vue 3', '로컬', '4Mbps']) assert.ok(html.includes(text), text);
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 Campaign Lab 링크 누락 ' + link);
    for (const file of ['morrow-1440', 'nuage-1440', 'morrow-390', 'nuage-390']) {
      const src = '/images/campaign-lab/' + file + '.webp';
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
      if (file === 'morrow-1440' || (detail && file === 'morrow-390')) {
        assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      }
    }
  }
  if (['/', '/projects/fe', '/projects/classflow'].includes(url)) {
    const repo = 'https://github.com/starzzangna/classflow';
    const detail = url === '/projects/classflow';
    const links = [repo, 'https://classflow.starzzangna.chatgpt.site/', prefix + (detail ? '/#classflow' : '/projects/classflow')];
    if (detail) {
      for (const file of ['src/media.ts', 'src/useClass.ts', 'shared/room.ts', 'tests/recovery.spec.ts', 'tests/class.spec.ts']) {
        links.push(repo + '/blob/e0160ae6cb5c9cbf6043010ea682a91a07a9afaf/' + file);
      }
      for (const term of ['16,380', '2,940', 'replaceTrack', '출석', 'D1']) assert.ok(html.includes(term), term);
    } else {
      assert.equal(html.match(/<article id="classflow"/g)?.length, 1);
      assert.ok(html.indexOf('id="classflow"') > html.lastIndexOf('href="' + prefix + '/projects/fe/'));
    }
    for (const term of ['82.1%', '로컬', '30회', 'WebRTC', '복귀 키']) assert.ok(html.includes(term), term);
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 ClassFlow 링크 누락 ' + link);
    for (const file of detail ? ['lesson.webp', 'attendance.webp'] : ['lesson.webp']) {
      const src = '/images/classflow/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/', '/projects/fe', '/projects/canvas-studio'].includes(url)) {
    const repo = 'https://github.com/starzzangna/canvas-studio';
    const links = [repo, 'https://starzzangna.github.io/canvas-studio/'];
    const files = ['edited.webp'];
    if (url === '/projects/canvas-studio') {
      links.push(prefix + '/#canvas-studio', prefix + '/projects/forma-ui', repo + '/actions/runs/50275595370');
      files.push('conflict.webp', 'layers.webp', 'export.webp');
      for (const proof of ['60건', '1단계', '22건 통과', '위반 0건', 'IndexedDB', '9종']) assert.ok(html.includes(proof), proof);
    } else {
      links.push(prefix + '/projects/canvas-studio');
      assert.equal(html.match(/<article id="canvas-studio"/g)?.length, 1);
    }
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 Canvas Studio 링크 누락 ' + link);
    for (const file of files) {
      const src = '/images/canvas-studio/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/', '/projects/fe', '/projects/stayflow'].includes(url)) {
    const repo = 'https://github.com/starzzangna/stayflow';
    const links = [repo, 'https://starzzangna.github.io/stayflow/'];
    const files = ['desktop.webp'];
    if (url === '/projects/stayflow') {
      for (const file of ['docs/verification.md', 'tests/recovery.spec.ts', 'docs/image-samples.json']) {
        links.push(repo + '/blob/main/' + file);
      }
      files.push('compare.webp', 'recover.webp');
      assert.ok(html.includes('60.3%') && html.includes('IndexedDB'));
    } else {
      links.push(prefix + '/projects/stayflow');
      assert.equal(html.match(/<article id="stayflow"/g)?.length, 1);
    }
    assert.ok(html.includes('76.4%'));
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 StayFlow 링크 누락 ' + link);
    for (const file of files) {
      const src = '/images/stayflow/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/', '/projects/fe', '/projects/forma-ui'].includes(url)) {
    const repo = 'https://github.com/starzzangna/forma-ui';
    const demo = 'https://starzzangna.github.io/forma-ui/';
    const links = [repo, demo, demo + 'storybook/index.html'];
    const files = ['stayflow.webp'];
    if (url === '/projects/forma-ui') {
      links.push(demo + '#examples', repo + '/blob/main/tests/forma.spec.ts', repo + '/blob/main/docs/accessibility.md', repo + '/actions/runs/50252030397');
      files.push('canvas.webp', 'retry.webp');
    } else {
      links.push(prefix + '/projects/forma-ui');
      assert.equal(html.match(/<article id="forma-ui"/g)?.length, 1);
    }
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 Forma UI 링크 누락 ' + link);
    for (const file of files) {
      const src = '/images/forma-ui/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  const detail = '/projects/gittrend-studio';
  if (['/', '/projects/fe', detail].includes(url)) {
    const repo = 'https://github.com/starzzangna/gittrend-studio';
    const demo = 'https://starzzangna.github.io/gittrend-studio/';
    const links = [repo, demo, 'https://starzzangna.github.io/starzzangna/gittrend-studio/'];
    const images = ['desktop.png'];
    if (url === detail) {
      images.push('compare.png', 'mobile-compare.png');
      links.push(repo + '/actions/runs/50026677954', repo + '/blob/main/tests/studio.spec.ts',
        repo + '/blob/main/docs/architecture.md',
        repo + '/blob/d7efb868569768fb0532a77d6808486f2b065de9/scripts/measure.ts',
        repo + '/blob/d7efb868569768fb0532a77d6808486f2b065de9/docs/verification.md',
        demo + '?week=2026-12-14&v=691b0aceb439ce17&base=84223509e52c7145&pick=mksglu%2Fcontext-mode%2CRinDig%2Ficm-architect&compare=1');
    } else links.push(prefix + detail);
    for (const text of ['76.9', '212,079 B', '49,036 B', '압축 전']) assert.ok(html.includes(text), url + ' 근거 누락 ' + text);
    for (const link of links) {
      assert.ok(html.includes('href="' + link.replaceAll('&', '&amp;') + '"'), url + '에서 GitTrend Studio 링크 누락 ' + link);
    }
    for (const file of images) {
      const src = '/images/gittrend-studio/' + file;
      assert.ok(html.includes('src="' + prefix + src + '"') || html.includes('url=' + encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src + ' 누락');
    }
  }
  if (['/', '/projects/fe', '/projects/relay'].includes(url)) {
    const repo = 'https://github.com/starzzangna/relay-deploy-monitor';
    const links = [repo, 'https://relay-deploy-monitor.starzzangna.chatgpt.site/', 'https://starzzangna.github.io/starzzangna/relay/'];
    if (url === '/projects/relay') {
      for (const file of ['docs/architecture.md', 'tests/dashboard.spec.ts', 'docs/benchmark.json']) {
        links.push(repo + '/blob/main/' + file);
      }
    } else {
      links.push(prefix + '/projects/relay');
    }
    for (const link of links) {
      assert.ok(html.includes('href="' + link + '"'), url + '에서 Relay 링크 누락 ' + link);
    }
    for (const file of url === '/projects/relay' ? ['dashboard.png', 'mobile.png'] : ['dashboard.png']) {
      const src = '/images/relay/' + file;
      assert.ok(html.includes('src="' + prefix + src + '"') || html.includes('url=' + encodeURIComponent(prefix + src)), url + ' 이미지 경로 오류 ' + src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src + ' 누락');
    }
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    if (!/^[/#]/.test(href) || href.startsWith('//')) continue;
    const [address, anchor] = href.split('#');
    const [pathname, query] = address.split('?');
    if (query) assert.match(query, /^focus=(platform|commerce|publishing)$/);
    if (pathname) assert.ok(pathname.startsWith(prefix + '/'), href);
    const target = pathname ? pathname.slice(prefix.length).replace(/\/$/, '') || '/' : url;
    assert.ok(paths.includes(target), url + ' → ' + href);
    if (anchor) assert.ok(fs.readFileSync(fileFor(target), 'utf8').includes('id="' + anchor + '"'), href);
    checked++;
  }
}
assert.ok(!home.includes('aria-label="Breadcrumb"'), '홈에 불필요한 경로가 노출됩니다.');
// 성과 링크만 있고 카드가 빠진 경우도 잡도록 두 섹션의 실제 카드 순서와 내용을 대조한다.
const cards = [...home.matchAll(/<article\b[^>]*class="work\b([^"]*)"[^>]*>([\s\S]*?)<\/article>/g)];
const featured = readData('featuredFeProjectSlugs');
assert.equal(cards.length, featured.length);
featured.forEach((slug, index) => {
  const [, classes, html] = cards[index];
  const { period, serviceCase, spotlight, scope } = projects.find(item => item.slug === slug);
  const summary = index < 3 ? spotlight : serviceCase ?? spotlight;
  assert.equal(classes.includes('service-case'), index >= 3, slug);
  assert.ok(html.includes('href="' + prefix + '/projects/fe/' + slug + '"'), slug);
  for (const text of [period, scope, summary.name, summary.result, summary.problem, summary.solution]) {
    assert.ok(html.includes(text), slug + ' 카드 내용 누락');
  }
  if (index < 3) {
    const image = prefix + spotlight.preview;
    assert.ok(html.includes('src="' + image + '"') || html.includes('url=' + encodeURIComponent(image)), slug + ' 미리보기 경로 오류');
    assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), spotlight.preview)), slug + ' 이미지 누락');
  }
});
for (const key of Object.keys(readData('focusSelections'))) {
  assert.ok(home.includes('href="' + prefix + '/?focus=' + key + '"'));
}
for (const item of projects.filter(item => item.spotlight)) {
  if (featured.includes(item.slug)) assert.ok(home.includes(item.spotlight.result));
  assert.ok(fs.readFileSync(fileFor('/projects/fe/' + item.slug), 'utf8').includes(item.spotlight.result));
  assert.ok(fs.readFileSync(fileFor('/projects/fe/' + item.slug), 'utf8').includes('href="#troubleshooting"'));
}
console.log('초기 HTML ' + paths.length + '개, 내부 링크 ' + checked + '개 검증 통과 (' + (prefix || '/') + ')');
