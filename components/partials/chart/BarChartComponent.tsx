'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { colors } from '@/configs/colors';

const BarChartComponent = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
      <XAxis
        dataKey="date"
        tick={{ fill: '#666' }}
        tickLine={{ stroke: '#666' }}
      />
      <YAxis
        tick={{ fill: '#666' }}
        tickLine={{ stroke: '#666' }}
      />
      <Tooltip
        cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }}
        contentStyle={{
          background: 'white',
          border: '1px solid #ddd',
          borderRadius: '4px',
          padding: '8px'
        }}
      />
      <Bar
        dataKey="value"
        fill={colors.primary}
        name="Value"
        radius={[4, 4, 0, 0]}
        animationDuration={1500}
      />
    </BarChart>
  </ResponsiveContainer>
);

export default BarChartComponent;
