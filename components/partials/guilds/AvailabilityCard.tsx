import BarChart from '@/components/partials/chart/BarChartComponent';
import Icon from '@/components/icons/Icon';
import { SimpleCard, SimpleCardHeadline } from '@/components/ui/SimpleCard';
import { CardData } from '@/types/availability';
import { calculateAvailability } from '@/utils/calculations';
import Link from 'next/link';
import { FC } from 'react';
import { twMerge } from 'tailwind-merge';

interface AvailabilityCardProps extends CardData {
  icon?: string;
  network?: string;
}

export const AvailabilityCard: FC<AvailabilityCardProps> = ({
  title,
  data,
  serviceName,
  icon,
  network = 'mainnet',
  isServiceProvided,
  producerId,
}) => {
  const ids = data.ids?.flatMap((item) => item.value).join(',') ?? null;
  const availability = calculateAvailability(data[serviceName]);
  const availabilityNum = Number(availability);

  if (!isServiceProvided) return;
  return (
    <SimpleCard className="p-0 hover:shadow-lg transition-shadow duration-300">
      <SimpleCardHeadline className="mb-0 text-xl font-semibold bg-gray-50 dark:bg-slate-700 p-4 flex items-center gap-3">
        {icon && <Icon icon={icon} className="w-6 h-6 text-primary-500" />}
        {ids && isServiceProvided ? (
          <Link
            href={`/services-stats/${serviceName}?producerId=${producerId}&ids=${ids}&network=${network}`}
            className="hover:text-primary-500 transition-colors duration-200"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </SimpleCardHeadline>

      <div className="flex gap-8 p-6 justify-between w-full items-center">
        <div className="font-semibold text-gray-700 dark:text-gray-300">Availability</div>
        <div
          className={twMerge(
            'text-2xl font-bold',
            availabilityNum >= 90 ? 'text-green-500' : availabilityNum >= 80 ? 'text-yellow-500' : 'text-red-500',
          )}
        >
          {availability}%
        </div>
      </div>

      <div className="p-4">
        <BarChart data={data[serviceName]} />
      </div>
    </SimpleCard>
  );
};
