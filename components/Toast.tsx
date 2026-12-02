"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export const Toast: React.FC = () => {
  const { showToast, lastAddedProduct, dismissToast, openCart } = useCart();

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        dismissToast();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showToast, dismissToast]);

  return (
    <AnimatePresence>
      {showToast && lastAddedProduct && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-50 bg-ink-soft border border-gold/40 text-text-light p-4 shadow-2xl max-w-sm flex items-center gap-3"
          role="status"
          aria-live="polite"
        >
          {/* Thumbnail */}
          <div className="relative w-12 h-14 bg-cream-dark/20 flex-shrink-0 overflow-hidden">
            <Image
              src={lastAddedProduct.image}
              alt={lastAddedProduct.name}
              fill
              className="object-cover object-center"
            />
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-gold text-[10px] uppercase tracking-widest font-medium">
              <Check className="w-3 h-3" />
              <span>Added to Bag</span>
            </div>
            <p className="font-serif text-sm text-text-light truncate font-normal">
              {lastAddedProduct.name}
            </p>
            <button
              onClick={() => {
                dismissToast();
                openCart();
              }}
              className="text-[10px] text-text-muted-dark hover:text-gold uppercase tracking-widest underline underline-offset-2 mt-0.5"
            >
              View Bag →
            </button>
          </div>

          {/* Dismiss */}
          <button
            onClick={dismissToast}
            className="text-text-muted-dark hover:text-text-light p-1"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

