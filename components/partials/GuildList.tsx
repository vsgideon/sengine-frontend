'use client';

import { useEffect, useState } from 'react';
import getLatestResult from '@/app/api/getLatestResult';
import GuildRow from '@/components/partials/GuildRow';
import getProducers from '@/app/api/getProducers';
import mapToGuilds from '@/utils/mappers/mapToGuilds';
import { Guild } from '@/types/guild';
import { useNetwork } from '@/contexts/NetworkContext';

const GuildList = ({ initialGuilds }: { initialGuilds: Guild[] }) => {
    const { network } = useNetwork();
    const [guilds, setGuilds] = useState<Guild[]>(initialGuilds);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        console.log(network);
        const fetchGuilds = async () => {
            try {
                setLoading(true);
                const validationResults = await getLatestResult(network);
                const producers = await getProducers(network);
                const newGuilds = mapToGuilds(validationResults, producers);
                setGuilds(newGuilds);
            } catch (error) {
                console.error('Error fetching guilds:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchGuilds();
    }, [network]);

    if (loading) {
        return (
            <div className="flex flex-col gap-3">
                {/* You can create a skeleton loading state here */}
                {Array.from({ length: 20 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-24 bg-white animate-pulse rounded-lg"
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-2">
            {guilds.map((guild, index) => (
                <GuildRow key={`${guild.producerName}-${index}`} guild={guild} />
            ))}
        </div>
    );
};


export default GuildList;