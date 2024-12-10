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

const ServiceState = ({
                        icon,
                        name,
                        status,
                        value,
                        unit,
                        className,
                        isStatistics,
                        availability,
                      }: Props) => {
  const statusTextClass = availability
    ? status
      ? 'text-success-500'
      : name === 'CPU'
        ? 'text-gray-600'
        : 'text-red-500'
    : 'text-gray-400';

  const labelClass = twMerge(
    'text-center text-xs lg:text-sm',
    availability ? 'text-gray-600' : 'text-gray-400'
  );

  return (
    <div className={twMerge('flex flex-col items-center justify-center gap-1', className)}>
      {isStatistics ? (
        <div className="text-xl font-semibold">{status}%</div>
      ) : (
        <div className={twMerge('relative', statusTextClass)}>
          {value || icon}
          {value && unit && <span className="text-sm">&nbsp;{unit}</span>}
        </div>
      )}
      <div className={labelClass}>{name}</div>
    </div>
  );
};

export default ServiceState;
