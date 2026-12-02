"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export const Philosophy: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section
      id="philosophy"
      className="bg-ink text-text-light py-20 md:py-28 lg:py-32 w-full relative overflow-hidden"
      aria-label="Brand Philosophy"
    >
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Dramatic Photo of Man with Quote Overlay (~50-55%) */}
          <motion.div
            initial={isMounted ? { opacity: 0, scale: 0.98 } : false}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative aspect-[4/5] sm:aspect-[1/1] lg:aspect-[4/5] overflow-hidden bg-ink-soft shadow-2xl"
          >
            <Image
              src="/images/philosophy-man.jpg"
              alt="Man holding NOIRÉ fragrance bottle in dramatic warm side-light"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />

            {/* Subtle dark gradient overlay to ensure the quote is perfectly legible */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/70 pointer-events-none" />

            {/* Overlaid Quote at Top-Left */}
            <div className="absolute top-8 left-8 sm:top-10 sm:left-10 max-w-xs z-10">
              <p className="font-serif italic text-gold text-xl sm:text-2xl md:text-[28px] font-normal leading-snug">
                &ldquo;More than <br />
                a fragrance, <br />
                a feeling.&rdquo;
              </p>
              {/* Short hairline underline */}
              <div className="w-12 h-[1px] bg-gold/50 mt-4" />
            </div>
          </motion.div>

          {/* Centre-Right: Editorial Text Block */}
          <motion.div
            initial={isMounted ? { opacity: 0, y: 24 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col justify-center px-2 sm:px-4 lg:px-6 py-6"
          >
            {/* Eyebrow */}
            <p className="eyebrow-luxury text-text-muted-dark mb-4 md:mb-6">
              OUR PHILOSOPHY
            </p>

            {/* H2 Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-normal leading-[1.04] text-text-light mb-6 md:mb-8 tracking-tight">
              Moments <br />
              Made Deeper.
            </h2>

            {/* Link */}
            <div>
              <Link
                href="#philosophy"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-text-light hover:text-gold transition-colors font-medium group"
              >
                <span>OUR STORY</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Far Right: Tall Narrow Botanical Shot */}
          <motion.div
            initial={isMounted ? { opacity: 0, scale: 0.98 } : false}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block lg:col-span-2 relative aspect-[9/16] overflow-hidden bg-ink-soft shadow-xl"
          >
            <Image
              src="/images/philosophy-plant.jpg"
              alt="Mediterranean botanical plant against sunlit concrete wall"
              fill
              sizes="20vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-ink/10 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
