import React from 'react';
import Icon, { IconName } from './Icon';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'success';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonIconProps = {
  icon: IconName;
  iconPosition?: 'left' | 'right';
  variant?: ButtonVariant;
  size?: ButtonSize;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  iconVariant?: 'solid' | 'outline';
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary hover:bg-blue-600 text-white',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  outline: 'bg-transparent hover:bg-gray-100 text-gray-700 border border-gray-300',
  danger: 'bg-danger hover:bg-red-600 text-white',
  success: 'bg-secondary hover:bg-green-600 text-white',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'text-xs px-2 py-1 rounded',
  md: 'text-sm px-3 py-2 rounded-md',
  lg: 'text-base px-4 py-2 rounded-lg',
};

const iconSizeMap: Record<ButtonSize, 'xs' | 'sm' | 'md'> = {
  sm: 'xs',
  md: 'sm',
  lg: 'md',
};

const ButtonIcon: React.FC<ButtonIconProps> = ({
  icon,
  iconPosition = 'left',
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  iconVariant = 'solid',
}) => {
  const buttonClasses = [
    variantClasses[variant],
    sizeClasses[size],
    'font-medium transition-colors duration-200 inline-flex items-center justify-center',
    disabled ? 'opacity-50 cursor-not-allowed' : '',
    className,
  ].filter(Boolean).join(' ');

  const iconSize = iconSizeMap[size];

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      {iconPosition === 'left' && (
        <Icon 
          name={icon} 
          size={iconSize} 
          variant={iconVariant} 
          className={children ? 'mr-1' : ''} 
        />
      )}
      
      {children}
      
      {iconPosition === 'right' && (
        <Icon 
          name={icon} 
          size={iconSize} 
          variant={iconVariant} 
          className={children ? 'ml-1' : ''} 
        />
      )}
    </button>
  );
};

export default ButtonIcon; 