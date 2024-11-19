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
  const response = await apiClient
    .get(`/missing-blocks?ownerName=${ownerName}&startDate=${startDate}&endDate=${endDate}&chain=${chain}`);
  return response as unknown as MissingBlocksResponse;
};

export default getMissingBlocks;
