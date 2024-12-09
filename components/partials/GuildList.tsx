import GuildRow from '@/components/partials/GuildRow';
import { Guild } from '@/types/guild';
import { NetworkType } from '@/types/netWorkType';

const GuildList = ({ guilds, network }: { guilds: Guild[], network: NetworkType }) => {

    return (
        <section className='space-y-4'>
            <header className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8 border border-gray-100 dark:border-gray-700/50">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex items-center gap-4">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                                Guild Validations
                            </h1>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            Guilds are checked every 20 minutes. This list shows the results of the last check. For a guild to be marked as "working," only one endpoint in the same category should pass. We include rate limiting, but if you are getting 429 errors. Whitelist the IP 77.68.122.201.
                            If a service is greyed out, it means that the guild is not running it on the particular chain, unless it is a requirement like pricefeed.
                            </p>
                        </div>
                    </div>
                </div>
            </header>
            <div className="flex flex-col gap-2">
                {guilds.map((guild, index) => (
                    <GuildRow key={`${guild.producerName}-${index}`} guild={guild} network={network} ranking={index + 1} />
                ))}
            </div>

        </section>

    );
};


export default GuildList;