import Link from "next/link";

export default function AccountPage() {
  return <main className="grid min-h-[65vh] place-items-center bg-[#fff8fa] px-6"><section className="max-w-xl text-center"><p className="text-xs tracking-[.25em] text-[#b56f80]">WELCOME BACK</p><h1 className="mt-4 text-6xl text-[#542b37] md:text-7xl" style={{ fontFamily: "var(--font-italiana), Georgia, serif" }}>Your Horizon account</h1><p className="mt-5 text-lg text-[#876570]">Account sign-in is coming soon. In the meantime, you can explore the latest pieces or book a studio session.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/shop/hair" className="rounded-full bg-[#a85f72] px-7 py-3 text-white transition hover:bg-[#87495b]">Shop the edit</Link><Link href="/booking" className="rounded-full border border-[#d9a8b3] px-7 py-3 text-[#754654] transition hover:bg-[#f9e9ed]">Book a session</Link></div></section></main>;
}
