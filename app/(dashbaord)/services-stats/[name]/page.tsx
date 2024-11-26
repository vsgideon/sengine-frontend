import getServicesStats from '@/app/api/getServicesStats';
import ValidationSection from '@/components/partials/ValidationSection';
import { SubPageProps } from '@/types/subPageProps';
import { SimpleCard } from '@/components/ui/SimpleCard';
import { ServicesStatsResponse } from '@/types/serviceMetrics';
import Icon from '@/components/ui/Icon';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import ReloadButton from '@/components/ui/ReloadButton';
import ServiceMetricsSection from '@/components/partials/ServiceMetricsSection';
import MetricChart from '@/components/partials/ServiceMetricsSection';

export const metadata = {
  title: 'Service Statistics',
  description: 'Detailed service endpoint statistics and validation results',
};

interface PageProps extends SubPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

const StatusBadge = ({ count }: { count: number }) => (
  <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 text-primary-600 dark:text-primary-400 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium">
    <Icon icon="heroicons:server-stack" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
    {count} {count === 1 ? 'Endpoint' : 'Endpoints'}
  </div>
);

const ErrorDisplay = ({ error, name, network }: { error: Error; name: string; network: string }) => (
  <SimpleCard className="border border-danger-100 dark:border-danger-800 mx-4 sm:mx-0">
    <div className="p-6 sm:p-8 text-center">
      <div className="flex justify-center mb-4 sm:mb-6">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-danger-50 dark:bg-danger-900/20 rounded-full flex items-center justify-center animate-pulse">
          <Icon
            icon="heroicons:x-circle"
            className="text-danger-500 w-6 h-6 sm:w-8 sm:h-8"
          />
        </div>
      </div>
      <h2 className="text-xl sm:text-2xl font-semibold text-danger-500 mb-2 sm:mb-3">
        Service Validation Failed
      </h2>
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
          <Icon
            icon="heroicons:inbox"
            className="text-gray-400 w-6 h-6 sm:w-8 sm:h-8"
          />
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

const ServiceHeader = ({ name, endpointCount }: { name: string; endpointCount: number }) => (
  <SimpleCard className="border border-gray-100 dark:border-slate-800">
    <div className="p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 sm:gap-3">
            <Icon icon="heroicons:signal" className="w-5 h-5 sm:w-6 sm:h-6 text-primary-500" />
            <h1 className="text-lg sm:text-2xl font-bold truncate">
              {name} Service Validation
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Detailed validation results for all endpoints
          </p>
        </div>
        <div>
          <StatusBadge count={endpointCount} />
        </div>
      </div>
    </div>
  </SimpleCard>
);


const StatePage = async ({ params: { name }, searchParams }: PageProps) => {
  const network = (searchParams.network as string) || 'mainnet';

  try {
    const ids = Array.isArray(searchParams.ids)
      ? searchParams.ids[0]
      : searchParams.ids || '';

    const servicesStatsResult: ServicesStatsResponse = await getServicesStats({
      ids,
      serviceName: name,
      chain: network,
    });

    if (!servicesStatsResult[name]) {
      throw new Error(`No data found for service: ${name}`);
    }

    const nodes = servicesStatsResult[name].endpoints;
    const dailyUptime = servicesStatsResult[name].daily_uptime;
    if (!nodes || Object.keys(nodes).length === 0) {
      return <EmptyState name={name} network={network} />;
    }
    console.log(dailyUptime);
    const metricsToShow = [...new Set(
      dailyUptime.flatMap(item => Object.keys(item.percentages))
    )];
    return (
      <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
        <ServiceHeader name={name} endpointCount={Object.keys(nodes).length} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {metricsToShow.map(metric => (
            <MetricChart
              key={metric}
              data={dailyUptime}
              metricName={metric}
            />
          ))}
        </div>
        {/* <div className="space-y-3 sm:space-y-4">
          {Object.entries(nodes).map(([endpoint, results]) => (
            <div key={endpoint}>
              {Object.entries(results).map(([title, validationResults]) => (
                <ValidationSection
                  key={`${endpoint}-${title}`}
                  sectionId={`${endpoint}-${title}`}
                  title={title}
                  results={validationResults}
                  nodeType={endpoint}
                  icon="heroicons:square-3-stack-3d"
                />
              ))}
            </div>
          ))}
        </div> */}
      </div>
    );
  } catch (error) {
    return <ErrorDisplay error={error as Error} name={name} network={network} />;
  }
};

export default StatePage;
