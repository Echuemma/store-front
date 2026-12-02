import { Suspense } from "react";
import SearchPageClient from "./SearchPageClient";

export const metadata = {
  title: "Search — Horizon Storefront",
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen flex items-center justify-center"
          style={{ backgroundColor: "#fff8fa" }}
        >
          <div
            className="h-8 w-48 rounded-xl"
            style={{
              background:
                "linear-gradient(90deg, #fce8ed 0%, #fff0f4 40%, #f9d5de 60%, #fce8ed 100%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.8s ease-in-out infinite",
            }}
          />
        </div>
      }
    >
      <SearchPageClient />
    </Suspense>
  );
}