import { Inter, Merriweather } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const merrie = Merriweather({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Ra Merchants — Trusted Energy & Commodities Brokerage",
  description:
    "Ra Merchants provides verified, compliance-driven brokerage for refined fuels and energy products. We specialize in EN590, Jet A1, LNG and offer disciplined, performance-based trading backed by rigorous KYC and inspection processes.",
  keywords: [
    "energy trading",
    "fuel brokerage",
    "EN590",
    "Jet A1",
    "LNG",
    "compliance",
    "KYC",
    "Ra Merchants",
  ],
  openGraph: {
    title: "Ra Merchants — Trusted Energy & Commodities Brokerage",
    description:
      "Verified, compliance-driven brokerage for refined fuels and energy products. Specializing in EN590, Jet A1, D6, LNG and secure, document-backed trades.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${merrie.variable}`}>{children}</body>
    </html>
  );
}
