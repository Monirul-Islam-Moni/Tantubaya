import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Verified contact options for TANTUBAYA will be published here when available.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 py-14 sm:py-20">
      <Container>
        <div className="max-w-[var(--layout-narrow)]">
          <p className="caption text-brand">Contact</p>
          <h1 className="mt-4 text-h1 text-foreground">
            Studio &amp; Client Inquiries.
          </h1>
          <p className="mt-5 text-body-lg text-muted-foreground">
            Verified studio contact details are not yet available. They will be
            published here once confirmed.
          </p>
        </div>

        <div className="mt-12 max-w-[var(--layout-narrow)] border-t border-border pt-6">
          <p className="caption text-muted-foreground">Contact information</p>
          <p className="mt-3 text-body text-foreground">
            Contact options will be added here when verified details are available.
          </p>
        </div>

        <div className="mt-10">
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
