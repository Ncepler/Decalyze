import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', hover = false, onClick }: CardProps) {
  const base = 'bg-[#F1EDE6] rounded-2xl p-6';
  const hoverClass = hover ? 'cursor-pointer transition-shadow duration-200 hover:shadow-[0_6px_24px_rgba(0,114,206,0.18)]' : '';
  const shadow = 'shadow-[0_2px_12px_rgba(0,114,206,0.08)]';

  return (
    <div className={`${base} ${shadow} ${hoverClass} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}
