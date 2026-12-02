"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Truck, ShieldCheck, Sparkles, Check } from "lucide-react";

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
      setEmail("");
    }, 600);
  };

  return (
    <section
      id="newsletter"
      className="relative w-full min-h-[540px] lg:min-h-[600px] bg-ink text-text-light flex items-center overflow-hidden"
      aria-label="Newsletter and Brand Perks"
    >
      {/* Background Image: Luxury poolside villa at dusk */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/newsletter-villa.jpg"
          alt="Luxury modernist villa pool terrace at dusk overlooking mountains"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Dark tonal overlay to match the reference moody lighting */}
        <div className="absolute inset-0 bg-ink/75" />
        {/* Subtle gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/75" />
      </div>

      <div className="container-luxury relative z-10 w-full py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Eyebrow + H2 */}
          <motion.div
            initial={isMounted ? { opacity: 0, y: 24 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            {/* Eyebrow */}
            <p className="eyebrow-luxury text-text-muted-dark mb-4 md:mb-6">
              JOIN THE JOURNEY
            </p>

            {/* H2 Heading */}
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-normal leading-[1.02] text-text-light tracking-tight">
              A More <br />
              Scented Life <br />
              Awaits.
            </h2>
          </motion.div>

          {/* Right Side: Underline Input + Trust Badges */}
          <motion.div
            initial={isMounted ? { opacity: 0, y: 24 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Subscription Form */}
            {isSubscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-4 border-b border-gold/40 flex items-center gap-3 text-gold"
              >
                <Check className="w-5 h-5 text-gold" />
                <span className="text-sm font-sans tracking-wide">
                  Welcome to NOIRÉ. Your sensory invitation has been sent.
                </span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="relative mb-12 md:mb-16">
                <div className="relative flex items-center border-b border-text-light/30 focus-within:border-gold transition-colors pb-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email Address"
                    required
                    className="w-full bg-transparent text-text-light placeholder:text-text-muted-dark/70 text-sm md:text-base font-sans tracking-wide focus:outline-none pr-12"
                  />
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-9 h-9 rounded-full border border-text-light/50 hover:border-gold hover:bg-gold/10 flex items-center justify-center text-text-light hover:text-gold transition-all duration-300 focus:outline-none flex-shrink-0"
                    aria-label="Subscribe to NOIRÉ newsletter"
                  >
                    {isLoading ? (
                      <div className="w-3.5 h-3.5 border border-gold border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* 3 Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              {/* Badge 1: Free Shipping */}
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-text-muted-dark stroke-[1.5] mt-0.5 flex-shrink-0" />
                <span className="text-[11px] text-text-muted-dark uppercase tracking-[0.14em] font-normal leading-tight">
                  Free Shipping <br />
                  Above ₹5,000
                </span>
              </div>

              {/* Badge 2: Secure Payments */}
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-text-muted-dark stroke-[1.5] mt-0.5 flex-shrink-0" />
                <span className="text-[11px] text-text-muted-dark uppercase tracking-[0.14em] font-normal leading-tight">
                  Secure <br />
                  Payments
                </span>
              </div>

              {/* Badge 3: Exclusive Early Access */}
              <div className="flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-text-muted-dark stroke-[1.5] mt-0.5 flex-shrink-0" />
                <span className="text-[11px] text-text-muted-dark uppercase tracking-[0.14em] font-normal leading-tight">
                  Exclusive <br />
                  Early Access
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
