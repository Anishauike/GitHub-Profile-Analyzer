import { useState } from 'react';
import { Info, X } from 'lucide-react';
import type { DeveloperScore } from '../types/github';

interface ScoreCardProps {
  score: DeveloperScore;
}

export default function ScoreCard({ score }: ScoreCardProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  const circumference = 2 * Math.PI * 54; // radius = 54
  const progress = (score.overall / score.maxScore) * circumference;
  const offset = circumference - progress;

  const getScoreColor = (value: number) => {
    if (value >= 80) return 'text-emerald-600';
    if (value >= 60) return 'text-blue-600';
    if (value >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  const getBarColor = (value: number) => {
    if (value >= 80) return 'bg-emerald-500';
    if (value >= 60) return 'bg-blue-500';
    if (value >= 40) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getRingColor = (value: number) => {
    if (value >= 80) return 'stroke-emerald-500';
    if (value >= 60) return 'stroke-blue-500';
    if (value >= 40) return 'stroke-amber-500';
    return 'stroke-red-500';
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900">Developer Score</h2>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowTooltip(!showTooltip)}
            className="rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
            aria-label="Score explanation"
          >
            <Info className="h-4 w-4" />
          </button>
          {showTooltip && (
            <div className="absolute right-0 top-8 z-10 w-72 rounded-lg border border-gray-200 bg-white p-4 shadow-lg">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">How is this calculated?</span>
                <button
                  type="button"
                  onClick={() => setShowTooltip(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="text-xs leading-relaxed text-gray-500">
                The Developer Score is calculated from measurable GitHub signals including repository
                quality, contribution consistency, technology diversity, and community engagement.
                All data is based on publicly available GitHub information.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Score ring */}
      <div className="mt-6 flex flex-col items-center">
        <div className="relative h-36 w-36">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#f3f4f6"
              strokeWidth="8"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              className={getRingColor(score.overall)}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: 'stroke-dashoffset 1s ease-out' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-bold ${getScoreColor(score.overall)}`}>
              {score.overall}
            </span>
            <span className="text-xs text-gray-400">/ {score.maxScore}</span>
          </div>
        </div>
        <p className="mt-3 text-sm font-medium text-gray-700">{score.label}</p>
      </div>

      {/* Categories */}
      <div className="mt-6 space-y-4">
        {score.categories.map((cat) => (
          <div key={cat.name}>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-sm text-gray-600">{cat.name}</span>
              <span className="text-sm font-medium text-gray-900">{cat.score}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
              <div
                className={`h-full rounded-full ${getBarColor(cat.score)}`}
                style={{
                  width: `${(cat.score / cat.maxScore) * 100}%`,
                  transition: 'width 1s ease-out',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
