import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
  className?: string;
  children?: ReactNode;
  id?: string;
}

export const SimpleCard = ({ className, children, id }: Props) => {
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

export const SimpleCardHeadline = ({ children, className }: Props) => (
  <div
    className={twMerge(
      'space-y-1.5 p-6 border-b border-solid border-default-200 dark:border-slate-600 mb-6',
      className,
    )}
  >
    {children}
  </div>
);
