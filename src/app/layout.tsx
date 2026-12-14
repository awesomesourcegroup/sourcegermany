import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { VacationBanner } from "@/components/VacationNotice";
import { Analytics } from "@vercel/analytics/next";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sourcegermany.com"),
  title: "SourceGermany | Buy second-hand from eBay.de and Kleinanzeigen, shipped worldwide",
  description:
    "Found something on eBay.de or Kleinanzeigen? I deal with the German seller, receive the item, send you photos and ship it to you abroad, tracked with DHL. New items from any German shop too.",
  keywords: [
    "buy from Kleinanzeigen abroad",
    "eBay.de international shipping",
    "German second-hand proxy",
    "Kleinanzeigen shipping service",
    "buy used items from Germany",
    "German proxy shopping",
    "ship from Germany",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <VacationBanner />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
