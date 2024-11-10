import getClient from '@/app/api/apiClient';
import { ProducerStats } from '@/types/producer';

const apiClient = getClient({
  camelizeResponseData: false,
  extractResponseData: true,
});

interface Params {
  id: number;
  startDate: string;
  endDate: string;
  chain?: string;
}

const getProducerStats = ({ id, startDate, endDate, chain = 'mainnet' }: Params): Promise<ProducerStats> => {
  return apiClient
    .get(`/producer-stats/${id}?start_date=${startDate}&end_date=${endDate}&chain=${chain}`)
    .then((response) => response);
};

export default getProducerStats;
