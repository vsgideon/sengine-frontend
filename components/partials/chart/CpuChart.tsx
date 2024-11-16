"use client";

import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import useDarkMode from '@/hooks/useDarkMode';
import { colors } from '@/constant/data';
import { fullDate } from '@/utils/dates';
import Icon from '@/components/ui/Icon';
import { useState, useMemo } from 'react';

interface TooltipProps {
    active?: boolean;
    payload?: any[];
    label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
    if (!active || !payload?.length) return null;

    return (
        <div className="bg-white dark:bg-slate-800 shadow-lg p-3 sm:p-4 rounded-lg border border-gray-100 dark:border-slate-700 max-w-[90vw] sm:max-w-md">
            <p className="font-semibold text-xs sm:text-sm border-b border-gray-200 dark:border-slate-700 mb-2 sm:mb-3 pb-2 text-gray-700 dark:text-gray-300">
                {new Date(label).toLocaleString(undefined, {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                })}
            </p>
            <div className="space-y-1.5 sm:space-y-2">
                {payload.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2 sm:gap-3">
                        <span
                            className="h-2 w-2 sm:h-3 sm:w-3 rounded-full"
                            style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                            {entry.name}: <span className="font-semibold">{entry.value} ms</span>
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
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 pt-2 sm:pt-4">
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

const CpuChart = ({ data }) => {
    const [isDark] = useDarkMode();
    const [hoveredBar, setHoveredBar] = useState<number | null>(null);

    const { average, max, min, dataWithStats } = useMemo(() => {
        const avg = data.reduce((sum, item) => sum + item.value, 0) / data.length;
        const maxVal = Math.max(...data.map(item => item.value));
        const minVal = Math.min(...data.map(item => item.value));

        return {
            average: Math.round(avg),
            max: maxVal,
            min: minVal,
            dataWithStats: data.map(item => ({
                ...item,
                average: Math.round(avg)
            }))
        };
    }, [data]);

    const chartColors = {
        bar: colors.primary,
        line: '#ff7300',
        grid: isDark ? '#334155' : '#e2e8f0',
        text: isDark ? '#CBD5E1' : '#475569'
    };

    return (
        <div className="space-y-4 sm:space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <div className="bg-white dark:bg-slate-800 rounded-lg p-2 sm:p-4 shadow-sm">
                    <div className="flex items-center gap-1.5 sm:gap-2 text-gray-500 dark:text-gray-400 mb-1">
                        <Icon icon="heroicons:chart-bar" className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm truncate">Average CPU</span>
                    </div>
                    <div className="text-base sm:text-2xl font-bold text-gray-900 dark:text-white">
                        {average} ms
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-2 sm:p-4 shadow-sm">
                    <div className="flex items-center gap-1.5 sm:gap-2 text-gray-500 dark:text-gray-400 mb-1">
                        <Icon icon="heroicons:arrow-trending-up" className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm truncate">Peak Usage</span>
                    </div>
                    <div className="text-base sm:text-2xl font-bold text-gray-900 dark:text-white">
                        {max} ms
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-2 sm:p-4 shadow-sm">
                    <div className="flex items-center gap-1.5 sm:gap-2 text-gray-500 dark:text-gray-400 mb-1">
                        <Icon icon="heroicons:arrow-trending-down" className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm truncate">Min Usage</span>
                    </div>
                    <div className="text-base sm:text-2xl font-bold text-gray-900 dark:text-white">
                        {min} ms
                    </div>
                </div>
            </div>

            {/* Chart */}
            <div className="bg-white dark:bg-slate-800 rounded-lg p-3 sm:p-6 shadow-sm">
                <div className="h-[250px] sm:h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                            data={dataWithStats}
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
                                tickFormatter={formatDate}
                                stroke={chartColors.text}
                                tick={{
                                    fill: chartColors.text,
                                    fontSize: window?.innerWidth < 640 ? 10 : 12
                                }}
                                tickLine={{ stroke: chartColors.text }}
                                interval="preserveStartEnd"
                            />
                            <YAxis
                                dataKey="value"
                                domain={[0, (dataMax) => Math.ceil(dataMax * 1.1)]}
                                tick={{
                                    fill: chartColors.text,
                                    fontSize: window?.innerWidth < 640 ? 10 : 12
                                }}
                                tickLine={{ stroke: chartColors.text }}
                                width={35}
                            />
                            <Tooltip
                                content={<CustomTooltip />}
                                cursor={{ fill: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}
                            />
                            <Legend content={<CustomLegend />} />
                            <Bar
                                dataKey="value"
                                fill={chartColors.bar}
                                radius={[4, 4, 0, 0]}
                                barSize={window?.innerWidth < 640 ? 4 : 8}
                                name="CPU Usage"
                                animationDuration={1000}
                                animationBegin={0}
                            />
                            <Line
                                type="monotone"
                                dataKey="average"
                                stroke={chartColors.line}
                                strokeWidth={window?.innerWidth < 640 ? 1 : 2}
                                dot={false}
                                name="Average CPU"
                                strokeDasharray="5 5"
                            />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default CpuChart;

function formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return fullDate(date);
}
