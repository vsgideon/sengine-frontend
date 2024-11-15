import BarChart from '@/components/partials/chart/BarChartComponent';
import { SimpleCard, SimpleCardHeadline } from '@/components/ui/SimpleCard';
import { CardData } from '@/types/availability';
import { calculateAvailability } from '@/utils/calculations';
import Link from 'next/link';
import { FC } from 'react';

interface AvailabilityCardProps extends CardData { }

export const AvailabilityCard: FC<AvailabilityCardProps> = ({ title, data, serviceName }) => {
  const ids = data.ids ? data.ids[0].value.join(',') : null;
  return (
    <SimpleCard className="p-0">
      <SimpleCardHeadline className="mb-0 text-xl font-semibold bg-gray-50 dark:bg-slate-700">
        {ids ? <Link href={`/services-stats/${serviceName}?ids=${ids}`}>{title}</Link> : title}
      </SimpleCardHeadline>
      <div className="flex gap-8 p-6 justify-between w-full">
        <div className="font-semibold">Availability</div>
        <div>{calculateAvailability(data[serviceName])}%</div>
      </div>
      <BarChart data={data[serviceName]} />
    </SimpleCard>
  )
};
