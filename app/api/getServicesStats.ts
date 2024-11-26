import getClient from '@/app/api/apiClient';
import { ServicesStatsResponse } from '@/types/serviceMetrics';

const apiClient = getClient({
  camelizeResponseData: false,
  extractResponseData: true,
});

interface ServicesStatsParams {
  ids: string;
  serviceName: string;
  chain?: string;
}

const getServicesStats = async ({ ids, serviceName, chain = "mainnet" }: ServicesStatsParams): Promise<ServicesStatsResponse> => {
  const url = `/services-stats?ids=${ids}&type=${serviceName}&chain=${chain}`;
  console.log('URL: ', url);
  const response = await apiClient
    .get(url);
  return response as unknown as ServicesStatsResponse;
};

export default getServicesStats;
