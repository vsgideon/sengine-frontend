import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
  icon: ReactNode;
  name: string;
  status?: boolean;
  value?: string;
  unit?: string;
  className?: string;
  isStatistics?: boolean;
  availability?: boolean;
}

const ServiceState = ({ icon, name, status, className, value, unit, isStatistics, availability }: Props) => {
  return (
    <div className={twMerge('flex flex-col items-center justify-center gap-1', className)}>
      {isStatistics ? (
        <div className="text-xl font-semibold">
          {status}%
        </div>
      ) : (
        <div
          className={twMerge(
            'relative',
            availability
              ? status
                ? 'text-success-500'
                : 'text-gray-600'
              : 'text-gray-400'
          )}
        >
          {value ? value : icon}
          {value && unit && <span className="text-sm">&nbsp;{unit}</span>}
        </div>
      )
      }
      <div className={twMerge('text-center text-xs lg:text-sm', availability ? 'text-gray-600' : 'text-gray-400' )}>{name}</div>
    </div >
  );
};
export default ServiceState;
