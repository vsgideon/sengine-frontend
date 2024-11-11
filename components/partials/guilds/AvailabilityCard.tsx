import BarChart from '@/components/partials/chart/BarChartComponent';
import { SimpleCard, SimpleCardHeadline } from '@/components/ui/SimpleCard';
import { CardData } from '@/types/availability';
import { calculateAvailability } from '@/utils/calculations';
import { FC } from 'react';

interface AvailabilityCardProps extends CardData {}

export const AvailabilityCard: FC<AvailabilityCardProps> = ({ title, data }) => (
  <SimpleCard className="p-0">
    <SimpleCardHeadline className="mb-0 text-xl font-semibold bg-gray-50 dark:bg-slate-700">{title}</SimpleCardHeadline>
    <div className="flex gap-8 p-6 justify-between w-full">
      <div className="font-semibold">Availability</div>
      <div>{calculateAvailability(data)}%</div>
    </div>
    <BarChart data={data} />
  </SimpleCard>
);
