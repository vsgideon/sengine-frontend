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
    const searchParams = useSearchParams();

    const currentNetwork = (searchParams.get('network') as NetworkType) || 'mainnet';

    const handleNetworkChange = (newNetwork: NetworkType) => {
        const newUrl = `/?network=${newNetwork}`;
        router.push(newUrl);
    };

    return (
        <div className="flex items-center gap-3">
            <Select
                value={currentNetwork}
                onValueChange={handleNetworkChange}
            >
                <SelectTrigger className="w-140 lg:w-[200px] bg-slate-900 lg:dark:bg-slate-900 border-none text-slate-100 focus:ring-slate-500 rounded-full text-lg">
                    <div className="flex items-center gap-3">
                        <SelectValue placeholder="Select Network" />
                    </div>
                </SelectTrigger>
                <SelectContent className="z-[9999] bg-slate-900 lg:dark:bg-slate-900 border-none">
                    <SelectItem
                        value="mainnet"
                        className="text-slate-100 hover:bg-slate-700 focus:bg-slate-700 focus:text-white data-[highlighted]:bg-slate-700 data-[highlighted]:text-white text-lg"
                    >
                        <div className="flex items-center gap-3">
                            <Icon icon="token:eos" className="w-6 h-6 text-slate-100" />
                            Mainnet
                        </div>
                    </SelectItem>
                    <SelectItem
                        value="testnet"
                        className="text-slate-100 hover:bg-slate-700 focus:bg-slate-700 focus:text-white data-[highlighted]:bg-slate-700 data-[highlighted]:text-white text-lg"
                    >
                        <div className="flex items-center gap-3">
                            <Icon icon="token:eos" className="w-6 h-6 text-slate-100" />
                            Testnet
                        </div>
                    </SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
};

export default SelectChain; 