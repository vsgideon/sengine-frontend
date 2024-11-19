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
import ReloadButton from '@/components/ui/ReloadButton';

type NetworkType = 'mainnet' | 'testnet';

async function ValidationPage({ params: { name }, searchParams }: SubPageProps) {
  const testId = searchParams.id;
  const producerId = searchParams.producer_id;
  const network = (searchParams.network === 'testnet' ? 'testnet' : 'mainnet') as NetworkType;

  const dateRange = {
    startDate: Array.isArray(searchParams.startDate)
      ? searchParams.startDate[0]
      : searchParams.startDate || DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: Array.isArray(searchParams.endDate)
      ? searchParams.endDate[0]
      : searchParams.endDate || CURRENT_DATE.toDate().toISOString(),
  };

  try {
    const producer = await getProducerByName(name, network);
    const [serviceValidationResponse, missingBlocks, producerValidationResult, cpuData] = await Promise.all([
      validateService(Number(testId)),
      getMissingBlocks({
        ownerName: producer.name,
        ...dateRange,
        chain: network,
      }),
      validateProducer({
        id: Number(producerId),
        ...dateRange,
        chain: network,
      }),
      getCpuForProducer({
        id: Number(producerId),
        ...dateRange,
        chain: network,
      }),
    ]);

    return (
      <Suspense fallback={<LoadingSkeleton />}>
        <div className="flex flex-col gap-6 md:gap-8 max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
          <header className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8 border border-gray-100 dark:border-gray-700/50">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="bg-primary-50 dark:bg-primary-900/30 p-2 sm:p-3 rounded-xl">
                  <Icon
                    icon="mdi:shield-check-outline"
                    className="w-6 h-6 sm:w-8 sm:h-8 text-primary-600 dark:text-primary-400"
                  />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {producer.name}
                  </h1>
                  <h2 className="text-sm sm:text-base text-primary-600 dark:text-primary-400 font-medium">
                    Validation Dashboard
                  </h2>
                </div>
              </div>
              <div className="sm:ml-auto">
                <ReloadButton />
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-4 sm:mt-0">
              <Icon icon="mdi:calendar-clock" className="w-4 h-4" />
              <span>
                Validation results and performance metrics for the selected date range
              </span>
            </div>
          </header>

          <div className="grid gap-6 md:gap-8">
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
              network={network}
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
  <div className="flex flex-col gap-6 md:gap-8 animate-fade-in px-4 sm:px-6 lg:px-8">
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-slate-700 animate-pulse" />
          <div className="space-y-2">
            <div className="h-7 w-48 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
            <div className="h-5 w-32 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
          </div>
        </div>
        <div className="sm:ml-auto">
          <div className="w-24 h-9 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <div className="w-4 h-4 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
        <div className="h-4 flex-1 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
      </div>
    </div>

    <div className="grid gap-6 md:gap-8">
      <SimpleCard className="overflow-hidden">
        <div className="p-4 sm:p-6 space-y-4">
          <div className="h-8 w-full sm:w-1/3 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                <div className="w-full sm:w-24 h-6 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                <div className="flex-1 h-6 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </SimpleCard>

      <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
        <SimpleCard>
          <div className="h-48 sm:h-64 w-full bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
        </SimpleCard>
        <SimpleCard>
          <div className="h-48 sm:h-64 w-full bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
        </SimpleCard>
      </div>
    </div>
  </div>
);

const ErrorState = ({ error }: { error: any }) => (
  <div className="flex flex-col items-center justify-center min-h-[50vh] p-4 sm:p-8 text-center">
    <div className="w-12 h-12 sm:w-16 sm:h-16 mb-4 text-danger-500">
      <Icon icon="heroicons:exclamation-circle" className="w-full h-full" />
    </div>
    <h2 className="text-lg sm:text-xl font-semibold mb-2 text-gray-900 dark:text-white">
      Something went wrong
    </h2>
    <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-4 max-w-md">
      {error?.message || 'An error occurred while loading the validation data'}
    </p>
    <ReloadButton />
  </div>
);

export default ValidationPage;
