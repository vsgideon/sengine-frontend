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

export const metadata = {
  title: 'ValidationPage',
  description: 'ValidationPage description',
};

function EndpointState({ icon, name, value, bgColor }: { icon: string; name: string; value: string, bgColor?: string; }) {
  return (
    <div className={twMerge("flex flex-col items-center p-2 border border-success-200 bg-success-50", bgColor)}>
      <Icon icon={icon} width={56} className="w-8 lg:w-14 mb-2 text-success-600" />
      <div className="text-sm lg:text-base font-medium">{name}</div>
      <div className="text-xs lg:text-sm">{value}</div>
    </div>
  );
}

const ValidationPage = async ({ params: { id } }: SubPageProps) => {
  const producer = await getProducerByName(id);
  const serviceValidationResponse = await validateService(producer.id);
  const missingBlocks = await getMissingBlocks({
    ownerName: producer.name,
    startDate: DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: CURRENT_DATE.toDate().toISOString(),
  });
  const producerValidationResult = await validateProducer({
    id: producer.id,
    startDate: DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: CURRENT_DATE.toDate().toISOString(),
  });

  return (
    <div className="flex flex-col gap-12">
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
            <Link href={`/stats/guild/${producer.name}`}>
              <Button size="small">Show Statistics</Button>
            </Link>
          </div>
        </div>
        <SimpleCard className="grid grid-cols-3 lg:grid-cols-7 gap-6">
            <EndpointState icon="token:guild" name="Guild" value={`${producerValidationResult.guildOk}%`} />
            <EndpointState icon="dashicons:rest-api" name="Seed" value={`${producerValidationResult.p2pOk}%`} />
            <EndpointState icon="tabler:api" name="API" value="100%" />
            <EndpointState icon="arcticons:hyperion" name="Hyperion" value={`${producerValidationResult.hyperionOk}%`} />
            <EndpointState icon="ic:baseline-history" name="History" value={`${producerValidationResult.historyOk}%`} />
            <EndpointState
              icon="hugeicons:atomic-power"
              name="Atomic"
              value={`${producerValidationResult.atomicassetsOk}%`}
            />
            <EndpointState
              icon="material-symbols:rss-feed-rounded"
              name="Pricefeed"
              value={`${producerValidationResult.pricefeedOk}%`}
            />
        </SimpleCard>
      </section>
      <section className="grid grid-cols-2 gap-8">
        <SimpleCard></SimpleCard>
        <SimpleCard>
          <MissingBlocksChart data={buildMissedBlockData(missingBlocks.data)} />
        </SimpleCard>
      </section>
      <ValidationResult validationResult={serviceValidationResponse} />
    </div>
  );
};

export default ValidationPage;
