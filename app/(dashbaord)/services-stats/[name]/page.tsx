export const revalidate = 60;

import getServicesStats from '@/app/api/getServicesStats';
import { SubPageProps } from '@/types/subPageProps';
import { SimpleCard } from '@/components/ui/SimpleCard';
import { ServicesStatsResponse } from '@/types/serviceMetrics';
import Icon from '@/components/icons/Icon';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import ReloadButton from '@/components/ui/ReloadButton';
import ServiceMetricsGrid from '@/components/partials/ServiceMetricsGrid';
import getProducerById from '@/app/api/getProducerById';
import { NetworkType } from '@/types/netWorkType';
import { CARD_TYPES } from '@/configs/cardConfig';
import dayjs from 'dayjs';
import GuildLogo from '@/components/GuildLogo';

export const metadata = {
  title: 'Service Statistics',
  description: 'Detailed service endpoint statistics and validation results',
};

interface PageProps extends SubPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

const ServiceHeader = ({
  testName,
  producerName,
  logo256,
  logoSvg,
  startDate,
  endDate,
}: {
  testName: string;
  producerName: string;
  logo256: string;
  logoSvg: string;
  startDate: string;
  endDate: string;
}) => {
  const formattedStartDate = dayjs(startDate).format('MMMM DD, YYYY');
  const formattedEndDate = dayjs(endDate).format('MMMM DD, YYYY');

  return (
    <header className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8 border border-gray-100 dark:border-gray-700/50">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
        <div className="flex items-center gap-4">
          <GuildLogo
            logo256={logo256}
            logoSVG={logoSvg}
            producerName={producerName}
            height={32}
            width={32}
            className="h-8 w-8"
          />
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{producerName}</h1>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-4 sm:mt-0">
        <Icon icon="mdi:calendar-clock" className="w-4 h-4" />
        <span>
          {testName} stats for the selected date range:{' '}
          <span className="text-primary-500 font-semibold">{formattedStartDate}</span> to{' '}
          <span className="text-primary-500 font-semibold">{formattedEndDate}</span>
        </span>
      </div>
    </header>
  );
};

const ErrorDisplay = ({ error, name, network }: { error: Error; name: string; network: string }) => (
  <SimpleCard className="border border-danger-100 dark:border-danger-800 mx-4 sm:mx-0">
    <div className="p-6 sm:p-8 text-center">
      <div className="flex justify-center mb-4 sm:mb-6">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-danger-50 dark:bg-danger-900/20 rounded-full flex items-center justify-center animate-pulse">
          <Icon icon="heroicons:x-circle" className="text-danger-500 w-6 h-6 sm:w-8 sm:h-8" />
        </div>
      </div>
      <h2 className="text-xl sm:text-2xl font-semibold text-danger-500 mb-2 sm:mb-3">Service Validation Failed</h2>
      <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-4 sm:mb-6 max-w-md mx-auto">
        {error.message || `Unable to load validation results for ${name} service`}
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3">
        <Link href={`/?network=${network}`} className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto hover:bg-gray-50 dark:hover:bg-slate-800">
            <Icon icon="heroicons:arrow-left" className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
        <ReloadButton className="w-full sm:w-auto" />
      </div>
    </div>
  </SimpleCard>
);

const EmptyState = ({ name, network }: { name: string; network: string }) => (
  <SimpleCard className="border border-gray-100 dark:border-slate-800 mx-4 sm:mx-0">
    <div className="p-6 sm:p-8 text-center">
      <div className="flex justify-center mb-4 sm:mb-6">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-50 dark:bg-slate-800 rounded-full flex items-center justify-center">
          <Icon icon="heroicons:inbox" className="text-gray-400 w-6 h-6 sm:w-8 sm:h-8" />
        </div>
      </div>
      <h2 className="text-lg sm:text-xl font-semibold mb-2">No Endpoints Available</h2>
      <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-4 sm:mb-6">
        No endpoint data found for {name} service
      </p>
      <Link href={`/?network=${network}`} className="w-full sm:w-auto inline-block">
        <Button className="w-full sm:w-auto hover:bg-gray-50 dark:hover:bg-slate-800">
          <Icon icon="heroicons:arrow-left" className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
      </Link>
    </div>
  </SimpleCard>
);

const StatePage = async ({ params: { name }, searchParams }: PageProps) => {
  const network = (searchParams.network as NetworkType) || 'mainnet';
  const producerId = searchParams.producerId;
  const producer = await getProducerById(Number(producerId), network);

  const serviceToCardTypeMap: { [key: string]: string } = {
    p2p: CARD_TYPES.SEED,
    api: CARD_TYPES.API,
    history: CARD_TYPES.HISTORY,
    hyperion: CARD_TYPES.HYPERION,
    atomicassets: CARD_TYPES.ATOMIC,
    pricefeed: CARD_TYPES.PRICEFEED,
  };

  try {
    const ids = Array.isArray(searchParams.ids) ? searchParams.ids[0] : searchParams.ids || '';
    const servicesStatsResult: ServicesStatsResponse = await getServicesStats({
      ids,
      serviceName: name,
      chain: network,
    });

    if (!servicesStatsResult[name]) {
      throw new Error(`No data found for service: ${name}`);
    }

    const { endpoints: nodes, daily_uptime: dailyUptime } = servicesStatsResult[name];

    if (!nodes || Object.keys(nodes).length === 0) {
      return <EmptyState name={name} network={network} />;
    }

    const startDate = dailyUptime[0]?.date;
    const endDate = dailyUptime[dailyUptime.length - 1]?.date;

    return (
      <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
        {producer && (
          <ServiceHeader
            logo256={producer.logo256}
            logoSvg={producer.logoSvg}
            producerName={producer.name}
            testName={serviceToCardTypeMap[name]}
            startDate={startDate}
            endDate={endDate}
          />
        )}
        <ServiceMetricsGrid dailyUptime={dailyUptime} endpoints={nodes} serviceName={name} />
      </div>
    );
  } catch (error) {
    return <ErrorDisplay error={error as Error} name={name} network={network} />;
  }
};

export default StatePage;
