export const portfolioFocuses = ['all', 'platform', 'commerce', 'publishing'] as const;
export type PortfolioFocus = typeof portfolioFocuses[number];

export function readFocus(search: string): PortfolioFocus {
  const values = new URLSearchParams(search).getAll('focus');
  if (values.length !== 1) return 'all';
  return portfolioFocuses.find(key => key === values[0]) ?? 'all';
}

// 사이트 내부 문서에만 분야를 전달한다. 해시, 외부 데모, 파일 URL은 변경하지 않는다.
export function withFocus(href: string, focus: PortfolioFocus): string {
  if (focus === 'all' || !/^\/(?:projects(?:\/[^?#]*)?)?(?:#|$)/.test(href)) return href;
  return href.replace(/^[^#]+/, path => path + '?focus=' + focus);
}
