'use client';

import { useState } from 'react';
import { SimpleCard } from '@/components/ui/SimpleCard';
import Icon from '@/components/ui/Icon';
import Badge from '@/components/ui/Badge';
import { buildMissedBlockData } from '@/utils/helpers';
import MissingBlocksChart from '@/components/partials/chart/MissingBlocksChart';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { twMerge } from 'tailwind-merge';
import CpuChart from '@/components/partials/chart/CpuChart';
import DateRangePicker from '@/components/ui/DateRangePicker';
import { fetchValidationData } from '@/app/api/validation';

interface EndpointState {
    icon: string;
    name: string;
    value: number;
    status: 'success' | 'warning' | 'error';
}

const EndpointCard = ({ icon, name, value, status }: EndpointState) => {
    const statusColors = {
        success: 'bg-success-50 border-success-200',
        warning: 'bg-warning-50 border-warning-200',
        error: 'bg-error-50 border-error-200'
    };

    return (
        <div className={twMerge(
            "flex flex-col items-center p-4 rounded-lg border-2 transition-all hover:scale-105",
            statusColors[status]
        )}>
            <Icon icon={icon} className="w-10 h-10 mb-3" />
            <div className="font-medium mb-1">{name}</div>
            <div className="text-sm font-semibold">{value}%</div>
        </div>
    );
};

const GuildValidationContent = ({ initialData, initialDateRange, testId, producerId }) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(initialData);
    const [dateRange, setDateRange] = useState(initialDateRange);

    const getEndpointStatus = (value: number) => {
        if (value >= 90) return 'success';
        if (value >= 70) return 'warning';
        return 'error';
    };

    const endpointStates: EndpointState[] = [
        { icon: "token:guild", name: "Guild", value: data.producerValidationResult.guildOk, status: getEndpointStatus(data.producerValidationResult.guildOk) },
        { icon: "dashicons:rest-api", name: "Seed", value: data.producerValidationResult.p2pOk, status: getEndpointStatus(data.producerValidationResult.p2pOk) },
        { icon: "tabler:api", name: "API", value: 100, status: 'success' },
        { icon: "arcticons:hyperion", name: "Hyperion", value: data.producerValidationResult.hyperionOk, status: getEndpointStatus(data.producerValidationResult.hyperionOk) },
        { icon: "ic:baseline-history", name: "History", value: data.producerValidationResult.historyOk, status: getEndpointStatus(data.producerValidationResult.historyOk) },
        { icon: "hugeicons:atomic-power", name: "Atomic", value: data.producerValidationResult.atomicassetsOk, status: getEndpointStatus(data.producerValidationResult.atomicassetsOk) },
        { icon: "material-symbols:rss-feed-rounded", name: "Pricefeed", value: data.producerValidationResult.pricefeedOk, status: getEndpointStatus(data.producerValidationResult.pricefeedOk) },
    ];

    const handleDateChange = async (startDate: string, endDate: string) => {
        setLoading(true);
        try {
            const newData = await fetchValidationData({
                testId: Number(testId),
                producerId: Number(producerId),
                ownerName: data.producer.name,
                startDate,
                endDate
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
        <div className="space-y-8">
            <SimpleCard className="bg-white border border-slate-200 dark:border-slate-700 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold">{data.producer.name}</h2>
                        {data.producer.top21 && (
                            <Badge bgColor="bg-success-500">Top 21</Badge>
                        )}
                    </div>
                    <div className="flex gap-4">
                        <DateRangePicker
                            startDate={dateRange.startDate}
                            endDate={dateRange.endDate}
                            onChange={handleDateChange}
                        />
                        <Link href={`/stats/guild/${data.producer.name}?id=${producerId}`}>
                            <Button>Statistics</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                    {endpointStates.map((state) => (
                        <EndpointCard key={state.name} {...state} />
                    ))}
                </div>
            </SimpleCard>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SimpleCard className="p-4">
                    <h3 className="text-lg font-semibold mb-4">CPU Usage</h3>
                    <CpuChart data={data.cpuData} />
                </SimpleCard>
                <SimpleCard className="p-4">
                    <h3 className="text-lg font-semibold mb-4">Missing Blocks</h3>
                    <MissingBlocksChart data={buildMissedBlockData(data.missingBlocks.data)} />
                </SimpleCard>
            </section>
        </div>
    );
};

export default GuildValidationContent; 