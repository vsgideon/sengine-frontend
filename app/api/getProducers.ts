import getClient from '@/app/api/apiClient';
import { Producer } from '@/types/producer';

const apiClient = getClient({
  camelizeResponseData: true,
  extractResponseData: true,
});

const getProducers = async (): Promise<Array<Producer>> => {
  const response = await apiClient.get<Array<Producer>>('/producers');
  return response as unknown as Array<Producer>;
};;

export default getProducers;
