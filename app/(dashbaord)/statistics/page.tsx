import getLatestResult from '@/app/api/getLatestResult';
import GuildRow from '@/components/partials/GuildRow';
import getProducers from '@/app/api/getProducers';
import mapToGuilds from '@/utils/mappers/mapToGuilds';
import { Guild } from '@/types/guild';
import validateProducers from '@/app/api/validateProducers';
import { CURRENT_DATE } from '@/constant/dates';
import { DATE_LAST_30_DAYS } from '@/constant/dates';

const HomePage = async () => {
  const validationResults = await validateProducers({
    startDate: DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: CURRENT_DATE.toDate().toISOString(),
    chain: 'mainnet',
  });
  const producers = await getProducers();

  const guilds: Array<Guild> = mapToGuilds(validationResults, producers);
  return (
    <div className="flex flex-col gap-2">
      {guilds.map((guild, index) => {
        return <GuildRow key={index} guild={guild} isStatistics />;
      })}
    </div>
  );
};

export default HomePage;
