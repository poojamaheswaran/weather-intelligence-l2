import type {
  CityLocation,
  ForecastApiResponse,
  GeocodingApiResponse,
  WeatherDashboardData,
} from '../types/weather';
import { formatIsoDateParts, formatLocalTime } from '../utils/weatherCodes';

const GEOCODING_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_ENDPOINT = 'https://api.open-meteo.com/v1/forecast';

export type WeatherErrorKind =
  | 'EMPTY_QUERY'
  | 'CITY_NOT_FOUND'
  | 'NETWORK_ERROR'
  | 'API_ERROR';

export class WeatherApiError extends Error {
  readonly kind: WeatherErrorKind;

  constructor(kind: WeatherErrorKind, message: string) {
    super(message);
    this.name = 'WeatherApiError';
    this.kind = kind;
  }
}

export async function searchCities(
  cityName: string,
  signal?: AbortSignal
): Promise<CityLocation[]> {
  const trimmed = cityName.trim();
  if (!trimmed) {
    throw new WeatherApiError(
      'EMPTY_QUERY',
      'Please enter a city name before searching.'
    );
  }

  const url = new URL(GEOCODING_ENDPOINT);
  url.searchParams.set('name', trimmed);
  url.searchParams.set('count', '5');
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  let response: Response;
  try {
    response = await fetch(url.toString(), { signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new WeatherApiError(
      'NETWORK_ERROR',
      'Unable to reach the geocoding service. Check your internet connection and try again.'
    );
  }

  if (!response.ok) {
    throw new WeatherApiError(
      'API_ERROR',
      `Geocoding service returned an error (HTTP ${response.status}). Please try again.`
    );
  }

  const payload = (await response.json()) as GeocodingApiResponse;
  const results = payload.results ?? [];

  if (results.length === 0) {
    throw new WeatherApiError(
      'CITY_NOT_FOUND',
      `No matching city found for "${trimmed}". Try checking the spelling or searching a nearby major city.`
    );
  }

  return results.map((item) => ({
    id: item.id,
    name: item.name,
    country: item.country ?? item.country_code ?? 'Unknown country',
    countryCode: item.country_code,
    admin1: item.admin1,
    latitude: item.latitude,
    longitude: item.longitude,
  }));
}

export async function fetchWeatherByCoords(
  location: CityLocation,
  signal?: AbortSignal
): Promise<WeatherDashboardData> {
  const url = new URL(FORECAST_ENDPOINT);
  url.searchParams.set('latitude', String(location.latitude));
  url.searchParams.set('longitude', String(location.longitude));
  url.searchParams.set(
    'current',
    'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m'
  );
  url.searchParams.set(
    'daily',
    'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset'
  );
  url.searchParams.set('timezone', 'auto');
  url.searchParams.set('forecast_days', '7');

  let response: Response;
  try {
    response = await fetch(url.toString(), { signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new WeatherApiError(
      'NETWORK_ERROR',
      'Unable to reach the weather forecast service. Check your internet connection and try again.'
    );
  }

  if (!response.ok) {
    throw new WeatherApiError(
      'API_ERROR',
      `Weather forecast service returned an error (HTTP ${response.status}). Please try again.`
    );
  }

  const payload = (await response.json()) as ForecastApiResponse;

  if (!payload.current || !payload.daily || !Array.isArray(payload.daily.time)) {
    throw new WeatherApiError(
      'API_ERROR',
      'Received an incomplete forecast response from Open-Meteo.'
    );
  }

  const daily = payload.daily.time.map((isoDate, index) => {
    const parts = formatIsoDateParts(isoDate, index);
    return {
      date: isoDate,
      dayName: parts.dayName,
      shortDay: parts.shortDay,
      formattedDate: parts.formattedDate,
      weatherCode: payload.daily.weather_code[index] ?? 0,
      tempMax: payload.daily.temperature_2m_max[index] ?? 0,
      tempMin: payload.daily.temperature_2m_min[index] ?? 0,
      precipitationProbability:
        payload.daily.precipitation_probability_max[index] ?? 0,
      sunrise: formatLocalTime(payload.daily.sunrise[index] ?? ''),
      sunset: formatLocalTime(payload.daily.sunset[index] ?? ''),
    };
  });

  return {
    location,
    timezone: payload.timezone,
    timezoneAbbreviation: payload.timezone_abbreviation,
    current: {
      time: payload.current.time,
      temperature: payload.current.temperature_2m,
      feelsLike: payload.current.apparent_temperature,
      humidity: payload.current.relative_humidity_2m,
      windSpeed: payload.current.wind_speed_10m,
      precipitation: payload.current.precipitation,
      weatherCode: payload.current.weather_code,
      isDay: payload.current.is_day === 1,
    },
    daily,
  };
}

export async function fetchDefaultChennaiWeather(
  signal?: AbortSignal
): Promise<{ data: WeatherDashboardData; matches: CityLocation[] }> {
  const matches = await searchCities('Chennai', signal);
  const chennaiIndia =
    matches.find(
      (city) =>
        city.countryCode?.toUpperCase() === 'IN' ||
        city.country.toLowerCase() === 'india'
    ) ?? matches[0];

  const data = await fetchWeatherByCoords(chennaiIndia, signal);
  return { data, matches };
}
