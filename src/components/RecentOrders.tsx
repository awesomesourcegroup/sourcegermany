"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Order = {
  title: string;
  description: string;
  banner: { src: string; alt: string; position?: string };
  parcel: { src: string; alt: string; position?: string };
};

// Newest first. Shipping labels and customs papers in the parcel photos are blurred.
const orders: Order[] = [
  {
    title: "Regulus EZ-5 edge binding machine",
    description:
      "Made in West Germany some 60 years ago and still running like new. Solid, hand-cranked German engineering, sent to a customer in the USA with DHL Express.",
    banner: {
      src: "/images/deal-regulus-machine.jpg",
      alt: "Green Regulus EZ-5 hand-cranked edge binding machine, made in Germany",
      position: "50% 50%",
    },
    parcel: {
      src: "/images/deal-regulus-parcel.jpg",
      alt: "The machine packed in a DHL Express box at the DHL shop",
      position: "50% 45%",
    },
  },
  {
    title: "Three Berlin lithographs",
    description:
      "Brandenburger Tor, Gedächtniskirche and Reichstag. We bought them in Germany for a customer in the USA, packed them and sent them with DHL Express.",
    banner: {
      src: "/images/deal-berlin-prints.jpg",
      alt: "Three Berlin lithographs: Brandenburger Tor, Gedächtniskirche and Reichstag",
    },
    parcel: {
      src: "/images/deal-berlin-parcel.jpg",
      alt: "The order packed in a DHL Express box with its customs form",
    },
  },
];

const INTERVAL_MS = 6000;

export default function RecentOrders() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || orders.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % orders.length), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [active, paused]);

  return (
    <div
      className="float-card relative w-full max-w-md mx-auto"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="rounded-3xl bg-white shadow-[0_24px_60px_rgba(23,25,28,0.14)] overflow-hidden border border-ink/5">
        {/* All slides share one grid cell, so the card keeps the height of the tallest one */}
        <div className="grid" aria-live="polite">
          {orders.map((o, i) => {
            const on = i === active;
            return (
              <div
                key={o.title}
                aria-hidden={!on}
                className={`[grid-area:1/1] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  on ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-6 scale-[0.98] pointer-events-none"
                }`}
              >
                <div className="relative aspect-[1024/351] bg-paper-deep overflow-hidden">
                  <Image
                    src={o.banner.src}
                    alt={o.banner.alt}
                    fill
                    sizes="(max-width: 640px) 90vw, 448px"
                    className={`object-cover transition-transform duration-[6000ms] ease-linear ${on ? "scale-105" : "scale-100"}`}
                    style={{ objectPosition: o.banner.position ?? "50% 50%" }}
                    priority={i === 0}
                  />
                </div>
                <div className="p-5 flex gap-4">
                  <div className="relative w-28 shrink-0 self-start aspect-[4/3] rounded-xl overflow-hidden bg-paper-deep">
                    <Image
                      src={o.parcel.src}
                      alt={o.parcel.alt}
                      fill
                      sizes="112px"
                      className="object-cover"
                      style={{ objectPosition: o.parcel.position ?? "50% 50%" }}
                    />
                  </div>
                  <div>
                    <p className="text-xs text-ink/50">From our recent orders</p>
                    <p className="mt-1 font-display font-bold text-lg leading-snug">{o.title}</p>
                    <p className="mt-1 text-sm text-ink/65 leading-relaxed">{o.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 pb-4">
          {orders.map((o, i) => (
            <button
              key={o.title}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show recent order: ${o.title}`}
              aria-current={i === active}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === active ? "w-6 bg-coral" : "w-2 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Stickers */}
      <div className="absolute -right-4 -bottom-10 sm:-right-8 rotate-6 rounded-2xl bg-coral text-white px-4 py-3 shadow-lg">
        <p className="text-[11px] font-semibold uppercase tracking-wide opacity-80">Recent orders</p>
        <p className="font-display font-extrabold leading-tight">Shipped to the USA</p>
      </div>
      <div className="absolute -left-4 -top-4 sm:-left-8 -rotate-6 rounded-2xl bg-sun text-ink px-3 py-2 shadow-md">
        <p className="font-display font-bold text-sm">
          Recent order {active + 1}/{orders.length}
        </p>
      </div>
    </div>
  );
}
