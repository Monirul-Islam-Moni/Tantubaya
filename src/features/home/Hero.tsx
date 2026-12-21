import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { HeroVisual } from "@/features/home/HeroVisual";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border bg-background py-10 sm:py-14 lg:py-20"
    >
      <Container>
        <div className="hero-layout">
          {/* Editorial Eyebrow & Display Headline */}
          <div className="hero-heading animate-rise">
            <p className="caption text-brand">Bengali Handloom House</p>
            <h1 id="hero-heading" className="mt-4 w-full text-display text-foreground">
              The quiet permanence of Bengali handloom.
            </h1>
          </div>

          {/* Square Editorial Image Pair */}
          <div className="hero-visual">
            <HeroVisual />
          </div>

          {/* Supporting Brand Introduction & Actions */}
          <div className="hero-copy animate-rise [animation-delay:80ms]">
            <p className="w-full text-body-lg text-muted-foreground">
              Authentic Jamdani muslin and handspun cotton shaped on traditional
              Bengali pit looms—enduring textiles crafted for contemporary
              international wardrobes.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7 md:flex-col md:items-start md:gap-3 lg:flex-row lg:items-center lg:gap-7">
              <Link
                href="/collections"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-brand px-7 py-3.5 text-button uppercase text-brand-foreground transition-fast hover:bg-brand-hover sm:w-auto"
              >
                <span>Explore the Collection</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  →
                </span>
              </Link>

              <Link
                href="/story"
                className="inline-flex min-h-[44px] w-fit items-center border-b border-border-strong pb-0.5 text-button uppercase text-foreground transition-fast hover:border-brand hover:text-brand"
              >
                Our Story
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-5">
              <div>
                <dt className="caption text-muted-foreground">Provenance</dt>
                <dd className="mt-1 text-body-sm text-foreground">
                  Bengal Pit-Loom Weavers
                </dd>
              </div>
              <div>
                <dt className="caption text-muted-foreground">Craft</dt>
                <dd className="mt-1 text-body-sm text-foreground">
                  Handspun Cotton &amp; Muslin
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
