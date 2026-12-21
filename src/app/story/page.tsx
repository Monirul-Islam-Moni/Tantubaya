import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "An overview of TANTUBAYA's approach to Bengali handloom and textile design.",
};

export default function StoryPage() {
  return (
    <main className="flex-1 py-14 sm:py-20">
      <Container>
        <div className="max-w-[var(--layout-narrow)]">
          <p className="caption text-brand">Our Story</p>
          <h1 className="mt-4 text-h1 text-foreground">
            An approach shaped by Bengali handloom.
          </h1>
          <p className="mt-5 text-body-lg text-muted-foreground">
            TANTUBAYA is being developed around Bengali handloom: the character
            of a weave, the feel of its thread, and the considered utility of
            cloth.
          </p>
        </div>

        <section
          aria-labelledby="craft-pillars-heading"
          className="mt-12 grid grid-cols-1 gap-8 border-t border-border pt-10 md:grid-cols-2 md:gap-12"
        >
          <h2 id="craft-pillars-heading" className="sr-only">
            Craft Pillars
          </h2>
          <div>
            <p className="caption text-muted-foreground">01 / Loom &amp; Thread</p>
            <p className="mt-3 text-body text-foreground">
              In handloom weaving, the warp runs lengthwise while a shuttle
              carries the weft across it. Their crossings form the cloth and
              influence its texture and drape.
            </p>
          </div>
          <div>
            <p className="caption text-muted-foreground">02 / Material &amp; Finish</p>
            <p className="mt-3 text-body text-foreground">
              Yarn, dye, and finishing choices shape a textile&apos;s colour and
              handle. Specific materials and processes will accompany verified
              collection details.
            </p>
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href="/collections"
            className="inline-flex min-h-[44px] items-center bg-brand px-6 py-3 text-button uppercase text-brand-foreground transition-fast hover:bg-brand-hover"
          >
            Explore Collections
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center border-b border-border-strong pb-0.5 text-button uppercase text-muted-foreground transition-fast hover:border-foreground hover:text-foreground"
          >
            Return Home
          </Link>
        </div>
      </Container>
    </main>
  );
}
