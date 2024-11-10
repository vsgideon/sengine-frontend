import { ChainType } from '@/types/guild';
import getClient from '@/app/api/apiClient';
import { ProducerStatus } from '@/types/producer';

const apiClient = getClient({
  camelizeResponseData: true,
  extractResponseData: true,
});

const getLatestResult = (chain: ChainType): Promise<Array<ProducerStatus>> => {
  const queryParams = chain ? `?chain=${chain}` : '';
  return apiClient.get(`/latest-results${queryParams}`).then((response) => response);
};

export default getLatestResult;
