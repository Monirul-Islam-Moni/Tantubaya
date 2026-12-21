import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { collections } from "@/lib/collections";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore TANTUBAYA's planned Bengali handloom collection families: Jamdani & Muslin, Handspun Yardage, and Home Textiles.",
};

export default function CollectionsPage() {
  return (
    <main className="flex-1 py-14 sm:py-20">
      <Container>
        <div className="max-w-[var(--layout-narrow)]">
          <p className="caption text-brand">Collections</p>
          <h1 className="mt-4 text-h1 text-foreground">
            Handwoven editions from the Bengal loom.
          </h1>
          <p className="mt-5 text-body-lg text-muted-foreground">
            Our collection families are still in development. Full listings and
            product details will appear here once their information is confirmed.
          </p>
        </div>

        <section
          id="new-arrivals"
          aria-labelledby="collections-editions-heading"
          className="mt-12 border-t border-border pt-10"
        >
          <h2 id="collections-editions-heading" className="text-h3 text-foreground">
            Planned Textile Houses
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
            {collections.map((collection, index) => (
              <article
                key={collection.id}
                id={collection.id}
                className="scroll-mt-24 bg-surface p-6"
              >
                <p className="caption text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-2xl text-foreground">
                  {collection.name}
                </h3>
                <p className="mt-2 text-body-sm text-muted-foreground">
                  {collection.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/story"
              className="inline-flex min-h-[44px] items-center border border-border-strong px-6 py-3 text-button uppercase text-foreground transition-fast hover:border-brand hover:text-brand"
            >
              Read Our Story
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center border-b border-border-strong pb-0.5 text-button uppercase text-muted-foreground transition-fast hover:border-foreground hover:text-foreground"
            >
              Return Home
            </Link>
          </div>
        </section>
      </Container>
    </main>
  );
}
