import { Skeleton } from './Skeleton'
import { cn } from '@/lib/utils'

export function ServiceCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-4 rounded-3xl overflow-hidden', className)} style={{ border: '1px solid #f5dde3' }}>
      <Skeleton className="w-full rounded-none" style={{ aspectRatio: '16/9' }} />
      <div className="flex flex-col gap-3 px-5 pb-5">
        <Skeleton className="h-5 w-3/4 rounded-lg" />
        <div className="flex gap-3">
          <Skeleton className="h-3 w-20 rounded-lg" />
          <Skeleton className="h-3 w-16 rounded-lg" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-3 w-full rounded-lg" />
          <Skeleton className="h-3 w-4/5 rounded-lg" />
        </div>
        <div className="flex items-center justify-between mt-1">
          <Skeleton className="h-5 w-24 rounded-lg" />
          <Skeleton className="h-10 w-28 rounded-full" />
        </div>
      </div>
    </div>
  )
}