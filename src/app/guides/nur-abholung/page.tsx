import Link from "next/link";
import { Guide } from "@/components/Guide";

export const metadata = {
  title: "What does “Nur Abholung” mean? Pickup-only listings explained | SourceGermany",
  description:
    "“Nur Abholung” means pickup only. How to ask a German seller to ship anyway, with a ready message in German.",
  alternates: { canonical: "/guides/nur-abholung" },
};

export default function Page() {
  return (
    <Guide
      title={<>What does <span className="text-brand">“Nur Abholung”</span> mean?</>}
      intro="It means “pickup only”. The seller wants the buyer to come and collect the item. That is often a preference, not a final answer."
    >
      <h2>Why sellers choose pickup only</h2>
      <ul>
        <li>They don&apos;t want to pack the item or take it to the post office.</li>
        <li>They worry about damage on the way or problems with the payment.</li>
        <li>The item is too large or too heavy for a normal parcel.</li>
      </ul>

      <h2>How to ask for shipping anyway</h2>
      <p>Be polite, offer to pay all shipping costs and keep it short. You can copy this message:</p>
      <blockquote lang="de" className="rounded-3xl bg-white border border-ink/5 p-6">
        Hallo, ich interessiere mich für Ihren Artikel. Leider wohne ich zu weit weg, um ihn abzuholen. Wäre ein
        versicherter Versand möglich, wenn ich alle Kosten übernehme? Vielen Dank und viele Grüße
      </blockquote>
      <p>
        In English: Hello, I am interested in your item. Unfortunately I live too far away to collect it. Would insured
        shipping be possible if I cover all costs? Thank you and kind regards.
      </p>

      <h2>When it will not work</h2>
      <p>
        Some sellers refuse to ship, and that is their decision. Furniture, windshields and other bulky items often need a
        freight company, which can cost more than the item.
      </p>

      <h2>How I can help</h2>
      <p>
        I ask the seller in German and offer a delivery address in Germany, which is easier for them than shipping abroad.
        If the seller agrees, the item comes to me first and I ship it on to you. If not, I tell you before you pay
        anything. Read more about{" "}
        <Link href="/guides/buy-from-kleinanzeigen-abroad" className="font-semibold text-brand hover:text-coral">buying from Kleinanzeigen abroad</Link>.
      </p>
    </Guide>
  );
}
