export type Block = {
  owner_name: string;
  block_number: number;
  date: Date;
  round_missed: boolean;
  blocks_missed: boolean;
  missed_block_count: number;
  total_empty: number;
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
