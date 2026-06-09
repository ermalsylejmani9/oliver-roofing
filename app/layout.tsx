import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Oliver Roofing Services Ltd | Roofing Specialists in Colchester",
  description:
    "Trusted Colchester roofing contractor. Flat roofs, felt & insulated roofs, re-roofing, repairs and garage roofs. 5.0★ rated, fully insured, available 24 hours. Call 07799 832981 for a free quote.",
  keywords: [
    "roofer Colchester",
    "flat roof Colchester",
    "felt roofing",
    "insulated roof",
    "garage roof",
    "roof repairs Essex",
    "re-roofing",
  ],
  openGraph: {
    title: "Oliver Roofing Services Ltd | Colchester Roofing Specialists",
    description:
      "Flat roofs, felt & insulated roofs, re-roofing and repairs. 5.0★ rated, fully insured, available 24 hours.",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
