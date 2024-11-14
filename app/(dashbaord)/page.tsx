import getLatestResult from '@/app/api/getLatestResult';
import GuildRow from '@/components/partials/GuildRow';
import getProducers from '@/app/api/getProducers';
import mapToGuilds from '@/utils/mappers/mapToGuilds';
import { Guild } from '@/types/guild';
import { CURRENT_DATE, DATE_LAST_30_DAYS } from '@/constant/dates';
import validateProducers from '../api/validateProducers';

const HomePage = async () => {
  const dateRange = {
    startDate: DATE_LAST_30_DAYS.toDate().toISOString(),
    endDate: CURRENT_DATE.toDate().toISOString(),
  };

  const validationResults = await validateProducers({ ...dateRange, chain: 'mainnet' });
  const producers = await getProducers();

  const guilds: Array<Guild> = mapToGuilds(validationResults, producers);
  return (
    <div className="flex flex-col gap-2">
      {guilds.map((guild, index) => {
        return <GuildRow key={index} guild={guild} />;
      })}
    </div>
  );
};

export default HomePage;
