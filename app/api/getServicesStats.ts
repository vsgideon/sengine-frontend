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
  let url = `/services-stats?ids=${ids}&type=${serviceName}&chain=${chain}`;
  url = 'services-stats?ids=31,106,181,256,331,588,676,713,788,863,938,1013,1088,1163,1238,1313,1388,1463,1538,1613,1688,1763,1838,1913,1988,2063,2138,2248,2323,2398,2473,2548,2623,2699,2775,2851,2927,3003,3079,3154,3229,3304,3379,3454,3529,3604,3679,3754,3829,3904,3979,4054,4129,4204,4279,4354,4429,4504,4579,4654,4729,4804,4879,4954,5029,5104,5179,5254,5364,5439,5514,5589,5664&type=hyperion';
  const response = await apiClient
    .get(url);
  return response as unknown as ServicesStatsResponse;
};

export default getServicesStats;
