import React, { useState } from 'react';
import { Search, X, MapPin, AlertTriangle } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
  recentSearches?: string[];
  onSelectRecent?: (city: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  isLoading,
  recentSearches = [],
  onSelectRecent,
}) => {
  const [inputVal, setInputVal] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    onSearch(inputVal.trim());
  };

  const handleClear = () => {
    setInputVal('');
  };

  // Preset testing scenarios from user requirements
  const testPresets = [
    { label: 'Chennai', value: 'Chennai', badge: 'Normal' },
    { label: 'Mumbai', value: 'Mumbai', badge: 'Normal' },
    { label: 'InvalidCity123', value: 'InvalidCity123', badge: 'Error Test', isErrorTest: true },
    { label: 'London', value: 'London' },
    { label: 'Tokyo', value: 'Tokyo' },
    { label: 'New York', value: 'New York' },
  ];

  return (
    <div className="w-full space-y-3">
      <form onSubmit={handleSubmit} className="relative flex items-center w-full">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Search city name (e.g. Chennai, Mumbai, London, Tokyo)..."
            className="w-full pl-11 pr-28 py-3 bg-white/5 text-white placeholder-slate-500 rounded-xl border border-white/10 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-sm"
          />
          {inputVal && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute inset-y-0 right-24 pr-2 flex items-center text-slate-500 hover:text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading || !inputVal.trim()}
            className="absolute right-1.5 top-1.5 bottom-1.5 px-5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-900/20 text-sm"
          >
            {isLoading ? (
              <span className="flex items-center gap-1.5">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span className="hidden sm:inline">Searching...</span>
              </span>
            ) : (
              'Search'
            )}
          </button>
        </div>
      </form>

      {/* Preset Quick Chips & Test Scenarios */}
      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-400">
        <span className="font-semibold text-slate-400 flex items-center gap-1 mr-1">
          <MapPin className="w-3.5 h-3.5 text-blue-400" /> Quick Search / Tests:
        </span>
        {testPresets.map((preset) => (
          <button
            key={preset.value}
            onClick={() => {
              setInputVal(preset.value);
              onSearch(preset.value);
            }}
            className={`px-2.5 py-1 rounded-lg border text-xs transition-all flex items-center gap-1.5 ${
              preset.isErrorTest
                ? 'bg-amber-500/10 text-amber-300 border-amber-500/20 hover:bg-amber-500/20'
                : 'bg-white/5 text-slate-300 border-white/5 hover:bg-white/10 hover:border-white/10 hover:text-white'
            }`}
          >
            {preset.isErrorTest && <AlertTriangle className="w-3 h-3 text-amber-400" />}
            {preset.label}
          </button>
        ))}
      </div>

      {/* Recent search items history */}
      {recentSearches.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-500">
          <span>Recent:</span>
          {recentSearches.slice(0, 4).map((city) => (
            <button
              key={city}
              onClick={() => onSelectRecent && onSelectRecent(city)}
              className="text-slate-400 hover:text-blue-400 underline decoration-slate-700 underline-offset-2"
            >
              {city}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
