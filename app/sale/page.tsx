import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/dummy-data/products";

export default function SalePage() {
  const deals = products.filter((product) => product.isSale || product.originalPrice);
  return <main className="min-h-screen bg-[#fff8fa]">
    <section className="bg-[#f8e5e9] px-6 py-16 text-center md:py-24"><p className="text-xs tracking-[.25em] text-[#a55e70]">A LITTLE TREAT, JUST BECAUSE</p><h1 className="mt-4 text-6xl text-[#542b37] md:text-8xl" style={{ fontFamily: "var(--font-italiana), Georgia, serif" }}>The lovely finds sale</h1><p className="mx-auto mt-5 max-w-lg text-lg text-[#815e67]">Your favourites, with a little something off. Find your next beauty ritual here.</p></section>
    <section className="mx-auto max-w-7xl px-6 py-14"><p className="mb-6 text-sm text-[#96717a]">{deals.length} special finds</p><div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">{deals.map((product) => <Link key={product.id} href={`/product/${product.slug}`} className="group"><div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-2xl bg-[#f4e7e9]"><Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105"/><span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs text-[#a34e63]">Special price</span></div><h2 className="text-lg text-[#542b37]">{product.name}</h2><p className="text-sm text-[#956b77]">₦{product.price.toLocaleString("en-NG")}{product.originalPrice && <span className="ml-2 text-[#b69da3] line-through">₦{product.originalPrice.toLocaleString("en-NG")}</span>}</p></Link>)}</div></section>
  </main>;
}
