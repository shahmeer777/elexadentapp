import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '',
  style,
  ...props 
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantStyles = {
    primary: 'text-white hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]',
    secondary: 'bg-accent text-on-primary-fixed hover:bg-surface-container-low',
    tertiary: 'text-primary hover:bg-primary/10',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
  };

  const primaryBg = variant === 'primary'
    ? { background: 'linear-gradient(135deg, #d4277f, #FC73C3)', ...style }
    : style;
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm rounded-[0.75rem]',
    md: 'px-6 py-3 text-base rounded-[0.75rem]',
    lg: 'px-8 py-4 text-lg rounded-[0.75rem]'
  };
  
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      style={primaryBg}
      {...props}
    >
      {children}
    </button>
  );
}
