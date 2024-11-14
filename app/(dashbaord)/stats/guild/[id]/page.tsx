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
  { title: CARD_TYPES.SEED, data: producerStats.p2p },
  { title: CARD_TYPES.API, data: producerStats.api },
  { title: CARD_TYPES.HISTORY, data: producerStats.history },
  { title: CARD_TYPES.HYPERION, data: producerStats.hyperion },
  { title: CARD_TYPES.ATOMIC, data: producerStats.atomicassets },
  { title: CARD_TYPES.PRICEFEED, data: producerStats.pricefeed },
];

const StatePage = async ({ params: { name } }: SubPageProps) => {
  const producer = await getProducerByName(name);

  const producerStatsResult = await getProducerStats({
    id: producer.id,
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
