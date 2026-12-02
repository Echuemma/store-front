import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getAllProductSlugs,
  getComplementaryProducts,
  getProductBySlug,
  products,
} from "@/lib/dummy-data/products";

import { CompleteYourRoutine } from "@/components/product/CompleteYourRoutine";
import { ImageGallery } from "@/components/product/ImageGallery";
import { InfoPanel } from "@/components/product/InfoPanel";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import { YouMayAlsoLove } from "@/components/product/YouMayAlsoLove";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Not Found | Horizon Storefront" };

  return {
    title: `${product.name} | Horizon Storefront`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [
        {
          url: product.images[0],
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const categoryLabel =
    product.category === "hair"
      ? "Hair"
      : product.category === "nails"
        ? "Nails"
        : "Accessories";

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 6);

  const complementary = getComplementaryProducts(product);

  const flatProduct = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    originalPrice: product.originalPrice,
    category: product.category,
    image: product.images[0],
    rating: product.rating,
    reviewCount: product.reviewCount,
    isBestseller: product.isBestseller,
    isNew: product.isNew,
    isSale: product.isSale,
    tags: product.tags,
    variant: product.variant,
  };

  return (
    <div style={{ backgroundColor: "#fff8fa", minHeight: "100vh" }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-24">
            <ImageGallery product={product} />
          </div>
          <div className="lg:sticky lg:top-24">
            <InfoPanel product={product} />
          </div>
        </div>
      </div>

      {complementary.length > 0 && <CompleteYourRoutine products={complementary} />}

      {related.length > 0 && (
        <YouMayAlsoLove
          products={related}
          category={categoryLabel}
          categorySlug={product.category}
        />
      )}

      <RecentlyViewed currentProduct={flatProduct} />
    </div>
  );
}

