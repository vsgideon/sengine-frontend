import getProducerByName from '@/app/api/getProducerByName';
import getProducerStats from '@/app/api/getProducerStats';
import getServicesStats from '@/app/api/getServicesStats';
import { AvailabilityCard } from '@/components/partials/guilds/AvailabilityCard';
import { CARD_TYPES } from '@/configs/cardConfig';
import { CURRENT_DATE, DATE_LAST_30_DAYS } from '@/constant/dates';
import { CardData } from '@/types/availability';
import { SubPageProps } from '@/types/subPageProps';

export const metadata = {
  title: 'StatePage',
  description: 'StatePage description',
};

const createCardData = (producerStats: any): CardData[] => [
  { title: CARD_TYPES.SEED, data: producerStats.p2p, serviceName: 'p2p' },
  { title: CARD_TYPES.API, data: producerStats.api, serviceName: 'api' },
  { title: CARD_TYPES.HISTORY, data: producerStats.history, serviceName: 'history' },
  { title: CARD_TYPES.HYPERION, data: producerStats.hyperion, serviceName: 'hyperion' },
  { title: CARD_TYPES.ATOMIC, data: producerStats.atomicassets, serviceName: 'atomicassets' },
  { title: CARD_TYPES.PRICEFEED, data: producerStats.pricefeed, serviceName: 'pricefeed' },
];


interface PageProps extends SubPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

const StatePage = async ({ params: { name }, searchParams }: PageProps) => {
  const ids = Array.isArray(searchParams.ids)
    ? searchParams.ids[0]
    : searchParams.ids || '';

  const servicesStatsResult = await getServicesStats({
    ids,
    serviceName: name,
  });

  console.log(servicesStatsResult);

};

export default StatePage;
