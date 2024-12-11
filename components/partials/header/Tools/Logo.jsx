'use client';

import React from 'react';
import useDarkMode from '@/hooks/useDarkMode';
import Link from 'next/link';
import useWidth from '@/hooks/useWidth';
import { useSearchParams } from 'next/navigation';

const Logo = ({ height = 80, width = 80 }) => {
  const [isDark] = useDarkMode();
  const { width: screenWidth, breakpoints } = useWidth();
  const searchParams = useSearchParams();
  const network = searchParams.get('network') || 'mainnet';

  return (
    <div>
      <Link href={`/?network=${network}`}>
        <img
          src={isDark ? '/assets/images/logo/logo-c-white.svg' : '/assets/images/logo/logo-c-white.svg'}
          alt="WAX Logo"
          width={width}
          height={height}
          className={`transition-transform hover:scale-110`}
        />
      </Link>
    </div>
  );
};

export default Logo;
