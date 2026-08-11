import { useState } from 'react';
import { Copy, Check, Shield } from 'lucide-react';
import type { RecruiterSnapshotData } from '../types/github';

interface RecruiterSnapshotProps {
  snapshot: RecruiterSnapshotData;
}

export default function RecruiterSnapshot({ snapshot }: RecruiterSnapshotProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `Recruiter Snapshot\n\n${snapshot.summary}\n\nTechnical Focus: ${snapshot.technicalFocus.join(', ')}\nProfile Strength: ${snapshot.profileStrength}\nGitHub Score: ${snapshot.score} / 100`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for environments where clipboard API is unavailable
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getStrengthColor = (strength: string) => {
    switch (strength.toLowerCase()) {
      case 'strong':
        return 'text-emerald-700 bg-emerald-50';
      case 'moderate':
        return 'text-blue-700 bg-blue-50';
      case 'developing':
        return 'text-amber-700 bg-amber-50';
      default:
        return 'text-gray-700 bg-gray-50';
    }
  };

  return (
    <div className="rounded-xl border-2 border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900">
            <Shield className="h-4 w-4 text-white" />
          </div>
          <h2 className="text-base font-semibold text-gray-900">Recruiter Snapshot</h2>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition-all hover:bg-gray-50 active:scale-95"
          id="copy-snapshot-button"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy Snapshot
            </>
          )}
        </button>
      </div>

      {/* Summary */}
      <blockquote className="mt-5 border-l-2 border-gray-200 pl-4 text-sm leading-relaxed text-gray-600">
        {snapshot.summary}
      </blockquote>

      {/* Details */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {/* Technical Focus */}
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            Technical Focus
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {snapshot.technicalFocus.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Profile Strength */}
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            Profile Strength
          </p>
          <span
            className={`mt-2 inline-block rounded-md px-2.5 py-1 text-xs font-semibold ${getStrengthColor(snapshot.profileStrength)}`}
          >
            {snapshot.profileStrength}
          </span>
        </div>

        {/* Score */}
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            GitHub Score
          </p>
          <p className="mt-2 text-lg font-semibold text-gray-900">
            {snapshot.score} <span className="text-sm font-normal text-gray-400">/ 100</span>
          </p>
        </div>
      </div>
    </div>
  );
}
