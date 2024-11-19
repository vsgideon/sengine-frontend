import getClient from '@/app/api/apiClient';
import { Producer } from '@/types/producer';

const apiClient = getClient({
  camelizeResponseData: true,
  extractResponseData: true,
});

const getProducers = async (chain: string): Promise<Array<Producer>> => {
  console.log('chain:', chain);
  const response = await apiClient.get<Array<Producer>>(`/producers?chain=${chain}`);
  return response as unknown as Array<Producer>;
};;

export default getProducers;
