import { Skeleton } from './Skeleton'
import { cn } from '@/lib/utils'

export function CategoryCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('relative flex flex-col gap-3', className)}>
      <Skeleton className="w-full rounded-3xl" style={{ aspectRatio: '3/4' }} />
      <div className="absolute bottom-5 left-4 right-4 flex flex-col gap-2">
        <Skeleton className="h-5 w-2/3 rounded-lg" />
        <Skeleton className="h-3 w-1/2 rounded-lg" />
        <Skeleton className="h-8 w-28 rounded-full mt-1" />
      </div>
    </div>
  )
}