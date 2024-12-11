'use client';

import React from 'react';
import useDarkMode from '@/hooks/useDarkMode';
import Link from 'next/link';
import useWidth from '@/hooks/useWidth';
import { useSearchParams } from 'next/navigation';

const Logo = ({ height = 70, width = 70 }) => {
  const [isDark] = useDarkMode();
  const { width: screenWidth, breakpoints } = useWidth();
  const searchParams = useSearchParams();
  const network = searchParams.get('network') || 'mainnet';

  return (
    <div>
      <Link href={`/?network=${network}`}>
        <div className="flex items-center gap-3">
          <img
            src={isDark ? '/assets/images/logo/logo-c-white.svg' : '/assets/images/logo/logo-c-white.svg'}
            alt="Sengine Logo"
            width={width}
            height={height}
            className={`transition-transform hover:scale-110`}
          />
          <span className="text-xl font-semibold text-slate-200">Sengine</span>
        </div>
      </Link>
    </div>
  );
};

export default Logo;
