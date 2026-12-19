import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { boardReduction, classflow } from '@/lib/classflow';

export function ClassFlowProject() {
  return (
    <article id="classflow" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="classflow-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 · React · TypeScript · WebRTC</p>
        <h2 id="classflow-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={classflow.detail}>ClassFlow · 실시간 강의실</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          WebRTC로 화상·음성과 화면을 공유하고, 수업 상태는 서버에서 관리했습니다.
          연결이 끊기면 복귀 키로 기존 출석 기록을 찾아 중복 입장을 막고 판서와 채팅을 복원했습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">판서 좌표 전송량 {boardReduction} 절감</p>
        <p className="text-sm text-[var(--muted-foreground)]">
          로컬에서 조절점을 30회 이동했을 때, 전체 상태와 변경 좌표의 JSON 크기를 비교했습니다.
        </p>
        <DocumentLink href={classflow.detail} className="all-projects my-1">
          재접속 설계와 전송량 측정 보기 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={classflow} />
      </div>
      <Image src={withBasePath(classflow.lesson)} width={1366} height={850}
        alt="ClassFlow 체험 모드에서 베지어 곡선을 조작하며 판서와 채팅을 함께 보는 화면"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
