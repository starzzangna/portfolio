"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { DocumentLink } from "@/components/document-link";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { FeProjectItem, PublishProjectItem } from "@/lib/types";

export function ProjectTabs({
  feProjects,
  publishProjects,
}: {
  feProjects: FeProjectItem[];
  publishProjects: PublishProjectItem[];
}) {
  const [activeTab, setActiveTab] = useState<"fe" | "publish">("fe");
  const moreHref = activeTab === "fe" ? "/projects/fe" : "/projects/publish";

  return (
    <Tabs
      defaultValue="fe"
      className="w-full"
      value={activeTab}
      onValueChange={(value) => setActiveTab(value as "fe" | "publish")}
    >
      <div className="flex items-center justify-between gap-3 md:flex-row md:items-center md:justify-between">
        <TabsList className="w-fit self-start">
          <TabsTrigger value="fe">프론트엔드</TabsTrigger>
          <TabsTrigger value="publish">퍼블리싱</TabsTrigger>
        </TabsList>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-9 px-3 text-xs bg-[var(--soft-button-bg)] text-[var(--foreground)] hover:bg-[var(--soft-button-hover-bg)] md:h-10 md:px-5 md:text-sm"
        >
          <DocumentLink href={moreHref}>더 보기</DocumentLink>
        </Button>
      </div>
      <TabsContent value="fe" className="mt-5">
        <div className="grid gap-5 lg:grid-cols-3">
          {feProjects.map(({ slug, title, company, period, skills, scope, spotlight, serviceCase = spotlight }) => serviceCase && (
            <article key={slug} className="work work-body service-case">
              <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-medium text-[var(--muted-foreground)]">
                <span>{company}</span>
                <span className="tabular-nums">{period}</span>
              </div>
              <h3>
                <DocumentLink href={`/projects/fe/${slug}`} aria-label={`${title} 상세 보기`}>
                  {serviceCase.name}
                  <ArrowUpRight aria-hidden="true" className="shrink-0" size={20} />
                </DocumentLink>
              </h3>
              <p className="work-result"><span className="sr-only">성과 </span>{serviceCase.result}</p>
              <dl className="my-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-3 border-t border-[var(--border)] pt-4 text-[0.92rem]">
                <dt className="font-semibold">담당</dt>
                <dd>{scope}</dd>
                <dt className="font-semibold">문제</dt>
                <dd className="text-[var(--muted-foreground)]">{serviceCase.problem}</dd>
                <dt className="font-semibold">해결</dt>
                <dd>{serviceCase.solution}</dd>
              </dl>
              <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="사용 기술">
                {skills.slice(0, 4).map(skill => (
                  <li key={skill} className="rounded-md bg-[var(--surface)] px-2 py-1 text-xs text-[var(--muted-foreground)]">{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </TabsContent>
      <TabsContent value="publish">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {publishProjects.length ? (
            publishProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))
          ) : (
            <div className="rounded-[10px] border border-dashed border-[var(--border)] p-8 text-sm text-[var(--muted-foreground)]">
              Publish 데이터 연결이 잠시 지연되고 있습니다. 잠시 후 다시 시도해 주세요.
            </div>
          )}
        </div>
      </TabsContent>
    </Tabs>
  );
}
