'use client';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Icon } from '@iconify/react';
import { useNetwork } from '@/contexts/NetworkContext';

const SelectChain = () => {
    const { network, setNetwork } = useNetwork();

    return (
        <div className="flex items-center gap-3">
            <Select
                value={network}
                onValueChange={setNetwork}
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