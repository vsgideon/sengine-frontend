import { twMerge } from 'tailwind-merge';
import Icon from '../icons/Icon';

export interface PercentageCardProps {
  icon: string;
  name: string;
  value: number;
  isServiceProvided: boolean;
}

const PercentageCard = ({ icon, name, value, isServiceProvided }: PercentageCardProps) => {
  return (
    <div
      className={twMerge(
        'flex flex-col items-center p-6 rounded-xl border dark:border-gray-700 transition-all',
        'duration-300 hover:scale-102 hover:shadow-lg dark:hover:shadow-gray-800/50 bg-white dark:bg-gray-800',
      )}
    >
      <div
        className={twMerge(
          'rounded-full p-3 mb-4 ',
          isServiceProvided ? 'bg-primary-100 dark:bg-primary-900/30' : 'bg-gray-100 dark:bg-gray-900/30',
        )}
      >
        <Icon
          icon={icon}
          className={twMerge(
            'w-7 h-7 ',
            isServiceProvided ? 'text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400',
          )}
        />
      </div>
      <div className="text-2xl font-bold mb-1 text-gray-900 dark:text-white">{isServiceProvided && `${value}%`}</div>
      <div className="flex flex-col h-full">
        <div className="text-sm font-medium text-gray-600 dark:text-gray-400 capitalize mt-auto">{name}</div>
      </div>
    </div>
  );
};

export default PercentageCard;
