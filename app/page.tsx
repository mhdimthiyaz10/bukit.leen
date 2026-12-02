"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { MobileMenu } from "@/components/MobileMenu";
import { Toast } from "@/components/Toast";

export default function Home() {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-ink text-text-light selection:bg-gold selection:text-ink relative">
      {/* Absolute / Sticky Header */}
      <Navbar
        onOpenSearch={() => setIsSearchModalOpen(true)}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* 1. Hero Section (Scroll-driven video sequence) */}
      <Hero />

      {/* 2. About Us & Brand Story Section (Dark Editorial Showcase) */}
      <AboutSection />

      {/* 3. Maison Footer */}
      <Footer />

      {/* Interactive Global Drawers & Modals */}
      <CartDrawer />
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
      />
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <Toast />
    </main>
  );
}

