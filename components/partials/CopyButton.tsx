'use client';

import { useState } from 'react';
import Icon from '../icons/Icon';
import copyToClipboard from '@/utils/copyToClipboard';
import Button from '../ui/Button';
import { twMerge } from 'tailwind-merge';

const CopyButton: React.FC<{ text: string; className?: string; hideText?: boolean }> = ({
  text,
  className,
  hideText,
}) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <Button
      onClick={handleCopy}
      size="sm"
      className={twMerge('text-white', isCopied ? 'bg-success-500' : 'bg-primary-500', className)}
    >
      <span className="flex items-center gap-2">
        <Icon icon={isCopied ? 'heroicons:check-16-solid' : 'heroicons:clipboard-16-solid'} />
        {!hideText && <span>{isCopied ? 'Copied!' : 'cURL'}</span>}
      </span>
    </Button>
  );
};

export default CopyButton;
