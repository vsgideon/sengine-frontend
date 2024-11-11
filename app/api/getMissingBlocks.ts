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
}

const getMissingBlocks = async ({ ownerName, startDate, endDate }: MissingBlocksParams): Promise<MissingBlocksResponse> => {
  const response = await apiClient
    .get(`/missing-blocks?ownerName=${ownerName}&startDate=${startDate}&endDate=${endDate}&chain=mainnet`);
  return response as unknown as MissingBlocksResponse;
};

export default getMissingBlocks;
