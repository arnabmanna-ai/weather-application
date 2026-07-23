import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { ForecastSection } from './components/ForecastSection';
import { TemperatureChart } from './components/TemperatureChart';
import { IntelligenceRecommendations } from './components/IntelligenceRecommendations';
import { ErrorMessage } from './components/ErrorMessage';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { WeatherData, TemperatureUnit } from './types/weather';
import { fetchWeatherByCityName } from './services/weatherApi';
import { CloudSun, Sparkles, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>('C');
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('wi_recent_searches');
      return saved ? JSON.parse(saved) : ['Chennai', 'Mumbai', 'London'];
    } catch {
      return ['Chennai', 'Mumbai', 'London'];
    }
  });

  // Save recent searches
  const addRecentSearch = (city: string) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== city.toLowerCase());
      const updated = [city, ...filtered].slice(0, 6);
      try {
        localStorage.setItem('wi_recent_searches', JSON.stringify(updated));
      } catch (e) {
        // ignore localStorage error
      }
      return updated;
    });
  };

  // Primary handle for city searches
  const handleSearch = useCallback(async (cityName: string) => {
    if (!cityName.trim()) {
      setError('Please enter a valid city name.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherByCityName(cityName);
      setWeatherData(data);
      addRecentSearch(data.cityInfo.name);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to fetch weather data for the specified location.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load: Fetch default city "Chennai"
  useEffect(() => {
    handleSearch('Chennai');
  }, [handleSearch]);

  const handleRefresh = () => {
    if (weatherData?.cityInfo.name) {
      handleSearch(weatherData.cityInfo.name);
    } else {
      handleSearch('Chennai');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-100 flex flex-col font-sans transition-colors">
      {/* Top Navigation Bar */}
      <Header
        unit={unit}
        onToggleUnit={(newUnit) => setUnit(newUnit)}
        onRefresh={handleRefresh}
        isLoading={isLoading}
      />

      {/* Main Content Dashboard Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Search Bar Section */}
        <section aria-label="City Search">
          <SearchBar
            onSearch={handleSearch}
            isLoading={isLoading}
            recentSearches={recentSearches}
            onSelectRecent={handleSearch}
          />
        </section>

        {/* Error Alert Display if search failed */}
        {error && (
          <ErrorMessage
            message={error}
            onRetry={() => handleSearch('Chennai')}
            onSelectSuggestedCity={(city) => handleSearch(city)}
          />
        )}

        {/* Loading Skeleton */}
        {isLoading && !error && <LoadingSkeleton />}

        {/* Active Weather Dashboard */}
        {!isLoading && !error && weatherData && (
          <div className="space-y-6">
            {/* Current Weather Banner Card */}
            <CurrentWeatherCard current={weatherData.current} unit={unit} />

            {/* Weather Intelligence Recommendations */}
            <IntelligenceRecommendations
              intelligence={weatherData.intelligence}
              cityName={weatherData.current.cityName}
            />

            {/* 7-Day Forecast Section */}
            <ForecastSection daily={weatherData.daily} unit={unit} />

            {/* Recharts Temperature Line Chart */}
            <TemperatureChart daily={weatherData.daily} unit={unit} />
          </div>
        )}
      </main>

      {/* Footer Section */}
      <footer className="bg-[#0e0e12] border-t border-white/5 py-6 mt-12 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <CloudSun className="w-4 h-4 text-blue-400" />
            <span className="font-semibold text-slate-300">
              Weather Intelligence App
            </span>
            <span>— Powered by Open-Meteo Public APIs</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> No API Key Required
            </span>
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 underline flex items-center gap-1 text-slate-400"
            >
              Open-Meteo Docs <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
