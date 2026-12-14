import ScrollReveal from "@/components/ScrollReveal";
import { CtaBand, Eyebrow, PageHeader } from "@/components/Blocks";

export const metadata = {
  title: "About | SourceGermany",
  description: "Who is behind SourceGermany and why I help people abroad buy from German sellers and shops.",
};

const values = [
  { title: "Honest quotes", desc: "Every cost is shown before you pay. No vague surcharges added later." },
  { title: "Photos before shipping", desc: "You get photos and a short video of every second-hand item as it arrived. Nothing ships until you say so." },
  { title: "Personal service", desc: "You talk to the person who actually buys and packs your item, not a call centre." },
  { title: "Your budget first", desc: "I negotiate with sellers, combine parcels and suggest the cheaper shipping option when there is one." },
];

const story = [
  "Hi, I'm Alex. SourceGermany is my own small side business, and I handle every order personally, from writing to the seller to packing and shipping.",
  "The problem is always the same. The best prices are on eBay.de and Kleinanzeigen, but sellers want local pickup, reply only in German and won't ship abroad.",
  "So I became the German buyer for people abroad. I live in Germany, write to sellers in German, have a German address and know how to pack a parcel and get it out of the country safely.",
  "Most requests are for second-hand items: Hi-Fi, bikes, car parts, watches, collectibles. I also buy new from German shops, for anything you can't get where you live.",
];

const trustBadges = [
  { label: "One contact person", detail: "You deal with Alex directly, from the first email to the tracking number" },
  { label: "DHL shipping", detail: "Every parcel is sent tracked with DHL" },
  { label: "No dropshipping", detail: "Every item comes to me first, and you see photos before it ships" },
  { label: "Payment through PayPal", detail: "You get a PayPal payment request after you approve the quote" },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About"
        title={<>Your buyer <span className="text-brand">in Germany.</span></>}
        intro="One person in Germany who helps people abroad buy from German sellers, whether that's a used lens on Kleinanzeigen or something new from a specialist shop."
      />

      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
          <ScrollReveal className="md:col-span-4">
            <Eyebrow>Who is behind it</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight">Why I do this.</h2>
          </ScrollReveal>
          <div className="md:col-span-8 space-y-5 text-lg">
            {story.map((p, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <p className="text-ink/70 leading-relaxed">{p}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <Eyebrow>What you can rely on</Eyebrow>
          </ScrollReveal>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {trustBadges.map((b, i) => (
              <ScrollReveal key={b.label} delay={i * 60}>
                <div className="h-full flex items-start gap-4 rounded-3xl bg-white border border-ink/5 p-6">
                  <span className="w-9 h-9 rounded-full bg-brand-soft text-brand grid place-items-center flex-shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-semibold">{b.label}</p>
                    <p className="text-sm text-ink/60 mt-0.5">{b.detail}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-3 sm:px-4">
        <div className="max-w-6xl mx-auto rounded-[2rem] bg-ink text-white px-6 sm:px-12 py-16 md:py-20">
          <ScrollReveal className="mb-10">
            <Eyebrow tone="light">How I work</Eyebrow>
            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">My values.</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 70}>
                <div className="h-full rounded-3xl bg-white/5 border border-white/10 p-7">
                  <span className="font-display font-extrabold text-sun text-lg">0{i + 1}</span>
                  <h3 className="mt-2 text-xl font-bold">{v.title}</h3>
                  <p className="mt-2 text-white/65 leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Found something in Germany?" text="Send me the link or just a question. I reply personally." primary={{ href: "/contact", label: "Get in touch" }} />
    </div>
  );
}
