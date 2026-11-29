import { AlertCircle, RotateCw } from 'lucide-react';
import type { WeatherErrorKind } from '../services/weatherApi';

interface ErrorBannerProps {
  kind: WeatherErrorKind;
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
}

export function ErrorBanner({
  kind,
  message,
  onRetry,
  isRetrying,
}: ErrorBannerProps) {
  const title =
    kind === 'CITY_NOT_FOUND'
      ? 'City not found'
      : kind === 'NETWORK_ERROR'
        ? 'Connection issue'
        : 'Unable to load weather data';

  return (
    <div
      role="alert"
      className="flex flex-col gap-4 rounded-xl border border-red-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
          aria-hidden="true"
        />
        <div>
          <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
          <p className="mt-0.5 text-sm text-slate-600">{message}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
      >
        <RotateCw
          className={`h-4 w-4 ${isRetrying ? 'animate-spin' : ''}`}
          aria-hidden="true"
        />
        <span>Retry</span>
      </button>
    </div>
  );
}
