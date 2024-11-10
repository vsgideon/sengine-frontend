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

const getMissingBlocks = ({ ownerName, startDate, endDate }: MissingBlocksParams): Promise<MissingBlocksResponse> => {
  return apiClient
    .get(`/missing-blocks?ownerName=${ownerName}&startDate=${startDate}&endDate=${endDate}&chain=mainnet`)
    .then((response) => response);
};

export default getMissingBlocks;
