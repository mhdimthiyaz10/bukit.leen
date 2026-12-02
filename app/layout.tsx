import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Syne } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOIRÉ — Haute Parfumerie | Scents That Stay",
  description:
    "Explore NOIRÉ Haute Parfumerie. Scents crafted for quieter moments and bolder versions of you. High-end niche fragrances, pure extractions, and quiet luxury.",
  keywords: ["luxury perfume", "niche fragrance", "NOIRÉ", "eau de parfum", "haute parfumerie"],
  openGraph: {
    title: "NOIRÉ — Scents That Stay",
    description: "Crafted for quieter moments and bolder versions of you.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} ${syne.variable} scroll-smooth`}>
      <body className="bg-ink text-text-light font-sans selection:bg-gold selection:text-ink min-h-screen">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}

