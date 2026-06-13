'use client'
import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase tracking-widest transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
        variant === 'primary' &&
          'bg-[#C8FF00] text-black hover:bg-[#d4ff1a] hover:-translate-y-0.5 shadow-[0_0_25px_rgba(200,255,0,0.25)] hover:shadow-[0_0_40px_rgba(200,255,0,0.4)]',
        variant === 'secondary' &&
          'bg-white/5 text-white border border-white/10 hover:border-[#C8FF00]/40 hover:bg-white/[0.07]',
        variant === 'outline' &&
          'bg-transparent border border-[#C8FF00]/30 text-[#C8FF00] hover:bg-[#C8FF00]/5 hover:border-[#C8FF00]',
        variant === 'ghost' && 'bg-transparent text-neutral-400 hover:text-white',
        size === 'sm' && 'h-9 px-5 text-[10px]',
        size === 'md' && 'h-12 px-7 text-xs',
        size === 'lg' && 'h-14 px-9 text-sm',
        className
      )}
      {...props}
    >
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </button>
  )
}
