import { AlertTriangle, SearchX, Clock, Inbox } from 'lucide-react';
import type { ApiError } from '../types/github';

interface ErrorStateProps {
  error: ApiError;
  onRetry: () => void;
}

const errorConfig: Record<
  ApiError['type'],
  { icon: typeof AlertTriangle; iconColor: string; bgColor: string }
> = {
  not_found: { icon: SearchX, iconColor: 'text-gray-400', bgColor: 'bg-gray-50' },
  rate_limit: { icon: Clock, iconColor: 'text-amber-500', bgColor: 'bg-amber-50' },
  server_error: { icon: AlertTriangle, iconColor: 'text-red-500', bgColor: 'bg-red-50' },
  empty_profile: { icon: Inbox, iconColor: 'text-gray-400', bgColor: 'bg-gray-50' },
};

export default function ErrorState({ error, onRetry }: ErrorStateProps) {
  const config = errorConfig[error.type];
  const Icon = config.icon;

  return (
    <div className="mx-auto max-w-md py-24 text-center">
      <div
        className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${config.bgColor}`}
      >
        <Icon className={`h-7 w-7 ${config.iconColor}`} />
      </div>

      <h2 className="mt-5 text-lg font-semibold text-gray-900">{error.message}</h2>

      {error.details && (
        <p className="mt-2 text-sm leading-relaxed text-gray-500">{error.details}</p>
      )}

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800"
        id="try-again-button"
      >
        Try Again
      </button>
    </div>
  );
}
