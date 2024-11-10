import { twMerge } from 'tailwind-merge';

interface Props {
  className?: string;
}
const Skeleton = ({ className }: Props) => {
  return <div className={twMerge('animate-pulse bg-gray-200 dark:bg-gray-300', className)}></div>;
};

export default Skeleton;
