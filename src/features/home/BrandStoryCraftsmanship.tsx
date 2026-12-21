import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/features/home/ScrollReveal";

export function BrandStoryCraftsmanship() {
  return (
    <section
      aria-labelledby="brand-story-heading"
      className="border-b border-border bg-surface py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mb-8 grid gap-4 sm:mb-10 sm:grid-cols-2 sm:items-end lg:mb-12">
          <div>
            <p className="caption text-brand">Story &amp; Craft</p>
            <h2
              id="brand-story-heading"
              className="mt-3 text-h1 text-foreground"
            >
              Craft, carried in every thread.
            </h2>
          </div>
          <p className="text-body-sm text-muted-foreground sm:justify-self-end">
            TANTUBAYA&apos;s point of view begins with Bengali handloom: the
            character of a weave, the feel of its thread, and the quiet utility
            of well-made cloth.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          <ScrollReveal className="min-w-0">
            <article className="grid content-start gap-5">
              <figure>
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <Image
                    src="/images/hero-handloom.jpg"
                    alt="Project-generated editorial depiction of ivory Bengali handloom cotton with small geometric motifs."
                    fill
                    sizes="(max-width: 767px) calc(100vw - 3.5rem), (max-width: 1023px) calc((100vw - 7rem) / 2), (max-width: 1279px) calc((100vw - 10.25rem) / 2), 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="caption mt-3 text-muted-foreground">
                  Textile study · Editorial image
                </figcaption>
              </figure>

              <div>
                <p className="caption text-muted-foreground">
                  01 / Philosophy
                </p>
                <h3 className="mt-2 text-h2 text-foreground">
                  Let the material lead.
                </h3>
                <p className="mt-3 text-body text-muted-foreground">
                  We favour clear forms and thoughtful restraint, allowing the
                  texture and structure of handloom cloth to speak without
                  unnecessary ornament.
                </p>
                <Link
                  href="/story"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 border-b border-border-strong pb-1 text-button uppercase text-foreground transition-fast hover:border-brand hover:text-brand"
                >
                  <span>Our Story</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal className="min-w-0">
            <article className="grid content-start gap-5">
              <figure>
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <Image
                    src="/images/hero-loom-shuttle.jpg"
                    alt="Project-generated editorial depiction of a wooden shuttle crossing threads on a Bengali-style handloom."
                    fill
                    sizes="(max-width: 767px) calc(100vw - 3.5rem), (max-width: 1023px) calc((100vw - 7rem) / 2), (max-width: 1279px) calc((100vw - 10.25rem) / 2), 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="caption mt-3 text-muted-foreground">
                  Loom study · Editorial image
                </figcaption>
              </figure>

              <div>
                <p className="caption text-muted-foreground">
                  02 / The process
                </p>
                <h3 className="mt-2 text-h2 text-foreground">
                  The cloth, thread by thread.
                </h3>
                <p className="mt-3 text-body text-muted-foreground">
                  On a handloom, the warp is held lengthwise while a shuttle
                  carries the weft across it. Repeated crossings form the cloth;
                  the weave gives it texture and drape.
                </p>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
