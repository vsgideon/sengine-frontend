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

async function ValidationPage({ params: { name }, searchParams }: SubPageProps) {
  const testId = searchParams.id;
  const producerId = searchParams.producer_id;

  const dateRange = {
    startDate: Array.isArray(searchParams.startDate) ? searchParams.startDate[0] : searchParams.startDate || DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: Array.isArray(searchParams.endDate) ? searchParams.endDate[0] : searchParams.endDate || CURRENT_DATE.toDate().toISOString(),
  };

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
      <div className="flex flex-col gap-12">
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
    </Suspense>
  );
}

const LoadingSkeleton = () => (
  <div className="flex flex-col gap-12">
    <SimpleCard>
      <div className="h-16 w-full rounded-lg bg-gray-200 animate-pulse" />
    </SimpleCard>
    <SimpleCard>
      <div className="h-48 w-full rounded-lg bg-gray-200 animate-pulse" />
    </SimpleCard>
    <div className="grid grid-cols-2 gap-8">
      <SimpleCard>
        <div className="h-64 w-full rounded-lg bg-gray-200 animate-pulse" />
      </SimpleCard>
      <SimpleCard>
        <div className="h-64 w-full rounded-lg bg-gray-200 animate-pulse" />
      </SimpleCard>
    </div>
  </div>
);

export default ValidationPage;
