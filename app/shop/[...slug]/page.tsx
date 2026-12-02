import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "@/lib/dummy-data/products";

const categories: Record<string, { title: string; intro: string; description: string }> = {
  hair: { title: "Hair, made yours", intro: "THE HAIR EDIT", description: "Discover considered essentials for every version of your crown, from soft everyday styles to statement looks." },
  nails: { title: "A little colour, a lot of you", intro: "THE NAIL EDIT", description: "Press-ons, care and finishing touches for salon-worthy nails at home or on the go." },
  accessories: { title: "The finishing touches", intro: "THE BEAUTY EDIT", description: "Thoughtful beauty accessories and everyday rituals, selected to make getting ready feel special." },
};

const subcategoryNames: Record<string, string> = {
  wigs: "Wigs", "weaves-bundles": "Weaves & Bundles", extensions: "Extensions", closures: "Closures", "hair-care": "Hair Care", accessories: "Accessories",
  "press-on": "Press-On Nails", "gel-kits": "Gel Kits", "nail-art": "Nail Art", tools: "Tools", "nail-care": "Nail Care",
  "skin-face": "Skin & Face", "silk-satin": "Silk & Satin", "makeup-tools": "Makeup Tools", vanity: "Vanity", fragrance: "Fragrance",
};

const formatPrice = (price: number) => `₦${price.toLocaleString("en-NG")}`;

export default async function ShopPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const category = categories[slug[0]];
  if (!category) notFound();
  const isSubcategory = slug.length > 1;
  const title = isSubcategory ? subcategoryNames[slug[1]] : category.title;
  if (!title) notFound();
  const items = products.filter((item) => item.category === slug[0] && (!isSubcategory || item.tags.some((tag) => tag.toLowerCase().includes(slug[1].replaceAll("-", " ")))));
  const shown = items.length ? items : products.filter((item) => item.category === slug[0]);

  return <main className="min-h-screen bg-[#fff8fa]">
    <section className="mx-auto max-w-7xl px-6 pb-12 pt-10 md:pb-16 md:pt-16">
      <p className="mb-4 text-xs font-semibold tracking-[.24em] text-[#b56f80]">{category.intro}</p>
      <h1 className="max-w-3xl text-5xl leading-[1.05] text-[#542b37] md:text-7xl" style={{ fontFamily: "var(--font-italiana), Georgia, serif" }}>{title}</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#876570]">{category.description}</p>
      <div className="mt-8 flex flex-wrap gap-2">{Object.entries(subcategoryNames).filter(([key]) => slug[0] === "hair" ? ["wigs","weaves-bundles","extensions","closures","hair-care"].includes(key) : slug[0] === "nails" ? ["press-on","gel-kits","nail-art","tools","nail-care"].includes(key) : ["skin-face","silk-satin","makeup-tools","vanity","fragrance"].includes(key)).map(([key, label]) => <Link key={key} href={`/shop/${slug[0]}/${key}`} className="rounded-full border border-[#edcbd2] px-4 py-2 text-sm text-[#754654] transition hover:bg-[#f9e9ed]">{label}</Link>)}</div>
    </section>
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="mb-6 flex items-end justify-between border-b border-[#efd9de] pb-4"><p className="text-sm text-[#96717a]">{shown.length} pieces to love</p><Link href="/" className="text-sm text-[#a85f72] hover:underline">Back to the edit</Link></div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">{shown.map((product) => <Link key={product.id} href={`/product/${product.slug}`} className="group"><div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-2xl bg-[#f4e7e9]"><Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />{product.isNew && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-wider text-[#9d596b]">Just in</span>}</div><h2 className="text-lg text-[#542b37]">{product.name}</h2><p className="mt-1 text-sm text-[#956b77]">{formatPrice(product.price)}</p></Link>)}</div>
    </section>
  </main>;
}
