export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  country?: string;
  admin1?: string; // State / Region
  admin2?: string;
  timezone?: string;
  population?: number;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
  generationtime_ms?: number;
}

export interface OpenMeteoForecastResponse {
  latitude: number;
  longitude: number;
  elevation: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  current_weather?: {
    temperature: number;
    windspeed: number;
    winddirection: number;
    weathercode: number;
    is_day: number;
    time: string;
  };
  current?: {
    time: string;
    interval: number;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    rain: number;
    weather_code: number;
    cloud_cover: number;
    pressure_msl: number;
    surface_pressure: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    wind_gusts_10m: number;
  };
  daily?: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    apparent_temperature_max?: number[];
    apparent_temperature_min?: number[];
    sunrise?: string[];
    sunset?: string[];
    uv_index_max?: number[];
    precipitation_sum?: number[];
    rain_sum?: number[];
    precipitation_probability_max?: number[];
    wind_speed_10m_max?: number[];
  };
}

export interface CurrentWeatherData {
  cityName: string;
  country?: string;
  region?: string;
  latitude: number;
  longitude: number;
  temperature: number;
  apparentTemperature: number;
  windSpeed: number;
  windDirection: number;
  weatherCode: number;
  humidity: number;
  pressure: number;
  cloudCover: number;
  isDay: boolean;
  time: string;
}

export interface DailyForecastDay {
  date: string;
  formattedDay: string;
  formattedDate: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  apparentTempMax?: number;
  apparentTempMin?: number;
  precipitationProbability: number;
  precipitationSum?: number;
  uvIndexMax?: number;
  sunrise?: string;
  sunset?: string;
  windSpeedMax?: number;
}

export interface RecommendationItem {
  id: string;
  category: 'hydration' | 'clothing' | 'activity' | 'safety' | 'commute';
  severity: 'info' | 'warning' | 'alert' | 'success';
  title: string;
  message: string;
  iconName: string;
}

export interface WeatherIntelligenceSummary {
  outdoorScore: number; // 0 - 100
  outdoorScoreLabel: string;
  primaryCondition: string;
  recommendations: RecommendationItem[];
}

export interface WeatherData {
  cityInfo: GeocodingResult;
  current: CurrentWeatherData;
  daily: DailyForecastDay[];
  intelligence: WeatherIntelligenceSummary;
  rawForecast: OpenMeteoForecastResponse;
}

export type TemperatureUnit = 'C' | 'F';
