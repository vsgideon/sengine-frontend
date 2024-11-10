import { Producer } from '@/types/producer';
import getProducers from '@/app/api/getProducers';

const getProducerByName = async (producerName: string): Promise<Producer | undefined> => {
  const producers = await getProducers();
  return producers.find((producer) => producer.name === producerName);
};

export default getProducerByName;
