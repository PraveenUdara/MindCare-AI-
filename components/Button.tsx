import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseClass = 'w-full py-4 px-6 rounded-2xl font-bold text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClass = variant === 'primary'
    ? 'bg-primary-brand text-white hover:opacity-90'
    : 'bg-surface border-2 border-primary-brand text-primary-brand hover:bg-primary-accent/10';

  return (
    <button
      className={`${baseClass} ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
