import { Producer } from '@/types/producer';
import getProducers from '@/app/api/getProducers';
import { NetworkType } from '@/types/netWorkType';

const getProducerById = async (prodcuerId: number, network: NetworkType): Promise<Producer | undefined> => {
  const producers = await getProducers(network);
  return producers.find((producer) => producer.id === prodcuerId);
};

export default getProducerById;
