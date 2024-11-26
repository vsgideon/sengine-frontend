'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import { UptimeMetrics } from '@/types/serviceMetrics';

interface DynamicMetricsChartProps {
  data: UptimeMetrics[];
  metricKey: string;
  title?: string;
  className?: string;
}

const getBarColor = (value: number): string => {
  if (value >= 99) return 'var(--success-500, #22c55e)';
  if (value >= 95) return 'var(--warning-500, #eab308)';
  if (value >= 90) return 'var(--orange-500, #f97316)';
  return 'var(--error-500, #ef4444)';
};

const CustomTooltip = ({ active, payload, label, metricName }: any) => {
  if (active && payload && payload.length) {
    const value = payload[0].value;
    return (
      <div className="bg-white dark:bg-slate-800 p-3 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
        <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
          {new Date(label).toLocaleDateString()}
        </p>
        <div className="flex items-center justify-between gap-4 mt-1">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {metricName}:
          </span>
          <span className="text-sm font-bold" style={{ color: getBarColor(value) }}>
            {value.toFixed(1)}%
          </span>
        </div>
      </div>
    );
  }
  return null;
};

const MetricSummary = ({ data, metricKey }: { data: UptimeMetrics[], metricKey: string }) => {
  const latestValue = data[data.length - 1]?.percentages[metricKey] ?? 0;
  const average = data.reduce((acc, curr) =>
    acc + (curr.percentages[metricKey] ?? 0), 0) / data.length;

  return (
    <div className="grid grid-cols-2 gap-4 mb-4">
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">Latest</p>
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: getBarColor(latestValue) }}
          />
          <span className="text-lg font-bold">{latestValue.toFixed(1)}%</span>
        </div>
      </div>
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">Average</p>
        <p className="text-lg font-bold">{average.toFixed(1)}%</p>
      </div>
    </div>
  );
};

export const DynamicMetricsChart = ({
  data,
  metricKey,
  title,
  className = ''
}: DynamicMetricsChartProps) => {
  const formattedData = data.map(item => ({
    date: item.date,
    value: item.percentages[metricKey] ?? 0
  }));

  return (
    <div className={`bg-white dark:bg-slate-800 rounded-lg shadow-sm p-4 ${className}`}>
      <div className="space-y-4">
        {title && (
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              {title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Daily availability metrics
            </p>
          </div>
        )}

        <MetricSummary data={data} metricKey={metricKey} />

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={formattedData}
              margin={{ top: 20, right: 30, left: 20, bottom: 25 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                className="stroke-gray-200 dark:stroke-gray-700"
              />
              <XAxis
                dataKey="date"
                tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric'
                })}
                angle={-45}
                textAnchor="end"
                height={60}
                className="text-xs text-gray-600 dark:text-gray-400"
              />
              <YAxis
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
                className="text-xs text-gray-600 dark:text-gray-400"
              />
              <Tooltip content={(props) =>
                <CustomTooltip {...props} metricName={metricKey} />
              } />
              <Bar
                dataKey="value"
                radius={[4, 4, 0, 0]}
                className="dark:opacity-80"
              >
                {formattedData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={getBarColor(entry.value)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
