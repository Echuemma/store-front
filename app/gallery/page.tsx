import Image from "next/image";

const looks = [
  ["1522337360788-8b13dee7a37e", "Soft glam, made for golden hour"], ["1604654894610-df63bc536371", "Blossom season nails"],
  ["1605980776566-0486c3ac7617", "Your crown, your way"], ["1524250502761-1ac6f2e30d43", "A little everyday glow"],
  ["1515886657613-9f3515b0c78f", "Ready for your next chapter"], ["1610992015732-2449b76344bc", "The finishing touch"],
];

export default function GalleryPage() {
  return <main className="min-h-screen bg-[#fff8fa]"><section className="mx-auto max-w-7xl px-6 pb-10 pt-14 text-center md:pt-20"><p className="text-xs tracking-[.25em] text-[#b56f80]">HORIZON INSPIRATION</p><h1 className="mt-4 text-6xl text-[#542b37] md:text-8xl" style={{ fontFamily: "var(--font-italiana), Georgia, serif" }}>The beauty journal</h1><p className="mx-auto mt-5 max-w-xl text-lg text-[#876570]">A little inspiration for the looks, rituals and moments that feel like you.</p></section><section className="mx-auto max-w-7xl columns-2 gap-4 px-6 pb-20 md:columns-3 md:gap-6">{looks.map(([id, caption], i) => <figure key={id} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-[#f6e9ec] md:mb-6"><div className={`relative ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}><Image src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=85`} alt={caption} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" /></div><figcaption className="px-4 py-3 text-base text-[#754654]">{caption}</figcaption></figure>)}</section></main>;
}
