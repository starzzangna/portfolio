const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');
const { root, readData, resumeMarkdown } = require('./content-data.cjs');
const careers = readData('careers');
const projects = readData('feProjects');
const featuredSlugs = readData('featuredFeProjectSlugs');
assert.equal(featuredSlugs.length, 6, '홈 FE 대표 프로젝트는 6개여야 합니다.');
assert.equal(new Set(featuredSlugs).size, 6);
for (const slug of featuredSlugs) assert.ok(projects.some(project => project.slug === slug), `대표 프로젝트 누락: ${slug}`);
for (const project of projects) assert.ok(project.teamSize.startsWith('프론트엔드 개발 (본인)'), `담당 역할 표기 불일치: ${project.slug}`);
assert.equal(new Set(projects.map(project => project.slug)).size, projects.length, '상세 경로는 중복될 수 없습니다.');
for (const project of projects) {
  const group = careers[0].responsibilities.find(item => item.title === project.title);
  assert.ok(group, `경력 연결 누락: ${project.slug}`);
  assert.ok(project.scope.trim(), '담당 범위 누락 ' + project.slug);
  const overview = ['problem', 'decision', 'action', 'effect'].map(field => project.caseStudy[field]);
  assert.ok(overview.every(text => typeof text === 'string' && text.trim()), '4단계 요약 누락 ' + project.slug);
  assert.equal(new Set(overview).size, 4, '같은 문장을 다른 단계에 재사용 ' + project.slug);
  for (const field of ['choice', 'implementation', 'results']) {
    assert.ok(project.caseStudy[field].length > 0, '세부 기술 근거 누락 ' + project.slug);
  }
  assert.equal(project.caseStudy.choiceReasons.length, project.caseStudy.choice.length, `선택 이유 연결 누락: ${project.slug}`);
  assert.ok(project.caseStudy.choiceReasons.every(reason => reason.trim()), `빈 선택 이유: ${project.slug}`);
  assert.ok(!project.caseStudy.results.includes(project.caseStudy.effect), '결과·효과의 동일 문장 반복 ' + project.slug);
  if (project.slug !== 'common-ui-design-system') {
    assert.ok(project.caseStudy.implementation.length >= 2, `상세 구현 보강 누락: ${project.slug}`);
    assert.ok(project.troubleshooting.length > 0, `문제 해결 사례 누락: ${project.slug}`);
  }
  project.troubleshooting.forEach(item => assert.ok(item.problem.trim() && item.solution.trim()));
  assert.equal(group.items[0], project.period, '경력과 상세 기간이 일치해야 합니다.');
  // 경력은 요약, 상세는 판단·구현 과정으로 구분하되 동일한 항목 구성을 유지한다.
  assert.ok(group.items[1].startsWith('해결 과제: ') && group.items[1].length > 7);
  assert.ok(group.items[2].startsWith('담당 업무: '));
  assert.ok(group.items[3].startsWith('품질 개선: '));
  assert.equal(group.items.length, 5, `경력은 기간과 4개 항목으로 구성: ${project.slug}`);
  assert.ok(group.items[4].startsWith('성과 : ') && group.items[4].length > 6);
  const rateSet = text => [...new Set(text.match(/\d+(?:\.\d+)?%/g) || [])].sort();
  assert.deepEqual(rateSet(group.items[4]), rateSet(project.outcomes.join(' ')), `요약·상세 성과 수치 불일치: ${project.slug}`);
  assert.ok(!/close|대조하지 못|구분해 기록|DT-\d+|RVYN-\d+/.test(JSON.stringify(project)), '공개 설명에 내부 검토 문구를 포함하면 안 됩니다.');
  // 전후 원자료가 없는 비율은 실무 요약과 상세에 다시 노출하지 않는다.
  assert.doesNotMatch(JSON.stringify([project, group]), /\d+(?:\.\d+)?%/, project.slug);
  const publicCopy = [project.summary, ...Object.values(project.caseStudy).flat()].join(' ');
  assert.ok(!/HotelRoomGroup|airClassSet|wrap-bar|new-common\.js|src→dist|템플릿 ID→/.test(publicCopy), `이력서 본문에 코드 식별자 노출: ${project.slug}`);
}
const deployment = projects.find(project => project.slug === 'promotion-deployment-platform');
const logDetails = deployment.troubleshooting.map(item => item.solution).join(' ');
for (const term of ['SSE', '12초', '1초', '증분', '중복', 'ID']) assert.ok(logDetails.includes(term), `로그 보완 동작 누락: ${term}`);
assert.ok(!/12초|1초|증분 조회|중복 제거/.test(deployment.caseStudy.implementation.join(' ')), '세부 구현 목록에 로그 복구 요약을 반복하지 않습니다.');
assert.equal(fs.readFileSync(path.join(root, 'docs/resume-v2.md'), 'utf8').replace(/\r\n/g, '\n'), resumeMarkdown(careers), '이력서 파일을 다시 생성해야 합니다.');
// 실제 웹 이력서 변환 경로가 4단계와 성과를 누락하지 않는지 검증한다.
function loadTs(relative, imports = {}) {
  const text = fs.readFileSync(path.join(root, relative), 'utf8');
  const { outputText } = ts.transpileModule(text, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 } });
  const loadedModule = { exports: {} };
  vm.runInNewContext(outputText, { module: loadedModule, exports: loadedModule.exports, URLSearchParams, require: name => {
    if (!(name in imports)) throw new Error(`허용되지 않은 import: ${name}`);
    return imports[name];
  } });
  return loadedModule.exports;
}
const featured = Array.from(featuredSlugs, slug => projects.find(item => item.slug === slug));
const highlights = featured.slice(0, 3);
assert.deepEqual(highlights.map(item => item.slug), ['promotion-deployment-platform', 'ai-builder', 'hotel-room-review-improvement']);
assert.deepEqual(highlights.map(item => item.impact.value), ['2개 브랜드', '빌드 검증', '객실 비교']);
assert.match(highlights[0].caseStudy.effect, /투어비스와 프리비아/);
assert.match(highlights[0].caseStudy.action, /12초.*1초.*중복/);
assert.match(highlights[2].caseStudy.decision, /요금.*그룹만 제외/);
assert.match(highlights[1].spotlight.solution, /생성과 반영.*빌드 검증/);
assert.match(highlights[2].spotlight.solution, /누락된 항목.*3개 객실/);
assert.doesNotMatch(JSON.stringify([projects, careers]), /재정 여건|전담 디자이너|프론트엔드 매니저/);
assert.equal(readData('profile').role, careers[0].role);
assert.equal(careers[0].role, 'Frontend Developer');
assert.equal(careers[0].period, '2021.08 - 2026.08.31');
for (const {spotlight, impact, detailGallery} of highlights) {
  assert.ok(spotlight.problem && spotlight.solution && spotlight.result);
  assert.ok(detailGallery.some(image => image.src === spotlight.preview));
  assert.ok(fs.existsSync(path.join(root, 'public', spotlight.preview)));
  assert.ok(impact.value && impact.label);
}
const parser = loadTs('lib/career-parse.ts');
const legacy = parser.parseProjectGroup({ title: '기존 문제 해결 형식', items: ['이슈 : 배치 충돌', '해결 : 공통 배치 적용', '성과 : 화면 일관성 개선'] });
assert.equal(legacy.troubles[0].solution, '공통 배치 적용');
assert.equal(parser.parseProjectGroup({ title: '새 경력 형식', items: ['해결 과제: 배치 충돌', '담당 업무: 공통 배치 적용', '품질 개선: 예외 보완'] }).summary.length, 3);
const { sortProjectsByDate } = loadTs('lib/project-sort.ts');
const services = featured.slice(3);
assert.deepEqual(services.map(item => item.slug), ['usj-ai-chatbot-ui', 'figma-email-builder', 'common-ui-design-system']);
for (const { title, spotlight, serviceCase = spotlight, outcomes } of services) {
  assert.ok(serviceCase && title.startsWith(serviceCase.name), title);
  assert.ok(serviceCase.problem && serviceCase.solution && serviceCase.result, title);
  for (const rate of serviceCase.result.match(/\d+%/g) ?? []) {
    assert.ok(outcomes.some(text => text.includes(rate)), title);
  }
}
assert.match(services[0].spotlight.result, /상품 화면.*티켓 조건/);
const { portfolioFocuses, readFocus, withFocus } = loadTs('lib/portfolio-focus.ts');
const selections = readData('focusSelections');
const expectedFeatured = {
  platform: ['promotion-deployment-platform', 'ai-builder', 'figma-email-builder'],
  commerce: ['hotel-room-review-improvement', 'package-estimate-board', 'usj-ai-chatbot-ui'],
  publishing: ['common-ui-design-system', 'tourvis-common-rerenewal', 'figma-email-builder'],
};
assert.deepEqual(Array.from(portfolioFocuses), ['all', ...Object.keys(expectedFeatured)]);
for (const search of ['', '?focus=', '?focus=unknown', '?focus=platform&focus=commerce', '?focus=publishing&focus=publishing', '?focus=constructor']) {
  assert.equal(readFocus(search), 'all');
}
for (const key of Object.keys(expectedFeatured)) {
  const { featured, more, headline, intro } = selections[key];
  assert.ok(headline && intro && !/개인 프로젝트|%/.test(intro), '실무 소개 누락 또는 실험 수치 혼입 ' + key);
  assert.equal(readFocus('?via=resume&focus=' + key), key);
  assert.equal(withFocus('/#projects', key), '/?focus=' + key + '#projects');
  assert.equal(withFocus('/projects/fe', key), '/projects/fe?focus=' + key);
  for (const path of ['#relay', '/images/test.png', '//host/projects', 'https://example.com/?q=1', '/?focus=platform']) {
    assert.equal(withFocus(path, key), path);
  }
  assert.deepEqual(Array.from(featured), expectedFeatured[key]);
  assert.equal(new Set([...featured, ...more]).size, 6);
  featured.forEach((slug) => {
    const p = projects.find(item => item.slug === slug);
    assert.ok(p.detailGallery.some(image => image.src === p.spotlight.preview));
    assert.ok(fs.existsSync(path.join(root, 'public', p.spotlight.preview)));
    assert.ok(p.impact.value && p.impact.label, slug);
  });
  for (const slug of more) {
    const item = projects.find(p => p.slug === slug);
    assert.ok(item.serviceCase || item.spotlight, slug);
  }
}
assert.match(services[1].spotlight.result, /4단계에서 3단계/);
assert.match(projects.find(item => item.slug === 'daum-page-build').serviceCase.result, /재배포 없이 상품 구성 변경/);
assert.match(projects.find(item => item.slug === 'tourvis-common-rerenewal').spotlight.result, /3개 저장소.*위젯 1개/);
assert.match(services[2].spotlight.result, /Storybook.*검수/);
assert.match(services[1].outcomes.join(' '), /기획·디자인·개발·검수.*기획·디자인·검수/);
assert.match(projects.find(item => item.slug === 'package-estimate-board').spotlight.result, /가입 없이.*답변 조회/);
const dated = [
  { title: '날짜 없음', period: '' },
  { title: '먼저 시작', period: '2026.01 - 2026.06' },
  { title: '나중 시작', period: '2026.03 - 2026.06' },
  { title: '최신 완료', period: '2026.07 - 2026.08' },
  { title: '진행 중', period: '2026.01 - 현재' },
];
assert.equal(sortProjectsByDate(dated).map(item => item.title).join(','), '최신 완료,나중 시작,진행 중,먼저 시작,날짜 없음');
assert.equal(dated[0].title, '날짜 없음', '정렬 과정에서 원본을 변경하면 안 됩니다.');
assert.equal(sortProjectsByDate(projects)[0].slug, 'promotion-deployment-platform');
assert.equal(sortProjectsByDate(projects)[1].slug, 'ai-builder');
assert.equal(sortProjectsByDate(projects)[5].slug, 'hotel-room-review-improvement');
const resume = loadTs('lib/career-resume.ts', { '@/lib/career-parse': parser });
const entries = resume.buildResumeSourceItems(careers);
// 개인 프로젝트의 실험 결과가 회사 실적이나 경력기술서에 섞이지 않도록 검사한다.
const { campaignLab, photos, lcp } = loadTs('lib/campaign-lab.ts');
assert.doesNotMatch(JSON.stringify([careers, projects, entries]), /Campaign Lab|campaign-lab/);
assert.deepEqual([photos.before, photos.after, photos.reduction], [570870, 79300, '86.1%']);
assert.deepEqual([lcp.before, lcp.after, lcp.reduction], [2348, 1380, '41.2%']);
assert.deepEqual(Array.from(campaignLab.brands, b => b.name), ['Morrow', 'Nuage']);
for (const focus of ['platform', 'publishing', 'commerce']) {
  assert.equal(withFocus(campaignLab.detail, focus), '/projects/campaign-lab?focus=' + focus);
  assert.equal(withFocus('/#campaign-lab', focus), '/?focus=' + focus + '#campaign-lab');
  for (const link of [campaignLab.demo, campaignLab.github]) assert.equal(withFocus(link, focus), link);
}
const { classflow, boardReduction } = loadTs('lib/classflow.ts');
assert.doesNotMatch(JSON.stringify([careers, projects, entries]), /ClassFlow|classflow|82\.1%/);
assert.deepEqual([classflow.full, classflow.delta, boardReduction], [16380, 2940, '82.1%']);
for (const focus of ['platform', 'publishing', 'commerce']) {
  assert.equal(withFocus(classflow.detail, focus), '/projects/classflow?focus=' + focus);
  assert.equal(withFocus('/#classflow', focus), '/?focus=' + focus + '#classflow');
  for (const link of [classflow.demo, classflow.github]) assert.equal(withFocus(link, focus), link);
}
const { canvasStudio } = loadTs('lib/canvas-studio.ts');
assert.doesNotMatch(JSON.stringify([careers, projects, entries]), /Canvas Studio|canvas-studio/);
assert.equal(canvasStudio.github, 'https://github.com/starzzangna/canvas-studio');
assert.equal(canvasStudio.demo, 'https://starzzangna.github.io/canvas-studio/');
for (const focus of ['platform', 'publishing', 'commerce']) {
  assert.equal(withFocus(canvasStudio.detail, focus), '/projects/canvas-studio?focus=' + focus);
  assert.equal(withFocus('/#canvas-studio', focus), '/?focus=' + focus + '#canvas-studio');
  assert.equal(withFocus(canvasStudio.demo, focus), canvasStudio.demo);
}
const { stayflow, photoReduction } = loadTs('lib/stayflow.ts');
assert.doesNotMatch(JSON.stringify([careers, projects, entries]), /StayFlow|stayflow|76\.4%/);
assert.equal(withFocus(stayflow.detail, 'commerce'), '/projects/stayflow?focus=commerce');
assert.equal(withFocus('/#stayflow', 'commerce'), '/?focus=commerce#stayflow');
assert.equal(stayflow.github, 'https://github.com/starzzangna/stayflow');
assert.equal(stayflow.demo, 'https://starzzangna.github.io/stayflow/');
assert.equal(stayflow.photos.map(photoReduction).join(','), '76.4%,60.3%');
const { forma } = loadTs('lib/forma-ui.ts');
assert.doesNotMatch(JSON.stringify([careers, projects, entries]), /Forma UI|forma-ui/);
assert.equal(forma.detail, '/projects/forma-ui');
assert.equal(forma.github, 'https://github.com/starzzangna/forma-ui');
assert.equal(forma.demo, 'https://starzzangna.github.io/forma-ui/');
assert.equal(forma.storybook, forma.demo + 'storybook/index.html');
assert.equal(withFocus(forma.detail, 'publishing'), '/projects/forma-ui?focus=publishing');
assert.equal(withFocus(forma.storybook, 'publishing'), forma.storybook);
const { studio, savedPercent } = loadTs('lib/gittrend-studio.ts');
assert.doesNotMatch(JSON.stringify([careers, projects, entries]), /GitTrend Studio|76\.9%/);
assert.equal(studio.github, 'https://github.com/starzzangna/gittrend-studio');
assert.equal(studio.demo, 'https://starzzangna.github.io/gittrend-studio/');
assert.equal(studio.detail, '/projects/gittrend-studio');
assert.deepEqual([studio.archiveBytes, studio.initialBytes, savedPercent], [212079, 49036, '76.9']);
const shared = new URL(studio.comparison);
assert.equal(shared.origin + shared.pathname, studio.demo);
assert.deepEqual(['week','v','base','pick','compare'].map(field => shared.searchParams.get(field)),
  ['2026-12-14', '691b0aceb439ce17', '84223509e52c7145', 'mksglu/context-mode,RinDig/icm-architect', '1']);
for (const image of [studio.desktop, studio.mobile, studio.comparisonImage]) {
  assert.ok(fs.existsSync(path.join(root, 'public', image)), 'GitTrend Studio 이미지 누락 ' + image);
}
const { relay, reduction } = loadTs('lib/relay.ts');
assert.doesNotMatch(JSON.stringify([careers, projects, entries]), /Relay|90\.1%/);
assert.equal(relay.github, 'https://github.com/starzzangna/relay-deploy-monitor');
assert.equal(relay.demo, 'https://relay-deploy-monitor.starzzangna.chatgpt.site/');
assert.equal(relay.benchmark, relay.github + '/blob/main/docs/benchmark.json');
assert.equal(relay.detail, '/projects/relay');
assert.ok(fs.existsSync(path.join(root, 'app', relay.detail, 'page.tsx')));
for (const image of [relay.dashboard, relay.mobile]) {
  assert.ok(fs.existsSync(path.join(root, 'public', image)), 'Relay 이미지 누락 ' + image);
}
assert.deepEqual([relay.normal, relay.virtual, reduction], [312.1, 30.9, '90.1']);
for (const career of careers) {
  for (const group of career.responsibilities.filter(group => group.title !== '구축 서비스')) {
    const parsed = parser.parseProjectGroup(group);
    assert.equal(parsed.summary.length, 3, `경력 구성 누락: ${group.title}`);
    ['해결 과제:', '담당 업무:', '품질 개선:'].forEach((label, index) => assert.ok(parsed.summary[index].startsWith(label)));
    const entry = entries.find(item => item.company === career.company && item.title === resume.formatResumeTitle(group.title));
    assert.ok(entry);
    assert.equal(Array.from(entry.bullets).join('\n'), Array.from(parsed.summary).join('\n'));
    assert.equal(entry.outcome, parsed.outcomes[0] ?? null);
  }
}
for (const project of projects) {
  const entry = entries.find(item => item.title === resume.formatResumeTitle(project.title));
  assert.ok(entry, `웹 이력서 누락: ${project.slug}`);
  const group = careers[0].responsibilities.find(item => item.title === project.title);
  assert.equal(entry.bullets.length, 3);
  assert.equal(Array.from(entry.bullets).join('\n'), Array.from(group.items.slice(1, 4)).join('\n'));
  assert.equal(entry.outcome, parser.parseProjectGroup(group).outcomes[0] ?? null);
}
const draftUi = fs.readFileSync(path.join(root, 'components/career-resume-workbench.tsx'), 'utf8');
assert.ok(draftUi.includes('portfolio-v2:career-resume-draft:v1'), 'v1의 로컬 초안을 덮어쓰면 안 됩니다.');
console.log(`프로젝트 ${projects.length}건·경력 ${entries.length}건: 상세 구성·경력 4개 항목·웹 이력서·문서 일치 검증 통과`);
