import type { Metadata } from 'next';
import Image from 'next/image';

import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { canvasStudio as studio } from '@/lib/canvas-studio';

export const metadata: Metadata = {
  title: 'Canvas Studio · 배너 편집기',
  description: 'SVG 레이어의 드래그와 편집 이력을 분리하고 두 탭의 저장 충돌을 복구한 과정, Forma UI로 구현한 키보드 편집과 접근성 검증 결과입니다.',
};

export default function CanvasStudioPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 pb-8 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Canvas Studio · 배너 편집기</h1>
          <p className="mt-4">
            여행 기획전 포스터의 문구와 사진을 바꾸고 PNG·SVG로 내려받는 도구입니다.
          </p>
          <p className="my-4 text-sm">React · TypeScript · SVG · IndexedDB · Forma UI · Playwright</p>
          <PersonalLinks project={studio} />
        </div>
        <Image priority src={withBasePath(studio.desktop)} width={1366} height={850}
          alt="제주 여행 포스터의 부제목을 수정하고 오른쪽 속성 패널에서 좌표를 확인하는 모습"
          sizes="(max-width: 1023px) 95vw, 580px" className="w-full rounded-xl border" />
      </header>
      <CaseOverview
        problem="한 번의 드래그가 여러 편집 기록으로 남을 수 있고, 두 탭에서 작업하면 늦게 저장한 시안이 먼저 저장한 내용을 덮어쓸 수 있었습니다."
        decision="화면 갱신과 편집 확정을 분리하고, 마지막으로 읽은 버전이 달라지면 저장을 멈추기로 했습니다."
        action="SVG에 임시 좌표를 표시하다가 포인터를 놓을 때 이력을 확정했습니다. IndexedDB에서 버전을 대조하고 충돌한 시안은 JSON으로 내보낼 수 있게 했습니다."
        effect="Chrome에서 5회 모두 이동 이벤트 60건이 자동 저장 1회와 실행 취소 1단계로 남았습니다. 저장 충돌 후 백업 파일을 다시 열어 다른 탭의 수정 내용도 복원했습니다."
      />
      <section className="border-t py-8">
        <h2>드래그 한 번을 편집 한 단계로 기록했습니다</h2>
        <dl className="my-5 grid grid-cols-3 divide-x rounded-xl border py-4 text-center">
          {[
            ['이동 이벤트', '60건'], ['자동 저장', '1회'], ['실행 취소', '1단계'],
          ].map(([label, result]) => (
            <div key={label}>
              <dt className="text-sm text-[var(--muted-foreground)]">{label}</dt>
              <dd className="mt-1 text-2xl font-bold text-[var(--accent)] sm:text-3xl">{result}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="font-bold">이동 중에는 화면만 갱신</h3>
            <p className="mt-2">포인터가 움직일 때마다 이력을 쌓으면 실행 취소를 여러 번 눌러야 합니다.
              시작 좌표와 확대율을 고정하고 requestAnimationFrame에서 최신 위치만 SVG에 반영했습니다.</p>
          </div>
          <div>
            <h3 className="font-bold">놓을 때 위치 확정, Esc로 취소</h3>
            <p className="mt-2">포인터를 놓으면 최종 좌표를 한 단계로 기록하고 480ms 동안 추가 변경이 없을 때 저장합니다.
              이동 중 Esc를 누르거나 창이 초점을 잃으면 임시 좌표를 버립니다.</p>
          </div>
        </div>
        <p className="mt-4 text-sm">Chrome에서 제목을 오른쪽 74px, 아래 33px로 옮기는 실험을 5회 반복했습니다.
          매번 저장 버전이 1만큼 증가했고 실행 취소 한 번으로 원위치에 돌아왔습니다.</p>
        <div className="mt-2 flex flex-wrap gap-x-6">
          <a className="all-projects" href={studio.editor}>포인터 처리 코드</a>
          <a className="all-projects" href={studio.verification}>측정 조건과 결과</a>
        </div>
      </section>
      <section className="grid items-center gap-7 border-y py-8 lg:grid-cols-2">
        <div>
          <h2>두 탭에서 고친 시안을 모두 살리는 방법</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5">
            <li><strong>버전 비교.</strong> IndexedDB의 한 트랜잭션에서 최신 버전을 읽고 이 탭이 마지막으로 읽거나 저장한 버전과 같을 때만 기록합니다.</li>
            <li><strong>충돌 시 백업.</strong> 먼저 저장된 시안을 보호하고 다른 탭의 편집 내용은 메모리에 남깁니다. 사용자는 숨긴 레이어와 사진까지 포함한 작업 파일을 받을 수 있습니다.</li>
            <li><strong>복구 확인.</strong> 최신본의 부제목과 좌표가 그대로인지 확인한 뒤 JSON 백업을 다시 열어 다른 탭에서 변경한 제목도 복원했습니다.</li>
          </ol>
          <p className="mt-4 text-sm">자동 저장 범위는 같은 브라우저의 시안 한 건입니다. 충돌한 두 버전은 사용자가 선택해 엽니다.</p>
          <div className="mt-2 flex flex-wrap gap-x-6">
            <a className="all-projects" href={studio.storage}>저장 코드</a>
            <a className="all-projects" href={studio.recovery}>두 탭 복구 테스트</a>
          </div>
        </div>
        <Image src={withBasePath(studio.conflict)} width={1366} height={850}
          alt="저장 충돌 시 내 시안 내보내기와 변경을 버리고 최신본 불러오기를 제공하는 대화상자"
          sizes="(max-width: 1023px) 95vw, 580px" className="w-full rounded-xl border" />
      </section>
      <section className="grid items-center gap-7 py-8 lg:grid-cols-2">
        <div>
          <h2>마우스를 쓰지 않고 레이어를 편집하려면</h2>
          <p className="mt-3">직접 만든 Forma UI의 입력창·선택 상자·대화상자 등 9종을 적용했습니다.
            작은 화면에서는 레이어와 속성 패널을 대화상자로 열어 편집 공간을 확보했습니다.</p>
          <p className="mt-3">Tab과 Enter로 레이어를 선택하고 방향키로 1px, Shift와 함께 10px씩 이동할 수 있습니다.
            충돌 안내에서 내보내기로 넘어갈 때 사라지는 버튼의 초점을 새 대화상자의 닫기 버튼으로 옮겼습니다.</p>
          <p className="mt-3"><strong>Playwright 브라우저 테스트 22건 통과.</strong> 320~1440px의 다섯 너비에서 배치와 초점 복귀를 점검했습니다.
            axe 자동 검사는 편집기 두 화면(1440px·390px)과 모바일 내보내기(390px)에서 위반 0건이었습니다.</p>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <DocumentLink className="all-projects" href="/projects/forma-ui">Forma UI 설계 보기</DocumentLink>
            <a className="all-projects" href={studio.checks}>편집·접근성 테스트</a>
            <a className="all-projects" href={studio.run}>자동 검증 결과</a>
          </div>
        </div>
        <div className="mx-auto grid max-w-[26rem] grid-cols-2 gap-3">
          {[[studio.layers, '모바일 레이어 순서와 잠금 관리'], [studio.exported, 'PNG 2배 해상도 내보내기']].map(([src, label]) => (
            <figure key={src}>
              <Image src={withBasePath(src)} width={390} height={844} alt={label + ' 대화상자'}
                className="w-full rounded-lg border" sizes="(max-width: 480px) 44vw, 200px" />
              <figcaption className="mt-2 text-center text-sm">{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
        <DocumentLink href="/#canvas-studio" className="all-projects">포트폴리오의 Canvas Studio로 돌아가기</DocumentLink>
        <PersonalLinks project={studio} />
      </div>
    </article>
  );
}
