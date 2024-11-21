import getClient from '@/app/api/apiClient';
import { MissingBlocksResponse } from '@/types/missingBlocks';

const apiClient = getClient({
  camelizeResponseData: true,
  extractResponseData: true,
});

interface MissingBlocksParams {
  ownerName: string;
  startDate: string;
  endDate: string;
  chain: string;
}

const getMissingBlocks = async ({ ownerName, startDate, endDate, chain = "mainnet" }: MissingBlocksParams): Promise<MissingBlocksResponse> => {
  const url = `/missing-blocks?ownerName=${ownerName}&startDate=${startDate}&endDate=${endDate}&chain=${chain}`;
  console.log('Fetching missing blocks:', url);

  try {
    const response = await apiClient.get(url);
    return response as unknown as MissingBlocksResponse;
  } catch (error) {
    console.error('Failed to fetch missing blocks:', error);
    throw new Error(
      error instanceof Error
        ? error.message
        : 'Failed to fetch missing blocks data'
    );
  }
};

export default getMissingBlocks;
