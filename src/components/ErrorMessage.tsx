import React from 'react';
import { AlertCircle, RefreshCw, MapPin, Search } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  onSelectSuggestedCity?: (cityName: string) => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  onSelectSuggestedCity,
}) => {
  const defaultSuggestions = ['Chennai', 'Mumbai', 'London', 'Tokyo', 'New York'];

  return (
    <div className="bg-amber-500/10 border border-amber-500/20 rounded-3xl p-6 text-slate-200 shadow-xl space-y-4 my-4 animate-fade-in">
      <div className="flex items-start space-x-3">
        <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl flex-shrink-0">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold text-amber-300">
            Unable to Load Weather Data
          </h3>
          <p className="text-sm text-amber-200/90 leading-relaxed">
            {message}
          </p>
        </div>
      </div>

      <div className="pt-2 border-t border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-1.5 text-amber-300">
          <span className="font-semibold flex items-center gap-1">
            <Search className="w-3.5 h-3.5" /> Try searching for:
          </span>
          {defaultSuggestions.map((city) => (
            <button
              key={city}
              onClick={() => onSelectSuggestedCity && onSelectSuggestedCity(city)}
              className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 font-medium text-amber-200 transition-colors border border-amber-500/20"
            >
              {city}
            </button>
          ))}
        </div>

        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-medium rounded-xl transition-colors flex items-center gap-1.5 shadow-lg shadow-amber-900/20 self-end sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Try Again
          </button>
        )}
      </div>
    </div>
  );
};
