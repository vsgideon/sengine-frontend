import getLatestResult from '@/app/api/getLatestResult';
import getProducers from '@/app/api/getProducers';
import mapToGuilds from '@/utils/mappers/mapToGuilds';
import GuildList from '@/components/partials/GuildList';

const HomePage = async () => {
  const initialValidationResults = await getLatestResult('mainnet');
  const initialProducers = await getProducers('mainnet');
  const initialGuilds = mapToGuilds(initialValidationResults, initialProducers);

  return <GuildList initialGuilds={initialGuilds} />;
};

export default HomePage;