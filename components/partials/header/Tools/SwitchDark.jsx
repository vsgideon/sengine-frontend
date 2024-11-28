import React, { useEffect } from 'react';
import Icon from '@/components/icons/Icon';

import useDarkMode from '@/hooks/useDarkMode';

const SwitchDark = () => {
  const [isDark, setDarkMode] = useDarkMode();

  return (
    <span>
      <div
        className="lg:h-[32px] lg:w-[32px] lg:bg-slate-900 lg:dark:bg-slate-900 dark:text-white text-white cursor-pointer rounded-full text-[20px] flex flex-col items-center justify-center"
        onClick={() => setDarkMode(!isDark)}
      >
        {isDark ? <Icon icon="heroicons-outline:sun" /> : <Icon icon="heroicons-outline:moon" />}
      </div>
    </span>
  );
};

export default SwitchDark;
