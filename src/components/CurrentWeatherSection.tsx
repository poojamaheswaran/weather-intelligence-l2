import {
  CloudRain,
  Droplets,
  Sunrise,
  Sunset,
  Thermometer,
  Wind,
} from 'lucide-react';
import type { WeatherDashboardData } from '../types/weather';
import { formatCoordinates, getWeatherCondition } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherSectionProps {
  data: WeatherDashboardData;
}

export function CurrentWeatherSection({ data }: CurrentWeatherSectionProps) {
  const { location, current, daily, timezoneAbbreviation } = data;
  const condition = getWeatherCondition(current.weatherCode);
  const today = daily[0];

  const locationLine = [location.admin1, location.country]
    .filter((part) => part && part !== location.name)
    .join(', ');

  const metrics = [
    {
      label: 'Feels like',
      value: `${current.feelsLike.toFixed(1)}°C`,
      icon: Thermometer,
    },
    {
      label: 'Humidity',
      value: `${current.humidity}%`,
      icon: Droplets,
    },
    {
      label: 'Wind speed',
      value: `${current.windSpeed.toFixed(1)} km/h`,
      icon: Wind,
    },
    {
      label: 'Precipitation',
      value: `${current.precipitation.toFixed(1)} mm`,
      icon: CloudRain,
    },
    {
      label: 'Sunrise',
      value: today?.sunrise ?? '—',
      icon: Sunrise,
    },
    {
      label: 'Sunset',
      value: today?.sunset ?? '—',
      icon: Sunset,
    },
  ];

  return (
    <section
      aria-labelledby="current-weather-heading"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">
            Current Conditions
            <span aria-hidden="true"> · </span>
            <span className="font-mono">{timezoneAbbreviation}</span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono">
              {formatCoordinates(location.latitude, location.longitude)}
            </span>
          </p>
          <h2
            id="current-weather-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance"
          >
            {location.name}
            {locationLine ? (
              <span className="font-medium text-slate-500">, {locationLine}</span>
            ) : null}
          </h2>

          <div className="mt-5 flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-50 border border-slate-200">
                <WeatherIcon
                  code={current.weatherCode}
                  isDay={current.isDay}
                  className="h-8 w-8"
                />
              </div>
              <span className="text-5xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-6xl">
                {Math.round(current.temperature)}°C
              </span>
            </div>

            <div className="border-l border-slate-200 pl-5">
              <p className="text-base font-semibold text-slate-900">
                {condition.label}
              </p>
              {today ? (
                <p className="mt-0.5 text-sm text-slate-500 tabular-nums">
                  High {Math.round(today.tempMax)}°C
                  <span aria-hidden="true"> · </span>
                  Low {Math.round(today.tempMin)}°C
                  <span aria-hidden="true"> · </span>
                  Rain chance {today.precipitationProbability}%
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-slate-200 pt-6 sm:grid-cols-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className="min-w-[110px]">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Icon className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>{metric.label}</span>
                </dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">
                  {metric.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
