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
}

const ServiceState = ({ icon, name, status, className, value, unit, isStatistics }: Props) => {
  return (
    <div className={twMerge('flex flex-col items-center justify-center', !status && !value && 'opacity-50', className)}>
      {isStatistics ? (
        <div className="text-xl font-semibold">
          {status}%
        </div>
      ) : (
        <div
          className={twMerge('relative', status === true && 'text-success-500', status === false && 'text-danger-500')}
        >
          {value ? value : icon}
          {value && unit && <span className="text-sm">&nbsp;{unit}</span>}
        </div>
      )}
      <div className="text-center text-xs lg:text-sm text-gray">{name}</div>
    </div>
  );
};
export default ServiceState;
