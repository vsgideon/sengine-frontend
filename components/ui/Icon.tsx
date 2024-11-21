'use client';

import { FC } from 'react';
import { Icon } from '@iconify/react';
import { IconifyIcon } from '@iconify/types';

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
  return <Icon width={width} rotate={rotate} hFlip={hFlip} icon={icon} className={className} vFlip={vFlip} onClick={onClick} />;
};

export default Icons;
