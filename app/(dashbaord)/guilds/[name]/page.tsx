export const revalidate = 60;

import validateService from '@/app/api/validateService';
import { SubPageProps } from '@/types/subPageProps';
import getProducerByName from '@/app/api/getProducerByName';
import getMissingBlocks from '@/app/api/getMissingBlocks';
import { getCurrentDate, getLast30Days } from '@/constant/dates';
import validateProducer from '@/app/api/validateProducer';
import getCpuForProducer from '@/app/api/getCpuForProducer';
import { Suspense } from 'react';
import { SimpleCard } from '@/components/ui/SimpleCard';
import GuildValidationContent from './GuildValidationContent';
import ValidationResult from '@/components/partials/guilds/ValidationResult';
import getLatestResult from '@/app/api/getLatestResult';
import getProducers from '@/app/api/getProducers';
import mapToGuilds from '@/utils/mappers/mapToGuilds';

type NetworkType = 'mainnet' | 'testnet';

const getDateString = (date: string | string[]) => (Array.isArray(date) ? date[0] : date);

async function ValidationPage({ params: { name }, searchParams }: SubPageProps) {
  const testId = searchParams.id;
  const producerId = searchParams.producer_id;
  const network = (searchParams.network === 'testnet' ? 'testnet' : 'mainnet') as NetworkType;
  const latestResults = await getLatestResult(network);
  const latestResult = latestResults.find((result) => result.id === Number(testId));

  const startDate = getDateString(searchParams.startDate) || getLast30Days().toDate().toISOString();
  const endDate = getDateString(searchParams.endDate) || getCurrentDate().toDate().toISOString();
  const producer = await getProducerByName(name, network);
  const serviceValidationResponse = await validateService(Number(testId)).catch(() => null);
  const producers = await getProducers(network);
  const validationResults = await getLatestResult(network);
  const guilds = mapToGuilds(validationResults, producers);
  const missingBlocks = await getMissingBlocks({
    ownerName: producer.name,
    startDate,
    endDate,
    chain: network,
  }).catch(() => null);

  const producerValidationResult = await validateProducer({
    id: Number(producerId),
    startDate,
    endDate,
    chain: network,
  }).catch(() => null);
  const cpuData = await getCpuForProducer({
    id: Number(producerId),
    startDate,
    endDate,
    chain: network,
  }).catch(() => null);

  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <div className="flex flex-col gap-6 md:gap-8 max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
        {serviceValidationResponse && (
          <GuildValidationContent
            initialData={{
              producer,
              serviceValidationResponse,
              missingBlocks,
              producerValidationResult,
              cpuData,
            }}
            initialDateRange={{ startDate, endDate }}
            testId={testId}
            producerId={producerId}
            producerName={producer.name}
            producerLogo256={producer.logo256}
            producerLogoSVG={producer.logoSvg}
            guilds={guilds}
            network={network}
          />
        )}
        {serviceValidationResponse && (
          <ValidationResult validationResult={serviceValidationResponse} latestResult={latestResult} />
        )}
      </div>
    </Suspense>
  );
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
      </div>
      <div className="flex gap-2 mt-4">
        <div className="w-4 h-4 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
        <div className="h-4 flex-1 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
      </div>
    </div>

    <div className="grid gap-6 md:gap-8">
      <SimpleCard className="overflow-hidden">
        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex gap-4">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="p-4">
                <div className="w-28 h-28  bg-gray-200 dark:bg-slate-700 rounded-md animate-pulse" />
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

    <div className="flex items-center gap-4 mt-4">
      <div className="w-8 h-8 bg-gray-200 dark:bg-slate-700 rounded-full animate-pulse" />
      <div className="h-4 w-24 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
    </div>
  </div>
);

export default ValidationPage;
