import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { collections } from "@/lib/collections";

export function FeaturedCollections() {
  return (
    <section
      aria-labelledby="featured-collections-heading"
      className="border-b border-border bg-surface py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mb-8 grid gap-4 sm:mb-10 sm:grid-cols-2 sm:items-end lg:mb-12">
          <div className="animate-rise">
            <p className="caption text-brand">The Collection</p>
            <h2
              id="featured-collections-heading"
              className="mt-3 text-h1 text-foreground"
            >
              Explore the collections
            </h2>
          </div>
          <p className="text-body-sm text-muted-foreground sm:justify-self-end">
            A first look at the textile families planned for the TANTUBAYA
            catalogue.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-9 md:grid-cols-3 lg:gap-x-8">
          {collections.map((collection, index) => (
            <li
              key={collection.id}
              className="animate-rise min-w-0"
              style={{ animationDelay: `${(index + 1) * 60}ms` }}
            >
              <Link
                href={`/collections#${collection.id}`}
                className="collection-card group block"
              >
                <span className="relative block aspect-square overflow-hidden bg-muted">
                  <Image
                    src={collection.image}
                    alt={collection.imageAlt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    className="collection-image object-cover"
                    style={{ objectPosition: collection.imagePosition }}
                  />
                </span>

                <span className="mt-3 block sm:mt-4">
                  <span className="block font-display text-xl leading-tight text-foreground sm:text-2xl">
                    {collection.name}
                  </span>
                  <span className="mt-2 block text-body-sm leading-snug text-muted-foreground">
                    {collection.description}
                  </span>
                  <span className="collection-action mt-3 inline-flex min-h-[44px] items-center gap-2 text-button uppercase text-foreground sm:mt-4">
                    <span>Explore collection</span>
                    <span aria-hidden="true" className="collection-arrow">
                      →
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
