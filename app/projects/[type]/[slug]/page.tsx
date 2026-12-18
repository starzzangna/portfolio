import type { Metadata } from 'next';
import { ArrowDown, ExternalLink } from 'lucide-react';
import { notFound } from 'next/navigation';

import { CaseOverview } from '@/components/case-overview';
import { MetricText } from '@/components/metric-text';
import { DocumentLink } from '@/components/document-link';
import { ProjectDetailGallery } from '@/components/project-detail-gallery';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getProjectDetail, getProjectsByType } from '@/lib/site-data';
import type { ProjectType } from '@/lib/types';

function isProjectType(value: string): value is ProjectType {
  return value === 'fe' || value === 'publish';
}

export async function generateStaticParams() {
  const types: ProjectType[] = ['fe', 'publish'];
  const params: { type: string; slug: string }[] = [];

  for (const type of types) {
    const projects = await getProjectsByType(type);
    for (const project of projects) {
      params.push({ type, slug: project.slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}): Promise<Metadata> {
  const { type, slug } = await params;

  if (!isProjectType(type)) {
    return {};
  }

  const project = await getProjectDetail(type, slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.title} | ${project.company}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}) {
  const { type, slug } = await params;

  if (!isProjectType(type)) {
    notFound();
  }

  const project = await getProjectDetail(type, slug);

  if (!project) {
    notFound();
  }

  const study = project.type === 'fe' ? project.caseStudy : null;
  const highlight = project.type === 'fe' ? project.spotlight ?? project.serviceCase : null;

  return (
    <article className="section-shell work-detail py-7 sm:py-10">
      <div className="case-heading">
        <p className="font-semibold text-[var(--accent)]">{project.company} · {project.period}</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">{highlight?.name ?? project.title}</h1>
        {project.type === 'fe' ? (
          <>
            <dl className="case-role">
              <div><dt>담당 범위</dt><dd>{project.scope}</dd></div>
              <div><dt>역할·협업</dt><dd>{project.teamSize}</dd></div>
            </dl>
            {highlight && <p className="case-lead">{highlight.result}</p>}
          </>
        ) : (
          <>
            <p className="mt-4">{project.summary}</p>
            {project.contribution !== 'N/A' && <p className="mt-2 font-semibold">퍼블리싱 기여도 {project.contribution}</p>}
          </>
        )}
      </div>

      {study && <CaseOverview {...study} />}
      {project.type === 'fe' && (
        <nav aria-label="사례 바로가기" className="flex flex-wrap gap-x-6">
          <a className="all-projects" href="#troubleshooting">기술적 문제와 해결 과정 보기 <ArrowDown size={16} aria-hidden="true" /></a>
          {project.detailGallery?.length ? (
            <a className="all-projects" href="#gallery">화면 자료 보기 <ArrowDown size={16} aria-hidden="true" /></a>
          ) : null}
        </nav>
      )}

      {study && project.type === 'fe' && (
        <section aria-labelledby="troubleshooting">
          <h2 id="troubleshooting" tabIndex={-1}>기술적 문제와 해결</h2>
          {project.troubleshooting.map(item => (
            <div className="case-issue" key={item.problem}>
              <h3>{item.problem}</h3>
              <p><MetricText text={item.solution} /></p>
            </div>
          ))}
          <details className="case-extra">
            <summary>기술 선택과 이유</summary>
            {study.choice.map((choice, i) => (
              <div className="case-issue" key={choice}>
                <h3>{choice}</h3>
                <p>{study.choiceReasons[i]}</p>
              </div>
            ))}
          </details>
          <details className="case-extra">
            <summary>세부 구현과 적용 범위</summary>
            {study.implementation.map(line => {
              const [label, ...body] = line.split(': ');
              return (
                <div key={line} className="case-issue">
                  {body.length > 0 && <h3>{label}</h3>}
                  <p><MetricText text={body.length ? body.join(': ') : line} /></p>
                </div>
              );
            })}
            {study.results.map(line => <p className="my-4" key={line}>{line}</p>)}
          </details>
        </section>
      )}

      {project.type === 'fe' && project.detailGallery?.length ? (
        <div id="gallery" tabIndex={-1}>
          <ProjectDetailGallery
            images={project.detailGallery}
            heading={project.detailGalleryHeading}
            dialogTitle={`${project.title} — 화면 갤러리`}
          />
        </div>
      ) : null}

      <section>
        <h2>사용 기술</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
        </div>
        {project.type === 'fe' && project.note && (
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">{project.note}</p>
        )}
      </section>
      <div className="flex flex-wrap justify-between gap-3 border-t pt-5">
        <DocumentLink className="all-projects" href="/#projects">대표 실무 프로젝트로 돌아가기</DocumentLink>
        <Button asChild variant="outline">
          <DocumentLink href={`/projects/${project.type}`}>목록으로</DocumentLink>
        </Button>
        {project.type === 'publish' && project.externalUrl && (
          <Button asChild>
            <DocumentLink href={project.externalUrl} target="_blank" rel="noopener noreferrer">
              원본 사이트 보기 <ExternalLink className="size-4" />
            </DocumentLink>
          </Button>
        )}
      </div>
    </article>
  );
}
