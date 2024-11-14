"use client";

import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import useDarkMode from '@/hooks/useDarkMode';
import { colors } from '@/constant/data';
import { fullDate } from '@/utils/dates';

const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return fullDate(date);
};

interface TooltipProps {
    active?: boolean;
    payload?: any[];
    label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-900 text-white p-3 rounded-md">
                <p className="font-semibold text-base border-b border-slate-700 -mx-3 mb-3 pb-3 px-3">
                    {new Date(label).toLocaleString()}
                </p>
                <div className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-2">
                        <span
                            className="h-3 w-3 rounded-full inline-block"
                            style={{ backgroundColor: colors.primary }}
                        ></span>
                        <span className="text-sm">
                            CPU Usage: {payload[0].value} ms
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span
                            className="h-3 w-3 rounded-full inline-block"
                            style={{ backgroundColor: '#ff7300' }}
                        ></span>
                        <span className="text-sm">
                            Average: {payload[1].value} ms
                        </span>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

const CpuChart = ({ data }) => {
    const [isDark] = useDarkMode();

    const average = data.reduce((sum, item) => sum + item.value, 0) / data.length;

    const dataWithAvg = data.map(item => ({
        ...item,
        average: Math.round(average)
    }));

    return (
        <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                    data={dataWithAvg}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={isDark ? '#334155' : '#e2e8f0'}
                    />
                    <XAxis
                        dataKey="date"
                        tickFormatter={formatDate}
                        stroke={isDark ? '#CBD5E1' : '#475569'}
                        tick={{ fill: isDark ? '#CBD5E1' : '#475569' }}
                    />
                    <YAxis dataKey="value" domain={[0, 'dataMax']} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                        wrapperStyle={{
                            paddingTop: "10px"
                        }}
                    />
                    <Bar
                        dataKey="value"
                        fill={colors.primary}
                        radius={[4, 4, 0, 0]}
                        barSize={6}
                        name="CPU Usage"
                    />
                    <Line
                        type="monotone"
                        dataKey="average"
                        stroke="#ff7300"
                        strokeWidth={2}
                        dot={false}
                        name="Average CPU"
                    />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
};

export default CpuChart;
