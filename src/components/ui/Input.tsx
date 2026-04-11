import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-semibold text-[#5A6275]">{label}</label>
      )}
      <input
        className={`w-full bg-[#F8F5F0] border border-[#C8BFB5] rounded-xl px-4 py-3 text-[#1A1A2E] placeholder-[#9AA1AF] focus:outline-none focus:border-[#0072ce] transition-colors ${error ? 'border-[#E05252]' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-[#E05252]">{error}</p>}
    </div>
  );
}

export function Select({ label, error, options, className = '', ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-semibold text-[#5A6275]">{label}</label>
      )}
      <select
        className={`w-full bg-[#F8F5F0] border border-[#C8BFB5] rounded-xl px-4 py-3 text-[#1A1A2E] focus:outline-none focus:border-[#0072ce] transition-colors ${error ? 'border-[#E05252]' : ''} ${className}`}
        {...props}
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error && <p className="text-xs text-[#E05252]">{error}</p>}
    </div>
  );
}
