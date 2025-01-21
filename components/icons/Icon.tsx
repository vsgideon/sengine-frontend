'use client';

import { FC } from 'react';
import { Icon } from '@iconify/react';
import { IconifyIcon } from '@iconify/types';
import HistoryIcon from './HistoryIcon';
import HyperionIcon from './HyperionIcon';
import AtomicIcon from './AtomicIcon';

interface IconsProps {
  icon: string | IconifyIcon;
  className?: string;
  width?: string | number;
  rotate?: number;
  hFlip?: boolean;
  vFlip?: boolean;
  onClick?: () => void;
}

const Icons: FC<IconsProps> = ({ icon, className, width, rotate, hFlip, vFlip, onClick }) => {
  if (icon === 'sengine:hyperion') {
    return <HyperionIcon width={width} height={width} className={className} onClick={onClick} />;
  }

  if (icon === 'sengine:history') {
    return <HistoryIcon width={width} height={width} className={className} onClick={onClick} />;
  }

  if (icon === 'sengine:atomic') {
    return <AtomicIcon width={width} height={width} className={className} onClick={onClick} />;
  }

  return (
    <Icon
      width={width}
      rotate={rotate}
      hFlip={hFlip}
      icon={icon}
      className={className}
      vFlip={vFlip}
      onClick={onClick}
    />
  );
};

export default Icons;
