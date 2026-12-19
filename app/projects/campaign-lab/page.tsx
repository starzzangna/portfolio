import type { Metadata } from 'next';

import { CampaignLabPreview } from '@/components/campaign-lab-preview';
import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { campaignLab, lcp, photos } from '@/lib/campaign-lab';

export const metadata: Metadata = {
  title: 'Campaign Lab · 반응형 캠페인 편집기',
  description: 'Vue 3로 음료와 향수 캠페인의 UI를 설계하고, 미리보기 폭에 따라 레이아웃과 이미지 크기를 조정한 과정입니다.',
};

export default function CampaignLabPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header>
        <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · 1인 기획·디자인·개발</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Campaign Lab · 반응형 캠페인 편집기</h1>
        <p className="mt-4 max-w-3xl">
          기획자와 UI 개발자가 배너 문구와 상품 순서를 바꾸면서 모바일 줄바꿈과 체험 신청 흐름을 확인할 수 있는 편집기입니다.
          가상 브랜드 Morrow와 Nuage의 제품 사진은 이미지 생성 도구로 제작했습니다.
        </p>
        <p className="my-4 text-sm">Vue 3 · TypeScript · CSS 컨테이너 쿼리 · Forma UI 토큰 · Playwright</p>
        <PersonalLinks project={campaignLab} />
      </header>
      <CaseOverview
        problem="넓은 PC 브라우저에서도 편집 패널을 열면 미리보기 영역은 좁아집니다. 창 너비만 기준으로 삼으면 모바일 화면에 PC용 배너와 상품 세 열이 유지됩니다."
        decision="브랜드가 바뀌어도 같은 상품 선택과 신청 흐름을 쓰고, 제목과 사진의 배치는 캠페인이 실제로 차지하는 폭에 맞추기로 했습니다."
        action="Vue 컴포넌트에 브랜드별 문구와 스타일을 주입했습니다. 컨테이너 폭이 620px 미만이면 상품을 한 열로 바꾸고 모바일용 사진을 불러옵니다."
        effect={`Morrow의 로컬 모바일 실험에서 사진 4장의 이미지 전송량을 ${photos.reduction} 줄이고, 가장 큰 요소가 표시되는 시간(LCP)의 중앙값을 ${lcp.reduction} 단축했습니다.`}
      />
      <section className="border-t py-7">
        <h2 className="mb-4">같은 Vue 컴포넌트로 만든 두 브랜드</h2>
        <CampaignLabPreview />
        <p className="mt-5">
          <DocumentLink className="underline underline-offset-4" href="/projects/forma-ui">Forma UI</DocumentLink>에서 간격·초점·오류 색상 토큰을 가져오고,
          편집기와 신청 폼은 Vue 3로 구현했습니다. 브랜드별 CSS 변수는 캠페인 영역에만 적용해 편집 도구의 색상과 조작 방식은 유지했습니다.
        </p>
        <div className="flex flex-wrap gap-x-5">
          <a className="all-projects" href={campaignLab.implementation}>Vue 컴포넌트 코드</a>
          <a className="all-projects" href={campaignLab.styles}>반응형 스타일 코드</a>
        </div>
      </section>
      <section className="border-t py-7">
        <h2>모바일에서 필요한 크기의 사진만 전송하기</h2>
        <p className="mt-3">
          ResizeObserver로 읽은 미리보기 폭에 기기의 픽셀 비율을 반영해 이미지를 선택했습니다.
          390px 화면에서는 배너 폭을 1,050px에서 480px로, 상품 사진은 718px에서 360px로 줄이고 JPEG를 WebP로 변환했습니다.
        </p>
        <div className="my-5 grid gap-4 sm:grid-cols-2">
          {[photos, lcp].map(({ label, before, after, unit, reduction }) => (
            <figure key={label} className="rounded-xl border p-5">
              <figcaption className="mb-4 font-bold">{label} <span className="text-[var(--accent)]">{reduction} 감소</span></figcaption>
              {([['원본 JPEG', before], ['축소 WebP', after]] as const).map(([format, value]) => (
                <div key={format} className="mt-3">
                  <div className="flex flex-wrap justify-between gap-x-3 text-sm">
                    <span>{format}</span><strong className="tabular-nums">{value.toLocaleString('ko-KR')}{unit}</strong>
                  </div>
                  <div aria-hidden="true" className="mt-1 h-2 rounded-full bg-[var(--border)]">
                    <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: (value / before) * 100 + '%' }} />
                  </div>
                </div>
              ))}
            </figure>
          ))}
        </div>
        <p className="text-sm">
          Morrow 첫 진입 · 로컬 Chrome 390×844px · DPR 1 · 다운로드 4Mbps · 지연 40ms · 캐시 없이 조건별 5회.
          전송량은 배너 1장과 상품 사진 3장의 응답 본문 합계입니다. 모든 표본의 LCP 요소는 배너 사진이었습니다.
          수치는 해상도·포맷·압축 품질을 함께 바꾼 실험에 한정됩니다.
        </p>
        <div className="flex flex-wrap gap-x-5">
          <a className="all-projects" href={campaignLab.samples}>측정 원본 10건</a>
          <a className="all-projects" href={campaignLab.measure}>측정 재현 코드</a>
        </div>
      </section>
      <section className="border-t py-7">
        <h2>문구를 고쳐도 신청 흐름이 유지되는지 확인하기</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5">
          <li><strong>편집과 복원</strong> · 두 브랜드에서 제목을 각각 바꾸고 새로고침하면 브라우저가 저장한 초안을 브랜드별로 불러옵니다.</li>
          <li><strong>키보드 탐색</strong> · 섹션 순서를 바꿔도 이동 버튼에 초점이 남습니다. 모바일 편집창을 Esc로 닫으면 편집 버튼으로 돌아갑니다.</li>
          <li><strong>신청 오류</strong> · 고른 상품을 신청 폼에 반영하고, 잘못 입력하면 첫 오류 항목으로 초점을 옮깁니다. 체험용으로 이메일은 저장하거나 발송하지 않습니다.</li>
        </ol>
        <p className="mt-4">공개 데모에서 Chrome 테스트 12건을 통과했습니다. 두 브랜드의 PC·모바일 첫 화면 4종과 모바일 편집창에서 axe로 검사한 항목의 위반은 0건이었습니다.</p>
        <a className="all-projects" href={campaignLab.tests}>브라우저 검증 코드</a>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
        <DocumentLink href="/#campaign-lab" className="all-projects">포트폴리오의 Campaign Lab으로 돌아가기</DocumentLink>
        <PersonalLinks project={campaignLab} />
      </div>
    </article>
  );
}
