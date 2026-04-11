import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'green' | 'yellow' | 'gray';
  className?: string;
}

export function Badge({ children, variant = 'blue', className = '' }: BadgeProps) {
  const variants = {
    blue: 'bg-[#C2E0FF] text-[#005099]',
    green: 'bg-[#C6F0D0] text-[#2d7a4f]',
    yellow: 'bg-[#FFF3A3] text-[#7a5c00]',
    gray: 'bg-[#F1EDE6] text-[#5A6275]',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
