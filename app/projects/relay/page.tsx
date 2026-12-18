import type { Metadata } from 'next';
import Image from 'next/image';

import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { ArticleLink, PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { reduction, relay } from '@/lib/relay';

export const metadata: Metadata = {
  title: relay.title,
  description: '실시간 로그가 끊겼을 때 누락된 구간을 복구하는 설계와 합성 로그 1만 건의 렌더링 성능을 검증한 개인 프로젝트입니다.',
};

const decisions = [
  {
    title: '신호가 멈춰도 배포는 계속될 수 있습니다',
    text: '새 로그가 없는 시간과 통신 장애를 구분하기 위해 서버가 1초마다 연결 신호를 보냅니다. 3.2초 동안 신호가 없으면 배포 상태는 유지하고, 최소 1.5초 간격으로 HTTP 요청을 보내 새 로그만 가져옵니다. SSE가 복구되고 누락이 해소되면 주기적인 조회를 멈춥니다.',
  },
  {
    title: '4번이 먼저 도착해도 3번을 건너뛰지 않습니다',
    article: <ArticleLink href={relay.article}>1, 2, 4, 2, 3으로 도착한 로그를 복구하는 과정</ArticleLink>,
    text: '가장 큰 순번인 4를 기준으로 재조회하면 3번이 빠집니다. 그래서 1, 2, 4, 2 순서로 받으면 4번은 보관하고 중복된 2번은 버립니다. 2번 다음부터 다시 조회해 3번을 받으면 3번과 4번을 함께 표시합니다. 마지막 로그도 앞 순번이 모두 채워져야 수신 완료로 처리합니다.',
  },
  {
    title: '작업을 바꾸면 이전 요청의 응답을 버립니다',
    text: '작업 A의 응답이 늦어지면 작업 B를 연 뒤에도 A의 로그가 나타날 수 있습니다. 작업을 바꿀 때마다 이전 SSE 구독과 타이머를 정리하고 AbortController로 HTTP 요청을 취소했습니다. Playwright에서 A의 응답을 지연시킨 뒤 B의 로그만 남는지 확인했습니다.',
  },
];

export default function RelayPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · 1인 설계 및 개발</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{relay.title}</h1>
      <p className="mt-3 max-w-3xl">
        실무에서 겪은 통신 지연과 로그 누락을 합성 데이터로 재현하는 모의 배포 대시보드입니다.
      </p>
      <p className="mt-3 mb-5 text-sm font-semibold">React · TypeScript · SSE · Cloudflare Workers · D1 · Playwright</p>
      <PersonalLinks project={relay} />

      <CaseOverview
        problem="로그가 늦거나 순서가 바뀌면 진행 중인 배포가 멈춘 것처럼 보이고, 긴 목록에서는 화면 갱신도 느려졌습니다."
        decision="배포 상태와 로그 연결 상태를 분리했습니다. 검색에는 전체 이력이 필요하지만 화면에는 보이는 행만 있으면 됩니다."
        action="연속으로 받은 마지막 순번부터 누락을 채우고 중복을 걸렀습니다. 100행을 넘으면 화면 주변의 행만 그렸습니다."
        effect={`합성 로그 1만 건의 표시 시간이 ${relay.normal}ms에서 ${relay.virtual}ms로 ${reduction}% 줄었습니다. 로컬 Chrome에서 5회씩 측정한 중앙값이며 전송과 병합 시간은 제외했습니다.`}
      />
      <section className="mt-9 grid items-center gap-7 lg:grid-cols-[1.65fr_1fr]">
        <Image src={withBasePath(relay.dashboard)} alt="배포 목록에서 한 작업의 단계와 실시간 로그를 확인하는 화면"
          width={1440} height={915} sizes="(max-width: 1024px) 95vw, 740px" className="w-full rounded-xl border" />
        <div>
          <h2>데모에서 장애 복구 확인하기</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 marker:font-bold marker:text-[var(--accent)]">
            <li>진행 중인 배포를 선택합니다. 종료된 작업은 <strong>다시 실행</strong>을 누릅니다.</li>
            <li><strong>연결 중단</strong>을 누르면 약 3초 후 증분 조회로 바뀝니다. 실시간 신호가 끊겨도 새 로그가 이어집니다.</li>
            <li><strong>연결 복구</strong> 후 SSE 연결 표시가 돌아오고 증분 조회 횟수가 더 늘지 않는지 확인합니다.</li>
            <li><strong>중복 전송</strong>과 <strong>역순 전송</strong>을 누른 뒤 배포를 완료하면 1~24번 로그가 순서대로 남습니다.</li>
          </ol>
          <p className="mt-4 text-sm">모의 배포에서 SSE 신호만 중단합니다. 외부 서비스에 실제로 배포하지 않습니다.</p>
        </div>
      </section>

      <section className="mt-12 grid items-center gap-8 border-t pt-10 md:grid-cols-[1fr_15rem]">
        <div>
          <h2>로그를 잃지 않기 위한 세 가지 설계 결정</h2>
          {decisions.map(({ title, text, article }) => (
            <div key={title} className="mt-6 max-w-3xl">
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-1">{text}</p>
              {article}
            </div>
          ))}
          <div className="mt-3 flex flex-wrap gap-x-6">
            <a href={relay.architecture} className="all-projects">상태 전이도와 API 설계</a>
            <a href={relay.test} className="all-projects">장애 복구 테스트 코드</a>
          </div>
        </div>
        <Image src={withBasePath(relay.mobile)} width={390} height={844}
          alt="모바일에서 배포는 진행 중이고 로그는 증분 조회로 전환된 상태"
          className="mx-auto w-full max-w-64 rounded-xl border" />
      </section>

      <section className="mt-12 rounded-2xl border bg-[var(--card)] p-5 sm:p-8">
        <h2>합성 로그 1만 건의 표시 시간 {reduction}% 단축</h2>
        <p className="mt-3 max-w-3xl">
          긴 로그에서 화면 밖의 행까지 모두 렌더링하는 비용을 줄였습니다.
          100행까지는 일반 목록을 유지하고, 그보다 길면 화면 주변의 행만 렌더링합니다.
          전체 로그 데이터는 보관해 검색과 다운로드에 사용합니다.
        </p>
        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          {([['일반 목록', relay.normal, '10,000'], ['가상화 목록', relay.virtual, '15']] as const).map(([label, ms, count]) => (
            <div key={label}>
              <dt className="font-semibold">{label}</dt>
              <dd className="text-sm tabular-nums">
                <strong className="mr-3 text-2xl text-[var(--accent)]">{ms}ms</strong>DOM {count}행
                <div className="mt-2 h-2 rounded-full bg-[var(--surface)]" aria-hidden="true">
                  <div className="h-full rounded-full bg-[var(--accent)]" style={{width: `${ms / relay.normal * 100}%`}} />
                </div>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-4xl text-sm">
          로컬 Chrome(1440×900)에서 미리 병합한 로그로 각 방식을 한 번 예열한 뒤 순서를 바꿔 가며 5회씩 측정한 중앙값입니다.
          화면 변경 시작부터 두 번째 requestAnimationFrame 콜백까지 측정했으며, 네트워크 전송과 로그 병합 시간은 제외했습니다.
          두 방식 모두 병합 데이터에서 누락과 중복이 0건이었고 화면에 마지막 행이 보이는지 확인했습니다.
        </p>
        <a className="all-projects mt-2" href={relay.benchmark}>회차별 측정 원본 보기</a>
      </section>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <DocumentLink href="/projects/fe" className="all-projects">FE 프로젝트 목록</DocumentLink>
        <PersonalLinks project={relay} />
      </div>
    </article>
  );
}
