import { Suspense } from 'react';
import { CURRENT_DATE, DATE_LAST_30_DAYS } from '@/constant/dates';
import { SimpleCard } from '@/components/ui/SimpleCard';
import Skeleton from '@/components/ui/Skeleton';
import getProducers from '@/app/api/getProducers';
import validateProducers from '@/app/api/validateProducers';
import mapToGuilds from '@/utils/mappers/mapToGuilds';
import StatisticsContent from '@/app/(dashbaord)/statistics/StatisticsContent';
import { NetworkType } from '@/types/netWorkType';

interface HomePageProps {
  searchParams: {
    network?: string;
  };
}

export const revalidate = 3600


async function HomePage({ searchParams }: HomePageProps) {
  const startDate = DATE_LAST_30_DAYS.toDate().toISOString();
  const endDate = CURRENT_DATE.toDate().toISOString();
  const network = (searchParams.network || 'mainnet') as NetworkType;

  const [validationResults, producers] = await Promise.all([
    validateProducers({
      startDate,
      endDate,
      chain: network,
    }),
    getProducers(network),
  ]);

  const initialGuilds = mapToGuilds(validationResults, producers);

  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <StatisticsContent
        initialGuilds={initialGuilds}
        initialStartDate={startDate}
        initialEndDate={endDate}
        network={network}
      />
    </Suspense>
  );
}

const LoadingSkeleton = () => (
  <div className="flex flex-col gap-4">
    <SimpleCard>
      <div className="h-16 w-full rounded-lg bg-gray-200 animate-pulse" />
    </SimpleCard>
    {Array.from({ length: 5 }).map((_, index) => (
      <SimpleCard key={index}>
        <Skeleton className="h-24 w-full rounded-lg" />
      </SimpleCard>
    ))}
  </div>
);

export default HomePage;
