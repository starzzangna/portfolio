'use client';

import { forwardRef, type ComponentPropsWithoutRef } from 'react';

import { usePortfolioFocus } from '@/components/portfolio-focus';
import { withFocus } from '@/lib/portfolio-focus';
import { withBasePath } from '@/lib/app-path';

/** 배포 경로를 붙이기 전에 내부 링크에만 선택한 분야를 유지한다. */
export const DocumentLink = forwardRef<
  HTMLAnchorElement,
  ComponentPropsWithoutRef<'a'> & { href: string }
>(function DocumentLink({ href, ...rest }, ref) {
  const focus = usePortfolioFocus();
  return <a ref={ref} href={withBasePath(withFocus(href, focus))} {...rest} />;
});
