'use client';

import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar } from 'recharts';
import useDarkMode from '@/hooks/useDarkMode';
import { colors } from '@/configs/colors';

const CustomTooltip = (data) => {
  if (data.active && data.payload) {
    return (
      <div className="bg-slate-900 text-white p-3 rounded-md">
        <p className="font-semibold text-base border-b border-slate-700 -mx-3  mb-3  pb-3 px-3 ">{data.label}</p>
        <div className="active">
          {data.payload.map((i) => {
            return (
              <div className="flex items-center  space-x-2" key={i.dataKey}>
                <span
                  className="h-3 w-3 rounded-full inline-block "
                  style={{
                    backgroundColor: i.fill,
                  }}
                ></span>
                <span className=" capitalize text-sm">
                  {i.dataKey} : {i.payload[i.dataKey]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
};
const MissingBlocksChart = ({ data }: { data: Array<{}> }) => {
  const [isDark] = useDarkMode();

  return (
    <div className="small-chart">
      <div className="small-chart">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart height={300} data={data} barSize={36}>
            <CartesianGrid strokeDasharray="1 1" stroke={isDark ? '#334155' : '#e2e8f0'} />
            <XAxis
              dataKey="date"
              tick={{ fill: isDark ? '#cbd5e1' : '#64748b' }}
              tickLine={{ stroke: isDark ? '#cbd5e1' : '#64748b' }}
              stroke={isDark ? '#334155' : '#e2e8f0'}
            />
            <YAxis
              tick={{ fill: isDark ? '#cbd5e1' : '#64748b' }}
              tickLine={{ stroke: isDark ? '#cbd5e1' : '#64748b' }}
              stroke={isDark ? '#334155' : '#e2e8f0'}
            />
            <Tooltip content={CustomTooltip} />
            <Bar
              radius={[4, 4, 0, 0]}
              stackId="a"
              fill={colors.primary}
              dataKey="Missed block count"
              name="Missed Block Count"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MissingBlocksChart;
