"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const PRIMARY_NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Our Story", href: "#our-story" },
];

const EXPLORE_NAV = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Craft & Vessel", href: "#craft" },
  { label: "Edition 01 — Albani", href: "#about" },
];

export const Footer: React.FC = () => {
  return (
    <footer
      className="relative w-full overflow-hidden border-t border-white/[0.08] bg-[#040406] text-[#A69FAD]"
      aria-label="Bukit Leen Footer"
    >
      {/* Uploaded Studio Spotlight Background */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/footer-spotlight.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top opacity-90"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 10%, rgba(120,82,160,0.10) 0%, rgba(4,4,6,0.35) 55%, rgba(4,4,6,0.92) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="container-luxury relative z-10 pt-16 pb-10 md:pt-20 md:pb-12">
        {/* Top Spotlight Crest */}
        <div className="flex flex-col items-center text-center">
          <Link
            href="/"
            className="inline-flex items-center opacity-95 transition-opacity hover:opacity-100"
            aria-label="bukit. leen Home"
          >
            <Image
              src="/images/bukit-leen-logo.png"
              alt="bukit. leen"
              width={136}
              height={66}
              className="h-11 w-auto object-contain md:h-12"
            />
          </Link>
          <p className="mt-4 text-[10px] uppercase tracking-[0.32em] text-[#C8C2CE]/75">
            TOUCH IT &amp; FEEL IT • WAX BASED SOLID PERFUME
          </p>
        </div>

        {/* Structured Multi-Column Navigation & Instagram */}
        <div className="my-10 grid grid-cols-1 gap-10 border-y border-white/[0.09] py-12 text-center sm:grid-cols-3 sm:text-left md:my-12 lg:gap-12">
          {/* Column 1: Navigation */}
          <div className="flex flex-col items-center space-y-4 sm:items-start">
            <h4 className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#F5EFE6]">
              Navigation
            </h4>
            <ul className="space-y-3 text-[12px] font-light uppercase tracking-[0.18em]">
              {PRIMARY_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block text-[#9E96A8] transition-colors duration-300 hover:text-[#E7DCC8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Explore */}
          <div className="flex flex-col items-center space-y-4 sm:items-start">
            <h4 className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#F5EFE6]">
              Explore
            </h4>
            <ul className="space-y-3 text-[12px] font-light uppercase tracking-[0.18em]">
              {EXPLORE_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block text-[#9E96A8] transition-colors duration-300 hover:text-[#E7DCC8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect (Instagram) */}
          <div className="flex flex-col items-center space-y-4 sm:items-end sm:text-right">
            <h4 className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#F5EFE6]">
              Connect
            </h4>
            <p className="max-w-xs text-[12.5px] font-light leading-relaxed text-[#9E96A8]">
              Follow the Maison for quiet rituals and new solid perfume editions.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.03] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5EFE6] backdrop-blur-sm transition-all duration-300 hover:border-[#E7DCC8]/70 hover:bg-white/[0.08]"
              aria-label="Follow Bukit Leen on Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-[#E7DCC8] transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>Instagram</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal & Region Bar */}
        <div className="flex flex-col items-center justify-between gap-5 text-[10.5px] uppercase tracking-[0.22em] text-[#8A8294] md:flex-row">
          <div>
            © {new Date().getFullYear()} BUKIT LEEN. ALL RIGHTS RESERVED.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <span className="text-[#E7DCC8]/85">IN / INR (₹)</span>
            <Link href="#about" className="transition-colors hover:text-[#F5EFE6]">
              Privacy
            </Link>
            <Link href="#philosophy" className="transition-colors hover:text-[#F5EFE6]">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
