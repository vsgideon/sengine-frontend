import { Producer } from '@/types/producer';
import getProducers from '@/app/api/getProducers';
import { NetworkType } from '@/types/netWorkType';

const getProducerByName = async (producerName: string, network: NetworkType): Promise<Producer | undefined> => {
  const producers = await getProducers(network);
  return producers.find((producer) => producer.name === producerName);
};

export default getProducerByName;
