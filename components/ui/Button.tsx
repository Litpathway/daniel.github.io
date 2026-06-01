import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  as?: 'button' | 'a'
  href?: string
  children: React.ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 font-body font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 cursor-pointer select-none'

const variants: Record<string, string> = {
  primary:
    'bg-green text-on-green rounded-full hover:bg-green-deep active:scale-95',
  outline:
    'bg-transparent text-txt border border-line rounded-full hover:border-green hover:text-green active:scale-95',
  ghost:
    'bg-transparent text-txt-dim hover:text-txt rounded-full active:scale-95',
  danger:
    'bg-transparent text-red-400 border border-red-900/50 rounded-full hover:border-red-500 hover:text-red-300 active:scale-95',
}

const sizes: Record<string, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  as = 'button',
  href,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (as === 'a' && href) {
    return (
      <a href={href} className={cls} role="button">
        {children}
      </a>
    )
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
