'use client';

import React, { Fragment } from 'react';
import useDarkMode from '@/hooks/useDarkMode';
import Link from 'next/link';
import useWidth from '@/hooks/useWidth';

const Logo = () => {
  const [isDark] = useDarkMode();
  const { width, breakpoints } = useWidth();

  return (
    <div>
      <Link href="/">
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
