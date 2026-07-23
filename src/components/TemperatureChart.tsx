import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  Area,
  ComposedChart,
  Bar,
} from 'recharts';
import { TrendingUp, BarChart2 } from 'lucide-react';
import { DailyForecastDay, TemperatureUnit } from '../types/weather';
import { convertTemp } from '../utils/weatherUtils';

interface TemperatureChartProps {
  daily: DailyForecastDay[];
  unit: TemperatureUnit;
}

export const TemperatureChart: React.FC<TemperatureChartProps> = ({ daily, unit }) => {
  const [showPrecipitation, setShowPrecipitation] = useState(true);

  // Format data for Recharts
  const chartData = daily.map((day) => ({
    name: day.formattedDay,
    fullDate: day.formattedDate,
    maxTemp: convertTemp(day.tempMax, unit),
    minTemp: convertTemp(day.tempMin, unit),
    rainProb: day.precipitationProbability,
  }));

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataItem = payload[0].payload;
      return (
        <div className="bg-[#16161a] text-white p-3.5 rounded-2xl shadow-2xl border border-white/10 text-xs space-y-1.5 z-50">
          <p className="font-bold border-b border-white/10 pb-1 text-blue-400">
            {label} ({dataItem.fullDate})
          </p>
          <div className="flex items-center justify-between gap-4">
            <span className="text-amber-400 font-medium">Max Temp:</span>
            <span className="font-bold">{dataItem.maxTemp}°{unit}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-blue-400 font-medium">Min Temp:</span>
            <span className="font-bold">{dataItem.minTemp}°{unit}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-indigo-400 font-medium">Rain Chance:</span>
            <span className="font-bold">{dataItem.rainProb}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-[#0e0e12] rounded-3xl border border-white/5 p-6 shadow-xl space-y-4">
      {/* Header with View Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/5">
        <div className="flex items-center space-x-2 text-white font-bold text-lg">
          <TrendingUp className="w-5 h-5 text-amber-400" />
          <h3>Temperature & Trend Analysis</h3>
        </div>

        <button
          onClick={() => setShowPrecipitation(!showPrecipitation)}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
            showPrecipitation
              ? 'bg-blue-600/20 text-blue-300 border-blue-500/30'
              : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
          }`}
        >
          <BarChart2 className="w-3.5 h-3.5" />
          {showPrecipitation ? 'Hide Rain Bars' : 'Show Rain Bars'}
        </button>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-72 sm:h-80 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="maxTempGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="rgba(255,255,255,0.05)"
            />

            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
            />

            {/* Left Y-Axis for Temperature */}
            <YAxis
              yAxisId="temp"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              unit={`°${unit}`}
            />

            {/* Right Y-Axis for Rain % if enabled */}
            {showPrecipitation && (
              <YAxis
                yAxisId="rain"
                orientation="right"
                domain={[0, 100]}
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#64748b', fontSize: 10 }}
                unit="%"
              />
            )}

            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              wrapperStyle={{ paddingBottom: '10px', fontSize: '12px' }}
            />

            {/* Rain Probability Bar */}
            {showPrecipitation && (
              <Bar
                yAxisId="rain"
                dataKey="rainProb"
                name="Rain Probability (%)"
                fill="url(#rainGrad)"
                radius={[4, 4, 0, 0]}
                barSize={20}
              />
            )}

            {/* Max Temp Line */}
            <Line
              yAxisId="temp"
              type="monotone"
              dataKey="maxTemp"
              name={`Max Temp (°${unit})`}
              stroke="#f59e0b"
              strokeWidth={3}
              dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#0e0e12' }}
              activeDot={{ r: 7 }}
            />

            {/* Min Temp Line */}
            <Line
              yAxisId="temp"
              type="monotone"
              dataKey="minTemp"
              name={`Min Temp (°${unit})`}
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#0e0e12' }}
              activeDot={{ r: 7 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
