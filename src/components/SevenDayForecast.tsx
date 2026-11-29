import { Droplets } from 'lucide-react';
import type { DailyForecastItem } from '../types/weather';
import { getWeatherCondition } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

interface SevenDayForecastProps {
  daily: DailyForecastItem[];
}

export function SevenDayForecast({ daily }: SevenDayForecastProps) {
  return (
    <section aria-labelledby="seven-day-heading">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2
          id="seven-day-heading"
          className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl"
        >
          Seven-Day Forecast
        </h2>
        <p className="text-xs text-slate-500">
          Daily highs, lows, and peak precipitation probability
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
        {daily.map((day, idx) => {
          const condition = getWeatherCondition(day.weatherCode);
          return (
            <article
              key={day.date}
              className={`flex flex-col justify-between rounded-xl border bg-white p-4 transition-colors ${
                idx === 0
                  ? 'border-sky-300 bg-sky-50/30'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 lg:block">
                  <p className="text-sm font-semibold text-slate-900">
                    {day.dayName}
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums">
                    {day.formattedDate}
                  </p>
                </div>

                <div className="my-4 flex items-center gap-3 lg:flex-col lg:items-start lg:gap-2">
                  <WeatherIcon
                    code={day.weatherCode}
                    isDay={true}
                    className="h-7 w-7"
                  />
                  <p className="text-xs font-medium text-slate-600 line-clamp-2">
                    {condition.label}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <div className="flex items-baseline justify-between text-sm tabular-nums">
                  <span className="font-semibold text-slate-900">
                    {Math.round(day.tempMax)}°C
                  </span>
                  <span className="text-slate-500">
                    {Math.round(day.tempMin)}°C
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-1.5 text-xs text-sky-700 tabular-nums">
                  <Droplets className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{day.precipitationProbability}% rain</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
