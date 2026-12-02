import { cn } from '@/lib/utils'
import { ProductCardSkeleton } from './ProductCardSkeleton'

export function ProductGridSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('grid grid-cols-2 md:grid-cols-3 gap-5 lg:gap-7', className)}>
      {Array.from({ length: 9 }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}