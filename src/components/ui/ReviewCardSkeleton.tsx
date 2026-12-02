import { Skeleton } from './Skeleton'
import { cn } from '@/lib/utils'

export function ReviewCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-4 p-5 rounded-3xl', className)} style={{ border: '1px solid #f5dde3' }}>
      <div className="flex items-center gap-3">
        <Skeleton className="h-11 w-11 rounded-full shrink-0" />
        <div className="flex flex-col gap-1.5 flex-1">
          <Skeleton className="h-3.5 w-28 rounded-lg" />
          <Skeleton className="h-2.5 w-20 rounded-lg" />
        </div>
        <div className="flex gap-1 shrink-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-3.5 w-3.5 rounded-sm" />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full rounded-lg" />
        <Skeleton className="h-3 w-full rounded-lg" />
        <Skeleton className="h-3 w-4/5 rounded-lg" />
      </div>
      <Skeleton className="h-6 w-24 rounded-full" />
    </div>
  )
}