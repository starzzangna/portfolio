export type PortfolioFocus = 'all' | 'platform' | 'commerce';

export function readFocus(search: string): PortfolioFocus {
  const values = new URLSearchParams(search).getAll('focus');
  const value = values[0];
  return values.length === 1 && (value === 'platform' || value === 'commerce') ? value : 'all';
}

// 사이트 내부 문서에만 분야를 전달한다. 해시, 외부 데모, 파일 URL은 변경하지 않는다.
export function withFocus(href: string, focus: PortfolioFocus): string {
  if (focus === 'all' || !/^\/(?:projects(?:\/[^?#]*)?)?(?:#|$)/.test(href)) return href;
  return href.replace(/^[^#]+/, path => path + '?focus=' + focus);
}
