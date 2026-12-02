import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-[65vh] place-items-center bg-[#fff8fa] px-6"><section className="max-w-xl text-center"><p className="text-xs tracking-[.25em] text-[#b56f80]">A LITTLE DETOUR</p><h1 className="mt-4 text-7xl text-[#542b37] md:text-9xl" style={{ fontFamily: "var(--font-italiana), Georgia, serif" }}>Lost in the petals?</h1><p className="mt-5 text-lg text-[#876570]">We can’t find that page, but there are plenty of lovely things waiting for you.</p><Link href="/" className="mt-8 inline-flex rounded-full bg-[#a85f72] px-7 py-3 text-white transition hover:bg-[#87495b]">Back to Horizon</Link></section></main>;
}
