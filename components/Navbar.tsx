"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onOpenMobileMenu,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalCount, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-text-light/10 py-4 shadow-2xl"
          : "bg-gradient-to-b from-ink/70 via-ink/30 to-transparent py-6"
      }`}
    >
      <div className="container-luxury flex items-center justify-between">
        {/* Left: Brand Logo */}
        <div className="flex-1">
          <Link
            href="/"
            className="inline-flex items-center opacity-95 hover:opacity-100 transition-opacity"
            aria-label="bukit. leen Home"
          >
            <Image
              src="/images/bukit-leen-logo.png"
              alt="bukit. leen"
              width={112}
              height={54}
              priority
              className="h-9 w-auto object-contain md:h-10"
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center justify-center gap-7 lg:gap-10 flex-1"
          aria-label="Main Navigation"
        >
          {[
            { label: "Home", href: "/" },
            { label: "About", href: "#about" },
            { label: "Our Story", href: "#our-story" },
            { label: "Philosophy", href: "#philosophy" },
            { label: "Craft", href: "#craft" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-[12px] uppercase tracking-[0.18em] text-text-light/85 hover:text-gold transition-colors relative py-1 group font-light"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-5 md:gap-7 flex-1">
          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            className="text-text-light/85 hover:text-gold transition-colors p-1"
            aria-label="Search Fragrances"
          >
            <Search className="w-4 h-4 stroke-[1.5]" />
          </button>

          {/* Cart / Bag Button */}
          <button
            onClick={openCart}
            className="flex items-center gap-1.5 text-text-light/85 hover:text-gold transition-colors p-1 group"
            aria-label={`Shopping Bag with ${totalCount} items`}
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[11px] font-sans tracking-wider text-text-light/90 group-hover:text-gold">
              ({totalCount})
            </span>
          </button>

          {/* Mobile / Tablet Menu Button */}
          <button
            onClick={onOpenMobileMenu}
            className="text-text-light/85 hover:text-gold transition-colors p-1 md:hidden"
            aria-label="Open Menu"
          >
            <Menu className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </header>
  );
};

