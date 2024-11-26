'use client';

import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { SimpleCard } from '@/components/ui/SimpleCard';

interface MetricChartProps {
    data: Array<{
        date: string;
        percentages: Record<string, number>;
    }>;
    metricName: string;
    onBarClick?: (data: { name: string; date: string }) => void;
}

const MetricChart: React.FC<MetricChartProps> = ({ data, metricName, onBarClick }) => {
    const chartData = data.map(item => ({
        date: new Date(item.date).toISOString().split('T')[0],
        value: item.percentages[metricName]
    }));

    const average = chartData.reduce((acc, item) => acc + item.value, 0) / chartData.length;

    const handleClick = (data: any) => {
        if (onBarClick) {
            onBarClick({
                name: metricName,
                date: data.payload.date
            });
        }
    };

    return (
        <SimpleCard >
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-base font-semibold text-gray-800">{metricName}</h3>
                <div className="text-sm text-gray-600">
                    Average: {average.toFixed(1)}%
                </div>
            </div>
            <div style={{ width: '100%', height: '250px' }}>
                <ResponsiveContainer>
                    <BarChart data={chartData}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#f0f0f0"
                        />
                        <XAxis
                            dataKey="date"
                            textAnchor="end"
                            tick={{ fontSize: 12, fill: '#666' }}
                        />
                        <YAxis
                            domain={[0, 100]}
                            tick={{ fontSize: 12, fill: '#666' }}
                            label={{
                                value: '%',
                                position: 'insideLeft',
                                offset: 10
                            }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                border: 'none',
                                borderRadius: '8px',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                            }}
                            formatter={(value: number) => [`${value.toFixed(1)}%`, 'Uptime']}
                            labelStyle={{ color: '#666' }}
                        />
                        <Bar
                            dataKey="value"
                            name="Uptime"
                            radius={[4, 4, 0, 0]}
                            fill="#8884d8"
                            animationDuration={1000}
                            animationBegin={0}
                            onClick={handleClick}
                            cursor="pointer"
                        >
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill="#8884d8"
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </SimpleCard>
    );
};

export default MetricChart;