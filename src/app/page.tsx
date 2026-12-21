import { Hero } from "@/features/home/Hero";
import { FeaturedCollections } from "@/features/home/FeaturedCollections";
import { BrandStoryCraftsmanship } from "@/features/home/BrandStoryCraftsmanship";
import { FeaturedProducts } from "@/features/home/FeaturedProducts";

export default function HomePage() {
  return (
    <main className="min-w-0 flex-1">
      <Hero />
      <FeaturedCollections />
      <BrandStoryCraftsmanship />
      <FeaturedProducts />
    </main>
  );
}
