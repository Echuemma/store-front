// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }


// export default function HomePage() {
//   return (
//     <div
//       className="flex flex-col items-center justify-center min-h-[80vh] text-center px-6"
//       style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
//     >
//       <p style={{ fontSize: "0.75rem", color: "#c4788a", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>
//         Welcome to
//       </p>
//       <h1 style={{ fontFamily: "'Italiana', Georgia, serif", fontSize: "clamp(3rem, 8vw, 6rem)", color: "#c4788a", lineHeight: 1 }}>
//         Horizon
//       </h1>
//       <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(1rem, 2vw, 1.3rem)", color: "#a06070", marginTop: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>
//         Storefront
//       </p>
//       <p style={{ color: "#b08090", marginTop: 24, maxWidth: 420, fontSize: "1.05rem", lineHeight: 1.7 }}>
//         Your soft, feminine beauty destination for hair, nails & accessories.
//       </p>
//     </div>
//   );
// }


import HeroSection from "@/components/layout/HeroSection";
import CategoryShowcase from "@/components/layout/CategoryShowcase";
import BestsellersCarousel from "@/components/layout/BestsellersCarousel";
import NewArrivals from "@/components/layout/NewArrivals";
import SaleBanner from "@/components/layout/SaleBanner";
import Testimonials from "@/components/layout/Testimonials";
import TrustSection from "@/components/layout/TrustSection";
import InstagramStrip from "@/components/layout/InstagramStrip";
import ProductReviews from "@/components/product/ProductReviews";


export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrustSection />
      <CategoryShowcase />
      <BestsellersCarousel />
      <NewArrivals />
      <SaleBanner />
      <Testimonials />
      <InstagramStrip />
      <ProductReviews />

    </main>
  );
}