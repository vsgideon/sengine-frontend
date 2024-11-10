import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
  icon: ReactNode;
  name: string;
  status?: boolean;
  value?: string;
  className?: string;
}

const ServiceState = ({ icon, name, status, className, value }: Props) => {
  return (
    <div className={twMerge('flex flex-col items-center justify-center', !status && !value && 'opacity-50', className)}>
      <div
        className={twMerge('relative', status === true && 'text-success-500', status === false && 'text-danger-500')}
      >
        {value ? value : icon}
      </div>
      <div className="text-center text-xs lg:text-sm text-gray">{name}</div>
    </div>
  );
};
export default ServiceState;
