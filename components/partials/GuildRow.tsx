'use client';

import Badge from '@/components/ui/Badge';
import Link from 'next/link';
import ServiceState from '@/components/partials/ServiceState';
import { Guild } from '@/types/guild';
import Image from 'next/image';
import Skeleton from '@/components/ui/Skeleton';
import { SimpleCard } from '@/components/ui/SimpleCard';
import { Icon } from '@iconify/react';

interface GuildRowProps {
  guild: Guild;
  isStatistics?: boolean;
}

const SERVICE_ICONS = {
  guild: "hugeicons:security-validation",
  seed: "dashicons:rest-api",
  api: "tabler:api",
  hyperion: "arcticons:hyperion",
  history: "ic:baseline-history",
  pricefeed: "material-symbols:rss-feed-rounded"
} as const;

const GuildRow = ({ guild, isStatistics }: GuildRowProps) => {
  const cpu = guild.cpu ? (guild.cpu / 1_000).toFixed(2) : null;
  const href = isStatistics
    ? `/stats/guild/${guild.producerName}?id=${guild.producerId}`
    : `/guilds/${guild.producerName}?id=${guild.id}&producer_id=${guild.producerId}`;

  return (
    <Link href={href} aria-label={`View details for ${guild.producerName}`}>
      <SimpleCard className="transform transition duration-300 hover:scale-102">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex gap-10 lg:gap-4 w-72">
            {guild.logoSvg ? (
              <img
                className="w-12 h-12"
                src={guild.logoSvg}
                alt={`${guild.producerName} logo`}
              />
            ) : (
              <Skeleton className="h-12 w-12 rounded-full" />
            )}
            <div>
              <h3 className="text-xl font-medium">{guild.producerName}</h3>
              <div className="flex gap-2 items-center">
                {guild.top21 && (
                  <Badge bgColor="bg-success-500">Top 21</Badge>
                )}
                <Image
                  className="h-5 w-7 rounded-md"
                  width={30}
                  height={20}
                  src={`/assets/images/flags/${guild.countryCode.toLowerCase()}.svg`}
                  alt={`${guild.countryCode} flag`}
                  priority
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-5 lg:grid-cols-7 w-full gap-2 lg:gap-4">
            <ServiceState
              icon={<Icon icon={SERVICE_ICONS.guild} width={24} height={24} />}
              name="Guild"
              status={guild.guildOk}
              isStatistics={isStatistics}
            />
            <ServiceState
              icon={<Icon icon={SERVICE_ICONS.seed} width={24} height={24} />}
              name="Seed"
              status={guild.p2pOk}
              isStatistics={isStatistics}
            />
            <ServiceState
              icon={<Icon icon={SERVICE_ICONS.api} width={24} height={24} />}
              name="API"
              status={guild.apiOk}
              isStatistics={isStatistics}
            />
            <ServiceState
              icon={<Icon icon={SERVICE_ICONS.hyperion} width={24} height={24} />}
              name="Hyperion"
              status={guild.hyperionOk}
              isStatistics={isStatistics}
            />
            <ServiceState
              icon={<Icon icon={SERVICE_ICONS.history} width={24} height={24} />}
              name="History"
              status={guild.historyOk}
              isStatistics={isStatistics}
            />
            <ServiceState
              className="col-span-2 lg:col-span-1"
              icon={<Icon icon={SERVICE_ICONS.pricefeed} width={24} height={24} />}
              name="Price feed"
              status={guild.pricefeedOk}
              isStatistics={isStatistics}
            />
            <div className="lg:hidden" aria-hidden="true" />
            <ServiceState
              className="col-span-2 lg:col-span-1"
              icon={<Icon icon="hugeicons:cpu" width={24} height={24} />}
              name="CPU"
              value={cpu}
              isStatistics={isStatistics}
            />
          </div>
        </div>
      </SimpleCard>
    </Link>
  );
};

export default GuildRow;
