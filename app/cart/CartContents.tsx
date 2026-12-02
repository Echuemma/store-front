"use client";

import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/store/useStore";

export default function CartContents() {
  const items = useStore((state) => state.cartItems);
  const remove = useStore((state) => state.removeFromCart);
  const total = useStore((state) => state.cartTotal);
  if (!items.length) return <section className="max-w-xl text-center"><p className="text-xs tracking-[.25em] text-[#b56f80]">YOUR BAG</p><h1 className="mt-4 text-6xl text-[#542b37] md:text-7xl" style={{ fontFamily: "var(--font-italiana), Georgia, serif" }}>Room for something lovely?</h1><p className="mt-5 text-lg text-[#876570]">Your bag is waiting for a little beauty moment. Find something that feels like you.</p><Link href="/shop/nails" className="mt-8 inline-flex rounded-full bg-[#a85f72] px-7 py-3 text-white transition hover:bg-[#87495b]">Continue shopping</Link></section>;
  return <section className="mx-auto w-full max-w-4xl"><p className="text-xs tracking-[.25em] text-[#b56f80]">YOUR BAG</p><h1 className="mt-3 text-6xl text-[#542b37]" style={{ fontFamily: "var(--font-italiana), Georgia, serif" }}>The lovely things</h1><div className="mt-8 divide-y divide-[#efd9de] border-y border-[#efd9de]">{items.map(({ id, product, quantity }) => <div key={id} className="flex gap-4 py-5"><div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f4e7e9]"><Image src={product.image} alt={product.name} fill sizes="80px" className="object-cover" /></div><div className="flex flex-1 items-center justify-between gap-4"><div><Link href={`/product/${product.slug}`} className="text-xl text-[#542b37] hover:underline">{product.name}</Link><p className="mt-1 text-sm text-[#98757d]">Qty {quantity}</p></div><div className="text-right"><p className="text-[#754654]">₦{(product.price * quantity).toLocaleString("en-NG")}</p><button onClick={() => remove(id)} className="mt-2 text-xs text-[#a55e70] underline">Remove</button></div></div></div>)}</div><div className="mt-6 flex items-center justify-between text-xl text-[#542b37]"><span>Subtotal</span><span>₦{total.toLocaleString("en-NG")}</span></div><p className="mt-2 text-sm text-[#98757d]">Delivery is calculated at checkout.</p><a href="mailto:hello@horizon.store?subject=Horizon%20order" className="mt-6 inline-flex rounded-full bg-[#a85f72] px-7 py-3 text-white transition hover:bg-[#87495b]">Enquire to order</a></section>;
}
