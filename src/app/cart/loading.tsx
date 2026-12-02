import { CartItemSkeleton } from '@/components/ui/CartItemSkeleton'
export default function CartLoading() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {Array.from({ length: 4 }).map((_, i) => <CartItemSkeleton key={i} />)}
    </div>
  )
}