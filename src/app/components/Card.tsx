import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-surface-container-lowest rounded-[1rem] p-6 transition-all duration-300 ${
        hover ? 'hover:shadow-lg hover:-translate-y-1' : ''
      } ${className}`}
      style={{ boxShadow: 'var(--shadow-sm)' }}
    >
      {children}
    </div>
  );
}
