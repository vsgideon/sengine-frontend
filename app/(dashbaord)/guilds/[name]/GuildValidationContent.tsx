'use client';

import { useState } from 'react';
import { SimpleCard } from '@/components/ui/SimpleCard';
import Icon from '@/components/ui/Icon';
import Badge from '@/components/ui/Badge';
import { buildMissedBlockData } from '@/utils/helpers';
import MissingBlocksChart from '@/components/partials/chart/MissingBlocksChart';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import CpuChart from '@/components/partials/chart/CpuChart';
import DateRangePicker from '@/components/ui/DateRangePicker';
import { fetchValidationData } from '@/app/api/validation';
import PercentageCard, { PercentageCardProps } from '@/components/partials/PercentageCard';

const GuildValidationContent = ({ initialData, initialDateRange, testId, producerId, network }) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(initialData);
    const [dateRange, setDateRange] = useState(initialDateRange);
    const endpointStates: PercentageCardProps[] = [
        { icon: "mdi:shield-check", name: "Guild", value: data.producerValidationResult.guildOk },
        { icon: "mdi:seed", name: "Seed", value: data.producerValidationResult.p2pOk },
        { icon: "mdi:api", name: "API", value: 100 },
        { icon: "mdi:database", name: "Hyperion", value: data.producerValidationResult.hyperionOk },
        { icon: "mdi:history", name: "History", value: data.producerValidationResult.historyOk },
        { icon: "mdi:atom", name: "Atomic", value: data.producerValidationResult.atomicassetsOk },
        { icon: "mdi:currency-usd", name: "Pricefeed", value: data.producerValidationResult.pricefeedOk },
    ];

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
            <SimpleCard className="bg-white border border-slate-200 dark:border-slate-700 shadow-sm p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                            <h2 className="text-xl sm:text-2xl font-bold">{data.producer.name}</h2>
                            {data.producer.top21 && (
                                <Badge bgColor="bg-success-500" className="w-fit flex items-center">
                                    <Icon icon="material-symbols:star" className="w-4 h-4 mr-1" />
                                    <span>Top 21</span>
                                </Badge>
                            )}
                        </div>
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
                        <h3 className="text-lg font-semibold">CPU Usage</h3>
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
                        <MissingBlocksChart data={buildMissedBlockData(data.missingBlocks.data)} />
                    </div>
                </SimpleCard>
            </section>
        </div>
    );
};

export default GuildValidationContent; 