import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
  className?: string;
  children?: ReactNode;
  id?: string;
}

const SimpleCard = ({ className, children, id }: Props) => {
  return (
    <section
      id={id}
      className={twMerge(
        'rounded-md border border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-800',
        className,
      )}
    >
      {children}
    </section>
  );
};

export default SimpleCard;
