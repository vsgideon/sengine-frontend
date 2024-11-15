'use client';

import Icon from '@/components/ui/Icon';
import copyToClipboard from '@/utils/copyToClipboard';
import { useState } from 'react';
import { twMerge } from 'tailwind-merge';

const Code = ({ children, className, hideCopyButton }: { children: string, className?: string, hideCopyButton?: boolean }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    await copyToClipboard(children);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
  };

  return (
    <code className={twMerge('text-xs inline-flex text-left items-center space-x-4 bg-gray-200 dark:bg-slate-950 rounded-lg p-2', className)}>
      <span className="flex gap-4">
        <span className="flex-1">{children}</span>
      </span>
      {!hideCopyButton && <button
        onClick={handleCopy}
        className="whitespace-nowrap text-sm font-medium hover:ring-2 hover:ring-offset-2 ring-offset-background focus-visible:ring-offset-2 disabled:opacity-50 hover:ring-default dark:disabled:bg-default-500 p-0 md:px-0 flex justify-center items-center [&_svg]-h-3.5 border-default-500 [&_svg]-h-3 h-6 w-6 rounded-[6px] shadow-none"
      >
        <Icon icon={isCopied ? 'lucide:check' : 'lucide:clipboard'} width={18} />
      </button>
      }
    </code>
  );
};

export default Code;
