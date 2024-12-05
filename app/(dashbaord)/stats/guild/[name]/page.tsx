import { Suspense } from 'react';
import ReloadButton from '@/components/ui/ReloadButton';
import getProducerStats from '@/app/api/getProducerStats';
import { AvailabilityCard } from '@/components/partials/guilds/AvailabilityCard';
import { CARD_TYPES } from '@/configs/cardConfig';
import { CURRENT_DATE, DATE_LAST_30_DAYS } from '@/constant/dates';
import { CardData } from '@/types/availability';
import { SubPageProps } from '@/types/subPageProps';
import Icon from '@/components/icons/Icon';
import getProducers from '@/app/api/getProducers';
import getLatestResult from '@/app/api/getLatestResult';
import { ChainType } from '@/types/guild';
import { Producer, ProducerStatus } from '@/types/producer';
import dayjs from 'dayjs';
import GuildLogo from '@/components/GuildLogo';

export const metadata = {
  title: 'StatePage',
  description: 'StatePage description',
};

const createCardData = (producerStats: any, latestResult: ProducerStatus): CardData[] => [
  { title: CARD_TYPES.SEED, serviceName: 'p2p', data: producerStats, icon: 'mdi:seed', isServiceProvided: latestResult.p2P, producerId: latestResult.producerId },
  { title: CARD_TYPES.API, serviceName: 'api', data: producerStats, icon: 'mdi:api', isServiceProvided: latestResult.api, producerId: latestResult.producerId },
  { title: CARD_TYPES.HISTORY, serviceName: 'history', data: producerStats, icon: 'sengine:history', isServiceProvided: latestResult.history, producerId: latestResult.producerId },
  { title: CARD_TYPES.HYPERION, serviceName: 'hyperion', data: producerStats, icon: 'sengine:hyperion', isServiceProvided: latestResult.hyperion, producerId: latestResult.producerId },
  { title: CARD_TYPES.ATOMIC, serviceName: 'atomicassets', data: producerStats, icon: 'sengine:atomic', isServiceProvided: latestResult.atomicassets, producerId: latestResult.producerId },
  { title: CARD_TYPES.PRICEFEED, serviceName: 'pricefeed', data: producerStats, icon: 'mdi:currency-usd', isServiceProvided: latestResult.pricefeed, producerId: latestResult.producerId },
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

const ProducerHeader = ({ producer, startDate, endDate }: { producer: Producer; startDate: string; endDate: string }) => (
  <header className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8 border border-gray-100 dark:border-gray-700/50">
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
      <div className="flex items-center gap-4">
        <GuildLogo logo256={producer.logo256} logoSVG={producer.logoSvg} producerName={producer.name} height={32} width={32} className='h-8 w-8' />
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            {producer.name}
          </h1>
        </div>
      </div>
    </div>

    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-4 sm:mt-0">
      <Icon icon="mdi:calendar-clock" className="w-4 h-4" />
      <span>
        Validation results and performance metrics for the selected date range: <span className='text-primary-500 font-semibold'>{dayjs(startDate).format('MMMM DD, YYYY')}</span> to <span className='text-primary-500 font-semibold'>{dayjs(endDate).format('MMMM DD, YYYY')}</span>
      </span>
    </div>
  </header>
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
    const latestResult = latestResults.find(result => result.producerName === producer.name);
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
              <AvailabilityCard key={card.title} {...card} network={network} isServiceProvided={card.isServiceProvided} />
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
