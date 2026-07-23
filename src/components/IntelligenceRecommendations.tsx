import React from 'react';
import {
  BrainCircuit,
  Droplets,
  Shirt,
  Umbrella,
  Wind,
  Sun,
  Smile,
  Zap,
  Compass,
  AlertCircle,
  CheckCircle2,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { WeatherIntelligenceSummary, RecommendationItem } from '../types/weather';

interface IntelligenceRecommendationsProps {
  intelligence: WeatherIntelligenceSummary;
  cityName: string;
}

export const IntelligenceRecommendations: React.FC<IntelligenceRecommendationsProps> = ({
  intelligence,
  cityName,
}) => {
  const { outdoorScore, outdoorScoreLabel, recommendations } = intelligence;

  // Icon selector helper
  const renderItemIcon = (iconName: string) => {
    const className = 'w-5 h-5 flex-shrink-0';
    switch (iconName) {
      case 'Droplets':
        return <Droplets className={`${className} text-blue-400`} />;
      case 'Shirt':
        return <Shirt className={`${className} text-indigo-400`} />;
      case 'Umbrella':
        return <Umbrella className={`${className} text-blue-400`} />;
      case 'Wind':
        return <Wind className={`${className} text-slate-400`} />;
      case 'Sun':
        return <Sun className={`${className} text-amber-400`} />;
      case 'Smile':
        return <Smile className={`${className} text-emerald-400`} />;
      case 'Zap':
        return <Zap className={`${className} text-purple-400`} />;
      default:
        return <Compass className={`${className} text-blue-400`} />;
    }
  };

  // Severity styles for Elegant Dark
  const getSeverityStyle = (severity: RecommendationItem['severity']) => {
    switch (severity) {
      case 'alert':
        return {
          cardBg: 'bg-red-500/10 border-red-500/20',
          badgeBg: 'bg-red-500 text-white',
          badgeLabel: 'ALERT',
          badgeIcon: <ShieldAlert className="w-3.5 h-3.5" />,
        };
      case 'warning':
        return {
          cardBg: 'bg-amber-500/10 border-amber-500/20',
          badgeBg: 'bg-amber-500 text-white',
          badgeLabel: 'ADVISORY',
          badgeIcon: <AlertCircle className="w-3.5 h-3.5" />,
        };
      case 'success':
        return {
          cardBg: 'bg-emerald-500/10 border-emerald-500/20',
          badgeBg: 'bg-emerald-600 text-white',
          badgeLabel: 'IDEAL',
          badgeIcon: <CheckCircle2 className="w-3.5 h-3.5" />,
        };
      default:
        return {
          cardBg: 'bg-blue-500/10 border-blue-500/20',
          badgeBg: 'bg-blue-600 text-white',
          badgeLabel: 'AI INSIGHT',
          badgeIcon: <Info className="w-3.5 h-3.5" />,
        };
    }
  };

  // Outdoor score badge color
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 60) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-red-400 bg-red-500/10 border-red-500/30';
  };

  return (
    <div className="bg-[#0e0e12] rounded-3xl border border-white/5 p-6 shadow-xl space-y-6">
      {/* Section Header with Outdoor Rating Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Weather Intelligence Insights
            </h3>
            <p className="text-xs text-slate-500">
              Automated smart recommendations & planning guidelines for {cityName}
            </p>
          </div>
        </div>

        {/* Outdoor Suitability Score Meter */}
        <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5 self-start sm:self-auto">
          <div className="text-right">
            <div className="text-xs font-medium text-slate-400">
              Outdoor Score
            </div>
            <div className="text-sm font-bold text-slate-200">
              {outdoorScoreLabel}
            </div>
          </div>
          <div
            className={`text-xl font-extrabold px-3 py-1.5 rounded-xl border flex items-center justify-center ${getScoreColor(
              outdoorScore
            )}`}
          >
            {outdoorScore}/100
          </div>
        </div>
      </div>

      {/* Generated Recommendation Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((rec) => {
          const style = getSeverityStyle(rec.severity);
          return (
            <div
              key={rec.id}
              className={`p-5 rounded-2xl border shadow-sm transition-all flex flex-col justify-between space-y-3 ${style.cardBg}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center space-x-2.5">
                  {renderItemIcon(rec.iconName)}
                  <h4 className="font-bold text-white text-base">
                    {rec.title}
                  </h4>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${style.badgeBg}`}
                >
                  {style.badgeIcon} {style.badgeLabel}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed pt-1">
                {rec.message}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
