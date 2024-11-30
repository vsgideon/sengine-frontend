'use client';

import Icon from '@/components/icons/Icon';
import copyToClipboard from '@/utils/copyToClipboard';
import { useState } from 'react';
import { twMerge } from 'tailwind-merge';

interface CodeProps {
  children: string;
  className?: string;
  hideCopyButton?: boolean;
  maxHeight?: string;
}

const Code = ({
  children,
  className,
  hideCopyButton,
  maxHeight = 'max-h-[400px]'
}: CodeProps) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    await copyToClipboard(children);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className={twMerge(
      'relative group bg-gray-200 dark:bg-slate-950 rounded-lg',
      className
    )}>
      <div className={twMerge(
        'overflow-auto scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-700 scrollbar-track-transparent pr-8',
        maxHeight
      )}>
        <code className="block text-xs sm:text-sm p-2 sm:p-3 whitespace-pre-wrap break-all">
          {children}
        </code>
      </div>

      {!hideCopyButton && (
        <button
          onClick={handleCopy}
          className={twMerge(
            'absolute right-2 top-2',
            'flex items-center justify-center',
            'h-6 w-6 sm:h-7 sm:w-7',
            'rounded-md',
            'bg-white/90 dark:bg-slate-800/90',
            'shadow-sm hover:shadow',
            'transition-all duration-200',
            'border border-gray-200 dark:border-gray-700',
            'hover:bg-gray-50 dark:hover:bg-slate-700',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400',
            children.length > 100 ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
          )}
          title={isCopied ? 'Copied!' : 'Copy to clipboard'}
        >
          <Icon
            icon={isCopied ? 'lucide:check' : 'lucide:clipboard'}
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-300"
          />
        </button>
      )}
    </div>
  );
};

export default Code;
