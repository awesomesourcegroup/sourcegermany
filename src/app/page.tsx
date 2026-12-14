import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import RecentOrders from "@/components/RecentOrders";
import { CtaBand, Eyebrow, ShippingCards } from "@/components/Blocks";
import QuickLink from "@/components/QuickLink";

const IconChat = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
);
const IconCar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M5 17h14M3 17v-5l2-5h14l2 5v5" />
    <circle cx="7.5" cy="17.5" r="1.5" />
    <circle cx="16.5" cy="17.5" r="1.5" />
  </svg>
);
const IconCard = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>
);
const IconEye = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const problems = [
  {
    icon: <IconChat />,
    problem: "The seller only speaks German",
    fix: "I message and call sellers in German, ask the questions you care about and negotiate the price for you.",
  },
  {
    icon: <IconCar />,
    problem: "“Nur Abholung”, pickup only",
    fix: "Lots of the best deals are collection only. I ask the seller to send the item to me within Germany, or collect it myself when it is close enough.",
  },
  {
    icon: <IconCard />,
    problem: "No shipping abroad, no foreign payment",
    fix: "I buy as a local German buyer with a German address and German payment, so every listing is open to you.",
  },
  {
    icon: <IconEye />,
    problem: "Is it really as described?",
    fix: "Everything comes to me first. I send you photos and a short video of what arrived, and only ship once you say so.",
  },
];

const popular = [
  "Cameras & lenses",
  "Car parts & wheels",
  "Hi-Fi & vinyl",
  "Power tools",
  "Watches",
  "Designer bags",
  "Lego & collectibles",
  "Bikes & parts",
  "Retro consoles",
  "Musical instruments",
  "Vintage furniture",
  "Outdoor gear",
];

const steps = [
  { n: "1", title: "Send me the listing", desc: "Paste a link from eBay.de, Kleinanzeigen or any German shop. Several links are fine too." },
  { n: "2", title: "I talk to the seller", desc: "I confirm it's available, ask your questions and send you a full quote before anything is bought." },
  { n: "3", title: "I buy & photograph", desc: "The item arrives with me in Germany. You get photos and a short video of what arrived." },
  { n: "4", title: "You choose the shipping", desc: "Fast DHL Express, or cheaper DHL Paket International where it is available. For the USA I use DHL Express." },
];

const pillars = [
  { title: "Automotive", img: "/images/pillar-auto.jpg", alt: "Porsche 911 sports car", href: "/shops#automotive" },
  { title: "Tools & hardware", img: "/images/pillar-tools.jpg", alt: "Track saw in a workshop", href: "/shops#tools-hardware" },
  { title: "Cameras & audio", img: "/images/pillar-cameras.jpg", alt: "Camera film boxes", href: "/shops#electronics-cameras-audio" },
  { title: "Fashion & beauty", img: "/images/pillar-fashion.jpg", alt: "German menswear suit", href: "/shops#fashion-lifestyle" },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="px-4 sm:px-6 pt-10 pb-20 md:pt-16 md:pb-28 overflow-x-clip">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          <div>
            <div className="hero-in">
              <Eyebrow tone="coral">Second-hand from Germany, shipped worldwide</Eyebrow>
            </div>
            <h1
              className="hero-in mt-6 text-[2.6rem] sm:text-6xl lg:text-[4.2rem] font-extrabold tracking-tight leading-[1.02]"
              style={{ animationDelay: "0.08s" }}
            >
              Found it on <span className="scribble">eBay.de</span> or <span className="scribble">Kleinanzeigen</span>?
              <span className="block text-brand mt-2">I&apos;ll get it to you.</span>
            </h1>
            <p
              className="hero-in mt-7 text-lg md:text-xl text-ink/65 leading-relaxed max-w-xl"
              style={{ animationDelay: "0.16s" }}
            >
              German sellers often don&apos;t ship abroad, only reply in German or want local pickup. I
              handle the seller, receive the item, send you photos and ship it to your door.
            </p>
            <div className="hero-in mt-9" style={{ animationDelay: "0.24s" }}>
              <QuickLink />
            </div>
            <p className="hero-in mt-4 text-sm text-ink/60" style={{ animationDelay: "0.32s" }}>
              Sending a link is free. New items from any German online shop work too.{" "}
              <Link href="/second-hand" className="font-semibold text-brand hover:text-coral">How it works →</Link>
            </p>
          </div>

          <div className="hero-in px-6 sm:px-10" style={{ animationDelay: "0.2s" }}>
            <RecentOrders />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="bg-ink text-white py-5 overflow-hidden" aria-label="What I buy">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display font-bold text-lg">
          {[...popular, ...popular].map((p, i) => (
            <span key={i} className="flex items-center gap-10">
              {p}
              <span className="w-2 h-2 rounded-full bg-coral" />
            </span>
          ))}
        </div>
      </section>

      {/* PROBLEMS WE SOLVE */}
      <section className="px-4 sm:px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="max-w-2xl">
            <Eyebrow>Why people ask me</Eyebrow>
            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.05]">
              The best deals in Germany are on second-hand marketplaces. Getting them abroad is the hard part.
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {problems.map((p, i) => (
              <ScrollReveal key={p.problem} delay={i * 80}>
                <div className="h-full rounded-3xl bg-white border border-ink/5 p-7 md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-coral-soft text-coral grid place-items-center">{p.icon}</span>
                    <p className="font-display font-bold text-lg line-through decoration-coral decoration-2 text-ink/60">
                      {p.problem}
                    </p>
                  </div>
                  <p className="mt-4 text-ink/75 leading-relaxed">{p.fix}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FACTS STRIP */}
      <section className="px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            ["Any country", "DHL delivers to"],
            ["Tracked", "every parcel, with DHL"],
            ["Photos first", "before anything ships"],
            ["In German", "I deal with every seller"],
          ].map(([big, small], i) => (
            <ScrollReveal key={big} delay={i * 60}>
              <div className="rounded-3xl bg-brand-soft p-6 h-full">
                <p className="font-display font-extrabold text-2xl md:text-3xl text-brand">{big}</p>
                <p className="mt-1 text-sm text-ink/60">{small}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* WHO BUYS FOR YOU */}
      <section className="px-4 sm:px-6 pt-24">
        <ScrollReveal className="max-w-6xl mx-auto">
          <div className="rounded-3xl bg-white border border-ink/5 p-7 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <div className="md:col-span-5">
              <Eyebrow tone="coral">Who buys for you</Eyebrow>
              <h2 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight leading-[1.05]">
                Hi, I&apos;m Alex. I handle every order myself.
              </h2>
            </div>
            <div className="md:col-span-7 text-lg text-ink/70 leading-relaxed">
              <p>
                SourceGermany is my own small side business. I write to the seller, buy the item, take the photos,
                pack the parcel and ship it. You deal with me directly the whole way.
              </p>
              <Link href="/about" className="mt-4 inline-block text-sm font-semibold text-brand hover:text-coral transition-colors">
                More about SourceGermany →
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-4 sm:px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>How it works</Eyebrow>
              <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">Four steps, no stress.</h2>
            </div>
            <Link href="/how-it-works" className="text-sm font-semibold text-brand hover:text-coral transition-colors">
              Read the full process →
            </Link>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s, i) => (
              <ScrollReveal key={s.n} delay={i * 90}>
                <div className="h-full rounded-3xl bg-white border border-ink/5 p-6">
                  <span className="w-10 h-10 rounded-full bg-ink text-white grid place-items-center font-display font-bold">
                    {s.n}
                  </span>
                  <h3 className="mt-5 text-xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink/65 leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SHIPPING */}
      <section className="px-3 sm:px-4">
        <div className="max-w-6xl mx-auto rounded-[2rem] bg-ink text-white px-6 sm:px-12 py-16 md:py-20">
          <ScrollReveal className="max-w-2xl mb-10">
            <Eyebrow tone="light">Shipping</Eyebrow>
            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">Fast or cheap. You pick.</h2>
            <p className="mt-4 text-white/65 text-lg leading-relaxed">
              Every order ships tracked with DHL. Where both options are available, choose the one that fits the item and your budget.
            </p>
          </ScrollReveal>
          <ShippingCards dark />
        </div>
      </section>

      {/* NEW ITEMS TOO */}
      <section className="px-4 sm:px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <Eyebrow>Buying new?</Eyebrow>
              <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">Any German shop works too.</h2>
              <p className="mt-4 text-ink/65 text-lg leading-relaxed">
                Specialist stores and Made-in-Germany brands that don&apos;t ship to you. Send the link, I do the rest.
              </p>
            </div>
            <Link href="/shops" className="text-sm font-semibold text-brand hover:text-coral transition-colors">
              Browse my shop list →
            </Link>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {pillars.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 70}>
                <Link href={p.href} className="group block relative h-56 md:h-72 rounded-3xl overflow-hidden bg-paper-deep">
                  <Image
                    src={p.img}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                  <p className="absolute left-4 right-4 bottom-4 text-white font-display font-bold text-lg flex items-center justify-between">
                    {p.title}
                    <span className="w-8 h-8 rounded-full bg-white/20 grid place-items-center text-sm group-hover:bg-coral transition-colors">→</span>
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>Got a link? <span className="text-sun">Send it over.</span></>}
        text="Paste the eBay.de or Kleinanzeigen listing and tell me where it's going. I'll reply with a full quote, usually within 12 hours."
        secondary={{ href: "/pricing", label: "See fees & shipping" }}
      />
    </div>
  );
}
