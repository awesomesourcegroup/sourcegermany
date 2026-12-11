"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Order = {
  title: string;
  description: string;
  banner: { src: string; alt: string; position?: string };
  parcel: { src: string; alt: string; position?: string };
};

// Newest first. Shipping labels and customs papers in the parcel photos are blurred, so no customer details show.
const orders: Order[] = [
  {
    title: "Adidas Originals Trefoil puffer jacket",
    description:
      "A white quilted puffer with the embossed Trefoil pattern. We bought it from a private seller in Germany, checked it, packed it and sent it to a customer in the USA with DHL Express.",
    banner: {
      src: "/images/deal-adidas-jacket.jpg",
      alt: "White Adidas Originals puffer jacket with embossed Trefoil logos",
      position: "50% 50%",
    },
    parcel: {
      src: "/images/deal-adidas-parcel.jpg",
      alt: "The jacket packed in a DHL Express box with its customs papers",
      position: "50% 40%",
    },
  },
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
const FLY_MS = 800;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
// Every card turns on its left edge, like the pages of a book.
const HINGE = "left center";

// Position of a card in the pile: 0 is the front card, higher numbers sit further back.
function pileStyle(depth: number): CSSProperties {
  return {
    transform: `perspective(1800px) rotateY(0deg) translate(${depth * 14}px, ${depth * -5}px) rotate(${depth * 2.5}deg) scale(${1 - depth * 0.03})`,
    transformOrigin: HINGE,
    zIndex: 20 - depth,
    transition: `transform 600ms ${EASE}`,
  };
}

// The front card turns over to the left like a page. Its back is hidden, so it disappears halfway.
const turnStyle: CSSProperties = {
  transform: "perspective(1800px) rotateY(-180deg) translate(0px, 0px) rotate(0deg) scale(1)",
  transformOrigin: HINGE,
  zIndex: 30,
  transition: `transform ${FLY_MS}ms cubic-bezier(0.45, 0, 0.55, 1)`,
};

function OrderCard({ order, front, priority }: { order: Order; front: boolean; priority: boolean }) {
  return (
    <>
      <div className="relative aspect-[1024/351] bg-paper-deep overflow-hidden">
        <Image
          src={order.banner.src}
          alt={front ? order.banner.alt : ""}
          fill
          sizes="(max-width: 640px) 90vw, 448px"
          className={`object-cover transition-transform duration-[6000ms] ease-linear ${front ? "scale-105" : "scale-100"}`}
          style={{ objectPosition: order.banner.position ?? "50% 50%" }}
          priority={priority}
        />
      </div>
      <div className="p-5 flex gap-4">
        <div className="relative w-28 shrink-0 self-start aspect-[4/3] rounded-xl overflow-hidden bg-paper-deep">
          <Image
            src={order.parcel.src}
            alt={front ? order.parcel.alt : ""}
            fill
            sizes="112px"
            className="object-cover"
            style={{ objectPosition: order.parcel.position ?? "50% 50%" }}
          />
        </div>
        <div>
          <p className="text-xs text-ink/50">From our recent orders</p>
          <p className="mt-1 font-display font-bold text-lg leading-snug">{order.title}</p>
          <p className="mt-1 text-sm text-ink/65 leading-relaxed">{order.description}</p>
        </div>
      </div>
    </>
  );
}

export default function RecentOrders() {
  const n = orders.length;
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [settling, setSettling] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);

  const goTo = useCallback(
    (next: number) => {
      if (busy.current || next === shown) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setShown(next);
        return;
      }
      busy.current = true;
      setLeaving(shown);
      setShown(next);
      const turned = shown;
      window.setTimeout(() => {
        setSettling(turned);
        setLeaving(null);
        busy.current = false;
        window.setTimeout(() => setSettling(null), 60);
      }, FLY_MS);
    },
    [shown],
  );

  useEffect(() => {
    if (paused || leaving !== null || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => goTo((shown + 1) % n), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [shown, paused, leaving, n, goTo]);

  return (
    <div
      className="float-card relative w-full max-w-md mx-auto"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* All cards share one grid cell, so the pile keeps the height of the tallest card */}
      <div className="grid" aria-live="polite">
        {/* An empty card at the very back makes the pile look fuller */}
        <div
          aria-hidden
          className="[grid-area:1/1] rounded-3xl bg-white border border-ink/10 shadow-[0_16px_40px_rgba(23,25,28,0.10)]"
          style={pileStyle(n)}
        />
        {orders.map((o, i) => {
          const depth = (i - shown + n) % n;
          const front = depth === 0 && leaving !== i;
          return (
            <div
              key={o.title}
              aria-hidden={!front}
              role={front && n > 1 ? "button" : undefined}
              tabIndex={front && n > 1 ? 0 : -1}
              aria-label={front && n > 1 ? `${o.title}. Show the next recent order` : undefined}
              onClick={front && n > 1 ? () => goTo((shown + 1) % n) : undefined}
              onKeyDown={
                front && n > 1
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        goTo((shown + 1) % n);
                      }
                    }
                  : undefined
              }
              className={`relative [grid-area:1/1] rounded-3xl bg-white overflow-hidden border border-ink/5 shadow-[0_24px_60px_rgba(23,25,28,0.14)] motion-reduce:!transition-none ${
                front ? "cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-coral" : "pointer-events-none"
              }`}
              style={{
                backfaceVisibility: "hidden",
                ...(leaving === i
                  ? turnStyle
                  : settling === i
                    ? { ...pileStyle(depth), transition: "none" }
                    : pileStyle(depth)),
              }}
            >
              <OrderCard order={o} front={front} priority={i === 0} />
              {!front && <div className="absolute inset-0 bg-paper/35" />}
            </div>
          );
        })}
      </div>

      {/* Dots */}
      {n > 1 && (
        <div className="relative z-20 mt-4 flex justify-center gap-2">
          {orders.map((o, i) => (
            <button
              key={o.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show recent order: ${o.title}`}
              aria-current={i === shown}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === shown ? "w-6 bg-coral" : "w-2 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      )}

      {/* Stickers */}
      <div className="absolute z-40 -right-4 -bottom-6 sm:-right-8 rotate-6 rounded-2xl bg-coral text-white px-4 py-3 shadow-lg">
        <p className="text-[11px] font-semibold uppercase tracking-wide opacity-80">Recent orders</p>
        <p className="font-display font-extrabold leading-tight">Shipped to the USA</p>
      </div>
      <div className="absolute z-40 -left-4 -top-4 sm:-left-8 -rotate-6 rounded-2xl bg-sun text-ink px-3 py-2 shadow-md">
        <p className="font-display font-bold text-sm">Recent orders</p>
      </div>
    </div>
  );
}
