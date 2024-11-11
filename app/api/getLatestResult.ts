import { ChainType } from '@/types/guild';
import getClient from '@/app/api/apiClient';
import { ProducerStatus } from '@/types/producer';

const apiClient = getClient({
  camelizeResponseData: true,
  extractResponseData: true,
});

const getLatestResult = async (chain: ChainType): Promise<Array<ProducerStatus>> => {
  const queryParams = chain ? `?chain=${chain}` : '';
  const response = await apiClient.get(`/latest-results${queryParams}`);
  return response as unknown as Array<ProducerStatus>;
};

export default getLatestResult;
