/** 배포 환경에서 지정한 경로만 사용한다. 루트의 초기 렌더링 경로가 /index일 수 있다. */
export function getPublicBasePath(): string {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '');
}

export function stripPublicBasePath(pathname: string): string {
  const base = getPublicBasePath();
  const path = base && (pathname === base || pathname.startsWith(`${base}/`))
    ? pathname.slice(base.length)
    : pathname;
  return !path || path === '/index' || path === '/index/' ? '/' : path;
}

export function isAppHomePathname(pathname: string): boolean {
  return stripPublicBasePath(pathname) === '/';
}

export function isInternalToolPath(pathname: string): boolean {
  const path = stripPublicBasePath(pathname);
  return path === '/lab/resume' || path.startsWith('/lab/resume/');
}

/** 내부 문서와 정적 파일에만 배포 경로를 한 번 붙인다. */
export function withBasePath(href: string): string {
  const base = getPublicBasePath();
  if (!base || !href.startsWith('/') || href.startsWith('//') ||
      href === base || href.startsWith(`${base}/`)) {
    return href;
  }
  return `${base}${href}`;
}
