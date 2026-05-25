import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../utils/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: ReactNode
  variant?: ButtonVariant
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-nexo-700 text-white shadow-lg shadow-emerald-900/15 hover:bg-nexo-600',
  secondary:
    'border border-cacao-900/10 bg-white text-cacao-900 shadow-sm hover:bg-maiz-50',
  ghost: 'text-cacao-900 hover:bg-white/70',
  danger:
    'border border-red-200 bg-red-50 text-red-900 shadow-sm hover:bg-red-100',
}

export function Button({
  children,
  className,
  icon,
  variant = 'primary',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-55',
        variantClasses[variant],
        className,
      )}
      type={type}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </button>
  )
}
