import { Loader2 } from 'lucide-react';

const steps = [
  'Fetching repositories',
  'Analyzing technologies',
  'Calculating developer metrics',
  'Generating profile insights',
];

interface LoadingStateProps {
  currentStep?: number;
}

export default function LoadingState({ currentStep = 0 }: LoadingStateProps) {
  return (
    <div className="mx-auto max-w-md py-24 text-center">
      <Loader2 className="mx-auto h-8 w-8 animate-spin text-gray-400" />
      <h2 className="mt-5 text-lg font-semibold text-gray-900">Analyzing GitHub Profile…</h2>

      <div className="mt-8 space-y-3 text-left">
        {steps.map((step, i) => (
          <div
            key={step}
            className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition-all ${
              i < currentStep
                ? 'bg-emerald-50 text-emerald-700'
                : i === currentStep
                  ? 'bg-gray-50 text-gray-900 font-medium'
                  : 'text-gray-400'
            }`}
          >
            {i < currentStep ? (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs text-white">
                ✓
              </span>
            ) : i === currentStep ? (
              <span className="relative flex h-5 w-5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gray-400 opacity-40" />
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-gray-600" />
              </span>
            ) : (
              <span className="flex h-5 w-5 items-center justify-center">
                <span className="inline-block h-2 w-2 rounded-full bg-gray-300" />
              </span>
            )}
            {step}
          </div>
        ))}
      </div>

      {/* Skeleton cards preview */}
      <div className="mt-10 grid grid-cols-2 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="animate-pulse rounded-lg border border-gray-100 bg-gray-50 p-4">
            <div className="h-3 w-16 rounded bg-gray-200" />
            <div className="mt-2 h-6 w-12 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
