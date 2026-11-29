import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';
import { getWeatherCondition } from '../utils/weatherCodes';

interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  className?: string;
}

export function WeatherIcon({
  code,
  isDay = true,
  className = 'h-6 w-6',
}: WeatherIconProps) {
  const { icon, label } = getWeatherCondition(code);

  switch (icon) {
    case 'clear':
      return isDay ? (
        <Sun className={`${className} text-amber-500`} aria-label={label} />
      ) : (
        <Moon className={`${className} text-slate-600`} aria-label={label} />
      );
    case 'partly-cloudy':
      return isDay ? (
        <CloudSun className={`${className} text-amber-500`} aria-label={label} />
      ) : (
        <Cloud className={`${className} text-slate-500`} aria-label={label} />
      );
    case 'cloudy':
      return <Cloud className={`${className} text-slate-500`} aria-label={label} />;
    case 'fog':
      return <CloudFog className={`${className} text-slate-400`} aria-label={label} />;
    case 'drizzle':
      return <CloudDrizzle className={`${className} text-sky-500`} aria-label={label} />;
    case 'rain':
    case 'freezing-rain':
      return <CloudRain className={`${className} text-sky-600`} aria-label={label} />;
    case 'snow':
      return <CloudSnow className={`${className} text-sky-400`} aria-label={label} />;
    case 'thunderstorm':
      return <CloudLightning className={`${className} text-amber-600`} aria-label={label} />;
    default:
      return <Cloud className={`${className} text-slate-500`} aria-label={label} />;
  }
}
