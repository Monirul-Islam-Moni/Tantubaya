import Link from "next/link";
import { cacheLife } from "next/cache";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site";

async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const shopLinks = [
  { label: "Collections", href: "/collections" },
  { label: "Planned Textile Houses", href: "/collections#new-arrivals" },
] as const;

const companyLinks = [
  { label: "Our Story", href: "/story" },
  { label: "Contact", href: "/contact" },
] as const;

const unavailablePages = [
  "Shipping & Returns",
  "Privacy Policy",
  "Terms of Service",
] as const;

const linkClassName =
  "inline-flex min-h-11 w-fit items-center text-body-sm text-inverse-foreground/75 transition-fast hover:text-inverse-foreground hover:underline";

export async function Footer() {
  const currentYear = await getCopyrightYear();

  return (
    <footer className="mt-auto bg-inverse text-inverse-foreground">
      <Container className="py-12 sm:py-14">
        <div className="grid min-w-0 grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4 lg:gap-10">
          <div className="min-w-0">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center font-display text-2xl uppercase tracking-[0.12em] text-inverse-foreground transition-fast hover:text-inverse-foreground/75"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 max-w-[var(--layout-narrow)] text-body-sm text-inverse-foreground/70">
              {siteConfig.description}
            </p>
          </div>

          <nav aria-labelledby="footer-shop-heading">
            <h2 id="footer-shop-heading" className="caption text-inverse-foreground/55">
              Shop
            </h2>
            <ul className="mt-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClassName}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company-heading">
            <h2 id="footer-company-heading" className="caption text-inverse-foreground/55">
              Company
            </h2>
            <ul className="mt-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClassName}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-customer-care-heading">
            <h2
              id="footer-customer-care-heading"
              className="caption text-inverse-foreground/55"
            >
              Customer Care
            </h2>
            <ul className="mt-3">
              {unavailablePages.map((label) => (
                <li
                  key={label}
                  className="flex min-h-11 flex-wrap items-center gap-x-1.5 py-2 text-body-sm text-inverse-foreground/70"
                >
                  <span>{label}</span>
                  <span className="text-caption text-inverse-foreground/50">
                    Not yet available
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-10 border-t border-inverse-foreground/20 pt-5 text-caption text-inverse-foreground/60 sm:mt-12 sm:flex sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
