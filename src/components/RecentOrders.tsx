"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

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
const TURN_OUT_MS = 380;

type Phase = "idle" | "out" | "in-start";

// Card turns away on its vertical axis like a record sleeve, the next order turns in from the other side.
const phaseStyle: Record<Phase, CSSProperties> = {
  idle: {
    transform: "rotateY(0deg) scale(1)",
    transition: "transform 520ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 520ms",
  },
  out: {
    transform: "rotateY(-90deg) scale(0.9)",
    transition: `transform ${TURN_OUT_MS}ms cubic-bezier(0.55, 0, 0.9, 0.4)`,
  },
  "in-start": { transform: "rotateY(90deg) scale(0.9)", transition: "none" },
};

export default function RecentOrders() {
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);

  const goTo = useCallback((next: number) => {
    if (busy.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(next);
      return;
    }
    busy.current = true;
    setPhase("out");
    window.setTimeout(() => {
      setShown(next);
      setPhase("in-start");
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setPhase("idle");
          busy.current = false;
        }),
      );
    }, TURN_OUT_MS);
  }, []);

  useEffect(() => {
    if (paused || phase !== "idle" || orders.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => goTo((shown + 1) % orders.length), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [shown, paused, phase, goTo]);

  return (
    <div
      className="float-card relative w-full max-w-md mx-auto [perspective:1200px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Cards stacked behind the front card, so it reads as a pile of orders. The first one shows the next order. */}
      {orders.length > 1 &&
        [2, 1].map((depth) => {
          const next = orders[(shown + depth) % orders.length];
          return (
            <div
              key={depth}
              aria-hidden
              className="absolute inset-0 rounded-3xl bg-white border border-ink/10 shadow-[0_16px_40px_rgba(23,25,28,0.12)] overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translate(${depth * 26}px, ${depth * -6}px) rotate(${depth * 5}deg) scale(${1 - depth * 0.04})`,
              }}
            >
              {depth === 1 && (
                <div className="relative aspect-[1024/351] bg-paper-deep">
                  <Image
                    src={next.banner.src}
                    alt=""
                    fill
                    sizes="448px"
                    className="object-cover opacity-70"
                    style={{ objectPosition: next.banner.position ?? "50% 50%" }}
                  />
                </div>
              )}
              <div className="absolute inset-0 bg-paper/40" />
            </div>
          );
        })}

      <div
        className="relative z-10 rounded-3xl bg-white shadow-[0_24px_60px_rgba(23,25,28,0.14)] overflow-hidden border border-ink/5 [transform-style:preserve-3d] [backface-visibility:hidden] will-change-transform"
        style={phaseStyle[phase]}
      >
        {/* All slides share one grid cell, so the card keeps the height of the tallest one */}
        <div className="grid" aria-live="polite">
          {orders.map((o, i) => {
            const on = i === shown;
            return (
              <div
                key={o.title}
                aria-hidden={!on}
                className={`[grid-area:1/1] ${on ? "visible" : "invisible pointer-events-none"}`}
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
              onClick={() => i !== shown && goTo(i)}
              aria-label={`Show recent order: ${o.title}`}
              aria-current={i === shown}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === shown ? "w-6 bg-coral" : "w-2 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Stickers */}
      <div className="absolute z-20 -right-4 -bottom-10 sm:-right-8 rotate-6 rounded-2xl bg-coral text-white px-4 py-3 shadow-lg">
        <p className="text-[11px] font-semibold uppercase tracking-wide opacity-80">Recent orders</p>
        <p className="font-display font-extrabold leading-tight">Shipped to the USA</p>
      </div>
      <div className="absolute z-20 -left-4 -top-4 sm:-left-8 -rotate-6 rounded-2xl bg-sun text-ink px-3 py-2 shadow-md">
        <p className="font-display font-bold text-sm">
          Recent orders
        </p>
      </div>
    </div>
  );
}
