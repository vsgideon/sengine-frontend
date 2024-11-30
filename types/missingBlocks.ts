export type Block = {
  ownerName: string;
  blockNumber: number;
  date: Date;
  roundMissed: boolean;
  blocksMissed: boolean;
  missedBlockCount: number;
  totalEmpty: number;
};
export type MissingBlocksResponse = {
  ownerName: string;
  days: number;
  percentageReliability?: number;
  percentageMissed?: number;
  totalMissedBlocks?: number;
  totalExpectedBlocks?: number;
  data: Array<Block>;
};
