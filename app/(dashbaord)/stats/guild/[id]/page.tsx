import { SubPageProps } from '@/types/subPageProps';
import getProducerByName from '@/app/api/getProducerByName';
import { SimpleCard, SimpleCardHeadline } from '@/components/ui/SimpleCard';
import { CURRENT_DATE, DATE_LAST_30_DAYS } from '@/constant/dates';
import getProducerStats from '@/app/api/getProducerStats';
import BarChart from '@/components/partials/chart/BarChartComponent';

export const metadata = {
  title: 'StatePage',
  description: 'StatePage description',
};

type AvailabilityCardProps = {
  title: string;
  data: { value: number }[];
};

const AvailabilityCard = ({ title, data }: AvailabilityCardProps) => {
  const calculateAvailability = (data: { value: number }[]) => {
    const totalValue = data.reduce((sum, entry) => sum + entry.value, 0);
    const maxPossibleValue = 100 * data.length;
    return ((totalValue / maxPossibleValue) * 100).toFixed(2);
  };

  return (
    <SimpleCard className="p-0">
      <SimpleCardHeadline className="mb-0 text-xl font-semibold bg-gray-50 dark:bg-slate-700">
        {title}
      </SimpleCardHeadline>
      <div className="flex gap-8 p-6 justify-between w-full">
        <div className="font-semibold">Availability</div>
        <div>{calculateAvailability(data)}%</div>
      </div>
      <BarChart data={data} />
    </SimpleCard>
  );
};

const StatePage = async ({ params: { id } }: SubPageProps) => {
  const producer = await getProducerByName(id);

  const producerStatsResult = await getProducerStats({
    id: producer.id,
    startDate: DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: CURRENT_DATE.toDate().toISOString(),
  });

  const cardData = [
    { title: 'Seed', data: producerStatsResult.p2p },
    { title: 'Api', data: producerStatsResult.api },
    { title: 'History', data: producerStatsResult.history },
    { title: 'Hyperion', data: producerStatsResult.hyperion },
    { title: 'Atomic', data: producerStatsResult.atomicassets },
    { title: 'Pricefeed', data: producerStatsResult.pricefeed },
  ];

  return (
    <section className="grid grid-cols-3 gap-6">
      {cardData.map((card) => (
        <AvailabilityCard key={card.title} title={card.title} data={card.data} />
      ))}
    </section>
  );
};

export default StatePage;
