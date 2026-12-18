'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

import { CanvasProject } from '@/components/canvas-project';
import { DocumentLink } from '@/components/document-link';
import { FormaProject } from '@/components/forma-project';
import { GitTrendProject } from '@/components/gittrend-project';
import { usePortfolioFocus } from '@/components/portfolio-focus';
import { ProjectTabs } from '@/components/project-tabs';
import { RelayProject } from '@/components/relay-project';
import { StayFlowProject } from '@/components/stayflow-project';
import { canvasStudio } from '@/lib/canvas-studio';
import { stayflow } from '@/lib/stayflow';
import { withBasePath } from '@/lib/app-path';
import { forma } from '@/lib/forma-ui';
import { portfolioFocuses, readFocus, withFocus } from '@/lib/portfolio-focus';
import { featuredFeProjectSlugs, feProjects, focusSelections, profile } from '@/lib/site-data';
import type { FeProjectItem, PublishProjectItem } from '@/lib/types';

export function FeaturedWork({ publishing }: { publishing: PublishProjectItem[] }) {
  const focus = usePortfolioFocus();
  // 정적 HTML에서 분야별로 카드 순서가 바뀐 뒤 복귀 위치와 다음 Tab의 시작점을 맞춘다.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!['forma-ui', 'stayflow', 'canvas-studio'].includes(id) || focus !== readFocus(window.location.search)) return;
    const card = document.getElementById(id);
    card?.focus({ preventScroll: true });
    card?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, [focus]);

  const selection = focus === 'all' ? null : focusSelections[focus];
  const slugs = selection ? [...selection.featured, ...selection.more] : featuredFeProjectSlugs;
  const projects = slugs.map(slug => feProjects.find(item => item.slug === slug))
    .filter((item): item is FeProjectItem => !!item);
  const featured = projects.slice(0, 3);
  const primary = featured[0];
  const isPublishing = focus === 'publishing';
  const impacts = featured.flatMap(({ slug, impact }) => {
    // 디자인 시스템은 설계 과정 링크로 소개하고, 인증 실적은 실제 사례로 연결한다.
    if (isPublishing && slug === 'common-ui-design-system') {
      return [{ value: '인증 2건', label: '웹 접근성 심사 대응', href: '#accessibility' }];
    }
    return impact ? [{ ...impact, href: `/projects/fe/${slug}` }] : [];
  });
  const personal = focus === 'platform' ? ['relay', 'gittrend-studio'] : ['gittrend-studio', 'relay'];

  return (
    <div data-focus={focus}>
      <section id="profile" className="profile">
        <div>
          <nav className="focus-nav" aria-label="포트폴리오 분야">
            {portfolioFocuses.map(key => (
              <a key={key} href={withBasePath(withFocus('/', key))} aria-current={focus === key ? 'page' : undefined}>
                {key === 'all' ? '종합' : focusSelections[key].label}
              </a>
            ))}
          </nav>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]">
            {profile.name} <span className="inline-block font-medium">{isPublishing ? '시니어 웹퍼블리셔 · UI 개발자' : profile.role}</span>
          </h1>
          <p className="mt-1 font-semibold text-[var(--accent)]">
            {isPublishing ? 'HTML · SCSS · React · Storybook' : 'React · Next.js · TypeScript'}
          </p>
          <p className="mt-2 max-w-[39rem]">{selection?.intro ?? profile.intro}</p>
          <p className="mt-2 text-xs sm:text-sm text-[var(--muted-foreground)]">
            <span className="inline-block">타이드스퀘어 개발·퍼블리싱 병행 5년 1개월</span>{' · '}
            <span className="inline-block">전체 웹 경력 12년 7개월</span>
          </p>
          <div className="mt-1 flex flex-wrap gap-x-5">
            {primary?.spotlight && (
              <DocumentLink className="all-projects" href={`/projects/fe/${primary.slug}`}>
                {primary.spotlight.name} 설계 과정 보기
                <ArrowRight size={16} aria-hidden="true" />
              </DocumentLink>
            )}
            {focus === 'platform' && (
              <DocumentLink className="all-projects" href={canvasStudio.detail}>
                개인 프로젝트 · Canvas Studio 편집 이력과 복구 <ArrowRight size={16} aria-hidden="true" />
              </DocumentLink>
            )}
            {focus === 'commerce' && (
              <DocumentLink className="all-projects" href={stayflow.detail}>
                개인 프로젝트 · StayFlow 예약 오류 해결 <ArrowRight size={16} aria-hidden="true" />
              </DocumentLink>
            )}
            {isPublishing && (
              <DocumentLink className="all-projects" href={forma.detail}>
                개인 프로젝트 · Forma UI 접근성 검증 <ArrowRight size={16} aria-hidden="true" />
              </DocumentLink>
            )}
          </div>
        </div>
        <ul className="impact" aria-label="주요 실무 성과">
          {impacts.map(({ href, value, label }) => (
            <li key={href}>
              <DocumentLink href={href}>
                <strong>{value}</strong>
                <span>{label}</span>
                <ArrowUpRight aria-hidden="true" size={17} />
              </DocumentLink>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" aria-labelledby="selected-work" tabIndex={-1}>
        <div className="flex items-center justify-between gap-2">
          <h2 id="selected-work">대표 실무 프로젝트</h2>
          <DocumentLink className="all-projects" href="/projects">
            전체 프로젝트 <ArrowRight size={16} aria-hidden="true" />
          </DocumentLink>
        </div>
        <div className="work-grid">
          {featured.map(({ slug, spotlight, period }) => spotlight && (
            <article key={slug} className="work">
              <div className="work-preview">
                <Image src={withBasePath(spotlight.preview)} alt="" fill
                  sizes="(max-width: 760px) 95vw, (max-width: 1280px) 32vw, 386px"
                  className={spotlight.preview.endsWith('.svg') ? 'object-contain' : 'object-cover object-top'} />
              </div>
              <div className="work-body">
                <p className="text-xs tabular-nums text-[var(--muted-foreground)]">{period}</p>
                <h3>
                  <DocumentLink href={`/projects/fe/${slug}`}>
                    {spotlight.name}
                    <ArrowUpRight aria-hidden="true" size={21} />
                  </DocumentLink>
                </h3>
                <p className="work-result">{spotlight.result}</p>
                <p>{spotlight.problem} {spotlight.solution}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {isPublishing && (
        <section id="accessibility" tabIndex={-1} aria-labelledby="accessibility-title" className="home-section scroll-mt-24">
          <h2 id="accessibility-title">웹 접근성 실무 사례</h2>
          <div className="grid gap-6 border-y py-6 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-bold">비엔피이십일 · 웹 접근성 인증 2건</h3>
              <p>현대자동차그룹 글로벌 경영연구소와 KISDI 방송뉴미디어 통계정보시스템의 마크업을 담당하고 심사 요구사항을 반영해 두 사이트 모두 웹 접근성 인증 마크를 받았습니다.</p>
              <DocumentLink href="/projects/publish" className="all-projects">퍼블리싱 작업 모아 보기 <ArrowRight size={16} aria-hidden="true" /></DocumentLink>
            </div>
            <div>
              <h3 className="mb-2 font-bold">타이드스퀘어 · 배포 관리자 키보드 탐색</h3>
              <p>PC에서는 표로, 모바일에서는 카드로 배포 목록을 구성했습니다. 키보드로 작업 버튼을 찾을 수 있도록 포커스를 표시하고 사용자의 동작 줄이기 설정을 반영했습니다.</p>
              <DocumentLink href="/projects/fe/promotion-deployment-platform" className="all-projects">배포 관리자 구현 과정 보기 <ArrowRight size={16} aria-hidden="true" /></DocumentLink>
            </div>
          </div>
        </section>
      )}

      <section className="home-section" aria-labelledby="other-work">
        <h2 id="other-work">서비스 개발과 퍼블리싱</h2>
        <ProjectTabs
          feProjects={projects.slice(3)}
          publishProjects={publishing}
        />
      </section>

      {focus === 'commerce' && <div className="mt-7"><StayFlowProject /></div>}
      {isPublishing && <div className="mt-7"><FormaProject /></div>}
      <div className="mt-7"><CanvasProject publishing={isPublishing} /></div>
      {personal.map(id => id === 'relay' ? (
        <div key={id} id="relay" tabIndex={-1} className="mt-7"><RelayProject /></div>
      ) : (
        <div key={id} className="mt-7"><GitTrendProject /></div>
      ))}
      {!isPublishing && <div className="mt-7"><FormaProject /></div>}
      {focus !== 'commerce' && <div className="mt-7"><StayFlowProject /></div>}
    </div>
  );
}
