import React from 'react';
import Icon from '@/components/ui/Icon';
import Link from 'next/link';

type ButtonSize = 'small' | 'medium' | 'big';

interface ButtonProps {
  text?: string;
  type?: 'button' | 'submit' | 'reset';
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
  icon?: string;
  loadingClass?: string;
  iconPosition?: 'left' | 'right';
  iconClass?: string;
  link?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  div?: boolean;
  size?: ButtonSize;
}

interface SizeConfig {
  button: string;
  icon: string;
  loading: string;
}

type SizeMappings = {
  [key in ButtonSize]: SizeConfig;
};

const sizeMappings: SizeMappings = {
  small: {
    button: 'px-3 py-1 text-sm',
    icon: 'text-[16px]',
    loading: 'h-4 w-4'
  },
  medium: {
    button: 'px-4 py-2 text-base',
    icon: 'text-[20px]',
    loading: 'h-5 w-5'
  },
  big: {
    button: 'px-6 py-3 text-lg',
    icon: 'text-[24px]',
    loading: 'h-6 w-6'
  }
};

const Button: React.FC<ButtonProps> = ({
  text,
  type = 'button',
  isLoading = false,
  disabled = false,
  className = 'bg-primary-500 text-white',
  children,
  icon,
  loadingClass = 'unset-classname',
  iconPosition = 'left',
  iconClass = 'text-[20px]',
  link,
  onClick,
  div,
  size = 'medium',
}) => {
  const sizeConfig = sizeMappings[size];

  // Update iconClass based on size if not explicitly customized
  const finalIconClass = iconClass === 'text-[20px]' ? sizeConfig.icon : iconClass;

  const ButtonContent: React.FC = () => (
    <>
      {/* if has children and not loading*/}
      {children && !isLoading && children}

      {/* if no children and not loading*/}
      {!children && !isLoading && (
        <span className="flex items-center">
          {/* if has icon */}
          {icon && (
            <span
              className={`
                ${iconPosition === 'right' ? 'order-1 ltr:ml-2 rtl:mr-2' : ' '}
                ${text && iconPosition === 'left' ? 'ltr:mr-2 rtl:ml-2' : ''}
                ${finalIconClass}
              `}
            >
              <Icon icon={icon} />
            </span>
          )}
          <span>{text}</span>
        </span>
      )}

      {/* if loading*/}
      {isLoading && (
        <>
          <svg
            className={`animate-spin ltr:-ml-1 ltr:mr-3 rtl:-mr-1 rtl:ml-3 ${sizeConfig.loading} ${loadingClass}`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Loading ...
        </>
      )}
    </>
  );

  const commonClasses = `btn inline-flex justify-center ${sizeConfig.button} ${
    isLoading ? 'pointer-events-none' : ''
  } ${disabled ? 'opacity-40 cursor-not-allowed' : ''} ${className}`;

  return (
    <>
      {!link && !div && (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={commonClasses}
        >
          <ButtonContent />
        </button>
      )}
      {!link && div && (
        <div
          onClick={onClick}
          className={commonClasses}
          role="button"
          tabIndex={0}
        >
          <ButtonContent />
        </div>
      )}
      {link && !div && (
        <Link
          href={link}
          className={commonClasses}
        >
          <ButtonContent />
        </Link>
      )}
    </>
  );
};

export default Button;
