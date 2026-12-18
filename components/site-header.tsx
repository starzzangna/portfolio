'use client';

import { Github, Menu } from 'lucide-react';
import { useRef } from 'react';
import { usePathname } from 'next/navigation';

import { DocumentLink } from '@/components/document-link';

import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { isAppHomePathname } from '@/lib/app-path';
import { profile } from '@/lib/site-data';

const homeLinks = [
  { target: 'projects', label: '프로젝트' },
  { target: 'careers', label: '경력' },
  { target: 'skills', label: '기술' },
];

export function SiteHeader() {
  const menuTarget = useRef<string | null>(null);
  const onHome = isAppHomePathname(usePathname());

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[color:color-mix(in_oklab,var(--background)_82%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <DocumentLink href="/" className="flex min-w-0">
            <p className="min-w-0 text-sm font-bold uppercase tracking-[0.16em] text-[var(--foreground)] line-clamp-2 md:line-clamp-none">
              {profile.englishName}
            </p>
          </DocumentLink>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {homeLinks.map((link) => (
            <Button key={link.target} asChild variant="ghost" size="sm">
              <DocumentLink href={`/#${link.target}`}>
                {link.label}
              </DocumentLink>
            </Button>
          ))}
          {!onHome ? (
            <Button asChild variant="ghost" size="sm">
              <DocumentLink href="/projects">프로젝트 목록</DocumentLink>
            </Button>
          ) : null}
          <Button asChild variant="ghost" size="sm">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub 프로필"
              title="GitHub 프로필"
            >
              <Github className="size-4" />
            </a>
          </Button>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" aria-label="메뉴 열기">
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent
              className="overflow-y-auto"
              onCloseAutoFocus={(event) => {
                // 메뉴를 닫기만 한 경우에는 기존처럼 열기 버튼으로 복귀한다.
                const target = menuTarget.current;
                menuTarget.current = null;
                if (target && onHome) {
                  event.preventDefault();
                  // 브라우저가 앵커로 이동한 뒤 사용자가 누른 Tab을 뒤늦게 되돌리지 않는다.
                  const active = document.activeElement;
                  if (!active || active === document.body || active === document.documentElement) {
                    document.getElementById(target)?.focus({ preventScroll: true });
                  }
                }
              }}
            >
              <SheetTitle className="sr-only">모바일 메뉴</SheetTitle>
              <div className="mt-12 flex flex-col gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
                    빠른 이동
                  </p>
                  <SheetDescription className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                    보고 싶은 섹션과 프로젝트 페이지로 바로 이동할 수 있습니다.
                  </SheetDescription>
                </div>
                {homeLinks.map((link) => (
                  <SheetClose asChild key={link.target}>
                    <DocumentLink
                      href={`/#${link.target}`}
                      onClick={(event) => {
                        if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                          menuTarget.current = link.target;
                        }
                      }}
                      className="rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-4 py-3.5 text-base font-medium"
                    >
                      {link.label}
                    </DocumentLink>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <DocumentLink
                    href="/projects"
                    className="rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-4 py-3.5 text-base font-medium"
                  >
                    전체 프로젝트
                  </DocumentLink>
                </SheetClose>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-4 py-3.5 text-base font-medium"
                >
                  <Github className="size-4" />
                  GitHub
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
