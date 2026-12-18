import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { ArticleLink, PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { bytes, savedPercent, studio } from '@/lib/gittrend-studio';

export const metadata: Metadata = {
  title: studio.title,
  description: '주간 기록이 쌓여도 필요한 두 주만 읽고, URL로 당시의 프로젝트 비교표를 복원하도록 설계한 개인 프로젝트입니다.',
};

const cases = [
  {
    title: '검색해도 순위가 바뀌지 않게 했습니다',
    body: '검색 결과만 비교하면 상위 프로젝트가 필터에서 빠질 때 다른 프로젝트의 순위가 올라갑니다. 먼저 연속된 두 주의 원본 상위 10개를 소유자와 저장소 이름으로 대조하고, 순위 변동을 계산한 뒤 필터를 적용했습니다. 직전 주가 없으면 진입과 이탈 판정을 보류합니다.',
    label: '주간 비교 설계',
    href: studio.architecture,
  },
  {
    title: '주간 보고서가 수정돼도 같은 비교표를 복원합니다',
    body: '주차만 저장하면 같은 주의 수정본이 올라왔을 때 공유한 결과가 달라집니다. 두 주의 버전, 검색어, 언어·용도 필터, 정렬, 후보와 열린 화면을 URL에 저장했습니다. 브라우저 기록을 이용해 뒤로 가기와 새 창에서도 선택을 복원합니다.',
    article: <ArticleLink href={studio.article}>두 주의 버전을 URL에 고정한 이유</ArticleLink>,
  },
  {
    title: '주차 전환과 통신 실패를 구분했습니다',
    body: '주차를 빠르게 바꾸면 늦게 도착한 응답이 새 목록을 덮을 수 있습니다. AbortController로 이전 요청을 취소하고 화면에 맞는 버전만 렌더링합니다. 통신 실패 때는 URL에 후보를 유지해 다시 시도해도 선택이 남습니다.',
    label: '지연 응답과 재시도 테스트',
    href: studio.tests,
  },
];

export default function GitTrendPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · 1인 설계 및 개발</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{studio.title}</h1>
      <p className="mt-3 max-w-3xl">
        GitHub 인기 목록에서 고른 개발 도구 2~3개의 입출력과 도입 조건을 공식 문서와 함께 비교하는 서비스입니다.
      </p>
      <p className="mt-3 mb-5 text-sm font-semibold">React · TypeScript · Vite · Node.js · GitHub Actions · Playwright</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <PersonalLinks project={studio} />
        <a className="all-projects" href={studio.comparison}>
          두 도구 비교 예시 <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <CaseOverview
        problem="첫 화면에서 6주치 상세 문서를 모두 읽었고, 주간 보고서가 수정되면 공유한 비교표의 내용도 달라질 수 있었습니다."
        decision="추이 차트에는 주간 합계만 필요합니다. 비교에 사용한 두 주는 각각 정확한 버전을 보관해야 합니다."
        action="합계는 색인에 넣고 선택한 주와 직전 주의 상세 파일만 요청했습니다. 버전과 필터를 URL에 담고 주간 수집과 배포를 자동화했습니다."
        effect={`6주 60건 기준으로 첫 화면의 압축 전 JSON 조회량을 ${bytes(studio.archiveBytes)} B에서 ${bytes(studio.initialBytes)} B로 ${savedPercent}% 줄였습니다. 공유 주소로 당시 비교표를 다시 열 수 있습니다.`}
      />
      <section className="mt-9 grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <Image src={withBasePath(studio.desktop)} width={1440} height={960}
          sizes="(max-width: 1024px) 94vw, 620px" className="w-full rounded-xl border"
          alt="상위 10개 저장소의 주간 획득 스타 합계와 6주 추이, 순위 목록" />
        <div>
          <h2>첫 화면 JSON 조회량 <span className="text-[var(--accent)]">{savedPercent}% 절감</span></h2>
          <p className="mt-3">
            6주 추이 차트에는 주차별 합계만 필요합니다. 수집할 때 합계를 색인에 저장하고, 문서 발췌가 담긴 상세 파일은 선택한 주와 직전 주만 요청하도록 분리했습니다.
          </p>
          <dl className="my-5 space-y-4">
            {([['색인과 6주 전체', studio.archiveBytes], ['색인과 비교할 2주', studio.initialBytes]] as const).map(([label, size]) => (
              <div key={label} className="grid grid-cols-[1fr_auto] items-baseline gap-x-2">
                <dt className="text-sm font-semibold">{label}</dt>
                <dd className="contents font-bold tabular-nums">
                  <span>{bytes(size)}</span>
                  <span aria-hidden="true" className="col-span-2 mt-1.5 h-2 rounded-full bg-[var(--surface)]">
                    <span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: size / studio.archiveBytes * 100 + '%' }} />
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-sm">
            2026.11.09~12.14 주차의 60개 순위 기록으로 압축 전 JSON 파일 크기를 비교했습니다. 로딩 시간과 JS·폰트 용량은 측정에서 제외했습니다.
          </p>
          <div className="mt-2 flex flex-wrap gap-x-5">
            <a className="all-projects" href={studio.measurement}>측정 코드</a>
            <a className="all-projects" href={studio.evidence}>측정 조건과 결과</a>
          </div>
        </div>
      </section>
      <section className="mt-12 border-t pt-9">
        <h2>링크를 받은 사람도 같은 조건으로 비교하려면</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {cases.map(({ title, body, label, href, article }, index) => (
            <div key={title} className="flex flex-col rounded-2xl border bg-[var(--card)] p-5 sm:p-6">
              <span aria-hidden="true" className="text-sm font-bold text-[var(--accent)]">0{index + 1}</span>
              <h3 className="mt-2 text-lg font-bold leading-snug">{title}</h3>
              <p className="mt-3 mb-2">{body}</p>
              <div className="mt-auto">
                {article ?? <a className="all-projects" href={href}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a>}
              </div>
            </div>
          ))}
        </div>
        <figure className="mt-8 grid items-center gap-5 md:grid-cols-[1fr_24%]">
          <Image src={withBasePath(studio.comparisonImage)} width={1440} height={960}
            alt="데스크톱에서 context-mode와 icm-architect의 입력, 출력, 설치 조건과 주의점을 항목별로 비교한 표"
            sizes="(max-width: 768px) 94vw, 900px" className="w-full rounded-xl border" />
          <Image src={withBasePath(studio.mobile)} width={390} height={844}
            alt="모바일 세로 보기에서 context-mode의 입력에 연결된 README 18번째 줄을 펼친 화면"
            sizes="(max-width: 768px) 290px, 24vw" className="mx-auto w-full max-w-72 rounded-xl border" />
          <figcaption className="text-sm text-[var(--muted-foreground)] md:col-span-2">
            데스크톱에서는 항목별 표로, 모바일에서는 후보별로 읽을 수 있게 구성했습니다. 공개 데모에서 공유 주소를 새 창에 열어 같은 후보와 필터가 복원되고 원문을 펼칠 수 있는지 확인했습니다.
            <div>
              <a className="all-projects" href={studio.comparison}>비교표와 원문 근거 열기 <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </figcaption>
        </figure>
      </section>
      <section className="mt-10 rounded-2xl border bg-[var(--card)] p-5 sm:p-8">
        <h2>주간 스냅샷 저장부터 배포까지 자동화</h2>
        <p className="mt-3 max-w-4xl">
          매주 수요일 11시 15분에 GitHub Actions가 공개 보고서를 읽도록 설정했습니다. 주차와 상위 10개 범위를 검증한 뒤 내용 해시가 같으면 파일을 재사용하고, 수정본은 새 버전으로 저장합니다. 수집 실패나 빈 응답은 상태만 기록해 마지막 정상 목록을 유지합니다.
        </p>
        <p className="mt-3 max-w-4xl">
          수집과 배포를 한 워크플로로 연결해 갱신한 커밋이 린트·테스트·빌드를 통과하면 GitHub Pages에 배포합니다.
          수동 실행으로 동일한 자료를 다시 읽었을 때 조회 시각만 갱신되고 재배포까지 완료되는 것을 확인했습니다.
        </p>
        <a className="all-projects mt-2" href={studio.run}>수집부터 배포까지 실행 기록 <ArrowUpRight size={16} aria-hidden="true" /></a>
      </section>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <DocumentLink href="/projects/fe" className="all-projects">FE 프로젝트 목록</DocumentLink>
        <PersonalLinks project={studio} />
      </div>
    </article>
  );
}
