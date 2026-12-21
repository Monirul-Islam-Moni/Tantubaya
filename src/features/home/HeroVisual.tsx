"use client";

import Image from "next/image";
import { useState } from "react";

type EditorialPlate = {
  readonly id: "textile" | "loom";
  readonly index: string;
  readonly label: string;
  readonly caption: string;
  readonly src: string;
  readonly alt: string;
};

const EDITORIAL_PLATES: readonly EditorialPlate[] = [
  {
    id: "textile",
    index: "01",
    label: "Jamdani Muslin",
    caption: "Hand-loomed unbleached cotton with madder-dyed geometric motifs.",
    src: "/images/hero-handloom.jpg",
    alt: "Unbleached ivory Bengali Jamdani muslin handloom textile with terracotta madder and charcoal woven motifs draped over raw limestone",
  },
  {
    id: "loom",
    index: "02",
    label: "Pit-Loom Craft",
    caption: "Teakwood shuttle and handspun warp threads on a traditional loom.",
    src: "/images/hero-loom-shuttle.jpg",
    alt: "Aged teakwood handloom shuttle resting across taut ivory cotton warp threads with madder terracotta border on a traditional Bengali pit loom",
  },
] as const;

export function HeroVisual() {
  const [activeIndex, setActiveIndex] = useState<0 | 1>(0);
  const activePlate = EDITORIAL_PLATES[activeIndex];
  const secondaryIndex: 0 | 1 = activeIndex === 0 ? 1 : 0;
  const secondaryPlate = EDITORIAL_PLATES[secondaryIndex];

  return (
    <div className="animate-fade-in space-y-4">
      <div className="grid grid-cols-12 items-end gap-4 sm:gap-5">
        {/* Primary 1:1 Editorial Plate */}
        <figure className="col-span-12 min-w-0 lg:col-span-9">
          <div className="group relative aspect-square w-full overflow-hidden border border-border bg-muted">
            {EDITORIAL_PLATES.map((plate, index) => {
              const isActive = index === activeIndex;

              return (
                <Image
                  key={plate.id}
                  src={plate.src}
                  alt={plate.alt}
                  fill
                  preload={index === 0}
                  sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 767px) calc(100vw - 4rem), (max-width: 1023px) calc((100vw - 5.5rem) / 2), (max-width: 1279px) 38vw, 40vw"
                  className={`object-cover transition-[opacity,transform] duration-[var(--duration-slower)] ease-[var(--ease-entrance)] motion-reduce:transition-none ${
                    isActive
                      ? "opacity-100 scale-100 group-hover:scale-[1.015]"
                      : "pointer-events-none opacity-0 scale-[1.02]"
                  }`}
                />
              );
            })}
          </div>
        </figure>

        {/* Companion 1:1 Craft Detail Plate (interactive study switch) */}
        <div className="col-span-12 min-w-0 lg:col-span-3">
          <button
            type="button"
            onClick={() => setActiveIndex(secondaryIndex)}
            aria-label={`Switch main view to Plate ${secondaryPlate.index}: ${secondaryPlate.label}`}
            className="group flex w-full items-end gap-4 text-left lg:block"
          >
            <span className="relative block aspect-square w-24 shrink-0 overflow-hidden border border-border bg-muted transition-fast group-hover:border-border-strong lg:w-full">
              <Image
                src={secondaryPlate.src}
                alt=""
                fill
                sizes="(max-width: 1023px) 96px, (max-width: 1279px) 11vw, 12vw"
                className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-entrance)] group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </span>

            <span className="block min-w-0 flex-1 lg:mt-3">
              <span className="caption block text-muted-foreground">
                Plate {secondaryPlate.index}
              </span>
              <span className="mt-1 inline-flex items-center gap-1.5 border-b border-border pb-0.5 text-body-sm text-foreground transition-fast group-hover:border-brand group-hover:text-brand">
                <span>{secondaryPlate.label}</span>
                <span aria-hidden="true">↗</span>
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Active Plate Caption Bar */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-border pt-3">
        <p className="text-body-sm text-muted-foreground">
          <span className="mr-2 font-medium text-foreground">
            {activePlate.index} — {activePlate.label}.
          </span>
          {activePlate.caption}
        </p>

        <div
          role="group"
          aria-label="Select editorial plate"
          className="inline-flex items-center gap-3"
        >
          {EDITORIAL_PLATES.map((plate, index) => {
            const isActive = index === activeIndex;
            const targetIndex = index as 0 | 1;

            return (
              <button
                key={plate.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(targetIndex)}
                className={`caption min-h-[32px] border-b px-0.5 transition-fast ${
                  isActive
                    ? "border-brand text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {plate.index}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
