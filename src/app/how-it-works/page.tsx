import ScrollReveal from "@/components/ScrollReveal";
import { CtaBand, Eyebrow, PageHeader, ShippingCards } from "@/components/Blocks";

export const metadata = {
  title: "How it works | SourceGermany",
  description: "From a link on eBay.de, Kleinanzeigen or any German shop to a parcel at your door, step by step.",
};

const steps = [
  {
    n: "1",
    title: "Send me the link",
    detail: [
      "Paste a listing from eBay.de, Kleinanzeigen or any German online shop into the contact form. Several links at once is fine.",
      "Tell me where it should go and anything you want me to ask or check, like size, condition or included accessories.",
      "Can't find it? Describe what you want and I'll search German marketplaces for you.",
    ],
  },
  {
    n: "2",
    title: "I contact the seller and quote",
    detail: [
      "I message the seller in German, confirm the item is still there and ask your questions.",
      "If the price is negotiable, I try to get it down.",
      "You get one clear quote: item price, my fee, any pickup costs, and the price for each shipping option available in your country.",
    ],
  },
  {
    n: "3",
    title: "I buy and photograph",
    detail: [
      "Once you approve and pay, I buy the item as a German buyer.",
      "For pickup-only listings I ask the seller to send the item to me within Germany, or collect it myself when it is close enough.",
      "I send you photos and a short video of the item as it arrived. Nothing ships until you say so.",
    ],
  },
  {
    n: "4",
    title: "I pack and ship to you",
    detail: [
      "I repack it properly with padding and a sturdy box, and handle the export paperwork.",
      "It ships with DHL Express or DHL Paket International, with a tracking number. Purchases to the USA and Puerto Rico ship with DHL Express.",
      "Buying several things? I hold them and send everything in one parcel to save on shipping.",
    ],
  },
];

const faqs = [
  {
    q: "Which countries do you ship to?",
    a: "Anywhere DHL delivers. If you're unsure about your country, just ask in the contact form.",
  },
  {
    q: "What if the item is sold before I buy it?",
    a: "I tell you straight away. I can look for a similar listing, or you simply don't pay anything.",
  },
  {
    q: "Can I return an item?",
    a: "For new items from German shops, yes. I handle the return with the shop for a small handling fee. Private second-hand sales usually have no returns, so ask your questions before buying. You see my photos of the item before it ships.",
  },
  {
    q: "How do I pay?",
    a: "Through PayPal. After you approve the quote you get a PayPal payment request. All prices are in euros, and the PayPal transaction fee is listed in your quote.",
  },
  {
    q: "Do I have to pay import duties or taxes?",
    a: "Possibly. Import duty and tax are set and collected by your country, not by me, so they are not included in my quote. If any are due, you pay them when the parcel arrives. The courier or post usually contacts you by email or SMS with a payment link before delivery. Only pay through the official links from DHL or your postal service.",
  },
];

export default function HowItWorks() {
  return (
    <div>
      <PageHeader
        eyebrow="How it works"
        title={<>From a link to <span className="text-brand">your door.</span></>}
        intro="Whether it's a used lens on Kleinanzeigen or a new tool from a German shop, the process is the same. You always know what's happening and what it costs."
      />

      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-5xl mx-auto space-y-4">
          {steps.map((s, i) => (
            <ScrollReveal key={s.n} delay={i * 60}>
              <div className="rounded-3xl bg-white border border-ink/5 p-7 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
                <div className="md:col-span-4 flex md:flex-col items-center md:items-start gap-4">
                  <span className="w-12 h-12 rounded-full bg-coral text-white grid place-items-center font-display font-extrabold text-xl flex-shrink-0">
                    {s.n}
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight">{s.title}</h2>
                </div>
                <ul className="md:col-span-8 space-y-3">
                  {s.detail.map((d) => (
                    <li key={d} className="flex gap-3 text-ink/70 leading-relaxed">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal className="mb-10">
            <Eyebrow>Shipping options</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">Two ways to ship.</h2>
          </ScrollReveal>
          <ShippingCards />
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-8">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">Common questions.</h2>
          </ScrollReveal>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <ScrollReveal key={f.q} delay={i * 50}>
                <details className="group rounded-3xl bg-white border border-ink/5 px-6 py-5 open:pb-6">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-display font-bold text-lg">
                    {f.q}
                    <span className="w-8 h-8 rounded-full bg-paper grid place-items-center text-ink/60 group-open:rotate-45 transition-transform flex-shrink-0">+</span>
                  </summary>
                  <p className="mt-3 text-ink/70 leading-relaxed">{f.a}</p>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ready when you are." text="Send me a link and I'll come back with availability and a full quote." />
    </div>
  );
}
