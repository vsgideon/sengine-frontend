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

export const shortenVersionString = (version: string | null): string | null => {
  if (!version) return null;
  const index = version.indexOf('-');
  return index !== -1 ? version.substring(0, index) : version;
};
