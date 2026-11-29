import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { CurrentWeatherSection } from './components/CurrentWeatherSection';
import { DashboardSkeleton } from './components/DashboardSkeleton';
import { ErrorBanner } from './components/ErrorBanner';
import { Header } from './components/Header';
import { PlanningRecommendations } from './components/PlanningRecommendations';
import { SevenDayForecast } from './components/SevenDayForecast';
import { WeatherCharts } from './components/WeatherCharts';
import {
  WeatherApiError,
  fetchDefaultChennaiWeather,
  fetchWeatherByCoords,
  searchCities,
} from './services/weatherApi';
import type { WeatherErrorKind } from './services/weatherApi';
import type { CityLocation, WeatherDashboardData } from './types/weather';
import { generatePlanningRecommendations } from './utils/recommendations';

interface AppErrorState {
  kind: WeatherErrorKind;
  message: string;
}

type RetryAction =
  | { type: 'initial' }
  | { type: 'search'; query: string }
  | { type: 'city'; city: CityLocation };

export default function App() {
  const [query, setQuery] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [cityMatches, setCityMatches] = useState<CityLocation[]>([]);
  const [weatherData, setWeatherData] = useState<WeatherDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<AppErrorState | null>(null);
  const [lastAction, setLastAction] = useState<RetryAction>({ type: 'initial' });

  const abortControllerRef = useRef<AbortController | null>(null);

  const startRequest = useCallback(() => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    return controller.signal;
  }, []);

  const handleApiError = useCallback((err: unknown) => {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return;
    }
    if (err instanceof WeatherApiError) {
      setError({ kind: err.kind, message: err.message });
      return;
    }
    setError({
      kind: 'API_ERROR',
      message: 'An unexpected error occurred while retrieving weather data. Please try again.',
    });
  }, []);

  const loadInitialChennai = useCallback(async () => {
    const signal = startRequest();
    setIsLoading(true);
    setError(null);
    setLastAction({ type: 'initial' });

    try {
      const { data, matches } = await fetchDefaultChennaiWeather(signal);
      if (signal.aborted) return;
      setWeatherData(data);
      setCityMatches(matches);
    } catch (err) {
      if (signal.aborted) return;
      handleApiError(err);
    } finally {
      if (!signal.aborted) {
        setIsLoading(false);
      }
    }
  }, [handleApiError, startRequest]);

  useEffect(() => {
    void loadInitialChennai();
    return () => {
      abortControllerRef.current?.abort();
    };
  }, [loadInitialChennai]);

  const executeCitySearch = useCallback(
    async (rawQuery: string) => {
      const trimmed = rawQuery.trim();
      if (!trimmed) {
        setValidationError('Please enter a city name to search.');
        return;
      }

      setValidationError(null);
      setError(null);
      setIsLoading(true);
      setLastAction({ type: 'search', query: trimmed });

      const signal = startRequest();

      try {
        const matches = await searchCities(trimmed, signal);
        if (signal.aborted) return;
        const primaryCity = matches[0];
        const data = await fetchWeatherByCoords(primaryCity, signal);
        if (signal.aborted) return;
        setCityMatches(matches);
        setWeatherData(data);
      } catch (err) {
        if (signal.aborted) return;
        handleApiError(err);
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [handleApiError, startRequest]
  );

  const selectMatchedCity = useCallback(
    async (city: CityLocation) => {
      setValidationError(null);
      setError(null);
      setIsLoading(true);
      setLastAction({ type: 'city', city });

      const signal = startRequest();

      try {
        const data = await fetchWeatherByCoords(city, signal);
        if (signal.aborted) return;
        setWeatherData(data);
      } catch (err) {
        if (signal.aborted) return;
        handleApiError(err);
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [handleApiError, startRequest]
  );

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void executeCitySearch(query);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (validationError && value.trim().length > 0) {
      setValidationError(null);
    }
  };

  const handleRetry = () => {
    if (lastAction.type === 'initial') {
      void loadInitialChennai();
    } else if (lastAction.type === 'search') {
      void executeCitySearch(lastAction.query);
    } else {
      void selectMatchedCity(lastAction.city);
    }
  };

  const recommendations = useMemo(
    () => (weatherData ? generatePlanningRecommendations(weatherData) : []),
    [weatherData]
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header
        query={query}
        onQueryChange={handleQueryChange}
        onSearchSubmit={handleSearchSubmit}
        isLoading={isLoading}
        validationError={validationError}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {error ? (
          <ErrorBanner
            kind={error.kind}
            message={error.message}
            onRetry={handleRetry}
            isRetrying={isLoading}
          />
        ) : null}

        {cityMatches.length > 1 && !isLoading ? (
          <nav
            aria-label="Matching cities"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 pb-3 text-xs text-slate-500"
          >
            <span className="font-medium text-slate-600">Matching locations:</span>
            {cityMatches.map((city) => {
              const isSelected = weatherData?.location.id === city.id;
              const labelParts = [city.name, city.admin1, city.country].filter(
                (part, idx, arr) => Boolean(part) && arr.indexOf(part) === idx
              );
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => void selectMatchedCity(city)}
                  className={`whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    isSelected
                      ? 'font-semibold text-sky-700 underline underline-offset-4'
                      : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-4'
                  }`}
                >
                  {labelParts.join(', ')}
                </button>
              );
            })}
          </nav>
        ) : null}

        {isLoading ? (
          <DashboardSkeleton />
        ) : weatherData ? (
          <>
            <CurrentWeatherSection data={weatherData} />
            <SevenDayForecast daily={weatherData.daily} />
            <WeatherCharts daily={weatherData.daily} />
            <PlanningRecommendations recommendations={recommendations} />
          </>
        ) : null}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>Weather Intelligence · Smart Weather Insights &amp; Planning</span>
          <span>Live meteorological data provided by Open-Meteo</span>
        </div>
      </footer>
    </div>
  );
}
