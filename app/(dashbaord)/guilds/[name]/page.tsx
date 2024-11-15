import validateService from '@/app/api/validateService';
import { SubPageProps } from '@/types/subPageProps';
import getProducerByName from '@/app/api/getProducerByName';
import { SimpleCard } from '@/components/ui/SimpleCard';
import Icon from '@/components/ui/Icon';
import Badge from '@/components/ui/Badge';
import getMissingBlocks from '@/app/api/getMissingBlocks';
import { CURRENT_DATE, DATE_LAST_30_DAYS } from '@/constant/dates';
import { buildMissedBlockData } from '@/utils/helpers';
import MissingBlocksChart from '@/components/partials/chart/MissingBlocksChart';
import ValidationResult from '@/components/partials/guilds/ValidationResult';
import validateProducer from '@/app/api/validateProducer';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { twMerge } from 'tailwind-merge';
import CpuChart from '@/components/partials/chart/CpuChart';
import getCpuForProducer from '@/app/api/getCpuForProducer';
import DateRangePickerWrapper from '@/app/(dashbaord)/guilds/[name]/DateRangePickerWrapper';
import { useSearchParams } from 'next/navigation';

export const metadata = {
  title: 'ValidationPage',
  description: 'ValidationPage description',
};

interface EndpointStateProps {
  icon: string;
  name: string;
  value: string;
  bgColor?: string;
}

function EndpointState({ icon, name, value, bgColor }: EndpointStateProps) {
  return (
    <div className={twMerge("flex flex-col items-center p-2 border bg-gray-50", bgColor)}>
      <Icon icon={icon} width={56} className="w-8 lg:w-14 mb-2" />
      <div className="text-sm lg:text-base font-medium">{name}</div>
      <div className="text-xs lg:text-sm">{value}</div>
    </div>
  );
}

interface PageProps extends SubPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

const ValidationPage = async ({ params: { name }, searchParams }: PageProps) => {
  const testId = searchParams.id;
  const producerId = searchParams.producer_id;

  const dateRange = {
    startDate: Array.isArray(searchParams.startDate) ? searchParams.startDate[0] : searchParams.startDate || DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: Array.isArray(searchParams.endDate) ? searchParams.endDate[0] : searchParams.endDate || CURRENT_DATE.toDate().toISOString(),
  };

  console.log(dateRange.startDate, dateRange.endDate);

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

  const endpointStates = [
    { icon: "token:guild", name: "Guild", value: producerValidationResult.guildOk },
    { icon: "dashicons:rest-api", name: "Seed", value: producerValidationResult.p2pOk },
    { icon: "tabler:api", name: "API", value: 100 },
    { icon: "arcticons:hyperion", name: "Hyperion", value: producerValidationResult.hyperionOk },
    { icon: "ic:baseline-history", name: "History", value: producerValidationResult.historyOk },
    { icon: "hugeicons:atomic-power", name: "Atomic", value: producerValidationResult.atomicassetsOk },
    { icon: "material-symbols:rss-feed-rounded", name: "Pricefeed", value: producerValidationResult.pricefeedOk },
  ];

  return (
    <div className="flex flex-col gap-12">
      <section className="mt-4">
        <DateRangePickerWrapper
          startDate={dateRange.startDate}
          endDate={dateRange.endDate}
        />
      </section>
      <section className="mt-8">
        <div className="flex justify-between mb-4 gap-2">
          <div className="flex items-center gap-2">
            <h3 className="text-2xl ">{producer.name}</h3>
            {producer.top21 && (
              <span>
                <Badge bgColor="bg-success-500" className="inline-block">
                  Top 21
                </Badge>
              </span>
            )}
          </div>
          <div>
            <Link href={`/stats/guild/${producer.name}?id=${producerId}`}>
              <Button size="small">Show Statistics</Button>
            </Link>
          </div>
        </div>
        <SimpleCard className="grid grid-cols-3 lg:grid-cols-7 gap-6">
          {endpointStates.map((state) => (
            <EndpointState
              key={state.name}
              {...state}
              value={`${state.value}%`}
            />
          ))}
        </SimpleCard>
      </section>
      <section className="grid grid-cols-2 gap-8">
        <SimpleCard>
          <CpuChart data={cpuData} />
        </SimpleCard>
        <SimpleCard>
          <MissingBlocksChart data={buildMissedBlockData(missingBlocks.data)} />
        </SimpleCard>
      </section>
      <ValidationResult validationResult={serviceValidationResponse} />
    </div>
  );
};

export default ValidationPage;
