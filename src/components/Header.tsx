import { Loader2, Search } from 'lucide-react';
import type { FormEvent } from 'react';

interface HeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSearchSubmit: (event: FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  validationError: string | null;
}

export function Header({
  query,
  onQueryChange,
  onSearchSubmit,
  isLoading,
  validationError,
}: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Weather Intelligence
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Smart Weather Insights &amp; Planning
          </p>
        </div>

        <div className="w-full lg:max-w-md">
          <form
            onSubmit={onSearchSubmit}
            noValidate
            className="flex items-center gap-2"
            role="search"
            aria-label="Search city weather"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <label htmlFor="city-search-input" className="sr-only">
                City name
              </label>
              <input
                id="city-search-input"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search city (e.g. Chennai, Tokyo, London)"
                aria-invalid={Boolean(validationError)}
                aria-describedby={validationError ? 'city-search-error' : undefined}
                className={`h-11 w-full rounded-lg border bg-slate-50 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validationError
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                    : 'border-slate-200 focus:border-sky-600 focus:ring-sky-100'
                }`}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 text-sm font-medium text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:opacity-65 whitespace-nowrap"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Searching</span>
                </>
              ) : (
                <span>Search</span>
              )}
            </button>
          </form>
          {validationError ? (
            <p
              id="city-search-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {validationError}
            </p>
          ) : null}
        </div>
      </div>
    </header>
  );
}
