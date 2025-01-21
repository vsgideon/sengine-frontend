import getClient from '@/app/api/apiClient';
import { ProducerStatus } from '@/types/producer';

const apiClient = getClient({
  camelizeResponseData: true,
  extractResponseData: true,
});

interface ValidateProducerParams {
  startDate: string;
  endDate: string;
  chain?: string;
}

const validateProducers = async ({
  startDate,
  endDate,
  chain = 'mainnet',
}: ValidateProducerParams): Promise<ProducerStatus[]> => {
  const response = await apiClient.get<ProducerStatus[]>(
    `/validate-producer?start_date=${startDate}&end_date=${endDate}&chain=${chain}`,
  );
  return response as unknown as ProducerStatus[];
};

export default validateProducers;
