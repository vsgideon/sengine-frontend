import getClient from '@/app/api/apiClient';
import { ServicesStatsResponse } from '@/types/serviceMetrics';

const apiClient = getClient({
  camelizeResponseData: false,
  extractResponseData: true,
});

interface ServicesStatsParams {
  ids: string;
  serviceName: string;
}

const getServicesStats = async ({ ids, serviceName }: ServicesStatsParams): Promise<ServicesStatsResponse> => {
  const response = await apiClient
    .get(`/services-stats?ids=${ids}&type=${serviceName}&chain=mainnet`);
  return response as unknown as ServicesStatsResponse;
};

export default getServicesStats;
