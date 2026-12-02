import { Skeleton } from './Skeleton'
import { cn } from '@/lib/utils'

export function CartItemSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-4 py-5', className)} style={{ borderBottom: '1px solid #f5dde3' }}>
      <Skeleton className="h-24 w-24 rounded-2xl shrink-0" />
      <div className="flex-1 flex flex-col gap-2">
        <Skeleton className="h-4 w-3/4 rounded-lg" />
        <Skeleton className="h-3 w-1/2 rounded-lg" />
        <div className="flex items-center gap-2 mt-2">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-6 w-8 rounded-lg" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>
      <div className="flex flex-col items-end gap-2 shrink-0">
        <Skeleton className="h-4 w-20 rounded-lg" />
        <Skeleton className="h-6 w-6 rounded-full" />
      </div>
    </div>
  )
}