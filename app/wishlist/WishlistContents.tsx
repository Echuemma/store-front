"use client";

import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/store/useStore";

export default function WishlistContents() {
  const items = useStore((state) => state.wishlistItems);
  const toggle = useStore((state) => state.toggleWishlist);
  if (!items.length) return <section className="max-w-xl text-center"><p className="text-xs tracking-[.25em] text-[#b56f80]">SAVED FOR LATER</p><h1 className="mt-4 text-6xl text-[#542b37] md:text-7xl" style={{ fontFamily: "var(--font-italiana), Georgia, serif" }}>Your little love list</h1><p className="mt-5 text-lg text-[#876570]">Keep the pieces you love close by. Browse the collections and tap the heart to save a favourite.</p><Link href="/shop/hair" className="mt-8 inline-flex rounded-full bg-[#a85f72] px-7 py-3 text-white transition hover:bg-[#87495b]">Explore the collections</Link></section>;
  return <section className="mx-auto w-full max-w-7xl"><p className="text-xs tracking-[.25em] text-[#b56f80]">SAVED FOR LATER</p><h1 className="mt-3 text-6xl text-[#542b37]" style={{ fontFamily: "var(--font-italiana), Georgia, serif" }}>Your little love list</h1><div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">{items.map((product) => <article key={product.id}><Link href={`/product/${product.slug}`}><div className="relative mb-3 aspect-[4/5] overflow-hidden rounded-2xl bg-[#f4e7e9]"><Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" /></div><h2 className="text-lg text-[#542b37]">{product.name}</h2></Link><p className="mt-1 text-sm text-[#956b77]">₦{product.price.toLocaleString("en-NG")}</p><button onClick={() => toggle(product)} className="mt-2 text-sm text-[#a55e70] underline">Remove from saved</button></article>)}</div></section>;
}
