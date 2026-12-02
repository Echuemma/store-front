import { Skeleton } from './Skeleton'
import { cn } from '@/lib/utils'

export function ProductDetailSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col lg:flex-row gap-10 lg:gap-14 px-6 lg:px-10 py-12 max-w-7xl mx-auto', className)}>
      <div className="w-full lg:w-[52%] flex gap-3">
        <div className="hidden lg:flex flex-col gap-3 w-20">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="w-20 rounded-xl" style={{ aspectRatio: '1/1' }} />
          ))}
        </div>
        <Skeleton className="flex-1 rounded-3xl" style={{ aspectRatio: '4/5' }} />
      </div>

      <div className="w-full lg:w-[48%] flex flex-col gap-5 pt-2">
        <div className="flex gap-2 items-center">
          <Skeleton className="h-3 w-12 rounded-lg" />
          <Skeleton className="h-3 w-3 rounded-full" />
          <Skeleton className="h-3 w-16 rounded-lg" />
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-4 rounded-sm" />
          ))}
          <Skeleton className="h-4 w-16 rounded-lg ml-2" />
        </div>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-full rounded-xl" />
          <Skeleton className="h-9 w-3/4 rounded-xl" />
        </div>
        <div className="flex items-center gap-4">
          <Skeleton className="h-8 w-28 rounded-xl" />
          <Skeleton className="h-5 w-20 rounded-lg" />
        </div>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-full rounded-lg" />
          <Skeleton className="h-3 w-full rounded-lg" />
          <Skeleton className="h-3 w-2/3 rounded-lg" />
        </div>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-24 rounded-lg" />
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-20 rounded-xl" />
            ))}
          </div>
        </div>
        <div className="flex gap-3 mt-2">
          <Skeleton className="h-12 flex-1 rounded-full" />
          <Skeleton className="h-12 w-12 rounded-full" />
        </div>
        <div className="flex flex-col gap-3 mt-2 border-t pt-4" style={{ borderColor: '#f0c4ce' }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex justify-between items-center py-2">
              <Skeleton className="h-4 w-32 rounded-lg" />
              <Skeleton className="h-4 w-4 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}