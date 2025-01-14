import GuildRow from '@/components/partials/GuildRow';
import { Guild } from '@/types/guild';
import { NetworkType } from '@/types/netWorkType';
import Icon from '../icons/Icon';
import { DATE_LAST_30_DAYS } from '@/constant/dates';
import { CURRENT_DATE } from '@/constant/dates';

const GuildList = ({ guilds, network }: { guilds: Guild[], network: NetworkType }) => {
    const firstGuildTimestamp = guilds.length > 0 ? guilds[0].timestamp : null; 
    const startDate = DATE_LAST_30_DAYS.toDate().toISOString();
    const endDate = CURRENT_DATE.toDate().toISOString();
    return (
        <section className='space-y-4'>
            <header className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 border border-gray-100 dark:border-gray-700/50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                        Guild Validations
                    </h1>
                    {firstGuildTimestamp && (
                        <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                            <Icon icon="mdi:clock-outline" className="mr-1" />
                            Last checked: {new Date(firstGuildTimestamp).toLocaleString()}
                        </div>
                    )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Guilds are checked every 20 minutes. This list shows the results of the last check. For a guild to be marked as "working," only one endpoint in the same category should pass. We include rate limiting, but if you are getting 429 errors, whitelist the IP 77.68.122.201. If a service is greyed out, it means that the guild is not running it on the particular chain, unless it is a requirement like pricefeed.
                </p>
            </header>
            <div className="flex flex-col gap-2">
                {guilds.map((guild, index) => (
                    <GuildRow key={`${guild.producerName}-${index}`} guild={guild} network={network} ranking={index + 1} startDate={startDate} endDate={endDate} />
                ))}
            </div>

        </section>

    );
};


export default GuildList;