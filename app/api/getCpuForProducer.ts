import getClient from '@/app/api/apiClient';
import { TimeSeriesData } from '@/types/TimeSeriesData';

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

const getCpuForProducer = async ({
  id,
  startDate,
  endDate,
  chain = 'mainnet'
}: Params): Promise<TimeSeriesData> => {
  if (!id || id <= 0) {
    throw new Error('Invalid producer ID');
  }
  if (!startDate || !endDate) {
    throw new Error('Start date and end date are required');
  }

  try {
    const queryParams = new URLSearchParams({
      start_date: startDate,
      end_date: endDate,
      chain,
    });

    const response = await apiClient.get(`/cpu/${id}?${queryParams.toString()}`);
    return response as unknown as TimeSeriesData;
  } catch (error) {
    throw new Error(`Failed to fetch CPU data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

export default getCpuForProducer;
