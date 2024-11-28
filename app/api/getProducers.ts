import getClient from '@/app/api/apiClient';
import { ChainType } from '@/types/guild';
import { Producer } from '@/types/producer';

const apiClient = getClient({
  camelizeResponseData: true,
  extractResponseData: true,
});

const getProducers = async (chain: ChainType): Promise<Array<Producer>> => {
  const response = await apiClient.get<Array<Producer>>(`/producers?chain=${chain}`);
  return response as unknown as Array<Producer>;
};;

export default getProducers;
