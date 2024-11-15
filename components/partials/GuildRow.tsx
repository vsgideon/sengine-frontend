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
      <SimpleCard className="transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex gap-4 w-full lg:w-72">
            <div className="relative min-w-12">
              {guild.logoSvg ? (
                <img
                  className="w-12 h-12 rounded-lg object-cover transition-transform hover:scale-110"
                  src={guild.logoSvg}
                  alt={`${guild.producerName} logo`}
                />
              ) : (
                <Skeleton className="h-12 w-12 rounded-lg" />
              )}
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-semibold truncate">{guild.producerName}</h3>
              <div className="flex gap-2 items-center flex-wrap">
                {guild.top21 && (
                  <Badge bgColor="bg-success-500/90 hover:bg-success-500" className="transition-colors flex items-center">
                    <Icon icon="material-symbols:star" className="w-4 h-4 mr-1" />
                    Top 21
                  </Badge>
                )}
                <div className="relative group">
                  <Image
                    className="h-5 w-7 rounded-md transition-transform group-hover:scale-110"
                    width={30}
                    height={20}
                    src={`/assets/images/flags/${guild.countryCode.toLowerCase()}.svg`}
                    alt={`${guild.countryCode} flag`}
                    priority
                  />
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    {guild.countryCode}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 lg:grid-cols-7 w-full gap-3 lg:gap-4">
            {[
              { icon: SERVICE_ICONS.guild, name: "Guild", status: guild.guildOk },
              { icon: SERVICE_ICONS.seed, name: "Seed", status: guild.p2pOk },
              { icon: SERVICE_ICONS.api, name: "API", status: guild.apiOk },
              { icon: SERVICE_ICONS.hyperion, name: "Hyperion", status: guild.hyperionOk },
              { icon: SERVICE_ICONS.history, name: "History", status: guild.historyOk },
              { icon: SERVICE_ICONS.pricefeed, name: "Price feed", status: guild.pricefeedOk },
              { icon: "hugeicons:cpu", name: "CPU", value: cpu },
            ].map((service, index) => (
              <ServiceState
                key={service.name}
                icon={<Icon icon={service.icon} width={24} height={24} className="transition-transform group-hover:scale-110" />}
                name={service.name}
                status={service.status}
                value={service.value}
                isStatistics={isStatistics}
                className={`group transition-all hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg p-2
                  ${index === 6 ? 'col-span-3 lg:col-span-1' : ''}`}
              />
            ))}
          </div>
        </div>
      </SimpleCard>
    </Link>
  );
};

export default GuildRow;
