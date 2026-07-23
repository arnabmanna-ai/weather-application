import { GeocodingResult, OpenMeteoForecastResponse, WeatherData } from '../types/weather';
import { generateIntelligenceSummary, formatDayName, formatDateShort } from '../utils/weatherUtils';

const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Weather API Service using standard fetch
 * Handles Geocoding lookup and 7-day forecast queries with Open-Meteo
 */

/**
 * Search cities by name using Open-Meteo Geocoding API
 * @param query City search term
 * @param count Number of results to return (default: 5)
 */
export async function searchCities(query: string, count: number = 5): Promise<GeocodingResult[]> {
  const trimmed = query.trim();
  if (!trimmed) {
    throw new Error('Please enter a city name to search.');
  }

  const url = `${GEOCODING_BASE_URL}?name=${encodeURIComponent(trimmed)}&count=${count}&language=en&format=json`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Geocoding server responded with status ${response.status}`);
    }

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      throw new Error(`No city found matching "${trimmed}". Please verify spelling or try another location.`);
    }

    return data.results;
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw err;
    }
    throw new Error('An unexpected network error occurred while searching for the city.');
  }
}

/**
 * Fetch 7-day weather forecast by latitude and longitude
 */
export async function fetchWeatherForLocation(location: GeocodingResult): Promise<WeatherData> {
  const { latitude, longitude } = location;

  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,rain_sum,precipitation_probability_max,wind_speed_10m_max',
    current_weather: 'true',
    timezone: 'auto',
  });

  const url = `${FORECAST_BASE_URL}?${params.toString()}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Weather service returned HTTP status ${response.status}`);
    }

    const rawData: OpenMeteoForecastResponse = await response.json();

    // Map Current Weather
    const cur = rawData.current;
    const curWeather = rawData.current_weather;

    const currentTemp = cur?.temperature_2m ?? curWeather?.temperature ?? 20;
    const apparentTemp = cur?.apparent_temperature ?? currentTemp;
    const windSpeed = cur?.wind_speed_10m ?? curWeather?.windspeed ?? 0;
    const windDirection = cur?.wind_direction_10m ?? curWeather?.winddirection ?? 0;
    const weatherCode = cur?.weather_code ?? curWeather?.weathercode ?? 0;
    const humidity = cur?.relative_humidity_2m ?? 50;
    const pressure = cur?.pressure_msl ?? cur?.surface_pressure ?? 1013;
    const cloudCover = cur?.cloud_cover ?? 0;
    const isDay = Boolean(cur?.is_day ?? curWeather?.is_day ?? 1);
    const time = cur?.time ?? curWeather?.time ?? new Date().toISOString();

    // Map 7-Day Forecast Days
    const dailyRaw = rawData.daily;
    const dailyDays = [];

    if (dailyRaw && dailyRaw.time) {
      for (let i = 0; i < dailyRaw.time.length; i++) {
        const dateStr = dailyRaw.time[i];
        dailyDays.push({
          date: dateStr,
          formattedDay: formatDayName(dateStr),
          formattedDate: formatDateShort(dateStr),
          weatherCode: dailyRaw.weather_code[i] ?? 0,
          tempMax: dailyRaw.temperature_2m_max[i] ?? currentTemp,
          tempMin: dailyRaw.temperature_2m_min[i] ?? currentTemp - 5,
          apparentTempMax: dailyRaw.apparent_temperature_max?.[i],
          apparentTempMin: dailyRaw.apparent_temperature_min?.[i],
          precipitationProbability: dailyRaw.precipitation_probability_max?.[i] ?? 0,
          precipitationSum: dailyRaw.precipitation_sum?.[i],
          uvIndexMax: dailyRaw.uv_index_max?.[i],
          sunrise: dailyRaw.sunrise?.[i],
          sunset: dailyRaw.sunset?.[i],
          windSpeedMax: dailyRaw.wind_speed_10m_max?.[i],
        });
      }
    }

    // Generate Intelligence Summary
    const intelligence = generateIntelligenceSummary(
      currentTemp,
      windSpeed,
      weatherCode,
      humidity,
      dailyDays[0]
    );

    return {
      cityInfo: location,
      current: {
        cityName: location.name,
        country: location.country,
        region: location.admin1,
        latitude,
        longitude,
        temperature: currentTemp,
        apparentTemperature: apparentTemp,
        windSpeed,
        windDirection,
        weatherCode,
        humidity,
        pressure,
        cloudCover,
        isDay,
        time,
      },
      daily: dailyDays,
      intelligence,
      rawForecast: rawData,
    };
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw err;
    }
    throw new Error('Failed to retrieve forecast data from weather service.');
  }
}

/**
 * Convenience method to search city and fetch forecast in a single pipeline
 */
export async function fetchWeatherByCityName(cityName: string): Promise<WeatherData> {
  const cityResults = await searchCities(cityName, 1);
  return fetchWeatherForLocation(cityResults[0]);
}
