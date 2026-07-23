import { DailyForecastDay, RecommendationItem, TemperatureUnit, WeatherIntelligenceSummary } from '../types/weather';

/**
 * WMO Weather Interpretation Codes (WW) mapping
 * Standard defined by World Meteorological Organization
 */
export interface WMOInfo {
  label: string;
  description: string;
  iconName: 'Sun' | 'CloudSun' | 'Cloud' | 'CloudFog' | 'CloudDrizzle' | 'CloudRain' | 'CloudSnow' | 'CloudLightning' | 'SunDim';
  colorClass: string;
  bgGradient: string;
}

export function getWMOInfo(code: number, isDay: boolean = true): WMOInfo {
  switch (code) {
    case 0:
      return {
        label: isDay ? 'Clear Sky' : 'Clear Night',
        description: 'Sunlight and clear skies',
        iconName: isDay ? 'Sun' : 'SunDim',
        colorClass: 'text-amber-500 dark:text-amber-400',
        bgGradient: 'from-amber-500/10 to-sky-500/10',
      };
    case 1:
      return {
        label: 'Mainly Clear',
        description: 'Mostly sunny with slight cloud cover',
        iconName: 'CloudSun',
        colorClass: 'text-amber-500 dark:text-amber-400',
        bgGradient: 'from-amber-400/10 to-blue-500/10',
      };
    case 2:
      return {
        label: 'Partly Cloudy',
        description: 'Scattered clouds and periodic sun',
        iconName: 'CloudSun',
        colorClass: 'text-sky-500 dark:text-sky-400',
        bgGradient: 'from-sky-400/10 to-slate-500/10',
      };
    case 3:
      return {
        label: 'Overcast',
        description: 'Dense overcast cloud cover',
        iconName: 'Cloud',
        colorClass: 'text-slate-500 dark:text-slate-400',
        bgGradient: 'from-slate-400/10 to-slate-600/10',
      };
    case 45:
    case 48:
      return {
        label: 'Foggy',
        description: 'Fog and depositing rime fog reducing visibility',
        iconName: 'CloudFog',
        colorClass: 'text-zinc-400 dark:text-zinc-300',
        bgGradient: 'from-zinc-400/10 to-slate-500/10',
      };
    case 51:
    case 53:
    case 55:
      return {
        label: 'Drizzle',
        description: 'Light to dense misting rainfall',
        iconName: 'CloudDrizzle',
        colorClass: 'text-teal-500 dark:text-teal-400',
        bgGradient: 'from-teal-500/10 to-sky-600/10',
      };
    case 56:
    case 57:
      return {
        label: 'Freezing Drizzle',
        description: 'Cold freezing drizzle',
        iconName: 'CloudDrizzle',
        colorClass: 'text-cyan-500 dark:text-cyan-400',
        bgGradient: 'from-cyan-500/10 to-blue-600/10',
      };
    case 61:
      return {
        label: 'Slight Rain',
        description: 'Light continuous rainfall',
        iconName: 'CloudRain',
        colorClass: 'text-blue-500 dark:text-blue-400',
        bgGradient: 'from-blue-500/10 to-indigo-600/10',
      };
    case 63:
      return {
        label: 'Moderate Rain',
        description: 'Steady rain showers',
        iconName: 'CloudRain',
        colorClass: 'text-blue-600 dark:text-blue-400',
        bgGradient: 'from-blue-600/10 to-indigo-700/10',
      };
    case 65:
      return {
        label: 'Heavy Rain',
        description: 'Heavy precipitation and downpours',
        iconName: 'CloudRain',
        colorClass: 'text-indigo-600 dark:text-indigo-400',
        bgGradient: 'from-indigo-600/10 to-purple-700/10',
      };
    case 66:
    case 67:
      return {
        label: 'Freezing Rain',
        description: 'Freezing rain icy conditions',
        iconName: 'CloudRain',
        colorClass: 'text-cyan-600 dark:text-cyan-400',
        bgGradient: 'from-cyan-600/10 to-blue-700/10',
      };
    case 71:
    case 73:
    case 75:
    case 77:
      return {
        label: 'Snowfall',
        description: 'Slight to heavy snow flurries',
        iconName: 'CloudSnow',
        colorClass: 'text-sky-300 dark:text-sky-200',
        bgGradient: 'from-sky-200/20 to-blue-300/20',
      };
    case 80:
    case 81:
    case 82:
      return {
        label: 'Rain Showers',
        description: 'Intermittent heavy rain showers',
        iconName: 'CloudRain',
        colorClass: 'text-blue-500 dark:text-blue-400',
        bgGradient: 'from-blue-500/10 to-sky-600/10',
      };
    case 85:
    case 86:
      return {
        label: 'Snow Showers',
        description: 'Intermittent snow showers',
        iconName: 'CloudSnow',
        colorClass: 'text-sky-300 dark:text-sky-200',
        bgGradient: 'from-sky-300/20 to-indigo-400/20',
      };
    case 95:
      return {
        label: 'Thunderstorm',
        description: 'Slight or moderate thunderstorm',
        iconName: 'CloudLightning',
        colorClass: 'text-purple-600 dark:text-purple-400',
        bgGradient: 'from-purple-600/10 to-amber-600/10',
      };
    case 96:
    case 99:
      return {
        label: 'Severe Thunderstorm',
        description: 'Thunderstorm with heavy hail and strong gusts',
        iconName: 'CloudLightning',
        colorClass: 'text-red-600 dark:text-red-400',
        bgGradient: 'from-red-600/10 to-purple-800/10',
      };
    default:
      return {
        label: 'Variable Conditions',
        description: 'Mixed weather conditions',
        iconName: 'Cloud',
        colorClass: 'text-slate-500 dark:text-slate-400',
        bgGradient: 'from-slate-400/10 to-slate-500/10',
      };
  }
}

/**
 * Temperature convert utility
 */
export function convertTemp(tempC: number, unit: TemperatureUnit): number {
  if (unit === 'F') {
    return Math.round((tempC * 9) / 5 + 32);
  }
  return Math.round(tempC);
}

export function formatTemp(tempC: number, unit: TemperatureUnit): string {
  const val = convertTemp(tempC, unit);
  return `${val}°${unit}`;
}

/**
 * Date Formatters
 */
export function formatDayName(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  const today = new Date();
  
  if (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  ) {
    return 'Today';
  }
  
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatDateShort(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatTimeHHMM(isoString: string): string {
  if (!isoString) return '--:--';
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return isoString;
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Weather Intelligence Algorithm
 * Formulates recommendations based on Open-Meteo current & daily parameters
 */
export function generateIntelligenceSummary(
  currentTemp: number, // in °C
  currentWind: number, // km/h
  currentCode: number,
  humidity: number,
  todayForecast?: DailyForecastDay
): WeatherIntelligenceSummary {
  const recommendations: RecommendationItem[] = [];
  const rainProb = todayForecast?.precipitationProbability ?? (currentCode >= 50 && currentCode <= 82 ? 80 : 10);
  const uvMax = todayForecast?.uvIndexMax ?? 5;
  const tempMax = todayForecast?.tempMax ?? currentTemp;

  // 1. Temperature Analysis (Explicit prompt rules)
  if (currentTemp >= 35 || tempMax >= 35) {
    recommendations.push({
      id: 'heat-warning',
      category: 'hydration',
      severity: 'alert',
      title: 'Extreme Heat Exposure',
      message: 'High temperatures above 35°C. Stay hydrated and avoid prolonged outdoor exposure.',
      iconName: 'Droplets',
    });
  } else if (currentTemp >= 30) {
    recommendations.push({
      id: 'warm-hydration',
      category: 'hydration',
      severity: 'warning',
      title: 'Warm Climate Alert',
      message: 'Warm conditions expected. Keep a water bottle handy and rest in shaded areas.',
      iconName: 'Droplets',
    });
  } else if (currentTemp <= 10) {
    recommendations.push({
      id: 'cold-layering',
      category: 'clothing',
      severity: 'warning',
      title: 'Chilly Temperatures',
      message: 'Temperatures under 10°C. Wear warm layers, jackets, and thermal clothing.',
      iconName: 'Shirt',
    });
  }

  // 2. Rain & Precipitation Analysis (Explicit prompt rules)
  if (rainProb >= 60 || (currentCode >= 60 && currentCode <= 82)) {
    recommendations.push({
      id: 'rain-alert',
      category: 'commute',
      severity: 'alert',
      title: 'High Precipitation Chance',
      message: `Rain probability at ${rainProb}%. Carry an umbrella and plan indoor activities.`,
      iconName: 'Umbrella',
    });
  } else if (rainProb >= 30) {
    recommendations.push({
      id: 'slight-rain',
      category: 'commute',
      severity: 'info',
      title: 'Possible Scattered Rain',
      message: `Moderate rain probability (${rainProb}%). Keep a compact umbrella or raincoat nearby.`,
      iconName: 'Umbrella',
    });
  }

  // 3. Wind Speed Analysis
  if (currentWind >= 35) {
    recommendations.push({
      id: 'high-wind',
      category: 'safety',
      severity: 'warning',
      title: 'Strong Wind Gusts',
      message: `Wind speeds reaching ${Math.round(currentWind)} km/h. Secure lightweight outdoor furniture and drive carefully.`,
      iconName: 'Wind',
    });
  }

  // 4. UV Index Recommendation
  if (uvMax >= 7) {
    recommendations.push({
      id: 'uv-high',
      category: 'safety',
      severity: 'warning',
      title: 'High UV Radiation',
      message: `UV Index reaching ${uvMax}. Apply SPF 30+ sunscreen, wear protective sunglasses and a wide hat.`,
      iconName: 'Sun',
    });
  }

  // 5. Pleasant Weather Detection (Explicit prompt rules)
  const isPleasantTemp = currentTemp >= 18 && currentTemp <= 28;
  const isLowRain = rainProb < 25;
  const isLowWind = currentWind < 25;

  if (isPleasantTemp && isLowRain && isLowWind && currentCode <= 3) {
    recommendations.push({
      id: 'pleasant-outdoor',
      category: 'activity',
      severity: 'success',
      title: 'Ideal Outdoor Weather',
      message: 'Pleasant weather with mild temperatures and clear atmosphere. Good day for outdoor activities, jogging, or a walk.',
      iconName: 'Smile',
    });
  }

  // 6. Thunderstorm warning
  if (currentCode >= 95) {
    recommendations.push({
      id: 'thunderstorm-alert',
      category: 'safety',
      severity: 'alert',
      title: 'Severe Thunderstorm Warning',
      message: 'Active thunderstorm detected. Stay indoors away from electrical appliances and windows.',
      iconName: 'Zap',
    });
  }

  // Fallback if no specific condition triggered
  if (recommendations.length === 0) {
    recommendations.push({
      id: 'general-mild',
      category: 'activity',
      severity: 'info',
      title: 'Standard Atmospheric Conditions',
      message: 'Moderate environmental conditions. Normal daily outdoor routines recommended.',
      iconName: 'Compass',
    });
  }

  // Calculate Outdoor Suitability Index Score (0 to 100)
  let outdoorScore = 85;

  // Deductions based on weather severity
  if (currentTemp > 35) outdoorScore -= 30;
  else if (currentTemp > 30) outdoorScore -= 10;
  else if (currentTemp < 5) outdoorScore -= 25;
  else if (currentTemp < 12) outdoorScore -= 10;

  if (rainProb > 70) outdoorScore -= 35;
  else if (rainProb > 40) outdoorScore -= 20;

  if (currentWind > 40) outdoorScore -= 25;
  else if (currentWind > 25) outdoorScore -= 10;

  if (currentCode >= 95) outdoorScore -= 45; // Thunderstorm
  else if (currentCode >= 61 && currentCode <= 67) outdoorScore -= 25; // Rain

  // Ensure bounded 0-100
  outdoorScore = Math.max(10, Math.min(100, outdoorScore));

  let outdoorScoreLabel = 'Excellent for Outdoors';
  if (outdoorScore < 40) outdoorScoreLabel = 'Poor for Outdoor Plans';
  else if (outdoorScore < 65) outdoorScoreLabel = 'Moderate / Fair Conditions';
  else if (outdoorScore < 80) outdoorScoreLabel = 'Good Outdoor Conditions';

  const wmo = getWMOInfo(currentCode);

  return {
    outdoorScore,
    outdoorScoreLabel,
    primaryCondition: wmo.label,
    recommendations,
  };
}
