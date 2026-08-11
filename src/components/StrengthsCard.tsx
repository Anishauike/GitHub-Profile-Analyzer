import { CheckCircle2, AlertCircle } from 'lucide-react';
import type { StrengthItem, ImprovementItem } from '../types/github';

interface StrengthsCardProps {
  strengths: StrengthItem[];
  improvements: ImprovementItem[];
}

export default function StrengthsCard({ strengths, improvements }: StrengthsCardProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Strengths */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-900">Strengths</h3>
        <ul className="mt-4 space-y-3">
          {strengths.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
              <span className="text-sm leading-relaxed text-gray-600">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Areas to improve */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-900">Areas to Improve</h3>
        <ul className="mt-4 space-y-3">
          {improvements.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" />
              <span className="text-sm leading-relaxed text-gray-600">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
