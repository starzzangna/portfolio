import { forwardRef, type ComponentPropsWithoutRef } from 'react';

import { withBasePath } from '@/lib/app-path';

/** 초기 HTML과 브라우저에서 같은 주소를 사용하는 일반 문서 링크. */
export const DocumentLink = forwardRef<
  HTMLAnchorElement,
  ComponentPropsWithoutRef<'a'> & { href: string }
>(function DocumentLink({ href, ...rest }, ref) {
  return <a ref={ref} href={withBasePath(href)} {...rest} />;
});
