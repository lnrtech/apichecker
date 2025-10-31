import React from 'react';
import * as SolidIcons from '@heroicons/react/solid';
import * as OutlineIcons from '@heroicons/react/outline';

// Type for all available icons
export type IconName = keyof typeof SolidIcons | keyof typeof OutlineIcons;

export type IconProps = {
  name: IconName;
  variant?: 'solid' | 'outline';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  color?: string;
  animated?: boolean;
};

const sizeClasses = {
  xs: 'h-4 w-4',
  sm: 'h-5 w-5',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
  xl: 'h-10 w-10',
};

const Icon: React.FC<IconProps> = ({
  name,
  variant = 'solid',
  size = 'md',
  className = '',
  color = '',
  animated = false,
}) => {
  // Get the icon component from the appropriate set
  const IconSet = variant === 'solid' ? SolidIcons : OutlineIcons;
  const IconComponent = IconSet[name as keyof typeof IconSet];
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in the ${variant} set`);
    return null;
  }

  // Combine classNames
  const classes = [
    sizeClasses[size],
    color,
    animated ? 'animate-pulse' : '',
    className,
  ].filter(Boolean).join(' ');

  return <IconComponent className={classes} aria-hidden="true" />;
};

export default Icon; 