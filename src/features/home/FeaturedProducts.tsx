import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import {
  featuredProducts,
  featuredProductPreviews,
  type FeaturedProduct as FeaturedProductData,
  type FeaturedProductPreview,
} from "@/lib/products";

function ProductCard({
  product,
  index,
}: {
  product: FeaturedProductData;
  index: number;
}) {
  return (
    <li
      className="product-card animate-rise min-w-0"
      style={{ animationDelay: `${(index + 1) * 60}ms` }}
    >
      <Link href={product.href} className="product-card-link group block">
        <span className="relative block aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="product-card-image object-cover"
          />
        </span>
        <span className="mt-3 block sm:mt-4">
          <span className="block text-body text-foreground">{product.name}</span>
          <span className="mt-1 block text-body-sm text-muted-foreground">
            {product.description}
          </span>
          {(product.price || product.availability) && (
            <span className="mt-3 flex flex-wrap items-center justify-between gap-2 text-body-sm text-foreground">
              {product.price && <span>{product.price}</span>}
              {product.availability && (
                <span className="text-muted-foreground">
                  {product.availability}
                </span>
              )}
            </span>
          )}
        </span>
      </Link>
    </li>
  );
}

function ProductPreviewCard({
  preview,
  index,
}: {
  preview: FeaturedProductPreview;
  index: number;
}) {
  return (
    <li
      className="product-card animate-rise min-w-0"
      style={{ animationDelay: `${(index + 1) * 60}ms` }}
    >
      <Link href={preview.href} className="product-card-link group block">
        <span className="relative block aspect-square overflow-hidden bg-muted">
          <Image
            src={preview.image}
            alt={preview.imageAlt}
            fill
            sizes="(max-width: 639px) calc((100vw - 4.5rem) / 2), (max-width: 1023px) calc((100vw - 6.5rem) / 2), (max-width: 1279px) calc((100vw - 11rem) / 3), 26vw"
            className="product-card-image object-cover"
            style={{ objectPosition: preview.imagePosition }}
          />
        </span>
        <span className="mt-3 block sm:mt-4">
          <span className="caption block text-muted-foreground">
            Provisional
          </span>
          <span className="product-card-action mt-1 block text-body text-foreground">
            {preview.name}
          </span>
          <span className="mt-1 block text-body-sm text-muted-foreground">
            {preview.description}
          </span>
          <span className="product-card-action mt-3 inline-flex min-h-[44px] items-center gap-2 text-button uppercase text-foreground">
            <span>Explore</span>
            <span aria-hidden="true" className="product-card-arrow">
              →
            </span>
          </span>
        </span>
      </Link>
    </li>
  );
}

export function FeaturedProducts() {
  const hasProducts = featuredProducts.length > 0;
  const hasPreviews = featuredProductPreviews.length > 0;

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="border-b border-border bg-background py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
          <div className="animate-rise">
            <p className="caption text-brand">From the loom</p>
            <h2
              id="featured-products-heading"
              className="mt-3 text-h1 text-foreground"
            >
              Featured pieces
            </h2>
          </div>
          <div className="grid gap-3 sm:justify-items-end">
            {!hasProducts && hasPreviews && (
              <p className="text-body-sm text-muted-foreground sm:text-right">
                Provisional collection previews—not live product listings.
                Images are editorial references, not product photography.
              </p>
            )}
            <Link
              href="/collections"
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-border-strong pb-1 text-button uppercase text-foreground transition-fast hover:border-brand hover:text-brand"
            >
              <span>View collections</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {hasProducts ? (
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:mt-10 lg:grid-cols-4 lg:gap-x-8">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </ul>
        ) : hasPreviews ? (
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:mt-10 lg:grid-cols-3 lg:gap-x-8">
            {featuredProductPreviews.map((preview, index) => (
              <ProductPreviewCard
                key={preview.id}
                preview={preview}
                index={index}
              />
            ))}
          </ul>
        ) : (
          <div className="mt-7 grid gap-4 border-t border-border pt-6 sm:grid-cols-2 sm:items-center">
            <p className="text-body-lg text-muted-foreground">
              Verified product listings will appear here when product details
              and matching pages are available.
            </p>
            <Link
              href="/collections"
              className="inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-border-strong pb-1 text-button uppercase text-foreground transition-fast hover:border-brand hover:text-brand"
            >
              <span>Explore collections</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
