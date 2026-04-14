import { Block, MissingBlocksResponse } from '@/types/missingBlocks';

/**
 * Same shape as sengine-backend /missing-blocks when missm/misst fails:
 * empty data, then insertDummyDataIfEmpty fills one row per day in range
 * (see routes.js insertDummyDataIfEmpty). We skip the HTTP hop entirely so
 * the guild page does not hit the backend or Sentnl missing-blocks APIs.
 */

interface MissingBlocksParams {
  ownerName: string;
  startDate: string;
  endDate: string;
  chain?: string;
}

function buildDummyMissingBlocksData(ownerName: string, startDate: string, endDate: string): Block[] {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const oneDayMs = 24 * 60 * 60 * 1000;
  const dayCount = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / oneDayMs));
  const rows: Block[] = [];

  for (let i = 0; i < dayCount; i++) {
    const dateObj = new Date(start.getTime() + i * oneDayMs);
    rows.push({
      ownerName,
      blockNumber: 231959980 + i,
      date: dateObj,
      roundMissed: false,
      blocksMissed: false,
      missedBlockCount: 0,
      totalEmpty: 0,
    });
  }

  return rows.reverse();
}

const getMissingBlocks = async ({
  ownerName,
  startDate,
  endDate,
}: MissingBlocksParams): Promise<MissingBlocksResponse> => {
  const data = buildDummyMissingBlocksData(ownerName, startDate, endDate);
  const days = Math.max(1, data.length);

  return {
    ownerName,
    days,
    data,
  };
};

export default getMissingBlocks;
