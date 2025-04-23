export const revalidate = 60;

import { Suspense } from 'react';
import ReloadButton from '@/components/ui/ReloadButton';
import getProducerStats from '@/app/api/getProducerStats';
import { AvailabilityCard } from '@/components/partials/guilds/AvailabilityCard';
import { CARD_TYPES } from '@/configs/cardConfig';
import { CURRENT_DATE, DATE_LAST_30_DAYS } from '@/constant/dates';
import { CardData } from '@/types/availability';
import { SubPageProps } from '@/types/subPageProps';
import getProducers from '@/app/api/getProducers';
import getLatestResult from '@/app/api/getLatestResult';
import { ChainType } from '@/types/guild';
import { ProducerStatus } from '@/types/producer';
import dayjs from 'dayjs';
import ProducerHeader from '@/components/partials/ProdcerHeader';

export const metadata = {
  title: 'StatePage',
  description: 'StatePage description',
};

const createCardData = (producerStats: any, latestResult: ProducerStatus): CardData[] => [
  {
    title: CARD_TYPES.SEED,
    serviceName: 'p2p',
    data: producerStats,
    icon: 'mdi:seed',
    isServiceProvided: latestResult.p2P,
    producerId: latestResult.producerId,
  },
  {
    title: CARD_TYPES.API,
    serviceName: 'api',
    data: producerStats,
    icon: 'mdi:api',
    isServiceProvided: latestResult.api,
    producerId: latestResult.producerId,
  },
  {
    title: CARD_TYPES.HISTORY,
    serviceName: 'history',
    data: producerStats,
    icon: 'sengine:history',
    isServiceProvided: latestResult.history,
    producerId: latestResult.producerId,
  },
  {
    title: CARD_TYPES.HYPERION,
    serviceName: 'hyperion',
    data: producerStats,
    icon: 'sengine:hyperion',
    isServiceProvided: latestResult.hyperion,
    producerId: latestResult.producerId,
  },
  {
    title: CARD_TYPES.ATOMIC,
    serviceName: 'atomicassets',
    data: producerStats,
    icon: 'sengine:atomic',
    isServiceProvided: latestResult.atomicassets,
    producerId: latestResult.producerId,
  },
  {
    title: CARD_TYPES.lightApi,
    serviceName: 'light_api',
    data: producerStats,
    icon: 'mynaui:api-solid',
    isServiceProvided: latestResult.lightApi,
    producerId: latestResult.producerId,
  },
  {
    title: CARD_TYPES.ipfs,
    serviceName: 'ipfs',
    data: producerStats,
    icon: 'simple-icons:ipfs',
    isServiceProvided: latestResult.ipfs,
    producerId: latestResult.producerId,
  },
  {
    title: CARD_TYPES.PRICEFEED,
    serviceName: 'pricefeed',
    data: producerStats,
    icon: 'mdi:currency-usd',
    isServiceProvided: latestResult.pricefeed,
    producerId: latestResult.producerId,
  },
];

interface ProducerStatsParams {
  id: number;
  startDate: string;
  endDate: string;
  chain: string;
}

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

const ErrorDisplay = ({ message }: { message: string }) => (
  <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
    <p className="text-lg text-gray-600 dark:text-gray-400">{message}</p>
    <ReloadButton />
  </div>
);

const StatePage = async ({ searchParams }: PageProps) => {
  const producerId = Array.isArray(searchParams.id) ? searchParams.id[0] : searchParams.id;

  const startDateParam = Array.isArray(searchParams.startDate) ? searchParams.startDate[0] : searchParams.startDate;
  const endDateParam = Array.isArray(searchParams.endDate) ? searchParams.endDate[0] : searchParams.endDate;
  const startDate = startDateParam ? dayjs(startDateParam).toISOString() : DATE_LAST_30_DAYS.toDate().toISOString();
  const endDate = endDateParam ? dayjs(endDateParam).toISOString() : CURRENT_DATE.toDate().toISOString();

  if (!producerId) {
    return <ErrorDisplay message="No producer ID provided" />;
  }

  const network = (searchParams.network as ChainType) || 'mainnet';

  try {
    const producers = await getProducers(network);
    const producer = producers.find((p) => p.id === Number(producerId));

    const latestResults = await getLatestResult(network);
    const latestResult = latestResults.find((result) => result.producerName === producer.name);
    if (!producer) {
      return <ErrorDisplay message="Producer not found" />;
    }

    const statsParams: ProducerStatsParams = {
      id: Number(producerId),
      startDate,
      endDate,
      chain: network,
    };
    const producerStatsResult = await getProducerStats(statsParams);
    const cardData = createCardData(producerStatsResult, latestResult);
    return (
      <div className="space-y-6">
        <ProducerHeader producer={producer} startDate={statsParams.startDate} endDate={statsParams.endDate} />
        <Suspense fallback={<LoadingSkeleton />}>
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cardData.map((card) => (
              <AvailabilityCard
                key={card.title}
                {...card}
                network={network}
                isServiceProvided={card.isServiceProvided}
              />
            ))}
          </section>
        </Suspense>
      </div>
    );
  } catch (error) {
    return <ErrorDisplay message="Failed to load statistics" />;
  }
};

export default StatePage;
