import React from 'react';
import { CloudSun, Sparkles, RefreshCw } from 'lucide-react';
import { TemperatureUnit } from '../types/weather';

interface HeaderProps {
  unit: TemperatureUnit;
  onToggleUnit: (unit: TemperatureUnit) => void;
  onRefresh?: () => void;
  isLoading?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  unit,
  onToggleUnit,
  onRefresh,
  isLoading,
}) => {
  return (
    <header className="bg-[#0e0e12] text-slate-100 border-b border-white/5 sticky top-0 z-30 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Brand Title */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)] text-white">
            <CloudSun className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-white flex items-center gap-2">
              Weather Intelligence
              <span className="hidden sm:inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-medium border border-blue-500/20">
                <Sparkles className="w-3 h-3" /> Real-time
              </span>
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block">
              Data-driven forecasts & daily activity recommendations
            </p>
          </div>
        </div>

        {/* Action Controls: °C / °F Switch & Refresh */}
        <div className="flex items-center space-x-3">
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={isLoading}
              title="Refresh weather data"
              className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-white/10 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          )}

          {/* Unit Switcher Button Group */}
          <div className="bg-white/5 p-1 rounded-xl border border-white/10 flex items-center">
            <button
              onClick={() => onToggleUnit('C')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                unit === 'C'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              °C
            </button>
            <button
              onClick={() => onToggleUnit('F')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                unit === 'F'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              °F
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
