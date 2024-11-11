import Icon from '@/components/ui/Icon';
import { ReactNode } from 'react';

const Code = ({ children }: { children: ReactNode }) => {
  return (
    <code className="text-xs inline-flex text-left items-center space-x-4 bg-gray-200 dark:bg-slate-950 rounded-lg p-2">
      <span className="flex gap-4">
        <span className="flex-1">{children}</span>
      </span>
      <button className="whitespace-nowrap text-sm font-medium 0 hover:ring-2 hover:ring-offset-2 ring-offset-background focus-visible:ring-offset-2 disabled:opacity-50 hover:ring-default dark:disabled:bg-default-500 p-0 md:px-0 flex justify-center items-center [&_svg]-h-3.5 border-default-500 [&_svg]-h-3 h-6 w-6 rounded-[6px]shadow-none">
        <Icon icon="lucide:clipboard" width={18} />
      </button>
    </code>
  );
};

export default Code;
