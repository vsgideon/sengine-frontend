'use client';

import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar } from 'recharts';
import useDarkMode from '@/hooks/useDarkMode';
import { colors } from '@/configs/colors';
import { useState } from 'react';
import Icon from '@/components/ui/Icon';

interface TooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (!active || !payload) return null;

  return (
    <div className="bg-white dark:bg-slate-800 shadow-lg rounded-lg p-4 border border-gray-100 dark:border-slate-700">
      <p className="font-semibold text-base border-b border-gray-200 dark:border-slate-700 mb-3 pb-2">
        {label}
      </p>
      <div className="space-y-2">
        {payload.map((item) => (
          <div className="flex items-center gap-3" key={item.dataKey}>
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: item.fill }}
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {item.name}: <span className="font-semibold">{item.value}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const CustomLegend = ({ payload }: { payload?: any[] }) => {
  if (!payload) return null;

  return (
    <div className="flex justify-center items-center gap-6 pt-4">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-2">
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

const MissingBlocksChart = ({ data }: { data: Array<Record<string, any>> }) => {
  const [isDark] = useDarkMode();
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Calculate statistics
  const totalMissedBlocks = data.reduce((sum, item) => sum + (item['Missed block count'] || 0), 0);
  const avgMissedBlocks = totalMissedBlocks / data.length;

  const chartColors = {
    grid: isDark ? '#334155' : '#e2e8f0',
    text: isDark ? '#cbd5e1' : '#64748b',
    bar: colors.primary,
    barHover: '#4338ca', // Darker shade for hover
  };

  return (
    <div className="space-y-4">
      {/* Stats Section */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
            <Icon icon="heroicons:chart-bar" className="w-4 h-4" />
            <span className="text-sm">Total Missed Blocks</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {totalMissedBlocks.toLocaleString()}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
            <Icon icon="heroicons:calculator" className="w-4 h-4" />
            <span className="text-sm">Average per Day</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {avgMissedBlocks.toFixed(1)}
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart
            data={data}
            barSize={36}
            onMouseMove={(state) => {
              if (state.activeTooltipIndex !== undefined) {
                setHoveredBar(state.activeTooltipIndex);
              }
            }}
            onMouseLeave={() => setHoveredBar(null)}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={chartColors.grid}
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fill: chartColors.text }}
              tickLine={{ stroke: chartColors.text }}
              stroke={chartColors.grid}
              tickFormatter={(value) => new Date(value).toLocaleDateString()}
            />
            <YAxis
              tick={{ fill: chartColors.text }}
              tickLine={{ stroke: chartColors.text }}
              stroke={chartColors.grid}
              width={50}
            />
            <Tooltip
              content={CustomTooltip}
              cursor={{ fill: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}
            />
            <Legend content={CustomLegend} />
            <Bar
              radius={[4, 4, 0, 0]}
              dataKey="Missed block count"
              name="Missed Block Count"
              fill={chartColors.bar}
              animationDuration={1000}
              animationBegin={0}
              style={{ transition: 'fill 0.3s ease' }}
              onMouseEnter={() => {/* Custom hover handling if needed */ }}
              onMouseLeave={() => {/* Custom hover handling if needed */ }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Optional: Add date range selector or other controls here */}
    </div>
  );
};

export default MissingBlocksChart;
