import React, { CSSProperties } from 'react';

interface AnimatedButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  style?: CSSProperties;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onTouchStart?: () => void;
}

export default function AnimatedButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  style,
  onMouseEnter,
  onMouseLeave,
  onTouchStart,
}: AnimatedButtonProps) {
  const baseStyles = 'font-semibold rounded-full transition-all duration-300 hover:shadow-2xl active:scale-95 cursor-pointer transform hover:scale-110';

  const sizeStyles = {
    sm: 'px-6 py-2 text-sm',
    md: 'px-8 py-3 text-base',
    lg: 'px-10 py-4 text-lg',
    xl: 'px-14 py-5 text-xl',
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-pastel-rose to-pastel-pink-light text-white shadow-lg hover:shadow-2xl',
    secondary: 'bg-gradient-to-r from-pastel-lavender-light to-pastel-peach-light text-pastel-rose shadow-md hover:shadow-lg',
  };

  return (
    <button
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onTouchStart={onTouchStart}
      style={style}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]}`}
    >
      {children}
    </button>
  );
}
