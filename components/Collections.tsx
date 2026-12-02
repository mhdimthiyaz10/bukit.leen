"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { collectionsData } from "@/data/collections";

export const Collections: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section
      id="collections"
      className="bg-cream text-ink py-20 md:py-28 lg:py-32 w-full transition-colors duration-300"
      aria-label="Fragrance Collections"
    >
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading & Intro */}
          <motion.div
            initial={isMounted ? { opacity: 0, y: 24 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 flex flex-col justify-between pt-2"
          >
            <div>
              {/* Eyebrow */}
              <p className="eyebrow-luxury text-text-muted-light mb-4 md:mb-6">
                OUR COLLECTIONS
              </p>

              {/* H2 Heading */}
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-normal leading-[1.04] text-ink mb-6 md:mb-8 tracking-tight">
                A Fragrance <br />
                for Every Side <br />
                of You.
              </h2>
            </div>

            {/* View All Link */}
            <div>
              <Link
                href="#collections"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ink font-medium hover:text-gold transition-colors group pt-2"
              >
                <span>VIEW ALL</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: 4 Portrait Cards */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
              {collectionsData.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={isMounted ? { opacity: 0, y: 30 } : false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col cursor-pointer"
                >
                  {/* Portrait Card Image */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream-dark/60 mb-4 shadow-sm">
                    <Image
                      src={item.image}
                      alt={`${item.title} Fragrance Collection`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Subtle warm hover wash */}
                    <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </div>

                  {/* Card Info Below Image */}
                  <div className="space-y-1">
                    {/* Title */}
                    <h3 className="text-[12px] font-medium tracking-[0.16em] uppercase text-ink group-hover:underline underline-offset-4 decoration-ink/60 transition-all">
                      {item.title}
                    </h3>

                    {/* Tagline */}
                    <p className="text-[12px] text-text-muted-light font-sans leading-tight">
                      {item.tagline}
                    </p>

                    {/* Count */}
                    <p className="text-[11px] text-text-muted-light font-sans">
                      ({item.count})
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
