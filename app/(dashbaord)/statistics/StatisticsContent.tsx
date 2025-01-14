'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import GuildRow from '@/components/partials/GuildRow';
import { Guild } from '@/types/guild';
import validateProducers from '@/app/api/validateProducers';
import getProducers from '@/app/api/getProducers';
import mapToGuilds from '@/utils/mappers/mapToGuilds';
import { SimpleCard } from '@/components/ui/SimpleCard';
import Skeleton from '@/components/ui/Skeleton';
import DateRangePicker from '@/components/ui/DateRangePicker';
import { NetworkType } from '@/types/netWorkType';

interface StatisticsContentProps {
    initialGuilds: Guild[];
    initialStartDate: string;
    initialEndDate: string;
    network: NetworkType;
}

const StatisticsContent = ({
    initialGuilds,
    initialStartDate,
    initialEndDate,
    network
}: StatisticsContentProps) => {

    const [guilds, setGuilds] = useState<Guild[]>(initialGuilds);
    const [loading, setLoading] = useState(false);
    const [dateRange, setDateRange] = useState({
        startDate: initialStartDate,
        endDate: initialEndDate,
    });

    const fetchData = async (startDate: string, endDate: string) => {
        setLoading(true);
        try {
            const [validationResults, producers] = await Promise.all([
                validateProducers({
                    startDate,
                    endDate,
                    chain: network,
                }),
                getProducers(network)
            ]);

            const mappedGuilds = mapToGuilds(validationResults, producers);
            setGuilds(mappedGuilds);
        } catch (error) {
            console.error('Error fetching guild data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDateChange = (startDate: string, endDate: string) => {
        setDateRange({ startDate, endDate });

        const newSearchParams = new URLSearchParams(window.location.search);
        newSearchParams.set('startDate', startDate);
        newSearchParams.set('endDate', endDate);
        
        window.history.pushState({}, '', `${window.location.pathname}?${newSearchParams.toString()}`);
    };

    useEffect(() => {
        if (dateRange.startDate !== initialStartDate || dateRange.endDate !== initialEndDate) {
            fetchData(dateRange.startDate, dateRange.endDate);
        }
    }, [dateRange]);

    return (
        <div className="flex flex-col gap-4">
            <SimpleCard>
                <div className="flex justify-between items-center">
                    <h1 className="text-xl font-medium">Guild Statistics</h1>
                    <DateRangePicker
                        startDate={dateRange.startDate}
                        endDate={dateRange.endDate}
                        onChange={handleDateChange}
                    />
                </div>
            </SimpleCard>

            <div className="flex flex-col gap-2">
                {loading ? (
                    Array.from({ length: 5 }).map((_, index) => (
                        <SimpleCard key={index}>
                            <Skeleton className="h-24 w-full rounded-lg" />
                        </SimpleCard>
                    ))
                ) : (
                    guilds.map((guild, index) => (
                        <GuildRow
                            key={guild.id || index}
                            guild={guild}
                            isStatistics
                            startDate={dateRange.startDate}
                            endDate={dateRange.endDate}
                            network={network}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default StatisticsContent; 