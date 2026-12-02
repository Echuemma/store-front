import { Skeleton } from './Skeleton'
import { cn } from '@/lib/utils'

export function BookingFormSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto px-6 py-12', className)}>
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-32 rounded-lg" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-5 rounded-md" />
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 35 }).map((_, i) => (
            <Skeleton key={i} className="h-9 rounded-xl" />
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-24 rounded-lg" />
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-10 rounded-xl" />
            ))}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-72 flex flex-col gap-4 p-6 rounded-3xl self-start" style={{ border: '1px solid #f0c4ce' }}>
        <Skeleton className="h-5 w-36 rounded-lg" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-full rounded-lg" />
          <Skeleton className="h-3 w-4/5 rounded-lg" />
        </div>
        <div className="h-px" style={{ backgroundColor: '#f0c4ce' }} />
        <div className="flex flex-col gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex justify-between">
              <Skeleton className="h-3 w-24 rounded-lg" />
              <Skeleton className="h-3 w-16 rounded-lg" />
            </div>
          ))}
        </div>
        <Skeleton className="h-12 w-full rounded-full mt-2" />
      </div>
    </div>
  )
}