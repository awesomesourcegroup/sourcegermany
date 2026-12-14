import type { MetadataRoute } from "next";

const pages = ["", "/second-hand", "/how-it-works", "/pricing", "/shops", "/why-germany", "/about", "/contact", "/guides/buy-from-kleinanzeigen-abroad", "/guides/nur-abholung"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: `https://www.sourcegermany.com${p}` }));
}
