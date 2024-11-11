import getClient from '@/app/api/apiClient';
import { ProducerStatus } from '@/types/producer';

const apiClient = getClient({
  camelizeResponseData: true,
  extractResponseData: true,
});

interface ValidateProducerParams {
  id: number;
  startDate: string;
  endDate: string;
  chain?: string;
}

const validateProducer = async ({
  id,
  startDate,
  endDate,
  chain = 'mainnet',
}: ValidateProducerParams): Promise<ProducerStatus> => {
  console.log(`/validate-producer/${id}?start_date=${startDate}&end_date=${endDate}&chain=${chain}`);
  const response = await apiClient.get<ProducerStatus>(`/validate-producer/${id}?start_date=${startDate}&end_date=${endDate}&chain=${chain}`);
  return response as unknown as ProducerStatus;
};

export default validateProducer;
