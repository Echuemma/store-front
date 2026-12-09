"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowRight, Instagram, Facebook, Heart, MapPin, Mail } from "lucide-react";

const shopLinks = [
  { label: "Hair", href: "/shop/hair" },
  { label: "Nails", href: "/shop/nails" },
  { label: "Accessories", href: "/shop/accessories" },
  { label: "New Arrivals", href: "/shop/new" },
  { label: "Sale", href: "/sale" },
];

const serviceLinks = [
  { label: "Book an Appointment", href: "/booking" },
  { label: "Gallery", href: "/gallery" },
  { label: "My Account", href: "/account" },
  { label: "My Wishlist", href: "/wishlist" },
  { label: "PetalPoints", href: "/loyalty" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer style={{ backgroundColor: "#fce8ed", borderTop: "1px solid #efcbd3" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.35fr_.65fr_.75fr_1.2fr] lg:gap-12 lg:py-16">
          <div>
            <Link href="/" className="inline-block" aria-label="Horizon Storefront home">
              <span
                className="block"
                style={{
                  fontFamily: "'Italiana', Georgia, serif",
                  fontSize: "2.15rem",
                  lineHeight: 1,
                  color: "#c4788a",
                  letterSpacing: "0.04em",
                }}
              >
                Horizon
              </span>
              <span
                className="block text-center"
                style={{
                  marginTop: "2px",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "0.65rem",
                  color: "#a85f72",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                }}
              >
                Storefront
              </span>
            </Link>

            <p
              className="mt-5 max-w-xs"
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.88rem",
                lineHeight: 1.75,
                color: "#7d5260",
              }}
            >
              Soft beauty essentials for every version of you — thoughtfully selected for hair, nails, and the little finishing touches.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {[
                { label: "Instagram", href: "https://instagram.com/horizonstorefront", icon: Instagram },
                { label: "Facebook", href: "https://facebook.com/horizonstorefront", icon: Facebook },
              ].map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full transition-all hover:-translate-y-0.5"
                  style={{
                    color: "#8a4a5a",
                    border: "1px solid #e7bdc6",
                    backgroundColor: "rgba(255,248,250,.65)",
                  }}
                >
                  <Icon size={16} strokeWidth={1.8} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3
              className="mb-5"
              style={{
                fontFamily: "'Lora', Georgia, serif",
                fontSize: "0.78rem",
                color: "#5a2a35",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Shop
            </h3>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-[#c4788a]"
                    style={{ fontFamily: "'Nunito', sans-serif", color: "#7d5260" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="mb-5"
              style={{
                fontFamily: "'Lora', Georgia, serif",
                fontSize: "0.78rem",
                color: "#5a2a35",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Explore
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-[#c4788a]"
                    style={{ fontFamily: "'Nunito', sans-serif", color: "#7d5260" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              style={{
                fontFamily: "'Lora', Georgia, serif",
                fontSize: "0.78rem",
                color: "#5a2a35",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              The Petal Letter
            </h3>
            <p
              className="mt-4 mb-5"
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.84rem",
                lineHeight: 1.65,
                color: "#7d5260",
              }}
            >
              Join for beauty notes, first looks, and little treats.
            </p>

            {subscribed ? (
              <div
                className="flex min-h-12 items-center gap-2 rounded-full px-5"
                style={{ backgroundColor: "#fff8fa", color: "#8a4a5a", border: "1px solid #e7bdc6" }}
              >
                <Heart size={15} fill="#c4788a" color="#c4788a" />
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.82rem", fontWeight: 700 }}>
                  Welcome to the edit
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex h-12 rounded-full" style={{ backgroundColor: "#fff8fa", border: "1px solid #e7bdc6" }}>
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="min-w-0 flex-1 rounded-l-full bg-transparent px-5 outline-none"
                  style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.82rem", color: "#5a2a35" }}
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="m-1 flex w-10 items-center justify-center rounded-full transition-all hover:scale-95"
                  style={{ backgroundColor: "#c4788a", color: "#fff" }}
                >
                  <ArrowRight size={16} />
                </button>
              </form>
            )}

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center gap-2" style={{ color: "#7d5260" }}>
                <MapPin size={14} style={{ color: "#c4788a" }} />
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.78rem" }}>Lagos, Nigeria</span>
              </div>
              <a href="mailto:hello@horizonstorefront.com" className="flex items-center gap-2 transition-colors hover:text-[#c4788a]" style={{ color: "#7d5260" }}>
                <Mail size={14} style={{ color: "#c4788a" }} />
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.78rem" }}>hello@horizonstorefront.com</span>
              </a>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col gap-4 border-t py-5 text-center md:flex-row md:items-center md:justify-between md:text-left"
          style={{ borderColor: "#efcbd3" }}
        >
          <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.72rem", color: "#97707b" }}>
            © {new Date().getFullYear()} Horizon Storefront. Made with care.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:justify-end">
            <Link href="/account" className="text-xs transition-colors hover:text-[#c4788a]" style={{ color: "#97707b", fontFamily: "'Nunito', sans-serif" }}>
              Privacy
            </Link>
            <Link href="/account" className="text-xs transition-colors hover:text-[#c4788a]" style={{ color: "#97707b", fontFamily: "'Nunito', sans-serif" }}>
              Terms
            </Link>
            <div className="flex items-center gap-1.5" aria-label="Accepted payment methods">
              <span className="rounded border px-2 py-1 text-[9px] font-bold" style={{ borderColor: "#dfb7c0", color: "#815662", backgroundColor: "#fff8fa" }}>VISA</span>
              <span className="rounded border px-2 py-1 text-[9px] font-bold" style={{ borderColor: "#dfb7c0", color: "#815662", backgroundColor: "#fff8fa" }}>Mastercard</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
