'use client';

import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar } from 'recharts';
import useDarkMode from '@/hooks/useDarkMode';
import { colors } from '@/configs/colors';
import { useState } from 'react';
import Icon from '@/components/icons/Icon';

interface TooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (!active || !payload || !label) return null;
  const parseDateTime = (dateTime: string) => {
    const [date, time] = dateTime.split('@');
    const [day, month, year] = date.split('/').map(Number);
    const [hours, minutes] = time.split(':').map(Number);

    if (
      isNaN(day) || isNaN(month) || isNaN(year) ||
      isNaN(hours) || isNaN(minutes)
    ) {
      return 'Invalid Date';
    }

    const formattedDate = new Date(
      2000 + year,
      month - 1,
      day,
      hours,
      minutes
    );

    return formattedDate.toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <div className="bg-white dark:bg-slate-800 shadow-lg rounded-lg p-3 sm:p-4 border border-gray-100 dark:border-slate-700 max-w-[90vw] sm:max-w-md">
      <p className="font-semibold text-xs sm:text-sm border-b border-gray-200 dark:border-slate-700 mb-2 sm:mb-3 pb-2 text-gray-700 dark:text-gray-300">
        {parseDateTime(label)}
      </p>
      <div className="space-y-1.5 sm:space-y-2">
        {payload.map((item) => (
          <div className="flex items-center gap-2 sm:gap-3" key={item.dataKey}>
            <span
              className="h-2 w-2 sm:h-3 sm:w-3 rounded-full"
              style={{ backgroundColor: item.fill }}
            />
            <span className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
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
    <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 pt-2 sm:pt-4">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-2">
          <span
            className="h-2 w-2 sm:h-3 sm:w-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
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

  const totalMissedBlocks = data.reduce((sum, item) => sum + (item['Missed block count'] || 0), 0);
  const avgMissedBlocks = totalMissedBlocks / data.length;

  const chartColors = {
    grid: isDark ? '#334155' : '#e2e8f0',
    text: isDark ? '#cbd5e1' : '#64748b',
    bar: colors.primary,
    barHover: '#4338ca',
  };

  return (
    <div className="space-y-4">
      {/* Stats Section */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-2 sm:p-4 ">
          <div className="flex items-center gap-1.5 sm:gap-2 text-gray-500 dark:text-gray-400 mb-1">
            <Icon icon="heroicons:chart-bar" className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm truncate">Total Missed Blocks</span>
          </div>
          <div className="text-base sm:text-2xl font-bold text-gray-900 dark:text-white">
            {totalMissedBlocks.toLocaleString()}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg p-2 sm:p-4 ">
          <div className="flex items-center gap-1.5 sm:gap-2 text-gray-500 dark:text-gray-400 mb-1">
            <Icon icon="heroicons:calculator" className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm truncate">Average per Day</span>
          </div>
          <div className="text-base sm:text-2xl font-bold text-gray-900 dark:text-white">
            {avgMissedBlocks.toFixed(1)}
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-3 sm:p-6 ">
        <div className="h-[250px] sm:h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              barSize={window?.innerWidth < 640 ? 16 : 36}
              margin={{
                top: 20,
                right: 10,
                left: 0,
                bottom: 5
              }}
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
                tick={{
                  fill: chartColors.text,
                  fontSize: window?.innerWidth < 640 ? 10 : 12
                }}
                tickLine={{ stroke: chartColors.text }}
                stroke={chartColors.grid}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{
                  fill: chartColors.text,
                  fontSize: window?.innerWidth < 640 ? 10 : 12
                }}
                tickLine={{ stroke: chartColors.text }}
                stroke={chartColors.grid}
                width={35}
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
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default MissingBlocksChart;
