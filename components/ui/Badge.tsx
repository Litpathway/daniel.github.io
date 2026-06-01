interface BadgeProps {
  children: React.ReactNode
  variant?: 'green' | 'amber' | 'dim' | 'outline'
  className?: string
}

export default function Badge({
  children,
  variant = 'outline',
  className = '',
}: BadgeProps) {
  const variants = {
    green:   'bg-green/15 text-green border border-green/20',
    amber:   'bg-amber/15 text-amber border border-amber/20',
    dim:     'bg-card-2 text-txt-dim border border-line',
    outline: 'bg-transparent text-txt-dimmer border border-line',
  }

  return (
    <span
      className={`inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-full ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
