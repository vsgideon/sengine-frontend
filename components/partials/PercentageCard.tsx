import { twMerge } from "tailwind-merge";
import Icon from "../icons/Icon";

export interface PercentageCardProps {
    icon: string;
    name: string;
    value: number;
}

const PercentageCard = ({ icon, name, value }: PercentageCardProps) => {
    return (
        <div className={twMerge("flex flex-col items-center p-6 rounded-xl border dark:border-gray-700 transition-all",
            "duration-300 hover:scale-102 hover:shadow-lg dark:hover:shadow-gray-800/50 bg-white dark:bg-gray-800")}>

            <div className="rounded-full p-3 mb-4 bg-primary-100 dark:bg-primary-900/30">
                <Icon icon={icon} className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            </div>

            <div className="text-2xl font-bold mb-1 text-gray-900 dark:text-white">
                {value}%
            </div>

            <div className="text-sm font-medium text-gray-600 dark:text-gray-400 capitalize">
                {name}
            </div>
        </div>
    );
};

export default PercentageCard;