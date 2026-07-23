import React from 'react';
import {
  MapPin,
  Wind,
  Droplets,
  Gauge,
  Cloud,
  Clock,
  Sun,
  CloudSun,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  SunDim,
  Navigation,
} from 'lucide-react';
import { CurrentWeatherData, TemperatureUnit } from '../types/weather';
import { formatTemp, getWMOInfo, formatTimeHHMM } from '../utils/weatherUtils';

interface CurrentWeatherCardProps {
  current: CurrentWeatherData;
  unit: TemperatureUnit;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ current, unit }) => {
  const wmo = getWMOInfo(current.weatherCode, current.isDay);

  // Icon mapping helper
  const renderWeatherIcon = (iconName: string) => {
    const className = `w-14 h-14 ${wmo.colorClass} drop-shadow-md`;
    switch (iconName) {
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

  const locationSub = [current.region, current.country].filter(Boolean).join(', ');

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#16161a] to-[#0e0e12] p-6 sm:p-8 transition-all shadow-xl"
    >
      {/* Decorative ambient background glow */}
      <div className="absolute -right-10 -top-10 w-60 h-60 rounded-full bg-blue-500/10 blur-[80px] pointer-events-none" />

      {/* Card Header: Location Name & Condition Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-medium text-sm">
            <MapPin className="w-4 h-4" />
            <span>Current Weather</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
            {current.cityName}
          </h2>
          {locationSub && (
            <p className="text-sm text-slate-400 mt-0.5">{locationSub}</p>
          )}
        </div>

        {/* Condition Code & Description Badge */}
        <div className="flex items-center gap-3 bg-white/5 px-4 py-3 rounded-2xl border border-white/5 shadow-sm self-start sm:self-auto">
          {renderWeatherIcon(wmo.iconName)}
          <div>
            <div className="text-lg font-bold text-white">
              {wmo.label}
            </div>
            <div className="text-xs text-slate-400">
              Code WMO: {current.weatherCode}
            </div>
          </div>
        </div>
      </div>

      {/* Main Temperature Display & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Big Temperature Hero Number */}
        <div className="md:col-span-5 flex items-baseline space-x-3">
          <span className="text-6xl sm:text-7xl font-light text-white tracking-tight">
            {formatTemp(current.temperature, unit)}
          </span>
          <div className="text-slate-400 text-sm font-medium space-y-0.5">
            <div>Feels like: <span className="font-semibold text-slate-200">{formatTemp(current.apparentTemperature, unit)}</span></div>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <Clock className="w-3 h-3" /> Updated: {formatTimeHHMM(current.time)}
            </div>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Wind Speed */}
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <Wind className="w-3.5 h-3.5 text-blue-400" />
              <span>Wind Speed</span>
            </div>
            <div className="text-base font-bold text-white">
              {Math.round(current.windSpeed)} <span className="text-xs font-normal text-slate-400">km/h</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
              <Navigation
                className="w-2.5 h-2.5 text-blue-400"
                style={{ transform: `rotate(${current.windDirection}deg)` }}
              />
              <span>{current.windDirection}°</span>
            </div>
          </div>

          {/* Humidity */}
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <Droplets className="w-3.5 h-3.5 text-blue-400" />
              <span>Humidity</span>
            </div>
            <div className="text-base font-bold text-white">
              {current.humidity}%
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Relative</div>
          </div>

          {/* Pressure */}
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <Gauge className="w-3.5 h-3.5 text-indigo-400" />
              <span>Pressure</span>
            </div>
            <div className="text-base font-bold text-white">
              {Math.round(current.pressure)} <span className="text-xs font-normal text-slate-400">hPa</span>
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Barometric</div>
          </div>

          {/* Cloud Cover */}
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <Cloud className="w-3.5 h-3.5 text-slate-400" />
              <span>Cloud Cover</span>
            </div>
            <div className="text-base font-bold text-white">
              {current.cloudCover}%
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Overcast</div>
          </div>
        </div>
      </div>
    </div>
  );
};
