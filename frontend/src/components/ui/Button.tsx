import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'gold' | 'ghost' | 'outlineLight';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-navy text-ivory hover:bg-navy-800 shadow-subtle focus-visible:ring-navy',
  secondary:
    'border border-navy/25 bg-ivory-50 text-navy hover:border-navy hover:bg-ivory-200 focus-visible:ring-navy',
  gold: 'bg-gold text-navy-950 hover:bg-gold-light font-semibold shadow-subtle focus-visible:ring-gold',
  ghost: 'text-navy hover:bg-navy/5 focus-visible:ring-navy',
  outlineLight:
    'border border-ivory/50 text-ivory hover:bg-ivory/10 hover:border-ivory focus-visible:ring-ivory',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
