import getProducerByName from '@/app/api/getProducerByName';
import getProducerStats from '@/app/api/getProducerStats';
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
  { title: CARD_TYPES.SEED, serviceName: 'p2p', data: producerStats },
  { title: CARD_TYPES.API, serviceName: 'api', data: producerStats },
  { title: CARD_TYPES.HISTORY, serviceName: 'history', data: producerStats },
  { title: CARD_TYPES.HYPERION, serviceName: 'hyperion', data: producerStats },
  { title: CARD_TYPES.ATOMIC, serviceName: 'atomicassets', data: producerStats },
  { title: CARD_TYPES.PRICEFEED, serviceName: 'pricefeed', data: producerStats },
];


interface PageProps extends SubPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

const StatePage = async ({ searchParams }: PageProps) => {
  const producerId = searchParams.id;

  const producerStatsResult = await getProducerStats({
    id: Number(producerId),
    startDate: DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: CURRENT_DATE.toDate().toISOString(),
  });

  const cardData = createCardData(producerStatsResult);

  return (
    <section className="grid grid-cols-3 gap-6">
      {cardData.map((card) => (
        <AvailabilityCard key={card.title} {...card} />
      ))}
    </section>
  );
};

export default StatePage;
