import validateService from '@/app/api/validateService';
import { SubPageProps } from '@/types/subPageProps';
import getProducerByName from '@/app/api/getProducerByName';
import SimpleCard from '@/components/ui/SimpleCard';
import Icon from '@/components/ui/Icon';
import Badge from '@/components/ui/Badge';
import getMissingBlocks from '@/app/api/getMissingBlocks';
import { CURRENT_DATE, DATE_LAST_30_DAYS } from '@/constant/dates';
import { buildMissedBlockData } from '@/utils/helpers';
import MissingBlocksChart from '@/components/partials/chart/MissingBlocksChart';
import ValidationResult from '@/components/partials/guilds/ValidationResult';

export const metadata = {
  title: 'ValidationPage',
  description: 'ValidationPage description',
};

function EndpointState({ icon, name, value }: { icon: string; name: string; value: string }) {
  return (
    <SimpleCard className="flex flex-col items-center p-2">
      <Icon icon={icon} width={56} className="w-8 lg:w-14 mb-2 text-gray-500" />
      <div className="text-sm lg:text-base font-medium">{name}</div>
      <div className="text-xs lg:text-sm">{value}</div>
    </SimpleCard>
  );
}

const ValidationPage = async ({ params: { id } }: SubPageProps) => {
  // eslint-disable-next-line no-console
  console.log('id :', id);

  const producer = await getProducerByName(id);
  const validationResponse = await validateService(producer.id);
  const missingBlocks = await getMissingBlocks({
    ownerName: producer.name,
    startDate: DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: CURRENT_DATE.toDate().toISOString(),
  });
  // eslint-disable-next-line no-console
  console.log('validationResponse :', validationResponse);

  return (
    <div className="flex flex-col gap-8">
      <section>
        <div className="flex items-center mb-4 gap-2">
          <h3 className="text-2xl ">{producer.name}</h3>
          {producer.top21 && (
            <span>
              <Badge bgColor="bg-success-500" className="inline-block">
                Top 21
              </Badge>
            </span>
          )}
        </div>
        <div className="grid grid-cols-3 lg:grid-cols-9 gap-4">
          <EndpointState icon="token:guild" name="Guild" value="100%" />
          <EndpointState icon="dashicons:rest-api" name="Seed" value="100%" />
          <EndpointState icon="tabler:api" name="API" value="100%" />
          <EndpointState icon="arcticons:hyperion" name="Hyperion" value="100%" />
          <EndpointState icon="ic:baseline-history" name="History" value="100%" />
          <EndpointState icon="hugeicons:atomic-power" name="Atomic" value="100%" />
          <EndpointState icon="material-symbols:rss-feed-rounded" name="Pricefeed" value="100%" />
          <EndpointState icon="iconoir:cpu" name="CPU" value="28ms" />
          <EndpointState icon="lucide:blocks" name="Missed blocks" value="100%" />
        </div>
      </section>
      <section className="grid grid-cols-2">
        <div></div>
        <MissingBlocksChart data={buildMissedBlockData(missingBlocks.data)} />
      </section>
      <ValidationResult validationResult={validationResponse} />
    </div>
  );
};

export default ValidationPage;
