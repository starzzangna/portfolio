'use client';

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';
import { readFocus, type PortfolioFocus } from '@/lib/portfolio-focus';

const FocusContext = createContext<PortfolioFocus>('all');

function subscribe(notify: () => void) {
  window.addEventListener('popstate', notify);
  return () => window.removeEventListener('popstate', notify);
}

export function PortfolioFocusProvider({ children }: { children: ReactNode }) {
  // 정적 HTML과 첫 렌더는 동일하게 유지하고, 이후 현재 문서의 주소만 읽는다.
  const focus = useSyncExternalStore<PortfolioFocus>(
    subscribe, () => readFocus(window.location.search), () => 'all',
  );
  return <FocusContext.Provider value={focus}>{children}</FocusContext.Provider>;
}

export function usePortfolioFocus() {
  return useContext(FocusContext);
}
