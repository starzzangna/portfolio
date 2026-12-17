'use client';

import Image from 'next/image';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { GitTrendProject } from '@/components/gittrend-project';
import { usePortfolioFocus } from '@/components/portfolio-focus';
import { ProjectTabs } from '@/components/project-tabs';
import { RelayProject } from '@/components/relay-project';
import { withBasePath } from '@/lib/app-path';
import { withFocus } from '@/lib/portfolio-focus';
import { featuredFeProjectSlugs, feProjects, focusSelections, profile } from '@/lib/site-data';
import type { FeProjectItem, PublishProjectItem } from '@/lib/types';

export function FeaturedWork({ publishing }: { publishing: PublishProjectItem[] }) {
  const focus = usePortfolioFocus();
  const selection = focus === 'all' ? null : focusSelections[focus];
  const slugs = selection ? [...selection.featured, ...selection.more] : featuredFeProjectSlugs;
  const projects = slugs.map(slug => feProjects.find(item => item.slug === slug))
    .filter((item): item is FeProjectItem => !!item);
  const metrics = selection
    ? selection.metrics.map((impact, i) => ({ slug: selection.featured[i], impact }))
    : projects.filter(item => item.impact);
  const personal = focus === 'platform' ? ['relay', 'gittrend-studio'] : ['gittrend-studio', 'relay'];

  return (
    <div data-focus={focus}>
      <section id="profile" className="profile">
        <div>
          <nav className="focus-nav" aria-label="포트폴리오 분야">
            {(['all', 'platform', 'commerce'] as const).map(key => (
              <a key={key} href={withBasePath(withFocus('/', key))} aria-current={focus === key ? 'page' : undefined}>
                {key === 'all' ? '종합' : focusSelections[key].label}
              </a>
            ))}
          </nav>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]">
            {profile.name} <span className="inline-block font-medium">{profile.role}</span>
          </h1>
          <p className="mt-1 font-semibold text-[var(--accent)]">React · Next.js · TypeScript</p>
          <p className="mt-2 max-w-[39rem]">{selection?.intro ?? profile.intro}</p>
          <p className="mt-2 text-xs sm:text-sm text-[var(--muted-foreground)]">
            <span className="inline-block">타이드스퀘어 개발·퍼블리싱 병행 5년 1개월</span>{' · '}
            <span className="inline-block">전체 웹 경력 12년 7개월</span>
          </p>
          <nav aria-label="개인 프로젝트 바로가기" className="personal-shortcuts mt-1 flex flex-wrap gap-x-4">
            {personal.slice(0, selection ? 1 : 2).map(id => (
              <a key={id} className="all-projects" href={'#' + id}>
                {id === 'relay' ? 'Relay · 장애 복구' : 'GitTrend Studio · 검색과 비교'}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <ul className="impact" aria-label="주요 실무 성과">
          {metrics.map(({ slug, impact }) => impact && (
            <li key={slug}>
              <DocumentLink href={`/projects/fe/${slug}`}>
                <strong>{impact.value}</strong>
                <span>{impact.label}</span>
                <ArrowUpRight aria-hidden="true" size={17} />
              </DocumentLink>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" aria-labelledby="selected-work" tabIndex={-1}>
        <div className="flex items-center justify-between gap-2">
          <h2 id="selected-work">대표 프로젝트</h2>
          <DocumentLink className="all-projects" href="/projects">
            전체 프로젝트 <ArrowRight size={16} aria-hidden="true" />
          </DocumentLink>
        </div>
        <div className="work-grid">
          {projects.slice(0, 3).map(({ slug, spotlight, period }) => spotlight && (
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

      {personal.map(id => id === 'relay' ? (
        <div key={id} id="relay" tabIndex={-1} className="mt-7"><RelayProject /></div>
      ) : (
        <div key={id} className="mt-7"><GitTrendProject /></div>
      ))}

      <section className="home-section" aria-labelledby="other-work">
        <h2 id="other-work">서비스 개발과 퍼블리싱</h2>
        <ProjectTabs
          feProjects={projects.slice(3)}
          publishProjects={publishing}
        />
      </section>
    </div>
  );
}
