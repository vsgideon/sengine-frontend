import GuildRow from '@/components/partials/GuildRow';
import { Guild } from '@/types/guild';
import { NetworkType } from '@/types/netWorkType';

const GuildList = ({ guilds, network }: { guilds: Guild[], network: NetworkType }) => {

    return (
        <div className="flex flex-col gap-2">
            {guilds.map((guild, index) => (
                <GuildRow key={`${guild.producerName}-${index}`} guild={guild} network={network} ranking={index + 1} />
            ))}
        </div>
    );
};


export default GuildList;