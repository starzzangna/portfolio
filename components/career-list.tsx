'use client';

import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Trophy,
  Zap,
} from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { MetricText } from '@/components/metric-text';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  isServiceGroup,
  parseProjectGroup,
} from '@/lib/career-parse';
import type { CareerItem } from '@/lib/types';
import { feProjects } from '@/lib/site-data';

function resolveProjectHref(title: string) {
  const project = feProjects.find((item) => item.title === title);
  return project ? `/projects/fe/${project.slug}` : null;
}

export function CareerList({ items }: { items: CareerItem[] }) {
  return (
    <div className="grid gap-6">
      {items.map((item) => (
        <Collapsible key={`${item.company}-${item.period}`} className="group">
          <Card className="border-[var(--border)] bg-[var(--card)] transition-all hover:shadow-md">
            <CardContent className="p-0">
              <div className="flex flex-col gap-5 p-6 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <Badge className="bg-[color:color-mix(in_oklab,var(--surface)_88%,white)] text-[var(--foreground)]">
                    {item.role}
                  </Badge>
                  <h3 className="mt-4 text-2xl font-bold">{item.company}</h3>
                  <p
                    className={`mt-1 text-sm font-medium ${
                      item.period.includes("재직중")
                        ? "text-[var(--accent)]"
                        : "text-[var(--muted-foreground)]"
                    }`}
                  >
                    {item.period}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-[var(--muted-foreground)]">
                    {item.summary}
                  </p>
                  {item.skills?.length ? (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <Badge
                          key={skill}
                          className="border-[var(--border)] bg-transparent px-2 py-0 text-[10px] text-[var(--muted-foreground)]"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  ) : null}
                </div>
                <CollapsibleTrigger aria-label={`${item.company} 상세 업무 내역`} className="mx-auto inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2 text-sm font-bold transition-all hover:bg-[var(--surface)] md:mx-0">
                  상세 업무 내역
                  <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
              </div>

              <CollapsibleContent>
                <div className="space-y-8 border-t border-[var(--border)] bg-[color:color-mix(in_oklab,var(--background)_40%,transparent)] p-6">
                  {item.responsibilities.length ? (
                    <div className="flex items-center gap-2">
                      <Briefcase className="size-5 text-[var(--accent)]" />
                      <span className="text-sm font-bold uppercase tracking-widest text-[var(--foreground)]">
                        주요 업무
                      </span>
                    </div>
                  ) : null}
                  {item.responsibilities.map((group) => {
                    if (isServiceGroup(group)) {
                      return (
                        <Collapsible
                          key={group.title}
                          className="group/service space-y-4"
                        >
                          <CollapsibleTrigger className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-5 py-4 text-left transition-colors hover:bg-[var(--surface)]">
                            <div className="flex min-w-0 items-center gap-2">
                              <Briefcase className="size-5 shrink-0 text-[var(--accent)]" />
                              <span className="text-sm font-bold uppercase tracking-widest text-[var(--foreground)]">
                                {group.title}
                              </span>
                              <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-semibold text-[var(--muted-foreground)]">
                                {group.items.length}건
                              </span>
                            </div>
                            <ChevronDown className="size-4 shrink-0 text-[var(--muted-foreground)] transition-transform group-data-[state=open]/service:rotate-180" />
                          </CollapsibleTrigger>

                          <CollapsibleContent>
                            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                              <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                                {group.items.map((entry) => (
                                  <li
                                    key={entry}
                                    className="flex items-start gap-3 leading-7"
                                  >
                                    <span className="mt-2 size-1.5 rounded-full bg-[var(--accent)]" />
                                    <span>{entry}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </CollapsibleContent>
                        </Collapsible>
                      );
                    }

                    const parsed = parseProjectGroup(group);

                    return (
                      <section key={group.title} className="space-y-4">
                        <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                          {(() => {
                            const projectHref = resolveProjectHref(group.title);

                            return (
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-2">
                              <h4 className="text-lg font-bold leading-7 text-[var(--foreground)]">
                                {group.title}
                              </h4>
                              {projectHref ? (
                                <DocumentLink
                                  href={projectHref}
                                  aria-label={`${group.title} 관련 프로젝트로 이동`}
                                  className="inline-flex size-6 shrink-0 items-center justify-center self-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                >
                                  <ArrowUpRight className="size-3.5" />
                                </DocumentLink>
                              ) : null}
                            </div>
                            {parsed.period ? (
                              <span className="text-sm font-semibold text-[var(--accent)]">
                                {parsed.period}
                              </span>
                            ) : null}
                          </div>
                            );
                          })()}
                          {parsed.summary.length ? (
                            <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                              {parsed.summary.map((entry) => (
                                <li key={entry} className="flex gap-3 leading-7">
                                  <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                                  <span className="min-w-0 flex-1">
                                    {/^(해결 과제|담당 업무|품질 개선):/.test(entry) ? (
                                      <>
                                        <strong className="font-semibold text-[var(--foreground)]">{entry.slice(0, entry.indexOf(':'))}</strong>
                                        {entry.slice(entry.indexOf(':'))}
                                      </>
                                    ) : entry}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : null}

                          {parsed.outcomes.length ? (
                            <div className="space-y-3">
                              <div className="flex items-center gap-2">
                                <Trophy className="size-4 text-[var(--accent)]" />
                                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
                                  성과
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-3">
                                {parsed.outcomes.map((entry) => (
                                  <div
                                    key={entry}
                                    className="flex items-center gap-2 rounded-lg border border-[color:color-mix(in_oklab,var(--accent)_20%,var(--border))] bg-[color:color-mix(in_oklab,var(--accent)_8%,var(--card))] px-4 py-2"
                                  >
                                    <Zap className="size-4 text-[var(--accent)]" />
                                    <span className="text-sm font-medium text-[var(--foreground)]">
                                      <MetricText text={entry} />
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : null}
                        </div>
                      </section>
                    );
                  })}
                </div>
              </CollapsibleContent>
            </CardContent>
          </Card>
        </Collapsible>
      ))}
    </div>
  );
}
