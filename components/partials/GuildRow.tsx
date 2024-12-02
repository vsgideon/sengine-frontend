'use client';

import Badge from '@/components/ui/Badge';
import Link from 'next/link';
import ServiceState from '@/components/partials/ServiceState';
import { Guild } from '@/types/guild';
import Image from 'next/image';
import Skeleton from '@/components/ui/Skeleton';
import { SimpleCard } from '@/components/ui/SimpleCard';
import { Icon } from '@iconify/react';
import { NetworkType } from '@/types/netWorkType';
import { ServiceItem } from '@/types/ServiceItem';
import { useState } from 'react';
import HyperionIcon from '../icons/HyperionIcon';
import HistoryIcon from '../icons/HistoryIcon';
import AtomicIcon from '../icons/AtomicIcon';

interface GuildRowProps {
  guild: Guild;
  isStatistics?: boolean;
  network: NetworkType;
  ranking?: number;
}
const SERVICE_ICONS = {
  guild: <Icon icon="mdi:shield-check" width={24} height={24} />,
  seed: <Icon icon="material-symbols:p2p" width={24} height={24} />,
  api: <Icon icon="mdi:api" width={24} height={24} />,
  hyperion: <HyperionIcon width={24} height={24} />,
  history: <HistoryIcon width={24} height={24} />,
  atomic: <AtomicIcon width={24} height={24} />,
  pricefeed: <Icon icon="mdi:currency-usd" width={24} height={24} />,
  cpu: <Icon icon="hugeicons:cpu" width={24} height={24} />,
  missedBlocks: <Icon icon="mdi:block-helper" width={24} height={24} />,
} as const;

const GuildLogo = ({ logoSVG, logo256, producerName }: { logoSVG: string | null; logo256: string; producerName: string }) => {
  const [error, setError] = useState(false);
  const [useLogo256, setUseLogo256] = useState(false);

  const handleError = () => {
    if (!useLogo256) {
      setUseLogo256(true);
    } else {
      setError(true);
    }
  };

  return (
    <div className="relative min-w-12">
      <div className="bg-primary-50 dark:bg-primary-900/30 p-2 sm:p-3 rounded-xl">
        {(useLogo256 ? logo256 : logoSVG) && !error ? (
          <img
            className="w-12 h-12 rounded-lg object-cover transition-transform hover:scale-110 dark:bg-slate-700"
            src={useLogo256 ? logo256 : logoSVG}
            alt={`${producerName} logo`}
            width={48}
            height={48}
            loading="lazy"
            onError={handleError}
          />
        ) : (
          <Skeleton className="h-12 w-12 rounded-full dark:bg-slate-700" />
        )}
      </div>
    </div>
  );
};

const GuildInfo = ({ guild, ranking }: { guild: Guild; ranking: number }) => (
  <div className="flex flex-col gap-1">
    <h3 className="text-xl font-semibold truncate dark:text-slate-100">{guild.producerName}</h3>
    <div className="flex gap-2 items-center flex-wrap">
      {ranking && <Badge
        bgColor="bg-gray-500/90 hover:bg-gray-500 dark:bg-gray-600/90 dark:hover:bg-gray-600"
        className="transition-colors flex items-center py-0.5 px-1 text-xs"
      >
        #{ranking}
      </Badge>}
      {guild.top21 && (
        <Badge
          bgColor="bg-success-500/90 hover:bg-success-500 dark:bg-success-600/90 dark:hover:bg-success-600"
          className="transition-colors flex items-center"
        >
          <Icon icon="material-symbols:star" className="w-4 h-4 mr-1" />
          Top 21
        </Badge>
      )}
      <CountryFlag countryCode={guild.countryCode} />
    </div>
  </div>
);

const CountryFlag = ({ countryCode }: { countryCode: string }) => (
  <div className="relative group">
    <Image
      className="h-5 w-7 rounded-md transition-transform group-hover:scale-110 dark:border dark:border-slate-600"
      width={30}
      height={20}
      src={`/assets/images/flags/${countryCode.toLowerCase()}.svg`}
      alt={`${countryCode} flag`}
      priority
    />
    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition-opacity dark:text-slate-300">
      {countryCode}
    </span>
  </div>
);

const ServiceGrid = async ({ guild, chain, isStatistics }: { guild: Guild; chain: NetworkType; isStatistics?: boolean }) => {
  const cpu = guild.cpu ? (guild.cpu / 1_000).toFixed(2) : null;

  const services: ServiceItem[] = [
    { icon: SERVICE_ICONS.guild, name: 'Guild', availibilty: guild.guild, status: guild.guildOk },
    { icon: SERVICE_ICONS.seed, name: 'Seed', availibilty: guild.p2P, status: guild.p2pOk },
    { icon: SERVICE_ICONS.api, name: 'API', availibilty: guild.api, status: guild.apiOk },
    { icon: SERVICE_ICONS.hyperion, name: 'Hyperion', availibilty: guild.hyperion, status: guild.hyperionOk },
    { icon: SERVICE_ICONS.history, name: 'History', availibilty: guild.history, status: guild.historyOk },
    { icon: SERVICE_ICONS.atomic, name: 'Atomic', availibilty: guild.atomicassets, status: guild.atomicassetsOk },
    { icon: SERVICE_ICONS.pricefeed, name: 'Price feed', availibilty: guild.pricefeed, status: guild.pricefeedOk },
    { icon: SERVICE_ICONS.cpu, name: 'CPU', value: cpu ? Number(cpu) * 1000 : null, unit: 'ms' },
  ];
  return (
    <div className="grid grid-cols-4 lg:grid-cols-8 w-full gap-3 lg:gap-4">
      {services.map((service, index) => (
        <ServiceState
          key={service.name}
          icon={service.icon}
          name={service.name}
          status={service.status}
          value={service.value?.toString()}
          unit={service.unit}
          availibilty={service.availibilty}
          isStatistics={isStatistics}
          className="group transition-all hover:bg-gray-50 dark:hover:bg-slate-700/50 dark:text-slate-100 rounded-lg"
        />
      ))}
    </div>
  );
};

const GuildRow = ({ guild, isStatistics, network, ranking }: GuildRowProps) => {
  const href = isStatistics
    ? `/stats/guild/${guild.producerName}?id=${guild.producerId}&network=${network}`
    : `/guilds/${guild.producerName}?id=${guild.id}&producer_id=${guild.producerId}&network=${network}`;

  return (
    <Link href={href} aria-label={`View details for ${guild.producerName}`}>
      <SimpleCard className="transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg dark:bg-slate-800/50 dark:hover:bg-slate-800/80 dark:border-slate-700">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex gap-4 w-full lg:w-72">
            <GuildLogo logoSVG={guild.logoSvg} logo256={guild.logo256} producerName={guild.producerName} />
            <GuildInfo guild={guild} ranking={ranking} />
          </div>
          <ServiceGrid guild={guild} chain={network} isStatistics={isStatistics} />
        </div>
      </SimpleCard>
    </Link>
  );
};

export default GuildRow;
