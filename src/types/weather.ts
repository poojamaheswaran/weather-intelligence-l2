export interface GeocodingApiResultItem {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
}

export interface GeocodingApiResponse {
  results?: GeocodingApiResultItem[];
}

export interface CityLocation {
  id: number;
  name: string;
  country: string;
  countryCode?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export interface ForecastApiResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  timezone_abbreviation: string;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: (number | null)[];
    sunrise: string[];
    sunset: string[];
  };
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  weatherCode: number;
  isDay: boolean;
}

export interface DailyForecastItem {
  date: string;
  dayName: string;
  shortDay: string;
  formattedDate: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipitationProbability: number;
  sunrise: string;
  sunset: string;
}

export interface WeatherDashboardData {
  location: CityLocation;
  timezone: string;
  timezoneAbbreviation: string;
  current: CurrentWeather;
  daily: DailyForecastItem[];
}

export type RecommendationLevel = 'advisory' | 'caution' | 'positive';

export interface PlanningRecommendation {
  id: string;
  category: string;
  title: string;
  detail: string;
  metricBasis: string;
  level: RecommendationLevel;
}
