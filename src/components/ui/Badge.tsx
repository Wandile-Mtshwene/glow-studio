import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export default function Badge({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-rose-300/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-500',
        className,
      )}
    >
      {children}
    </span>
  )
}
