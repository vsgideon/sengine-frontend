'use client';

import { useState, useEffect } from 'react';
import { SimpleCard } from '@/components/ui/SimpleCard';
import Icon from '@/components/icons/Icon';
import Badge from '@/components/ui/Badge';
import { buildMissedBlockData } from '@/utils/helpers';
import MissingBlocksChart from '@/components/partials/chart/MissingBlocksChart';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import CpuChart from '@/components/partials/chart/CpuChart';
import DateRangePicker from '@/components/ui/DateRangePicker';
import { fetchValidationData } from '@/app/api/validation';
import PercentageCard, { PercentageCardProps } from '@/components/partials/PercentageCard';

const GuildValidationContent = ({ initialData, initialDateRange, testId, producerId, network, producerLogo, producerName }) => {
    const [_, setLoading] = useState(false);
    const [data, setData] = useState(initialData);
    const [dateRange, setDateRange] = useState(initialDateRange);
    const [endpointStates, setEndpointStates] = useState<PercentageCardProps[]>([]);
    const [dayDiff, setDayDiff] = useState(30);

    const updateEndpointStates = () => {
        const newEndpointStates: PercentageCardProps[] = [
            { icon: "mdi:shield-check", name: "Guild", value: data.producerValidationResult.guildOk, isServiceProvided: data.producerValidationResult.guild },
            { icon: "material-symbols:p2p", name: "Seed", value: data.producerValidationResult.p2pOk, isServiceProvided: data.producerValidationResult.p2P },
            { icon: "mdi:api", name: "API", value: 100, isServiceProvided: data.producerValidationResult.api },
            { icon: "sengine:hyperion", name: "Hyperion", value: data.producerValidationResult.hyperionOk, isServiceProvided: data.producerValidationResult.hyperion },
            { icon: "sengine:history", name: "History", value: data.producerValidationResult.historyOk, isServiceProvided: data.producerValidationResult.history },
            { icon: "sengine:atomic", name: "Atomic", value: data.producerValidationResult.atomicassetsOk, isServiceProvided: data.producerValidationResult.atomicassets },
            { icon: "mdi:currency-usd", name: "Pricefeed", value: data.producerValidationResult.pricefeedOk, isServiceProvided: data.producerValidationResult.pricefeed },
        ];
        setEndpointStates(newEndpointStates);
    };

    useEffect(() => {
        updateEndpointStates();
    }, [data]);

    useEffect(() => {
        const startDate = new Date(dateRange.startDate);
        const endDate = new Date(dateRange.endDate);
        const timeDiff = endDate.getTime() - startDate.getTime();
        const newDayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
        setDayDiff(newDayDiff);
    }, [dateRange]);

    const handleDateChange = async (startDate: string, endDate: string) => {
        console.log("Date range changed:", startDate, endDate);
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
            console.log("Fetched new data:", newData);
            setData(prev => ({ ...prev, ...newData }));
            setDateRange({ startDate, endDate });
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 md:space-y-8">
            <header className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8 border border-gray-100 dark:border-gray-700/50">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                    <div className="flex items-center gap-4">
                        <div className="bg-primary-50 dark:bg-primary-900/30 p-2 sm:p-3 rounded-xl">
                            <img src={producerLogo} alt={producerName} width={32} height={32} />
                        </div>
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                                {producerName}
                            </h1>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-4 sm:mt-0">
                    <Icon icon="mdi:calendar-clock" className="w-4 h-4" />
                    <span>Average results over the last {dayDiff} days</span>
                </div>
            </header>
            <SimpleCard className="bg-white border border-slate-200 dark:border-slate-700 shadow-sm p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">

                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <DateRangePicker
                            startDate={dateRange.startDate}
                            endDate={dateRange.endDate}
                            onChange={handleDateChange}
                        />
                        <Link href={`/stats/guild/${data.producer.name}?id=${producerId}&network=${network}`} className="sm:w-auto">
                            <Button className="w-full sm:w-auto justify-center">
                                <Icon icon="mdi:chart-box" className="w-5 h-5 mr-2" />
                                Statistics
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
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
                    <div >
                        <CpuChart data={data.cpuData} />
                    </div>
                </SimpleCard>

                <SimpleCard className="p-4 sm:p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Icon icon="mdi:chart-box-outline" className="w-5 h-5 text-primary-500" />
                        <h3 className="text-lg font-semibold">Missing Blocks</h3>
                    </div>
                    <div >
                        {data.missingBlocks && <MissingBlocksChart data={buildMissedBlockData(data.missingBlocks.data)} />}
                    </div>
                </SimpleCard>
            </section>
        </div>
    );
};

export default GuildValidationContent; 
