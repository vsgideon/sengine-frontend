'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { SimpleCard } from '@/components/ui/SimpleCard';
import Icon from '@/components/icons/Icon';
import { buildMissedBlockData } from '@/utils/helpers';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import DateRangePicker from '@/components/ui/DateRangePicker';
import { fetchValidationData } from '@/app/api/validation';
import PercentageCard, { PercentageCardProps } from '@/components/partials/PercentageCard';
import GuildLogo from '@/components/GuildLogo';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Guild } from '@/types/guild';

const CpuChart = dynamic(() => import('@/components/partials/chart/CpuChart'), { ssr: false });
const MissingBlocksChart = dynamic(() => import('@/components/partials/chart/MissingBlocksChart'), { ssr: false });

const GuildValidationContent = ({
  initialData,
  initialDateRange,
  testId,
  producerId,
  network,
  producerLogo256,
  producerLogoSVG,
  producerName,
  guilds,
}) => {
  const [_, setLoading] = useState(false);
  const [data, setData] = useState(initialData);
  const [dateRange, setDateRange] = useState(initialDateRange);
  const [endpointStates, setEndpointStates] = useState<PercentageCardProps[]>([]);
  const [dayDiff, setDayDiff] = useState(30);
  const [selectedProducer, setSelectedProducer] = useState(guilds.find((g: Guild) => g.producerName === producerName));
  guilds.sort((a: Guild, b: Guild) => a.producerName.localeCompare(b.producerName));

  const handleProducerChange = (producerName: string) => {
    const selectedProducer = guilds.find((g: Guild) => g.producerName === producerName);

    if (selectedProducer) {
      setSelectedProducer(selectedProducer);
      window.location.href = `/guilds/${selectedProducer.producerName}?id=${selectedProducer.id}&producer_id=${selectedProducer.producerId}&startDate=${dateRange.startDate}&endDate=${dateRange.endDate}&network=${network}`;
    }
  };

  const updateEndpointStates = useCallback(() => {
    if (!data.producerValidationResult) {
      return;
    }

    const newEndpointStates: PercentageCardProps[] = [
      {
        icon: 'mdi:shield-check',
        name: 'Guild',
        value: data.producerValidationResult.guildOk ?? 0,
        isServiceProvided: data.producerValidationResult.guild ?? false,
      },
      {
        icon: 'material-symbols:p2p',
        name: 'Seed',
        value: data.producerValidationResult.p2pOk ?? 0,
        isServiceProvided: data.producerValidationResult.p2P ?? false,
      },
      { icon: 'mdi:api', name: 'API', value: data.producerValidationResult.apiOk, isServiceProvided: data.producerValidationResult.api ?? false },
      {
        icon: 'sengine:hyperion',
        name: 'Hyperion',
        value: data.producerValidationResult.hyperionOk ?? 0,
        isServiceProvided: data.producerValidationResult.hyperion ?? false,
      },
      {
        icon: 'sengine:history',
        name: 'History',
        value: data.producerValidationResult.historyOk ?? 0,
        isServiceProvided: data.producerValidationResult.history ?? false,
      },
      {
        icon: 'sengine:atomic',
        name: 'Atomic',
        value: data.producerValidationResult.atomicassetsOk ?? 0,
        isServiceProvided: data.producerValidationResult.atomicassets ?? false,
      },
      {
        icon: 'mynaui:api-solid',
        name: 'Light-api',
        value: data.producerValidationResult.lightApiOk ?? 0,
        isServiceProvided: data.producerValidationResult.lightApi ?? false,
      },
      {
        icon: 'simple-icons:ipfs',
        name: 'Ipfs',
        value: data.producerValidationResult.ipfsOk ?? 0,
        isServiceProvided: data.producerValidationResult.ipfs ?? false,
      },
      {
        icon: 'mdi:currency-usd',
        name: 'Pricefeed',
        value: data.producerValidationResult.pricefeedOk ?? 0,
        isServiceProvided: data.producerValidationResult.pricefeed ?? false,
      },
    ];
    setEndpointStates(newEndpointStates);
  }, [data]);

  useEffect(() => {
    updateEndpointStates();
  }, [updateEndpointStates]);

  useEffect(() => {
    const startDate = new Date(dateRange.startDate);
    const endDate = new Date(dateRange.endDate);
    const timeDiff = endDate.getTime() - startDate.getTime();
    const newDayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    setDayDiff(newDayDiff);
  }, [dateRange]);

  const handleDateChange = async (startDate: string, endDate: string) => {
    setLoading(true);
    try {
      const newData = await fetchValidationData({
        testId: Number(testId),
        producerId: Number(producerId),
        ownerName: data.producer.name,
        startDate,
        endDate,
        chain: network,
      });
      setData({ ...newData, producer: data.producer });
      setDateRange({ startDate, endDate });

      const newSearchParams = new URLSearchParams(window.location.search);
      newSearchParams.set('startDate', startDate);
      newSearchParams.set('endDate', endDate);

      window.history.pushState({}, '', `${window.location.pathname}?${newSearchParams.toString()}`);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statisticsUrl = useMemo(() => {
    return `/stats/guild/${initialData.producer?.name}?id=${producerId}&startDate=${dateRange.startDate}&endDate=${dateRange.endDate}&network=${network}`;
  }, [initialData.producer?.name, dateRange, producerId, network]);
  // eslint-disable-next-line no-console
  console.log('selectedProducer :', selectedProducer);

  return (
    <div className="space-y-6 md:space-y-8">
      <header className="flex flex-col sm:flex-row  justify-between  bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-gray-100 dark:border-gray-700/50">
        <div className="flex">
          <div className="flex  gap-4 mb-4">
            <div className="flex items-center gap-4">
              <GuildLogo
                logo256={producerLogo256}
                logoSVG={producerLogoSVG}
                producerName={producerName}
                height={32}
                width={32}
                className="h-8 w-8"
              />
              <div>
                <Select value={selectedProducer.producerName} onValueChange={handleProducerChange}>
                  <SelectTrigger className="border-none shadow-none focus:ring-slate-500 text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    <div className="flex items-center gap-3">
                      <SelectValue placeholder="Select producer" />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="z-[9999] border-none bg-white">
                    {guilds.map((guild: Guild) => (
                      <SelectItem
                        value={guild.producerName}
                        key={guild.id}
                        className=" focus:bg-primary-500 focus:text-white text-lg"
                      >
                        {guild.producerName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
        <Button asChild>
          <Link href="#latest-result">
            <Icon icon="stash:search-results-solid" className="w-4 h-4 mr-2" />
            Latest result
          </Link>
        </Button>
      </header>
      <SimpleCard className="bg-white border border-slate-200 dark:border-slate-700 shadow-sm p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-4 sm:mt-0">
            <Icon icon="mdi:calendar-clock" className="w-4 h-4" />
            <span>Average results over the last {dayDiff} days</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <DateRangePicker startDate={dateRange.startDate} endDate={dateRange.endDate} onChange={handleDateChange} />
            <Link href={statisticsUrl} className="sm:w-auto">
              <Button className="w-full sm:w-auto justify-center">
                <Icon icon="mdi:chart-box" className="w-5 h-5 mr-2" />
                Statistics
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3 sm:gap-4">
          {endpointStates.map((state) => (
            <PercentageCard key={state.name} {...state} />
          ))}
        </div>
      </SimpleCard>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <SimpleCard className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Icon icon="mdi:cpu-64-bit" className="w-5 h-5 text-primary-500" />
            <h3 className="text-lg font-semibold">CPU</h3>
          </div>
          <div>
            <CpuChart data={data.cpuData} />
          </div>
        </SimpleCard>

        <SimpleCard className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Icon icon="mdi:chart-box-outline" className="w-5 h-5 text-primary-500" />
            <h3 className="text-lg font-semibold">Missing Blocks</h3>
          </div>
          <div>{data.missingBlocks && <MissingBlocksChart data={buildMissedBlockData(data.missingBlocks.data)} />}</div>
        </SimpleCard>
      </section>
    </div>
  );
};

export default GuildValidationContent;
