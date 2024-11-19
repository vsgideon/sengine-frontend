'use client';

import React from 'react';
import useDarkMode from '@/hooks/useDarkMode';
import Link from 'next/link';
import useWidth from '@/hooks/useWidth';
import { useSearchParams } from 'next/navigation';

const Logo = () => {
  const [isDark] = useDarkMode();
  const { width, breakpoints } = useWidth();
  const searchParams = useSearchParams();
  const network = searchParams.get('network') || 'mainnet';

  return (
    <div>
      <Link href={`/?network=${network}`}>
        <React.Fragment>
          {width >= breakpoints.xl ? (
            <img
              src={isDark ? '/assets/images/logo/logo-c-white.svg' : '/assets/images/logo/logo-c-white.svg'}
              alt=""
            />
          ) : (
            <img
              src={isDark ? '/assets/images/logo/logo-c-white.svg' : '/assets/images/logo/logo-c-white.svg'}
              alt=""
            />
          )}
        </React.Fragment>
      </Link>
    </div>
  );
};

export default Logo;
