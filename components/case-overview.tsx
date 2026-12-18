import { MetricText } from '@/components/metric-text';
import type { FeProjectItem } from '@/lib/types';

type Overview = Pick<FeProjectItem['caseStudy'], 'problem' | 'decision' | 'action' | 'effect'>;

export function CaseOverview({ problem, decision, action, effect }: Overview) {
  return (
    <dl className="case-overview" aria-label="문제 해결 과정">
      {[
        ['문제', problem],
        ['판단', decision],
        ['구현', action],
        ['성과', effect],
      ].map(([label, text]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd><MetricText text={text} /></dd>
        </div>
      ))}
    </dl>
  );
}
