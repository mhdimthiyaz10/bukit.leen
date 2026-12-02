"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, updateQuantity, removeFromCart, totalCount, subtotal } =
    useCart();

  const freeShippingThreshold = 5000;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const amountNeeded = freeShippingThreshold - subtotal;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-ink/75 backdrop-blur-sm z-50 transition-opacity"
            aria-hidden="true"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-ink border-l border-text-muted-dark/20 z-50 flex flex-col text-text-light shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
          >
            {/* Header */}
            <div className="p-6 border-b border-text-muted-dark/15 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-gold" />
                <h3 className="font-serif text-lg tracking-wider font-light text-text-light uppercase">
                  Shopping Bag ({totalCount})
                </h3>
              </div>
              <button
                onClick={closeCart}
                className="p-1 text-text-muted-dark hover:text-text-light transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Shipping Indicator */}
            <div className="px-6 py-3 bg-ink-soft/80 border-b border-text-muted-dark/15 text-[11px] font-sans tracking-wide">
              {isFreeShipping ? (
                <p className="text-gold flex items-center gap-1.5">
                  <span>✦</span> You have qualified for complimentary express delivery.
                </p>
              ) : (
                <p className="text-text-muted-dark">
                  Add <span className="text-text-light font-medium">₹ {amountNeeded.toLocaleString("en-IN")}</span> more for complimentary shipping.
                </p>
              )}
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full border border-text-muted-dark/30 flex items-center justify-center text-text-muted-dark">
                    <ShoppingBag className="w-7 h-7 stroke-[1]" />
                  </div>
                  <p className="font-serif text-xl text-text-light font-light">
                    Your bag is currently empty
                  </p>
                  <p className="text-xs text-text-muted-dark max-w-xs leading-relaxed">
                    Discover our collection of rare, niche fragrances designed to become an indelible part of you.
                  </p>
                  <button
                    onClick={closeCart}
                    className="btn-outline-light mt-4 text-[10px]"
                  >
                    CONTINUE BROWSING →
                  </button>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 pb-6 border-b border-text-muted-dark/15"
                  >
                    {/* Item Image */}
                    <div className="relative w-20 h-24 bg-cream-dark/30 flex-shrink-0 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover object-center"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h4 className="font-serif text-base text-text-light font-normal">
                            {product.name}
                          </h4>
                          <p className="text-[11px] text-text-muted-dark">
                            {product.subtitle} {product.volume && `• ${product.volume}`}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-text-muted-dark hover:text-red-400 transition-colors p-1"
                          aria-label={`Remove ${product.name} from bag`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-text-muted-dark/30 text-xs">
                          <button
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="px-2 py-1 text-text-muted-dark hover:text-text-light transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 py-1 text-text-light font-medium min-w-[24px] text-center">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="px-2 py-1 text-text-muted-dark hover:text-text-light transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price */}
                        <p className="text-sm font-medium text-text-light">
                          ₹ {(product.price * quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Subtotal / Checkout */}
            {items.length > 0 && (
              <div className="p-6 border-t border-text-muted-dark/20 bg-ink-soft/40 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-muted-dark uppercase tracking-widest text-xs">
                    Subtotal
                  </span>
                  <span className="font-serif text-xl font-normal text-text-light">
                    ₹ {subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <p className="text-[10px] text-text-muted-dark tracking-wide">
                  Taxes and duties calculated at checkout. Complimentary samples included with every order.
                </p>

                <button
                  onClick={() => {
                    alert("Proceeding to secure luxury checkout...");
                  }}
                  className="w-full bg-cream text-ink py-3.5 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold hover:text-ink transition-colors flex items-center justify-center gap-2"
                >
                  <span>CHECKOUT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

