import Image from 'next/image';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

import { CareerList } from '@/components/career-list';
import { DocumentLink } from '@/components/document-link';
import { ProjectTabs } from '@/components/project-tabs';
import { GitTrendProject } from '@/components/gittrend-project';
import { RelayProject } from '@/components/relay-project';
import { savedPercent } from '@/lib/gittrend-studio';
import { withBasePath } from '@/lib/app-path';
import { careers, getFeaturedProjects, profile, skillGroups } from '@/lib/site-data';
import type { FeProjectItem, PublishProjectItem } from '@/lib/types';

export default async function HomePage() {
  const projects = await getFeaturedProjects('fe', 6) as FeProjectItem[];
  const publishing = await getFeaturedProjects('publish', 8) as PublishProjectItem[];

  return (
    <div className="section-shell home pb-24">
      <section id="profile" className="profile">
        <div>
          <p className="text-xs sm:text-sm font-semibold text-[var(--accent)]">
            <span className="inline-block">전체 웹 경력 12년 7개월</span>{' · '}
            <span className="inline-block">타이드스퀘어 프론트엔드 개발·퍼블리싱 5년 1개월</span>
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]">
            {profile.name} <span className="inline-block font-medium">{profile.role}</span>
          </h1>
          <p className="mt-2 font-semibold tracking-wide">React · Next.js · TypeScript</p>
          <p className="mt-2 max-w-[39rem] text-[var(--muted-foreground)]">{profile.intro}</p>
          <nav aria-label="개인 프로젝트 바로가기" className="mt-1 flex flex-wrap gap-x-5">
            <a className="all-projects" href="#gittrend-studio">
              GitTrend Studio · 첫 화면 JSON {savedPercent}% 절감 <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="all-projects" href="#relay">
              Relay · 장애 복구 데모 <ArrowRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
        <ul className="impact">
          {projects.map(({ slug, impact }) => impact && (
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
                  className="object-cover object-top" />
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

      <div className="mt-7"><GitTrendProject /></div>
      <div id="relay" tabIndex={-1} className="mt-7">
        <RelayProject />
      </div>

      <section className="home-section" aria-labelledby="other-work">
        <h2 id="other-work">서비스 개발과 퍼블리싱</h2>
        <ProjectTabs
          feProjects={projects.slice(3)}
          publishProjects={publishing}
        />
      </section>

      <section id="careers" tabIndex={-1} className="home-section">
        <h2>경력</h2>
        <CareerList items={careers} />
      </section>

      <section id="skills" tabIndex={-1} className="home-section">
        <h2>기술 및 활용 경험</h2>
        <dl>
          {skillGroups.map(group => (
            <div key={group.category} className="grid gap-2 border-t py-4 sm:grid-cols-[12rem_1fr]">
              <dt className="font-semibold">{group.category}</dt>
              <dd className="text-[var(--muted-foreground)]">{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
