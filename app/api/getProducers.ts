import getClient from '@/app/api/apiClient';
import { Producer } from '@/types/producer';

const apiClient = getClient({
  camelizeResponseData: true,
  extractResponseData: true,
});

const getProducers = (): Promise<Array<Producer>> => {
  return apiClient.get('/producers').then((response) => response);
};

export default getProducers;
