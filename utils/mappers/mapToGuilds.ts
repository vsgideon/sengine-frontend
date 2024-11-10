import { Producer, ProducerStatus } from '@/types/producer';
import { Guild } from '@/types/guild';

const mapToGuilds = (producerStats: ProducerStatus[], producers: Producer[]): Guild[] => {
  return producerStats.map((status) => {
    const producer = producers.find((prod) => prod.name === status.producerName);

    if (!producer) {
      throw new Error(`Producer not found for status with id ${status.id}`);
    }

    return {
      ...status,
      logoSvg: producer.logoSvg,
      logo256: producer.logo256,
      top21: producer.top21,
      countryCode: producer.countryCode,
    } as Guild;
  });
};

export default mapToGuilds;
