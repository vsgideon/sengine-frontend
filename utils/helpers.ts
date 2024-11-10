import { MissedBlocktDataPoint } from '@/types/MissedBlocktDataPoint';
import { Block } from '@/types/missingBlocks';
import { fullDate } from '@/utils/dates';

export const buildMissedBlockData = (data: Array<Block>): MissedBlocktDataPoint => {
  return data.map((item) => {
    return {
      'Missed block count': item.missed_block_count,
      date: fullDate(item.date),
    };
  });
};

export const buildChartData = (
  results: ResultsResponse,
  avgResults: LatestResultsResponse,
  startDate: Date,
  endDate: Date,
): ChartDataPoint => {
  const cpu_avgs = avgResults.map((result) => result.cpu_avg);
  const nonNull_cpu_avgs = cpu_avgs.filter((result) => !!result && result.length > 0 && result !== '1');
  const aggregate_average = nonNull_cpu_avgs.reduce((total, current) => +total + +current, 0) / nonNull_cpu_avgs.length;
  return results
    .filter((result) => {
      const resultDate = new Date(result.date_check);
      return resultDate >= startDate && resultDate <= endDate;
    })
    .map((result) => {
      return {
        'aggregate average time (all guilds)': aggregate_average.toFixed(2),
        'cpu average time': result.cpu_avg ? result.cpu_avg : null,
        'cpu time': result.cpu_time ? result.cpu_time : null,
        date_check: fullDate(result.date_check),
      };
    })
    .reverse();
};
