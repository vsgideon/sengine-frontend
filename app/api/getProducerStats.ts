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

const getProducerStats = async ({ id, startDate, endDate, chain = 'mainnet' }: Params): Promise<ProducerStats> => {
  console.log(`/producer-stats/${id}?start_date=${startDate}&end_date=${endDate}&chain=${chain}`);
  const response = await apiClient.get(`/producer-stats/${id}?start_date=${startDate}&end_date=${endDate}&chain=${chain}`);
  return response as unknown as ProducerStats;
};;

export default getProducerStats;
