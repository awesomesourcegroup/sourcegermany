import type { ReactNode } from "react";
import { CtaBand, PageHeader } from "@/components/Blocks";

/** Layout for the help articles under /guides. */
export function Guide({ title, intro, children }: { title: ReactNode; intro: string; children: ReactNode }) {
  return (
    <div>
      <PageHeader eyebrow="Guide" title={title} intro={intro} />
      <article className="px-4 sm:px-6 pb-12">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl space-y-4 text-lg text-ink/75 leading-relaxed [&_h2]:pt-8 [&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-ink [&_ul]:space-y-2 [&_ul]:list-disc [&_ul]:pl-6 [&_strong]:text-ink">
            {children}
          </div>
        </div>
      </article>
      <CtaBand
        title="Found a listing?"
        text="Send me the link and your country. Sending a link is free."
        secondary={{ href: "/pricing", label: "Shipping & fees" }}
      />
    </div>
  );
}
