"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export const LINK_KEY = "sg-link";

/** Link field on the homepage. Takes the link along to the contact form. */
export default function QuickLink() {
  const [link, setLink] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (link.trim()) sessionStorage.setItem(LINK_KEY, link.trim().slice(0, 2000));
    router.push("/contact");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl flex flex-col sm:flex-row gap-2 rounded-3xl sm:rounded-full bg-white border border-ink/10 p-2 shadow-[0_8px_30px_rgba(23,25,28,0.06)] focus-within:border-brand transition-colors"
    >
      <label htmlFor="quick-link" className="sr-only">Link to the listing</label>
      <input
        id="quick-link"
        type="text"
        inputMode="url"
        autoComplete="off"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        placeholder="Paste your listing link here"
        className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base focus:outline-none placeholder:text-ink/45"
      />
      <button type="submit" className="px-6 py-3.5 rounded-full bg-coral text-white font-semibold text-sm hover:bg-ink transition-colors whitespace-nowrap">
        Send me the link <span aria-hidden>→</span>
      </button>
    </form>
  );
}
