import React from 'react';
import {
  Calendar,
  CloudRain,
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  SunDim,
  TrendingUp,
} from 'lucide-react';
import { DailyForecastDay, TemperatureUnit } from '../types/weather';
import { formatTemp, getWMOInfo } from '../utils/weatherUtils';

interface ForecastSectionProps {
  daily: DailyForecastDay[];
  unit: TemperatureUnit;
}

export const ForecastSection: React.FC<ForecastSectionProps> = ({ daily, unit }) => {
  // Find global min and max temp across the 7 days to calculate bar percentage widths
  const allMax = daily.map((d) => d.tempMax);
  const allMin = daily.map((d) => d.tempMin);
  const globalMax = Math.max(...allMax, 30);
  const globalMin = Math.min(...allMin, 0);
  const tempRange = Math.max(globalMax - globalMin, 1);

  const renderSmallIcon = (code: number) => {
    const wmo = getWMOInfo(code);
    const className = `w-6 h-6 ${wmo.colorClass}`;

    switch (wmo.iconName) {
      case 'Sun':
        return <Sun className={className} />;
      case 'SunDim':
        return <SunDim className={className} />;
      case 'CloudSun':
        return <CloudSun className={className} />;
      case 'Cloud':
        return <Cloud className={className} />;
      case 'CloudFog':
        return <CloudFog className={className} />;
      case 'CloudDrizzle':
        return <CloudDrizzle className={className} />;
      case 'CloudRain':
        return <CloudRain className={className} />;
      case 'CloudSnow':
        return <CloudSnow className={className} />;
      case 'CloudLightning':
        return <CloudLightning className={className} />;
      default:
        return <Cloud className={className} />;
    }
  };

  return (
    <div className="bg-[#0e0e12] rounded-3xl border border-white/5 p-6 shadow-xl space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <div className="flex items-center space-x-2 text-white font-bold text-lg">
          <Calendar className="w-5 h-5 text-blue-400" />
          <h3>7-Day Forecast</h3>
        </div>
        <span className="text-xs text-slate-500">
          Daily Highs, Lows & Precipitation
        </span>
      </div>

      {/* Grid for desktop / mobile scroll list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
        {daily.map((day, idx) => {
          const wmo = getWMOInfo(day.weatherCode);

          // Calculate temperature range bar position
          const leftPercent = Math.max(0, Math.min(100, ((day.tempMin - globalMin) / tempRange) * 100));
          const rightPercent = Math.max(0, Math.min(100, ((day.tempMax - globalMin) / tempRange) * 100));
          const barWidth = Math.max(10, rightPercent - leftPercent);

          return (
            <div
              key={day.date}
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                idx === 0
                  ? 'bg-blue-500/10 border-blue-500/20 shadow-md shadow-blue-900/10'
                  : 'bg-white/5 border-white/5 hover:border-white/10'
              }`}
            >
              {/* Day Header */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-sm">
                    {day.formattedDay}
                  </div>
                  <div className="text-xs text-slate-400">
                    {day.formattedDate}
                  </div>
                </div>
                {idx === 0 && (
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md font-bold bg-blue-600 text-white shadow-sm">
                    Today
                  </span>
                )}
              </div>

              {/* Weather Icon & Label */}
              <div className="flex items-center space-x-2 my-1">
                {renderSmallIcon(day.weatherCode)}
                <span className="text-xs font-medium text-slate-300 truncate">
                  {wmo.label}
                </span>
              </div>

              {/* Rain Probability Badge */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <CloudRain className="w-3.5 h-3.5 text-blue-400" /> Rain:
                </span>
                <span
                  className={`font-semibold ${
                    day.precipitationProbability >= 50
                      ? 'text-blue-400'
                      : 'text-slate-400'
                  }`}
                >
                  {day.precipitationProbability}%
                </span>
              </div>

              {/* Min & Max Temp Display */}
              <div className="pt-2 border-t border-white/5 space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400">
                    {formatTemp(day.tempMin, unit)}
                  </span>
                  <span className="text-white font-bold">
                    {formatTemp(day.tempMax, unit)}
                  </span>
                </div>

                {/* Relative Temp Visual Bar */}
                <div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 bottom-0 bg-gradient-to-r from-blue-500 to-amber-400 rounded-full"
                    style={{
                      left: `${leftPercent}%`,
                      width: `${barWidth}%`,
                    }}
                  />
                </div>
              </div>

              {/* Additional detail if available */}
              {day.uvIndexMax !== undefined && (
                <div className="text-[10px] text-slate-500 flex justify-between items-center pt-1">
                  <span>UV Max:</span>
                  <span className="font-semibold text-slate-300">
                    {day.uvIndexMax}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
