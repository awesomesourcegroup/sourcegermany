import Link from "next/link";
import { Guide } from "@/components/Guide";

export const metadata = {
  title: "How to buy from Kleinanzeigen from the USA, UK or anywhere abroad | SourceGermany",
  description:
    "Why buying on Kleinanzeigen from outside Germany is difficult, what the German terms mean, what to check and how to get the item shipped abroad.",
  alternates: { canonical: "/guides/buy-from-kleinanzeigen-abroad" },
};

export default function Page() {
  return (
    <Guide
      title={<>How to buy from <span className="text-brand">Kleinanzeigen abroad.</span></>}
      intro="Kleinanzeigen is Germany's big classifieds site. It is made for people who live in Germany, so buying from another country takes a few extra steps."
    >
      <h2>Why it is difficult from abroad</h2>
      <ul>
        <li><strong>The account.</strong> You need an account to write to sellers. Customers abroad often tell me they could not create one.</li>
        <li><strong>The language.</strong> Most listings and replies are in German.</li>
        <li><strong>The shipping.</strong> Many sellers only offer pickup, or only ship within Germany.</li>
        <li><strong>The payment.</strong> Private sellers often want cash or a German bank transfer.</li>
      </ul>

      <h2>Words you will see in listings</h2>
      <ul>
        <li><strong>VB</strong> (Verhandlungsbasis): the price is negotiable.</li>
        <li><strong>Festpreis</strong>: fixed price.</li>
        <li><strong>Versand möglich</strong>: the seller can ship, usually within Germany.</li>
        <li><strong>Nur Abholung</strong>: pickup only. <Link href="/guides/nur-abholung" className="font-semibold text-brand hover:text-coral">What you can do about it</Link></li>
        <li><strong>Reserviert</strong>: the seller is holding the item for someone else.</li>
        <li><strong>Privatverkauf, keine Garantie, keine Rücknahme</strong>: private sale, no warranty, no returns.</li>
      </ul>

      <h2>What to check before you buy</h2>
      <ul>
        <li>Ask for photos of the label, serial number or article number. Similar models can look almost identical.</li>
        <li>Ask directly about damage, missing parts and whether the item works.</li>
        <li>Be careful when a seller refuses every protected payment method.</li>
        <li>For electrical items, remember that Germany uses 230 V and 50 Hz.</li>
      </ul>

      <h2>How to get the item to your country</h2>
      <p>
        You need someone in Germany who buys the item, receives it and sends it on. That can be a friend, or a buying
        service like mine. You send me the link, I ask the seller your questions in German and send you a quote with every
        cost. After you approve it, I buy the item, send you photos when it arrives and ship it to you with tracking.
      </p>
      <p>
        Think about the total before you start. For a cheap item, shipping and fees can cost more than the item itself.
        The <Link href="/pricing" className="font-semibold text-brand hover:text-coral">shipping and fees page</Link> explains
        every cost. Import duty and tax in your country can be added on arrival.
      </p>
    </Guide>
  );
}
