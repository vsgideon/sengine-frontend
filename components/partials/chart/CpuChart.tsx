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
        <div className="bg-white dark:bg-slate-800 shadow-lg p-4 rounded-lg border border-gray-100 dark:border-slate-700">
            <p className="font-semibold text-sm border-b border-gray-200 dark:border-slate-700 mb-3 pb-2 text-gray-700 dark:text-gray-300">
                {new Date(label).toLocaleString(undefined, {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                })}
            </p>
            <div className="space-y-2">
                {payload.map((entry, index) => (
                    <div key={index} className="flex items-center gap-3">
                        <span
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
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
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                        <Icon icon="heroicons:chart-bar" className="w-4 h-4" />
                        <span className="text-sm">Average CPU</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {average} ms
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                        <Icon icon="heroicons:arrow-trending-up" className="w-4 h-4" />
                        <span className="text-sm">Peak Usage</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {max} ms
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                        <Icon icon="heroicons:arrow-trending-down" className="w-4 h-4" />
                        <span className="text-sm">Minimum Usage</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {min} ms
                    </div>
                </div>
            </div>

            {/* Chart */}
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm">
                <div className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                            data={dataWithStats}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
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
                                tick={{ fill: chartColors.text }}
                                tickLine={{ stroke: chartColors.text }}
                            />
                            <YAxis
                                dataKey="value"
                                domain={[0, (dataMax) => Math.ceil(dataMax * 1.1)]}
                                tick={{ fill: chartColors.text }}
                                tickLine={{ stroke: chartColors.text }}
                                width={50}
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
                                barSize={8}
                                name="CPU Usage"
                                animationDuration={1000}
                                animationBegin={0}
                            />
                            <Line
                                type="monotone"
                                dataKey="average"
                                stroke={chartColors.line}
                                strokeWidth={2}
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
