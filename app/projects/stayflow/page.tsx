import type { Metadata } from 'next';
import Image from 'next/image';

import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { photoReduction, stayflow } from '@/lib/stayflow';

export const metadata: Metadata = {
  title: 'StayFlow · 제주 숙소 비교와 모의 예약',
  description: '마지막 객실의 동시 예약 오류를 해결하고 응답 유실과 통신 실패를 구분한 과정, 사진 전송량 측정 결과를 소개합니다.',
};

const recovery = [
  ['저장 전 통신 오류', '객실과 입력값을 유지합니다. 다시 시도하면 기존 요청 번호로 요금과 재고를 재검증합니다.'],
  ['저장 후 응답 유실', '‘예약 결과 확인’은 읽기 전용입니다. 같은 요청 번호의 기록이 없어도 새 예약을 만들지 않습니다.'],
  ['가격 변경', '기존 금액과 인상분, 새 총액을 보여 줍니다. 변경된 금액에 동의해야 예약을 확정합니다.'],
  ['객실 품절', '매진된 객실의 예약 버튼을 비활성화하고, 같은 일정에 예약할 수 있는 다른 객실로 안내합니다.'],
];

export default function StayFlowPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 pb-8 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">StayFlow · 제주 숙소 예약</h1>
          <p className="mt-4">
            숙소 12곳의 객실 36개를 검색하고 최대 3개까지 비교하는 모의 예약 서비스입니다.
            비교할 때 본 요금이 바뀌거나 예약 도중 응답이 끊겨도 사용자가 다음 행동을 선택할 수 있도록 설계했습니다.
          </p>
          <p className="my-4 text-sm">React · TypeScript · IndexedDB · Forma UI · Playwright</p>
          <PersonalLinks project={stayflow} />
        </div>
        <Image priority src={withBasePath(stayflow.desktop)} width={1440} height={950}
          alt="지역과 숙박 일정, 인원을 선택하고 객실별 평균 요금과 전체 요금을 확인하는 검색 결과"
          sizes="(max-width: 1023px) 95vw, 580px" className="w-full rounded-xl border" />
      </header>
      <section className="border-t py-8">
        <h2>남은 객실은 하나인데 두 탭 모두 예약 완료를 표시했습니다</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          <div>
            <h3 className="font-bold">발견 · 두 탭에서 동시 확정</h3>
            <p className="mt-2">GitHub Actions의 Chromium 테스트에서 두 탭이 같은 날짜의 마지막 패밀리 스위트를 동시에 요청했습니다.
              Web Locks로 localStorage 접근 순서를 정했지만 양쪽 모두 예약 완료를 표시했습니다.</p>
          </div>
          <div>
            <h3 className="font-bold">수정 · 한 번에 재고 확인과 저장</h3>
            <p className="mt-2">잠금을 얻으면 최신 내역을 읽을 수 있다는 가정을 없앴습니다.
              IndexedDB의 한 트랜잭션에서 날짜별 잔여 수량을 다시 계산하고 예약을 저장한 뒤, 트랜잭션이 완료돼야 성공을 표시했습니다.</p>
          </div>
          <div>
            <h3 className="font-bold text-[var(--accent)]">재검증 · 10회 모두 한 건만 확정</h3>
            <p className="mt-2">로컬 Chrome에서 같은 상황을 10회 반복했습니다. 매번 한 탭은 확정, 다른 탭은 품절이었고
              내역은 한 건이었습니다. 취소 후 같은 객실을 다시 선택할 수 있었습니다.</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <a className="all-projects" href={stayflow.fix}>수정 커밋</a>
          <a className="all-projects" href={stayflow.tests}>동시 예약 테스트 코드</a>
          <a className="all-projects" href={stayflow.run}>배포 전 검증 결과</a>
        </div>
      </section>
      <section className="grid items-center gap-7 border-y py-8 lg:grid-cols-2">
        <div>
          <h2>응답이 끊기면 다시 보낼까, 결과만 확인할까?</h2>
          <dl className="mt-4 grid gap-3">
            {recovery.map(([title, body]) => (
              <div key={title}>
                <dt className="font-bold">{title}</dt>
                <dd className="text-[var(--muted-foreground)]">{body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm">데모에서 ‘객실 보기’ → ‘예약하기’ → ‘예약 시나리오’로 각 상황을 재현할 수 있습니다.
            예약 내역은 같은 브라우저에만 저장되며 실제 결제나 외부 숙소 연동은 없습니다.</p>
        </div>
        <div className="mx-auto grid max-w-lg grid-cols-2 gap-3 sm:gap-5">
          {[[stayflow.compare, '두 객실의 총액과 조식·취소 조건 비교'], [stayflow.recover, '응답 유실 후 결과 확인 버튼으로 초점 이동']].map(([src, text]) => (
            <figure key={src}>
              <Image src={withBasePath(src)} alt={text} width={390} height={844} sizes="(max-width: 550px) 43vw, 245px" className="w-full rounded-xl border" />
              <figcaption className="mt-2 text-sm">{text}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="py-8">
        <h2>모바일 첫 화면 사진 전송량 {photoReduction(stayflow.photos[0])} 절감</h2>
        <p className="mt-3 max-w-4xl">작은 카드에도 너비 950px 사진이 전송됐습니다. 카드에 480px WebP를 추가하고
          srcset과 sizes로 표시 크기에 맞는 파일을 선택하도록 했습니다. 제주 배경도 모바일에서 960px 이미지를 사용할 수 있게 했습니다.</p>
        <div className="my-5 grid gap-4 sm:grid-cols-2">
          {stayflow.photos.map(photo => (
            <div key={photo.width} className="rounded-xl border p-4 tabular-nums">
              <h3 className="font-bold">{photo.width}px · 사진 {photo.count}장</h3>
              <strong className="text-xl text-[var(--accent)]">{photoReduction(photo)} 감소</strong>
              <p>{photo.before.toLocaleString('ko-KR')} B → {photo.after.toLocaleString('ko-KR')} B</p>
            </div>
          ))}
        </div>
        <p className="max-w-4xl text-sm">로컬 Chrome에서 화면별로 새 브라우저 세션을 열고 픽셀 비율을 1로 고정했습니다.
          스크롤 전 WebP 응답 본문 크기를 합산한 값이며 전체 페이지 로딩 시간은 측정하지 않았습니다.</p>
        <div className="flex flex-wrap gap-x-6">
          <a className="all-projects" href={stayflow.samples}>사진별 측정 원본</a>
          <a className="all-projects" href={stayflow.verification}>검증 방법과 범위</a>
        </div>
      </section>
      <section className="border-t py-7">
        <h2>객실 비교부터 예약 완료까지 키보드로 이동</h2>
        <p className="mt-3 max-w-4xl">직접 만든 Forma UI의 대화상자와 체크박스 등 8종을 사용했습니다.
          두 객실을 담은 뒤 Tab 한 번으로 비교표 바로가기에 접근하고, Esc로 닫으면 원래 위치로 돌아갑니다.
          예약을 복구하면 완료 제목으로 초점이 이동합니다.</p>
        <DocumentLink href="/projects/forma-ui" className="all-projects">Forma UI 설계 보기</DocumentLink>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-6">
        <DocumentLink href="/#stayflow" className="all-projects">포트폴리오의 StayFlow로 돌아가기</DocumentLink>
        <PersonalLinks project={stayflow} />
      </div>
    </article>
  );
}
