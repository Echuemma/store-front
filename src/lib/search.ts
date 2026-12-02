import { products, Product } from "@/lib/dummy-data/products";

export interface SearchResults {
  products: Product[];
  categories: { label: string; slug: string; count: number }[];
}

export const popularSearches = [
  "HD Lace Wig",
  "Press-On Nails",
  "Body Wave",
  "Gel Kit",
  "Satin Pillowcase",
  "Gua Sha",
];

export function searchProducts(query: string): SearchResults {
  const q = query.toLowerCase().trim();

  if (!q) return { products: [], categories: [] };

  const matched = products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q)) ||
      p.category.includes(q) ||
      (p.variant?.toLowerCase().includes(q) ?? false)
  );

  const categoryMap: Record<string, number> = {};
  matched.forEach((p) => {
    categoryMap[p.category] = (categoryMap[p.category] ?? 0) + 1;
  });

  const categoryLabels: Record<string, string> = {
    hair: "Hair",
    nails: "Nails",
    accessories: "Accessories",
  };

  const categories = Object.entries(categoryMap).map(([slug, count]) => ({
    label: categoryLabels[slug] ?? slug,
    slug,
    count,
  }));

  return { products: matched.slice(0, 5), categories };
}