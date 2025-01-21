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

const getServicesStats = async ({
  ids,
  serviceName,
  chain = 'mainnet',
}: ServicesStatsParams): Promise<ServicesStatsResponse> => {
  const url = `/services-stats?chain=${chain}`;
  const payload = {
    ids,
    type: serviceName,
  };

  const response = await apiClient.post(url, payload, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response as unknown as ServicesStatsResponse;
};
export default getServicesStats;
