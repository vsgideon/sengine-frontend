import getLatestResult from '@/app/api/getLatestResult';
import GuildRow from '@/components/partials/GuildRow';
import getProducers from '@/app/api/getProducers';
import mapToGuilds from '@/utils/mappers/mapToGuilds';
import { Guild } from '@/types/guild';

const HomePage = async () => {
  const latestResults = await getLatestResult('mainnet');
  const producers = await getProducers();

  console.log(latestResults);

  const guilds: Array<Guild> = mapToGuilds(latestResults, producers);
  return (
    <div className="flex flex-col gap-2">
      {guilds.map((guild, index) => {
        return <GuildRow key={index} guild={guild} />;
      })}
    </div>
  );
};

export default HomePage;
