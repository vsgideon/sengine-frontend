import getServicesStats from '@/app/api/getServicesStats';
import ValidationSection from '@/components/partials/ValidationSection';
import { SubPageProps } from '@/types/subPageProps';
import { SimpleCard } from '@/components/ui/SimpleCard';
import { ServicesStatsResponse } from '@/types/serviceMetrics';
import Icon from '@/components/ui/Icon';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import ReloadButton from '@/components/ui/ReloadButton';

export const metadata = {
  title: 'Service Statistics',
  description: 'Detailed service endpoint statistics and validation results',
};

interface PageProps extends SubPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

const StatusBadge = ({ count }: { count: number }) => (
  <div className="flex items-center gap-2 bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 text-primary-600 dark:text-primary-400 px-4 py-2 rounded-full text-sm font-medium">
    <Icon icon="heroicons:server-stack" className="w-4 h-4" />
    {count} {count === 1 ? 'Endpoint' : 'Endpoints'}
  </div>
);

const ErrorDisplay = ({ error, name }: { error: Error; name: string }) => (
  <SimpleCard className="border border-danger-100 dark:border-danger-800">
    <div className="p-8 text-center">
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-danger-50 dark:bg-danger-900/20 rounded-full flex items-center justify-center animate-pulse">
          <Icon
            icon="heroicons:x-circle"
            className="text-danger-500 w-8 h-8"
          />
        </div>
      </div>
      <h2 className="text-2xl font-semibold text-danger-500 mb-3">
        Service Validation Failed
      </h2>
      <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
        {error.message || `Unable to load validation results for ${name} service`}
      </p>
      <div className="flex justify-center gap-3">
        <Link href="/">
          <Button variant="outline" className="hover:bg-gray-50 dark:hover:bg-slate-800">
            <Icon icon="heroicons:arrow-left" className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
        <ReloadButton />
      </div>
    </div>
  </SimpleCard>
);

const EmptyState = ({ name }: { name: string }) => (
  <SimpleCard className="border border-gray-100 dark:border-slate-800">
    <div className="p-8 text-center">
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-gray-50 dark:bg-slate-800 rounded-full flex items-center justify-center">
          <Icon
            icon="heroicons:inbox"
            className="text-gray-400 w-8 h-8"
          />
        </div>
      </div>
      <h2 className="text-xl font-semibold mb-2">No Endpoints Available</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        No endpoint data found for {name} service
      </p>
      <Link href="/">
        <Button
          variant="outline"
          className="hover:bg-gray-50 dark:hover:bg-slate-800"
        >
          <Icon icon="heroicons:arrow-left" className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
      </Link>
    </div>
  </SimpleCard>
);

const LoadingSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <SimpleCard>
      <div className="h-20 flex items-center justify-between px-6">
        <div className="space-y-2">
          <div className="h-6 w-48 bg-gray-200 dark:bg-slate-700 rounded" />
          <div className="h-4 w-64 bg-gray-200 dark:bg-slate-700 rounded" />
        </div>
        <div className="h-8 w-32 bg-gray-200 dark:bg-slate-700 rounded-full" />
      </div>
    </SimpleCard>
    {[1, 2].map((i) => (
      <SimpleCard key={i}>
        <div className="h-40 bg-gray-100 dark:bg-slate-800 rounded" />
      </SimpleCard>
    ))}
  </div>
);

const ServiceHeader = ({ name, endpointCount }: { name: string; endpointCount: number }) => (
  <SimpleCard className="border border-gray-100 dark:border-slate-800">
    <div className="p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Icon icon="heroicons:server" className="w-6 h-6 text-primary-500" />
            <h1 className="text-2xl font-bold">{name} Service Validation</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400">
            Detailed validation results for all endpoints
          </p>
        </div>
        <StatusBadge count={endpointCount} />
      </div>
    </div>
  </SimpleCard>
);

const StatePage = async ({ params: { name }, searchParams }: PageProps) => {
  try {
    const ids = Array.isArray(searchParams.ids)
      ? searchParams.ids[0]
      : searchParams.ids || '';

    const servicesStatsResult: ServicesStatsResponse = await getServicesStats({
      ids,
      serviceName: name,
    });

    if (!servicesStatsResult[name]) {
      throw new Error(`No data found for service: ${name}`);
    }

    const nodes = servicesStatsResult[name].endpoints;

    if (!nodes || Object.keys(nodes).length === 0) {
      return <EmptyState name={name} />;
    }

    return (
      <div className="space-y-6">

        <ServiceHeader name={name} endpointCount={Object.keys(nodes).length} />
        <div className="space-y-4">
          {Object.entries(nodes).map(([endpoint, results]) => (
            <div key={endpoint}>
              {Object.entries(results).map(([title, validationResults]) => (
                <ValidationSection
                  key={`${endpoint}-${title}`}
                  title={title}
                  results={validationResults}
                  nodeType={endpoint}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    return <ErrorDisplay error={error as Error} name={name} />;
  }
};

export default StatePage;
