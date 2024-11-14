'use client';

import Badge from '@/components/ui/Badge';
import Link from 'next/link';
import ServiceState from '@/components/partials/ServiceState';
import { Guild } from '@/types/guild';
import Image from 'next/image';
import Skeleton from '@/components/ui/Skeleton';
import { SimpleCard } from '@/components/ui/SimpleCard';
import { Icon } from '@iconify/react';

interface Props {
  guild: Guild;
}

const guildRow = ({ guild }: Props) => {
  const cpu = guild.cpu ? (guild.cpu / 1_000).toFixed(2) : null;
  return (
    <Link href={`/guilds/${guild.producerName}?id=${guild.id}&producer_id=${guild.producerId}`}>
      <SimpleCard className="transform transition duration-300 hover:scale-102">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex gap-10 lg:gap-4 w-72 ">
            {guild.logoSvg ? (
              <img className="w-12" src={guild.logoSvg} alt="" />
            ) : (
              <Skeleton className="h-12 w-12 rounded-full" />
            )}
            <div className="">
              <h3 className="text-xl">{guild.producerName}</h3>
              <div className="flex gap-2">
                {guild.top21 && <Badge bgColor="bg-success-500">Top 21</Badge>}
                <Image
                  className="h-5 w-7 rounded-md"
                  width={30}
                  height={20}
                  src={`/assets/images/flags/${guild.countryCode.toLowerCase()}.svg`}
                  alt={guild.countryCode}
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-5 lg:grid-cols-7 w-full gap-2 lg:gap-4">
            <ServiceState icon={<Icon icon="carbon:api-1" />} name="Guild" status={guild.guildOk} />
            <ServiceState icon={<Icon icon="carbon:api-1" />} name="Seed" status={guild.p2pOk} />
            <ServiceState icon={<Icon icon="carbon:api-1" />} name="API" status={guild.apiOk} />
            <ServiceState icon={<Icon icon="carbon:api-1" />} name="Hyperion" status={guild.hyperionOk} />
            <ServiceState icon={<Icon icon="carbon:api-1" />} name="History" status={guild.historyOk} />
            <ServiceState
              className="col-span-2 lg:col-span-1"
              icon={<Icon icon="carbon:api-1" />}
              name="Price feed"
              status={guild.pricefeedOk}
            />
            <div className="lg:hidden"></div>
            <ServiceState
              className="col-span-2 lg:col-span-1"
              icon={<Icon icon="carbon:api-1" />}
              name="CPU"
              value={cpu}
            />
          </div>
        </div>
      </SimpleCard>
    </Link>
  );
};

export default guildRow;
