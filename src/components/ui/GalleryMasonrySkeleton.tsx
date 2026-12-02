import { Skeleton } from './Skeleton'
import { cn } from '@/lib/utils'

export function GalleryMasonrySkeleton({ className }: { className?: string }) {
  const colA = ['60%', '45%', '70%', '50%']
  const colB = ['75%', '50%', '40%', '65%']
  const colC = ['48%', '68%', '55%', '42%']
  const cols = [colA, colB, colC]

  return (
    <div className={cn('grid grid-cols-2 md:grid-cols-3 gap-3', className)}>
      {cols.map((heights, ci) => (
        <div key={ci} className="flex flex-col gap-3">
          {heights.map((h, i) => (
            <Skeleton key={i} className="w-full rounded-2xl" style={{ paddingBottom: h }} />
          ))}
        </div>
      ))}
    </div>
  )
}