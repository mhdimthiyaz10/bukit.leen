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
  title: "bukit.leen",
  description:
    "Explore bukit.leen wax-based solid perfumes. Thoughtfully crafted solid fragrances that bring together simplicity, elegance, and personal scent.",
  keywords: ["solid perfume", "wax based perfume", "bukit.leen", "albani", "luxury fragrance"],
  openGraph: {
    title: "bukit.leen",
    description: "Thoughtfully crafted wax-based solid perfumes.",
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

