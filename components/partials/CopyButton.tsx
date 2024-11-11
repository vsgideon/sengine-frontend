import { useState } from 'react';
import Icon from '../ui/Icon';
import copyToClipboard from '@/utils/copyToClipboard';
import Button from '../ui/Button';

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <Button onClick={handleCopy} size="small">
      <span className="flex items-center gap-2">
        <Icon icon={isCopied ? 'heroicons:check-16-solid' : 'heroicons:clipboard-16-solid'} />
        <span>{isCopied ? 'Copied!' : 'Copy cURL'}</span>
      </span>
    </Button>
  );
};

export default CopyButton;
