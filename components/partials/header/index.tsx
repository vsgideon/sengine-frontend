import React from 'react';
import Icon from '@/components/icons/Icon';
import SwitchDark from './Tools/SwitchDark';
import HorizentalMenu from './Tools/HorizentalMenu';
import useWidth from '@/hooks/useWidth';
import useSidebar from '@/hooks/useSidebar';
import useNavbarType from '@/hooks/useNavbarType';
import useMenulayout from '@/hooks/useMenulayout';
import useSkin from '@/hooks/useSkin';
import Logo from './Tools/Logo';
import useRtl from '@/hooks/useRtl';
import useMobileMenu from '@/hooks/useMobileMenu';
import { twMerge } from 'tailwind-merge';
import SelectChain from './SelectChain';

interface Props {
  className?: string;
}
const Header = ({ className = 'custom-class' }: Props) => {
  const [collapsed, setMenuCollapsed] = useSidebar();
  const { width, breakpoints } = useWidth();
  const [navbarType] = useNavbarType();
  const navbarTypeClass = () => {
    switch (navbarType) {
      case 'floating':
        return 'floating has-sticky-header backdrop-blur-lg bg-opacity-80';
      case 'sticky':
        return 'sticky top-0 z-[999] backdrop-blur-lg';
      case 'static':
        return 'static';
      case 'hidden':
        return 'hidden';
      default:
        return 'sticky top-0';
    }
  };
  const [menuType] = useMenulayout();
  const [skin] = useSkin();
  const [isRtl] = useRtl();

  const [mobileMenu, setMobileMenu] = useMobileMenu();

  const handleOpenMobileMenu = () => {
    setMobileMenu(!mobileMenu);
  };

  const borderSwitchClass = () => {
    if (skin === 'bordered' && navbarType !== 'floating') {
      return 'border-b border-slate-200/80 dark:border-slate-700/80';
    } else if (skin === 'bordered' && navbarType === 'floating') {
      return 'border border-slate-200/80 dark:border-slate-700/80';
    } else {
      return 'dark:border-b dark:border-slate-700/60';
    }
  };

  return (
    <header className={twMerge('transition-all duration-200', className, navbarTypeClass())}>
      <div
        className={twMerge(
          'app-header',
          'px-4 md:px-6',
          'bg-slate-800/95 dark:bg-slate-800/95',
          'shadow-lg dark:shadow-slate-700/10',
          'transition-all duration-200',
          borderSwitchClass(),
          menuType === 'horizontal' && width > Number(breakpoints.xl) ? 'py-2' : 'py-3 md:py-4',
          'relative z-1',
        )}
      >
        <div className="flex justify-between items-center h-full max-w-[1920px] mx-auto">
          {/* Left Section */}
          <div className="w-[200px]">
            {menuType === 'vertical' && (
              <div className="flex items-center gap-3 md:gap-4">
                {collapsed && width >= Number(breakpoints.xl) && (
                  <button
                    className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors duration-200 text-white"
                    onClick={() => setMenuCollapsed(!collapsed)}
                    aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
                  >
                    {isRtl ? (
                      <Icon icon="akar-icons:arrow-left" className="w-5 h-5" />
                    ) : (
                      <Icon icon="akar-icons:arrow-right" className="w-5 h-5" />
                    )}
                  </button>
                )}
                {width < Number(breakpoints.xl) && <Logo />}
              </div>
            )}
            {menuType === 'horizontal' && <Logo />}
          </div>

          {/* Center Section */}
          <div className="flex-1 flex justify-center">
            {menuType === 'horizontal' && width >= Number(breakpoints.xl) && <HorizentalMenu />}
            {width < Number(breakpoints.xl) && width >= Number(breakpoints.md) && (
              <button
                className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors duration-200 text-white"
                onClick={handleOpenMobileMenu}
                aria-label="Toggle mobile menu"
              >
                <Icon icon="heroicons-outline:menu-alt-3" className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Right Section */}
          <div className="w-[200px] flex justify-end">
            <div className="flex items-center gap-3 md:gap-4">
              <div>
                <SelectChain />
              </div>
              <div className="relative group">
                <SwitchDark />
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Toggle theme
                </span>
              </div>

              {width <= Number(breakpoints.md) && (
                <button
                  className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors duration-200 text-white"
                  onClick={handleOpenMobileMenu}
                  aria-label="Toggle mobile menu"
                >
                  <Icon
                    icon={mobileMenu ? 'heroicons-outline:x' : 'heroicons-outline:menu-alt-3'}
                    className="w-6 h-6"
                  />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
