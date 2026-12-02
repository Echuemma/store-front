import { Skeleton } from './Skeleton'
import { cn } from '@/lib/utils'

export function HeroSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn('flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-0 px-6 lg:px-10', className)}
      style={{ minHeight: 'calc(100vh - 108px)', paddingTop: 48, paddingBottom: 64 }}
    >
      <div className="w-full lg:w-[55%] lg:pr-12 flex flex-col gap-5">
        <Skeleton className="h-3 w-40 rounded-lg" />
        <div className="flex flex-col gap-3">
          <Skeleton className="h-14 w-full rounded-xl" />
          <Skeleton className="h-14 w-4/5 rounded-xl" />
          <Skeleton className="h-14 w-3/5 rounded-xl" />
        </div>
        <div className="flex flex-col gap-2 mt-2">
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-3/4 rounded-lg" />
        </div>
        <div className="flex gap-3 mt-4">
          <Skeleton className="h-12 w-44 rounded-full" />
          <Skeleton className="h-12 w-36 rounded-full" />
        </div>
        <div className="flex gap-3 mt-2">
          <Skeleton className="h-7 w-28 rounded-full" />
          <Skeleton className="h-7 w-36 rounded-full" />
          <Skeleton className="h-7 w-32 rounded-full" />
        </div>
        <div className="flex gap-2 mt-8">
          <Skeleton className="h-2 w-7 rounded-full" />
          <Skeleton className="h-2 w-2 rounded-full" />
          <Skeleton className="h-2 w-2 rounded-full" />
        </div>
      </div>

      <div className="w-full lg:w-[45%] flex justify-center">
        <div className="relative w-full" style={{ maxWidth: 520 }}>
          <Skeleton className="w-full rounded-[2.5rem]" style={{ aspectRatio: '4/5' }} />
          <div className="absolute flex gap-2 p-3 rounded-2xl" style={{ bottom: '8%', left: '-4%', width: 190 }}>
            <Skeleton className="h-9 w-9 rounded-full shrink-0" />
            <div className="flex flex-col gap-1.5 flex-1">
              <Skeleton className="h-3 w-full rounded-lg" />
              <Skeleton className="h-2 w-3/4 rounded-lg" />
            </div>
          </div>
          <div className="absolute flex gap-2 p-3 rounded-2xl" style={{ top: '6%', right: '-4%', width: 172 }}>
            <Skeleton className="h-9 w-9 rounded-full shrink-0" />
            <div className="flex flex-col gap-1.5 flex-1">
              <Skeleton className="h-3 w-full rounded-lg" />
              <Skeleton className="h-2 w-3/4 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}