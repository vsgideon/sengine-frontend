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
  availibilty?: boolean;
}

const ServiceState = ({ icon, name, status, className, value, unit, isStatistics, availibilty }: Props) => {
  return (
    <div className={twMerge('flex flex-col items-center justify-center gap-1', !status && !value && 'opacity-50', className)}>
      {isStatistics ? (
        <div className="text-xl font-semibold">
          {status}%
        </div>
      ) : (
        <div
          className={twMerge(
            'relative',
            availibilty
              ? status
                ? 'text-success-500'
                : 'text-danger-500'
              : 'text-gray-500'
          )}
        >
          {value ? value : icon}
          {value && unit && <span className="text-sm">&nbsp;{unit}</span>}
        </div>
      )
      }
      <div className="text-center text-xs lg:text-sm text-gray">{name}</div>
    </div >
  );
};
export default ServiceState;
