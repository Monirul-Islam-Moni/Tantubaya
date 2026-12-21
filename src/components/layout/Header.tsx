"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { primaryNavigation } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [shopOpenPath, setShopOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const shopMenuContainerRef = useRef<HTMLDivElement>(null);
  const shopTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  const shopOpen = shopOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const closeShop = useCallback(() => {
    setShopOpenPath(null);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpenPath(null);
  }, []);

  // Track subtle scroll border transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close desktop Shop dropdown on outside click or Escape
  useEffect(() => {
    if (!shopOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        shopMenuContainerRef.current &&
        !shopMenuContainerRef.current.contains(event.target as Node)
      ) {
        closeShop();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeShop();
        shopTriggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [shopOpen, closeShop]);

  // Lock body scroll and support Escape key for mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const drawer = mobileDrawerRef.current;
    const focusCloseOnOpen = (event: TransitionEvent) => {
      if (
        event.target === drawer &&
        event.propertyName === "opacity" &&
        drawer?.getAttribute("aria-hidden") === "false"
      ) {
        mobileCloseRef.current?.focus();
      }
    };
    drawer?.addEventListener("transitionend", focusCloseOnOpen);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobile();
        mobileToggleRef.current?.focus();
        return;
      }

      if (event.key === "Tab") {
        const focusableElements =
          mobileDrawerRef.current?.querySelectorAll<HTMLElement>(
            'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])',
          );
        const firstElement = focusableElements?.[0];
        const lastElement = focusableElements?.[focusableElements.length - 1];
        const focusIsOutsideDrawer = !mobileDrawerRef.current?.contains(
          document.activeElement,
        );

        if (event.shiftKey && (document.activeElement === firstElement || focusIsOutsideDrawer)) {
          event.preventDefault();
          lastElement?.focus();
        } else if (
          !event.shiftKey &&
          (document.activeElement === lastElement || focusIsOutsideDrawer)
        ) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      drawer?.removeEventListener("transitionend", focusCloseOnOpen);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, closeMobile]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    const baseHref = href.split("#")[0];
    return pathname === baseHref || pathname.startsWith(`${baseHref}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b bg-background transition-fast ${
          isScrolled ? "border-border-strong" : "border-border"
        }`}
      >
        <Container className="flex h-16 items-center justify-between md:h-[72px]">
          <Link
            href="/"
            onClick={() => {
              closeShop();
              closeMobile();
            }}
            className="font-display text-xl font-medium tracking-[0.14em] text-foreground uppercase transition-fast hover:text-brand sm:text-2xl"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden md:flex md:items-center md:gap-9 lg:gap-11">
            {primaryNavigation.map((item) => {
              if (item.type === "menu") {
                const active = isRouteActive(item.href);

                return (
                  <div
                    key={item.label}
                    ref={shopMenuContainerRef}
                    className="relative"
                    onBlur={(event) => {
                      if (
                        shopOpen &&
                        !event.currentTarget.contains(event.relatedTarget as Node | null)
                      ) {
                        closeShop();
                      }
                    }}
                  >
                    <button
                      ref={shopTriggerRef}
                      type="button"
                      aria-expanded={shopOpen}
                      aria-haspopup="true"
                      aria-controls="desktop-shop-menu"
                      onClick={() =>
                        setShopOpenPath((prev) => (prev === pathname ? null : pathname))
                      }
                      className={`group inline-flex items-center gap-1.5 py-2 text-nav uppercase transition-fast ${
                        active || shopOpen
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span className="relative">
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 -bottom-1 h-px bg-foreground transition-fast ${
                            active || shopOpen
                              ? "scale-x-100"
                              : "scale-x-0 group-hover:scale-x-100"
                          } origin-left`}
                        />
                      </span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        className={`h-2.5 w-2.5 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] ${
                          shopOpen ? "rotate-180" : "rotate-0"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                      >
                        <path d="M2.25 4.25L6 8l3.75-3.75" />
                      </svg>
                    </button>

                    <div
                      id="desktop-shop-menu"
                      role="region"
                      aria-label={`${item.label} navigation`}
                      className={`absolute right-0 top-full mt-px w-72 border border-border bg-surface transition-fast ${
                        shopOpen
                          ? "visible translate-y-0 opacity-100"
                          : "pointer-events-none invisible -translate-y-1 opacity-0"
                      }`}
                    >
                      <ul className="divide-y divide-border">
                        {item.items.map((subItem) => (
                          <li key={subItem.href}>
                            <Link
                              href={subItem.href}
                              tabIndex={shopOpen ? 0 : -1}
                              onClick={closeShop}
                              className="group block px-5 py-4 transition-fast hover:bg-muted/60"
                            >
                              <span className="flex items-center justify-between text-nav uppercase text-foreground">
                                <span>{subItem.label}</span>
                                <span
                                  aria-hidden="true"
                                  className="text-muted-foreground transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover:translate-x-0.5 group-hover:text-brand"
                                >
                                  →
                                </span>
                              </span>
                              <span className="mt-1 block text-body-sm text-muted-foreground">
                                {subItem.description}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              }

              const active = isRouteActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-nav uppercase transition-fast ${
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-1 h-px origin-left bg-foreground transition-fast ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            ref={mobileToggleRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpenPath(pathname)}
            className="inline-flex h-11 w-11 items-center justify-center border border-transparent text-foreground transition-fast hover:border-border md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            >
              <path d="M3 8.5h18M3 15.5h18" />
            </svg>
          </button>
        </Container>
      </header>

      {/* Full-height square-edged Mobile Drawer */}
      <div
        ref={mobileDrawerRef}
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 flex flex-col bg-background transition-[opacity,transform,visibility] duration-[var(--duration-base)] ease-[var(--ease-standard)] md:hidden ${
          mobileOpen
            ? "visible translate-x-0 opacity-100"
            : "pointer-events-none invisible translate-x-4 opacity-0"
        }`}
      >
        <div className="border-b border-border">
          <Container className="flex h-16 items-center justify-between">
            <Link
              href="/"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={closeMobile}
              className="font-display text-xl font-medium tracking-[0.14em] text-foreground uppercase"
            >
              {siteConfig.name}
            </Link>

            <button
              ref={mobileCloseRef}
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              aria-label="Close navigation menu"
              onClick={() => {
                closeMobile();
                mobileToggleRef.current?.focus();
              }}
              className="inline-flex h-11 w-11 items-center justify-center border border-border text-foreground transition-fast hover:border-border-strong"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
              >
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </Container>
        </div>

        <nav
          aria-label="Mobile primary"
          className="flex-1 overflow-y-auto py-6"
        >
          <Container>
            <ul className="divide-y divide-border border-y border-border">
              {primaryNavigation.map((item) => {
                if (item.type === "menu") {
                  return (
                    <li key={item.label} className="py-5">
                      <span className="caption block text-muted-foreground">
                        {item.label}
                      </span>
                      <ul className="mt-3 space-y-1">
                        {item.items.map((subItem) => (
                          <li key={subItem.href}>
                            <Link
                              href={subItem.href}
                              tabIndex={mobileOpen ? 0 : -1}
                              onClick={closeMobile}
                              className="flex min-h-[44px] items-center justify-between py-2 font-display text-2xl text-foreground transition-fast hover:text-brand"
                            >
                              <span>{subItem.label}</span>
                              <span aria-hidden="true" className="text-base text-muted-foreground">
                                →
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      tabIndex={mobileOpen ? 0 : -1}
                      onClick={closeMobile}
                      aria-current={isRouteActive(item.href) ? "page" : undefined}
                      className="flex min-h-[56px] items-center justify-between py-3 font-display text-2xl text-foreground transition-fast hover:text-brand"
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true" className="text-base text-muted-foreground">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </nav>

        <div className="border-t border-border py-5">
          <Container>
            <p className="caption text-muted-foreground">
              Bengali Handloom House · Crafted in Bengal
            </p>
          </Container>
        </div>
      </div>
    </>
  );
}
