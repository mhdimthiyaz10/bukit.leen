"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search as SearchIcon, X, ArrowRight } from "lucide-react";
import { productsData } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const { addToCart } = useCart();

  const filteredProducts = productsData.filter((item) => {
    const q = query.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      (item.notes && item.notes.some((note) => note.toLowerCase().includes(q)))
    );
  });

  const handleSelectProduct = (product: Product) => {
    addToCart(product);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/85 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-ink border border-text-muted-dark/30 shadow-2xl p-6 md:p-8 text-text-light"
            role="dialog"
            aria-modal="true"
            aria-label="Search Fragrances"
          >
            {/* Search Input Bar */}
            <div className="relative flex items-center border-b border-text-light/30 focus-within:border-gold pb-4 transition-colors">
              <SearchIcon className="w-5 h-5 text-text-muted-dark mr-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by fragrance, note (e.g. Amber, Cedar, Bergamot)..."
                autoFocus
                className="w-full bg-transparent text-text-light placeholder:text-text-muted-dark/70 text-base md:text-lg font-sans tracking-wide focus:outline-none"
              />
              <button
                onClick={onClose}
                className="text-text-muted-dark hover:text-text-light transition-colors p-1"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Suggested Search Terms */}
            <div className="pt-4 pb-6 flex flex-wrap items-center gap-2 text-xs text-text-muted-dark">
              <span className="uppercase tracking-widest text-[10px]">Popular:</span>
              {["Éclat", "Solstice", "Obsidian", "Amber", "Smoked Cedar"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-2.5 py-1 bg-ink-soft border border-text-muted-dark/20 hover:border-gold hover:text-gold transition-colors text-[11px]"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Results List */}
            <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1">
              {filteredProducts.length === 0 ? (
                <div className="py-8 text-center text-text-muted-dark text-sm">
                  No fragrance found matching &ldquo;{query}&rdquo;
                </div>
              ) : (
                filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-3 bg-ink-soft/40 hover:bg-ink-soft transition-colors group cursor-pointer border border-transparent hover:border-text-muted-dark/30"
                    onClick={() => handleSelectProduct(product)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-14 bg-cream-dark/30 flex-shrink-0 overflow-hidden">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover object-center"
                        />
                      </div>
                      <div>
                        <h4 className="font-serif text-base text-text-light group-hover:text-gold transition-colors">
                          {product.name}
                        </h4>
                        <p className="text-xs text-text-muted-dark">
                          {product.subtitle} • {product.notes?.join(", ")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-text-light">
                        {product.formattedPrice}
                      </span>
                      <span className="text-xs text-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform flex items-center gap-1">
                        Select <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

