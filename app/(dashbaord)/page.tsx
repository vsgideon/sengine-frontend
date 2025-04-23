export const revalidate = 60;

import getLatestResult from '@/app/api/getLatestResult';
import getProducers from '@/app/api/getProducers';
import mapToGuilds from '@/utils/mappers/mapToGuilds';
import GuildList from '@/components/partials/GuildList';
import { NetworkType } from '@/types/netWorkType';

interface PageProps {
  searchParams: {
    network?: string;
  };
}

export const dynamic = 'force-dynamic';

const HomePage = async ({ searchParams }: PageProps) => {
  const network = (searchParams.network === 'testnet' ? 'testnet' : 'mainnet') as NetworkType;

  const validationResults = await getLatestResult(network);
  const producers = await getProducers(network);
  const guilds = mapToGuilds(validationResults, producers);
  return <GuildList guilds={guilds} network={network} />;
};

export default HomePage;
