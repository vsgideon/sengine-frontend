import validateService from '@/app/api/validateService';
import { SubPageProps } from '@/types/subPageProps';
import getProducerByName from '@/app/api/getProducerByName';
import getMissingBlocks from '@/app/api/getMissingBlocks';
import { CURRENT_DATE, DATE_LAST_30_DAYS } from '@/constant/dates';
import validateProducer from '@/app/api/validateProducer';
import getCpuForProducer from '@/app/api/getCpuForProducer';
import { Suspense } from 'react';
import { SimpleCard } from '@/components/ui/SimpleCard';
import GuildValidationContent from './GuildValidationContent';
import ValidationResult from '@/components/partials/guilds/ValidationResult';
import Icon from '@/components/ui/Icon';
import Link from 'next/link';
import ReloadButton from '@/components/ui/ReloadButton';

async function ValidationPage({ params: { name }, searchParams }: SubPageProps) {
  const testId = searchParams.id;
  const producerId = searchParams.producer_id;

  const dateRange = {
    startDate: Array.isArray(searchParams.startDate)
      ? searchParams.startDate[0]
      : searchParams.startDate || DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: Array.isArray(searchParams.endDate)
      ? searchParams.endDate[0]
      : searchParams.endDate || CURRENT_DATE.toDate().toISOString(),
  };

  try {
    const producer = await getProducerByName(name);
    const [serviceValidationResponse, missingBlocks, producerValidationResult, cpuData] = await Promise.all([
      validateService(Number(testId)),
      getMissingBlocks({
        ownerName: producer.name,
        ...dateRange,
      }),
      validateProducer({
        id: Number(producerId),
        ...dateRange,
      }),
      getCpuForProducer({
        id: Number(producerId),
        ...dateRange,
      }),
    ]);

    return (
      <Suspense fallback={<LoadingSkeleton />}>
        <div className="flex flex-col gap-8">
          <header className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-4 mb-4">
              <Icon
                icon="heroicons:server"
                className="w-8 h-8 text-primary-500"
              />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {producer.name} Validation
              </h1>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Validation results and performance metrics for the selected date range
            </div>
          </header>

          <div className="grid gap-8">
            <GuildValidationContent
              initialData={{
                producer,
                serviceValidationResponse,
                missingBlocks,
                producerValidationResult,
                cpuData,
              }}
              initialDateRange={dateRange}
              testId={testId}
              producerId={producerId}
            />
            <ValidationResult validationResult={serviceValidationResponse} />
          </div>
        </div>
      </Suspense>
    );
  } catch (error) {
    return <ErrorState error={error} />;
  }
}

const LoadingSkeleton = () => (
  <div className="flex flex-col gap-8 animate-fade-in">
    {/* Header Skeleton */}
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-slate-700 animate-pulse" />
        <div className="h-8 w-48 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
      </div>
      <div className="h-4 w-72 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
    </div>

    {/* Content Skeletons */}
    <div className="grid gap-8">
      <SimpleCard className="overflow-hidden">
        <div className="p-6 space-y-4">
          <div className="h-8 w-1/3 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-24 h-6 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                <div className="flex-1 h-6 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </SimpleCard>

      <div className="grid md:grid-cols-2 gap-8">
        <SimpleCard>
          <div className="h-64 w-full bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
        </SimpleCard>
        <SimpleCard>
          <div className="h-64 w-full bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
        </SimpleCard>
      </div>
    </div>
  </div>
);

const ErrorState = ({ error }: { error: any }) => (
  <div className="flex flex-col items-center justify-center p-8 text-center">
    <div className="w-16 h-16 mb-4 text-danger-500">
      <Icon icon="heroicons:exclamation-circle" className="w-full h-full" />
    </div>
    <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
      Something went wrong
    </h2>
    <p className="text-gray-500 dark:text-gray-400 mb-4">
      {error?.message || 'An error occurred while loading the validation data'}
    </p>
    <ReloadButton />
  </div>
);

export default ValidationPage;
