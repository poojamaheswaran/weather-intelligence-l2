import type {
  PlanningRecommendation,
  WeatherDashboardData,
} from '../types/weather';

export function generatePlanningRecommendations(
  data: WeatherDashboardData
): PlanningRecommendation[] {
  const { current, daily } = data;
  const today = daily[0];
  const todayRainProb = today?.precipitationProbability ?? 0;
  const todayMaxTemp = today?.tempMax ?? current.temperature;
  const todayMinTemp = today?.tempMin ?? current.temperature;

  const recommendations: PlanningRecommendation[] = [];

  // 1. Rain / Precipitation rule
  if (todayRainProb >= 50 || current.precipitation > 0) {
    const rainReason =
      current.precipitation > 0
        ? `Active precipitation (${current.precipitation.toFixed(1)} mm) and ${todayRainProb}% peak rain probability today.`
        : `Rain probability reaches ${todayRainProb}% today.`;

    recommendations.push({
      id: 'rain-umbrella',
      category: 'Precipitation',
      title: 'Carry an umbrella',
      detail:
        'Plan covered routes for commutes and keep rain protection handy when stepping out.',
      metricBasis: rainReason,
      level: todayRainProb >= 75 ? 'caution' : 'advisory',
    });
  } else if (todayRainProb >= 25) {
    recommendations.push({
      id: 'rain-light',
      category: 'Precipitation',
      title: 'Keep light rain gear nearby',
      detail:
        'Moderate chance of passing showers; check sky conditions before extended outdoor plans.',
      metricBasis: `Peak rain probability today is ${todayRainProb}%.`,
      level: 'advisory',
    });
  }

  // 2. Heat / Cold temperature rules
  if (
    current.temperature >= 32 ||
    current.feelsLike >= 34 ||
    todayMaxTemp >= 34
  ) {
    recommendations.push({
      id: 'temp-hydration',
      category: 'Temperature',
      title: 'Stay hydrated',
      detail:
        'Drink water regularly, wear light breathable fabrics, and avoid strenuous midday exposure.',
      metricBasis: `Current ${current.temperature.toFixed(1)}°C (feels like ${current.feelsLike.toFixed(1)}°C), daily high ${todayMaxTemp.toFixed(1)}°C.`,
      level: current.feelsLike >= 37 || todayMaxTemp >= 37 ? 'caution' : 'advisory',
    });
  } else if (current.temperature <= 12 || todayMinTemp <= 10) {
    recommendations.push({
      id: 'temp-layers',
      category: 'Temperature',
      title: 'Dress in warm layers',
      detail:
        'Cool ambient conditions expected; bring a jacket or sweater, especially for early morning and evening hours.',
      metricBasis: `Current ${current.temperature.toFixed(1)}°C with a daily low of ${todayMinTemp.toFixed(1)}°C.`,
      level: todayMinTemp <= 4 ? 'caution' : 'advisory',
    });
  }

  // 3. Wind rule
  if (current.windSpeed >= 25) {
    recommendations.push({
      id: 'wind-precaution',
      category: 'Wind',
      title: 'Take precautions outdoors',
      detail:
        'Expect brisk wind gusts; allow extra margin when cycling, driving high-profile vehicles, or securing outdoor items.',
      metricBasis: `Sustained wind speed measured at ${current.windSpeed.toFixed(1)} km/h.`,
      level: current.windSpeed >= 40 ? 'caution' : 'advisory',
    });
  }

  // 4. High humidity rule (only if warm & muggy)
  if (current.humidity >= 75 && current.temperature >= 25) {
    recommendations.push({
      id: 'humidity-comfort',
      category: 'Humidity',
      title: 'Expect humid conditions',
      detail:
        'Elevated moisture can make the air feel warmer than the thermometer reading during outdoor exertion.',
      metricBasis: `Relative humidity at ${current.humidity}% with feels-like temperature of ${current.feelsLike.toFixed(1)}°C.`,
      level: 'advisory',
    });
  }

  // 5. Severe thunderstorm code check (WMO 95, 96, 99)
  if ([95, 96, 99].includes(current.weatherCode) || [95, 96, 99].includes(today?.weatherCode ?? -1)) {
    recommendations.push({
      id: 'storm-safety',
      category: 'Storm Alert',
      title: 'Prioritize indoor shelter during storms',
      detail:
        'Thunderstorm activity is indicated in the forecast; postpone exposed outdoor errands until storms clear.',
      metricBasis: 'Thunderstorm weather code reported by Open-Meteo.',
      level: 'caution',
    });
  }

  // 6. Comfortable weather summary when conditions are mild and dry
  if (
    todayRainProb < 30 &&
    current.precipitation === 0 &&
    current.windSpeed < 25 &&
    current.temperature >= 16 &&
    current.temperature <= 30 &&
    ![95, 96, 99].includes(current.weatherCode)
  ) {
    recommendations.push({
      id: 'outdoor-comfortable',
      category: 'Outdoor Outlook',
      title: 'Good conditions for outdoor activities',
      detail:
        'Mild temperatures, low rain risk, and calm winds make today favorable for walking, errands, and outdoor plans.',
      metricBasis: `${current.temperature.toFixed(1)}°C · ${todayRainProb}% rain probability · ${current.windSpeed.toFixed(1)} km/h wind.`,
      level: 'positive',
    });
  }

  // 7. Weekly outlook note from actual 7-day data
  const wetDays = daily.filter((d) => d.precipitationProbability >= 60);
  if (wetDays.length >= 2) {
    recommendations.push({
      id: 'weekly-rain-window',
      category: '7-Day Outlook',
      title: `Wet weather across ${wetDays.length} upcoming days`,
      detail: `Highest rain chances fall on ${wetDays
        .slice(0, 3)
        .map((d) => `${d.shortDay} (${d.precipitationProbability}%)`)
        .join(', ')}. Schedule outdoor tasks on drier days.`,
      metricBasis: 'Derived from 7-day daily precipitation probability forecast.',
      level: 'advisory',
    });
  } else if (recommendations.length === 0) {
    recommendations.push({
      id: 'general-outlook',
      category: 'Daily Summary',
      title: 'Standard seasonal conditions',
      detail:
        'No extreme weather thresholds are triggered today. Plan outdoor schedules around daylight hours.',
      metricBasis: `${current.temperature.toFixed(1)}°C · ${current.humidity}% humidity · ${todayRainProb}% rain probability.`,
      level: 'positive',
    });
  }

  return recommendations;
}
