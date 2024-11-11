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

const validateProducer = ({
  id,
  startDate,
  endDate,
  chain = 'mainnet',
}: ValidateProducerParams): Promise<ProducerStatus> => {
  console.log(`/validate-producer/${id}?start_date=${startDate}&end_date=${endDate}&chain=${chain}`);
  return apiClient
    .get(`/validate-producer/${id}?start_date=${startDate}&end_date=${endDate}&chain=${chain}`)
    .then((response) => response);
};

export default validateProducer;
