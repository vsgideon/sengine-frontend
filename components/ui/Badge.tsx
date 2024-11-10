import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
  children: ReactNode;
  bgColor: string;
  textColor?: string;
  className?: string;
}
const Badge = ({ children, bgColor, textColor, className }: Props) => {
  return (
    <span className={twMerge('rounded-sm px-1 text-sm text-white', bgColor, textColor, className)}>{children}</span>
  );
};

export default Badge;
