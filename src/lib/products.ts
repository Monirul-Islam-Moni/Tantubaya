import { collections } from "@/lib/collections";

export type FeaturedProduct = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly href: string;
  readonly price?: string;
  readonly availability?: string;
};

export type FeaturedProductPreview = Omit<
  FeaturedProduct,
  "price" | "availability"
> & {
  readonly imagePosition?: string;
};

// Keep empty until verified product content and matching detail routes exist.
export const featuredProducts: readonly FeaturedProduct[] = [];

export const featuredProductPreviews: readonly FeaturedProductPreview[] =
  collections.map((collection) => ({
    id: collection.id,
    name: collection.name,
    description: collection.description,
    image: collection.image,
    imageAlt: `Editorial reference image, not product photography: ${collection.imageAlt}`,
    href: `/collections#${collection.id}`,
    imagePosition: collection.imagePosition,
  }));
