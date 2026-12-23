'use client'

import React from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'lime' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-forest text-white hover:bg-forest-2',
  secondary: 'border border-line-2 bg-surface text-fg hover:border-fg-subtle',
  ghost: 'text-fg-muted hover:bg-surface-2 hover:text-fg',
  lime: 'bg-lime text-forest hover:bg-lime-2',
  danger: 'border border-rose/30 bg-surface text-rose hover:bg-rose-soft',
}

const sizes: Record<Size, string> = {
  sm: 'h-8 gap-1.5 px-3 text-[13px]',
  md: 'h-10 gap-2 px-4 text-[14px]',
  lg: 'h-12 gap-2 px-6 text-[15px]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  className = '',
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  icon?: React.ReactNode
  iconRight?: React.ReactNode
}) {
  return (
    <button
      {...props}
      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {icon}
      {children}
      {iconRight}
    </button>
  )
}
