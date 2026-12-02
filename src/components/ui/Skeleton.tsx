import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

export const Skeleton = ({ className, style }: { className?: string; style?: CSSProperties }) => (
  <div
    className={cn('animate-[shimmer_1.8s_ease-in-out_infinite] rounded-2xl', className)}
    style={{
      background: 'linear-gradient(90deg, #fce8ed 0%, #fff0f4 40%, #f9d5de 60%, #fce8ed 100%)',
      backgroundSize: '200% 100%',
      ...style,
    }}
  />
)
