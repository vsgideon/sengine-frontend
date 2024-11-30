import { MissedBlocktDataPoint } from '@/types/MissedBlocktDataPoint';
import { Block } from '@/types/missingBlocks';
import { fullDate } from '@/utils/dates';

export const buildMissedBlockData = (data: Array<Block>): MissedBlocktDataPoint => {

  return data.map((item) => {
    return {
      'Missed block count': item.missedBlockCount,
      date: fullDate(item.date),
    };
  });
};
