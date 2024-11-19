'use client';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Icon } from '@iconify/react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

type NetworkType = 'mainnet' | 'testnet';

const SelectChain = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const currentNetwork = (searchParams.get('network') as NetworkType) || 'mainnet';

    const handleNetworkChange = (newNetwork: NetworkType) => {
        const params = new URLSearchParams(searchParams);
        params.set('network', newNetwork);

        const newUrl = `${pathname}?${params.toString()}`;

        router.push(newUrl);
    };

    return (
        <div className="flex items-center gap-3">
            <Select
                value={currentNetwork}
                onValueChange={handleNetworkChange}
            >
                <SelectTrigger className="w-[180px] bg-slate-700/50 border-slate-600 text-slate-100 hover:bg-slate-600/50 focus:ring-slate-500">
                    <div className="flex items-center gap-2">
                        <Icon
                            icon="cryptocurrency:eth"
                            className="w-4 h-4 text-slate-100"
                        />
                        <SelectValue placeholder="Select Network" />
                    </div>
                </SelectTrigger>
                <SelectContent className="z-[9999] bg-slate-800 border-slate-600">
                    <SelectItem
                        value="mainnet"
                        className="text-slate-100 hover:bg-slate-700 focus:bg-slate-700 focus:text-white data-[highlighted]:bg-slate-700 data-[highlighted]:text-white"
                    >
                        <div className="flex items-center gap-2">
                            <Icon icon="cryptocurrency:eth" className="w-4 h-4 text-slate-100" />
                            Mainnet
                        </div>
                    </SelectItem>
                    <SelectItem
                        value="testnet"
                        className="text-slate-100 hover:bg-slate-700 focus:bg-slate-700 focus:text-white data-[highlighted]:bg-slate-700 data-[highlighted]:text-white"
                    >
                        <div className="flex items-center gap-2">
                            <Icon icon="cryptocurrency:eth" className="w-4 h-4 text-slate-100" />
                            Testnet
                        </div>
                    </SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
};

export default SelectChain; 