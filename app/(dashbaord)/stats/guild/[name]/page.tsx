import { Suspense } from 'react';
import ReloadButton from '@/components/ui/ReloadButton';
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
  { title: CARD_TYPES.SEED, serviceName: 'p2p', data: producerStats, icon: 'mdi:seed' },
  { title: CARD_TYPES.API, serviceName: 'api', data: producerStats, icon: 'mdi:api' },
  { title: CARD_TYPES.HISTORY, serviceName: 'history', data: producerStats, icon: 'mdi:history' },
  { title: CARD_TYPES.HYPERION, serviceName: 'hyperion', data: producerStats, icon: 'mdi:database' },
  { title: CARD_TYPES.ATOMIC, serviceName: 'atomicassets', data: producerStats, icon: 'mdi:atom' },
  { title: CARD_TYPES.PRICEFEED, serviceName: 'pricefeed', data: producerStats, icon: 'mdi:currency-usd' },
];


interface PageProps extends SubPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

const LoadingSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="h-48 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
    ))}
  </div>
);

const StatePage = async ({ searchParams }: PageProps) => {
  const producerId = searchParams.id;
  const network = (searchParams.network as string) || 'mainnet';

  if (!producerId) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <p className="text-lg text-gray-600 dark:text-gray-400">No producer ID provided</p>
        <ReloadButton />
      </div>
    );
  }

  try {
    const producerStatsResult = await getProducerStats({
      id: Number(producerId),
      startDate: DATE_LAST_30_DAYS.toDate().toISOString(),
      endDate: CURRENT_DATE.toDate().toISOString(),
      chain: network,
    });

    const cardData = createCardData(producerStatsResult);

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Service Statistics</h1>
          <ReloadButton />
        </div>

        <Suspense fallback={<LoadingSkeleton />}>
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cardData.map((card) => (
              <AvailabilityCard key={card.title} {...card} network={network} />
            ))}
          </section>
        </Suspense>
      </div>
    );
  } catch (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <p className="text-lg text-gray-600 dark:text-gray-400">Failed to load statistics</p>
        <ReloadButton />
      </div>
    );
  }
};

export default StatePage;
