import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { forma } from '@/lib/forma-ui';

export const metadata: Metadata = {
  title: 'Forma UI · React 디자인 시스템',
  description: '숙소 예약과 시안 편집에 공통으로 쓰는 React UI를 설계하고 키보드 탐색과 오류 복구를 검증한 개인 프로젝트입니다.',
};

const previews = [
  [forma.stayflow, 'StayFlow · 숙소 예약', '여행지와 객실 유형을 선택하고 결제 방식과 예약 알림을 설정합니다.'],
  [forma.canvas, 'Canvas Studio · 시안 편집', '같은 입력·선택 컴포넌트로 프로젝트 이름과 화면 크기, 내보내기 형식을 지정합니다.'],
] as const;

export default function FormaPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · 1인 설계 및 개발</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Forma UI · React 디자인 시스템</h1>
      <p className="mt-4 max-w-3xl">
        숙소 예약과 시안 편집에서 같은 키보드 조작을 지원하는 React 디자인 시스템입니다.
      </p>
      <div className="my-5"><PersonalLinks project={forma} /></div>
      <CaseOverview
        problem="숙소 예약과 시안 편집에서 입력창을 따로 만들면 같은 오류에도 키보드 초점이 다른 곳으로 이동할 수 있었습니다."
        decision="브랜드는 달라도 입력 오류를 고치고 요청을 다시 보내는 조작은 같아야 합니다."
        action="색상과 모서리 모양은 CSS 변수로 바꾸고 오류 설명과 초점 처리는 React 컴포넌트에 모았습니다."
        effect="공통 컴포넌트 12종 중 StayFlow에 8종, Canvas Studio에 9종을 적용했습니다. Storybook 예시 20건을 포함한 브라우저 테스트 33건을 통과했습니다."
      />
      <section className="border-t pt-7">
        <h2>브랜드가 바뀌어도 같은 방식으로 조작하려면</h2>
        <p className="mt-3 max-w-4xl">
          컴포넌트는 입력과 초점 이동을 담당합니다.
          제품은 레이블과 선택지, 제출 규칙을 정합니다. 같은 화면에서 브랜드와 라이트·다크·고대비 모드를 바꿀 수 있습니다.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {previews.map(([src, title, caption]) => (
            <figure key={src}>
              <Image src={withBasePath(src)} width={1240} height={815} alt={title + ' 테마의 컴포넌트 탐색기'}
                className="w-full rounded-lg border" sizes="(max-width: 767px) 95vw, 560px" />
              <figcaption className="mt-3 text-sm"><strong className="block text-base">{title}</strong>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <div className="mt-4 flex flex-wrap gap-x-6">
        <DocumentLink href="/projects/canvas-studio" className="all-projects">Forma UI 9종을 적용한 Canvas Studio 키보드 편집 보기</DocumentLink>
        <DocumentLink href="/projects/stayflow" className="all-projects">Forma UI 8종을 적용한 StayFlow 예약 과정 보기</DocumentLink>
      </div>
      <section className="my-9 grid items-center gap-6 border-y py-8 md:grid-cols-[1fr_15rem]">
        <div>
          <h2>요청에 실패해도 키보드로 다시 시도할 수 있게</h2>
          <p className="mt-3">
            시안 내보내기 예시에서는 오류가 발생한 위치에 따라 다음 조작이 달라집니다.
            화면에 메시지를 띄울 때 키보드 초점도 다음 작업에 맞춰 옮겼습니다.
          </p>
          <ol className="mt-4 list-decimal space-y-3 pl-5">
            <li><strong>필수값 누락</strong> · 빈 이름으로 제출하면 입력란으로 초점을 옮깁니다.
              TextField는 aria-invalid와 aria-describedby로 오류 상태와 설명을 연결합니다.</li>
            <li><strong>요청 실패</strong> · 확인창을 열 때 기본 dialog의 showModal()로 배경 조작을 막습니다.
              요청이 실패하면 선택값을 유지하고 ‘다시 시도’ 버튼에 초점을 둡니다.</li>
            <li><strong>취소 또는 완료</strong> · Esc로 닫거나 재시도에 성공하면 ‘내보내기’ 버튼으로 돌아옵니다.
              처리 중 취소한 요청의 응답은 무시해 완료 안내가 뒤늦게 뜨지 않도록 했습니다.</li>
          </ol>
          <a href={forma.examples} className="all-projects mt-4">오류 복구 직접 해보기 <ArrowRight size={16} aria-hidden="true" /></a>
          <p className="text-sm">Canvas Studio를 선택하고 시안 이름을 입력한 뒤 ‘다음 요청에서 오류 재현’을 켜세요.
            예약과 내보내기는 브라우저에서만 동작하는 예시입니다.</p>
        </div>
        <Image src={withBasePath(forma.retry)} width={390} height={844}
          alt="모바일 다크 모드에서 입력값이 유지된다는 오류 안내와 다시 시도 버튼의 노란 초점 테두리"
          className="mx-auto w-full max-w-60 rounded-xl border" sizes="240px" />
      </section>
      <section>
        <h2>브라우저 테스트 33건 통과</h2>
        <p className="mt-3 max-w-4xl">
          2026년 12월 18일 기준으로 탐색기와 예시 폼 등 13건, Storybook 스토리 20건을 Playwright로 검증했습니다.
          화면 너비 320·390·768·1440px에서 검색과 상세 이동을 확인하고 두 브랜드에서 세 가지 테마를 검사했습니다.
          GitHub Actions에서 검사가 통과해야 탐색기와 Storybook을 함께 배포합니다.
        </p>
        <p className="mt-3 max-w-4xl">
          axe가 검사한 화면과 컴포넌트 예시에서 자동으로 감지한 위반은 0건이었습니다.
          화면 읽기 프로그램의 발화 순서와 모바일 실기기 조작은 추가 검증이 필요합니다.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <a className="all-projects" href={forma.report}>접근성 검증 기록</a>
          <a className="all-projects" href={forma.tests}>테스트 코드</a>
          <a className="all-projects" href={forma.run}>GitHub Actions 실행 결과</a>
        </div>
      </section>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
        <DocumentLink href="/#forma-ui" className="all-projects">포트폴리오의 Forma UI로 돌아가기</DocumentLink>
        <PersonalLinks project={forma} />
      </div>
    </article>
  );
}
