"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const menuLinks = [
    { label: "Shop Fragrances", href: "#bestsellers", subtitle: "Bestselling scents & extractions" },
    { label: "Our Collections", href: "#collections", subtitle: "Day, Evening, Signature & Limited" },
    { label: "Brand Philosophy", href: "#philosophy", subtitle: "Moments made deeper" },
    { label: "The Journal", href: "#newsletter", subtitle: "Olfactory essays & releases" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-ink text-text-light flex flex-col justify-between p-6 sm:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-text-muted-dark/20 pb-6">
            <Link
              href="/"
              onClick={onClose}
              className="font-serif tracking-[0.28em] text-2xl font-light text-text-light"
            >
              NOIRÉ
            </Link>
            <button
              onClick={onClose}
              className="text-text-muted-dark hover:text-text-light p-2 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Large Serif Links */}
          <nav className="my-auto py-8 space-y-8">
            {menuLinks.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="group block"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl sm:text-4xl font-normal text-text-light group-hover:text-gold transition-colors">
                      {item.label}
                    </span>
                    <ArrowRight className="w-5 h-5 text-text-muted-dark group-hover:text-gold group-hover:translate-x-2 transition-all" />
                  </div>
                  <p className="text-xs text-text-muted-dark uppercase tracking-widest mt-1">
                    {item.subtitle}
                  </p>
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Footer Contact Info in Mobile Menu */}
          <div className="border-t border-text-muted-dark/20 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-xs text-text-muted-dark uppercase tracking-widest">
            <div>Haute Parfumerie • Mumbai • Paris</div>
            <div className="text-gold">Client Services Available 24/7</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

