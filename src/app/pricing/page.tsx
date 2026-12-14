import ScrollReveal from "@/components/ScrollReveal";
import { CtaBand, Eyebrow, PageHeader, ShippingCards } from "@/components/Blocks";

export const metadata = {
  title: "Shipping & fees | SourceGermany",
  description: "Every fee explained, plus the DHL shipping options.",
};

const fees = [
  {
    name: "Service fee",
    range: "from €37",
    desc: "Covers all the work from link to doorstep: I talk to the seller in German, check the listing for red flags, pay safely, receive your item and send you photos of it, pack your order carefully so it survives the trip and handle the shipping and customs paperwork. I help you avoid scams, language barriers and sellers who won't ship abroad, and you get one person who looks after your order the whole way. It scales with the item value and is always shown in your quote.",
  },
  {
    name: "Pickup (second-hand only)",
    range: "if needed",
    desc: "When a seller only offers collection, I ask them to send it to me within Germany, or collect it myself when it is close enough. Any cost for this is listed upfront.",
  },
  {
    name: "Shipping",
    range: "by weight & country",
    desc: "DHL Express or DHL Paket International. If both are available for your country, your quote shows both prices. Purchases to the USA and Puerto Rico ship with DHL Express.",
  },
  {
    name: "Packaging",
    range: "€10.33",
    desc: "A new, sturdy box with padding. Combining several items into one parcel is free.",
  },
  {
    name: "PayPal transaction fee",
    range: "set by PayPal",
    desc: "You pay through a PayPal payment request. PayPal's fee for the payment is a separate line in your quote.",
  },
  {
    name: "Import duties & taxes",
    range: "set by your country",
    desc: "Not part of my quote. Your country's customs may charge import duty or tax when the parcel arrives, and you pay it directly, usually to the courier or post before delivery.",
  },
];

export default function PricingPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Shipping & fees"
        title={<>Clear prices. <span className="text-brand">No surprises.</span></>}
        intro="Every order gets a personal quote with every cost listed, before you pay anything. Here's what goes into it."
      />

      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-5xl mx-auto rounded-3xl bg-white border border-ink/5 divide-y divide-ink/5">
          {fees.map((f, i) => (
            <ScrollReveal key={f.name} delay={i * 50}>
              <div className="p-6 md:p-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                <h2 className="sm:col-span-4 text-xl font-bold tracking-tight">{f.name}</h2>
                <p className="sm:col-span-6 text-ink/65 leading-relaxed">{f.desc}</p>
                <div className="sm:col-span-2 sm:text-right">
                  <span className="inline-block rounded-full bg-brand-soft text-brand text-xs font-semibold px-3 py-1.5 whitespace-nowrap">
                    {f.range}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="px-3 sm:px-4">
        <div className="max-w-6xl mx-auto rounded-[2rem] bg-ink text-white px-6 sm:px-12 py-16 md:py-20">
          <ScrollReveal className="max-w-2xl mb-10">
            <Eyebrow tone="light">Shipping options</Eyebrow>
            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">Express or Paket.</h2>
            <p className="mt-4 text-white/65 text-lg leading-relaxed">
              Delivery times are typical, not guaranteed, and depend on your country and customs.
            </p>
          </ScrollReveal>
          <ShippingCards dark />
        </div>
      </section>

      <CtaBand
        title="Want an exact price?"
        text="Send me the link and your country. I'll reply with the full cost, line by line."
        primary={{ href: "/contact", label: "Get my quote" }}
      />
    </div>
  );
}
