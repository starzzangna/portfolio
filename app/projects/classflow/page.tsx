import type { Metadata } from 'next';
import Image from 'next/image';

import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { boardReduction, classflow } from '@/lib/classflow';

export const metadata: Metadata = {
  title: 'ClassFlow · 실시간 강의실',
  description: 'WebRTC 수업에서 연결 장애 후 판서와 채팅을 복원하고 중복 출석을 방지한 설계와 판서 좌표 전송량을 측정한 과정입니다.',
};

export default function ClassFlowPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 pb-8 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">ClassFlow · 실시간 강의실</h1>
          <p className="mt-4">
            강사와 수강생이 화상으로 대화하면서 같은 교안에 필기하고 곡선을 움직이는 강의실입니다.
            React 화면부터 WebRTC 연결 관리, 출석과 판서를 동기화하는 서버까지 구현했습니다.
          </p>
          <p className="my-4 text-sm">React · TypeScript · Forma UI · WebRTC · WebSocket · Node.js · SQLite · D1</p>
          <PersonalLinks project={classflow} />
        </div>
        <Image priority src={withBasePath(classflow.lesson)} width={1366} height={850}
          alt="베지어 곡선 교안, 판서 도구, 참가자와 질문을 한 화면에 배치한 체험 강의실"
          sizes="(max-width: 1023px) 95vw, 580px" className="w-full rounded-xl border" />
      </header>
      <CaseOverview
        problem="수업 중 연결이 끊기면 같은 수강생이 출석부에 두 번 기록되거나 이전 연결의 퇴장 처리가 새 연결에 영향을 줄 수 있었습니다."
        decision="참가자의 신원과 매번 달라지는 연결을 따로 관리하고, 수업에 복귀할 때 서버가 마지막으로 확인한 상태를 기준으로 삼았습니다."
        action="복귀 키로 기존 참가자를 찾고 연결마다 새 식별자를 부여했습니다. 종료 요청과 영상 연결 신호를 처리하기 전에 현재 연결인지 확인했습니다."
        effect="두 브라우저에서 연결을 끊고 복구한 뒤 출석부에 수강생이 한 번만 남고, 연결 중단 중에 온 질문과 기존 판서를 다시 볼 수 있었습니다."
      />
      <section className="border-t py-7">
        <h2>화상 통화와 수업 기록의 복구 방식을 나눴습니다</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-bold">영상과 음성은 브라우저끼리 전송</h3>
            <p className="mt-2">최대 6명 규모에 맞춰 참가자끼리 WebRTC로 연결했습니다. 두 사람이 동시에 연결을 제안하지 않도록 ID 순서로 제안자를 정했습니다.
              마이크·카메라·화면 공유용 송신 채널을 미리 만들고 장치를 바꿀 때는 replaceTrack으로 트랙만 교체했습니다.</p>
            <a className="all-projects mt-2" href={classflow.media}>WebRTC 연결 코드</a>
          </div>
          <div>
            <h3 className="font-bold">판서와 채팅은 서버에서 복원</h3>
            <p className="mt-2">소켓이 끊기면 기존 트랙과 연결을 정리하고 0.8초부터 최대 8초 간격으로 재시도합니다.
              공개 데모에서 입장 전 WSS 연결이 실패하면 HTTPS로 전환합니다. 수업 상태를 복원한 뒤 장치는 사용자가 직접 다시 켭니다.</p>
            <a className="all-projects mt-2" href={classflow.recovery}>소켓 재연결 코드</a>
          </div>
        </div>
      </section>
      <section className="border-t py-7">
        <h2>조절점 이동 30회, 판서 데이터 전송량 {boardReduction} 절감</h2>
        <p className="mt-3">곡선을 드래그할 때 변하는 값은 조절점 위치입니다. 화면에는 움직임을 즉시 반영하고,
          로컬 Node.js 서버는 참가자 목록과 채팅을 매번 다시 보내는 대신 이동한 점의 번호와 좌표를 담은 메시지를 보냈습니다.</p>
        <figure className="my-5 space-y-4 rounded-xl border p-5">
          {([['전체 수업 상태', classflow.full], ['조절점 변경 메시지', classflow.delta]] as const).map(([label, size]) => (
            <div key={label}>
              <div className="flex flex-wrap justify-between gap-x-3 font-semibold">
                <span>{label}</span><span className="tabular-nums">{size.toLocaleString('ko-KR')}바이트</span>
              </div>
              <div aria-hidden="true" className="mt-1.5 h-3 rounded-full bg-[var(--border)]">
                <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: (size / classflow.full) * 100 + '%' }} />
              </div>
            </div>
          ))}
          <figcaption className="text-sm text-[var(--muted-foreground)]">
            강사 1명과 채팅 1건이 있는 기본 교안에서 수신자 1명 기준으로 측정했습니다.
            같은 이동을 매번 전체 상태로 직렬화한 기준값과 실제 수신한 변경 메시지의 UTF-8 JSON 합계를 비교했습니다.
          </figcaption>
        </figure>
        <p>이 실험에서 영상·음성, 압축, 통신 헤더는 제외했습니다. 공개 데모는 여러 서버에서 수업을 복구할 수 있도록 D1에 상태를 저장하고,
          버전이 달라지면 전체 상태를 전달합니다.</p>
        <a className="all-projects mt-2" href={classflow.benchmark}>전송량 측정과 서버 재시작 테스트</a>
      </section>
      <section className="grid items-center gap-6 border-t py-7 md:grid-cols-[1fr_15rem]">
        <div>
          <h2>재입장한 수강생의 출석 시간은 어떻게 계산할까?</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5">
            <li><strong>입장</strong> 시 서버가 발급한 복귀 키를 탭에 보관합니다. 초대 링크에는 수업 ID만 담아 강사 권한을 분리했습니다.</li>
            <li><strong>퇴장</strong> 시 접속한 구간만 누적합니다. 같은 연결에서 종료 알림이 두 번 와도 참여 시간을 다시 더하지 않습니다.</li>
            <li><strong>복귀</strong> 시 같은 탭의 키로 기존 출석 행을 찾아 새 구간을 시작합니다. 탭을 닫아 키를 잃으면 이전 역할과 기록을 이어받을 수 없습니다.</li>
          </ol>
          <div className="my-3 flex flex-wrap gap-x-5">
            <a className="all-projects" href={classflow.presence}>출석 집계 코드</a>
            <a className="all-projects" href={classflow.checks}>브라우저 검증 코드</a>
          </div>
          <h3 className="mt-5 font-bold">데모에서 확인하는 방법</h3>
          <p className="mt-2">새 수업을 만들고 ‘초대하기’에서 수강생 화면을 여세요. 한쪽에서 판서한 뒤 수강생 탭을 새로고침하면
            판서와 참여자 수가 유지됩니다. ‘참여자’ 탭에서 출석 기록을 확인할 수 있습니다.</p>
          <p className="mt-3 text-sm">공개 데모에서 Chrome 가상 장치로 영상·음성 수신을 검증했습니다. 직접 연결이 어려운 네트워크의 TURN 중계는 검증하지 않았습니다.</p>
        </div>
        <Image src={withBasePath(classflow.attendance)} width={390} height={844} sizes="240px"
          alt="모바일 체험 강의실의 참여자 탭에서 이름별 누적 참여 시간과 손들기 상태를 확인하는 화면"
          className="mx-auto w-full max-w-60 rounded-xl border" />
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
        <DocumentLink href="/#classflow" className="all-projects">포트폴리오의 ClassFlow로 돌아가기</DocumentLink>
        <PersonalLinks project={classflow} />
      </div>
    </article>
  );
}
