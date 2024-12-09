"use client"
import { Producer } from '@/types/producer';
import GuildLogo from '@/components/GuildLogo';
import Icon from '@/components/icons/Icon';
import { dayjs } from '@/utils/dates';
import { useRouter } from 'next/navigation';

const ProducerHeader = ({ producer, startDate, endDate }: { producer: Producer; startDate: string; endDate: string }) => {
  const router = useRouter();

  const handleLogoClick = () => {
    router.back();
  };

  return (
    <header className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8 border border-gray-100 dark:border-gray-700/50">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
        <div className="flex items-center gap-4 cursor-pointer" onClick={handleLogoClick} >
            <GuildLogo
              logo256={producer.logo256}
              logoSVG={producer.logoSvg}
              producerName={producer.name}
              height={32}
              width={32}
              className="h-8 w-8"
            />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              {producer.name}
            </h1>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-4 sm:mt-0">
        <Icon icon="mdi:calendar-clock" className="w-4 h-4" />
        <span>
          Validation results and performance metrics for the selected date range:{" "}
          <span className="text-primary-500 font-semibold">
            {dayjs(startDate).format("MMMM DD, YYYY")}
          </span>{" "}
          to{" "}
          <span className="text-primary-500 font-semibold">
            {dayjs(endDate).format("MMMM DD, YYYY")}
          </span>
        </span>
      </div>
    </header>
  );
};


export default ProducerHeader;
