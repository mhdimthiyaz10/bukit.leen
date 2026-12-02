"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import { productsData } from "@/data/products";
import { useCart } from "@/context/CartContext";

export const Bestsellers: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 320;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="bestsellers"
      className="bg-cream text-ink py-20 md:py-28 lg:py-32 w-full transition-colors duration-300 overflow-hidden"
      aria-label="Bestselling Fragrances"
    >
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Heading & Carousel Controls */}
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
                BESTSELLERS
              </p>

              {/* H2 Heading */}
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-normal leading-[1.04] text-ink mb-8 md:mb-12 tracking-tight">
                The Fragrances <br />
                Everyone Loves.
              </h2>
            </div>

            {/* Circular Outlined Prev / Next Arrow Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => handleScroll("left")}
                className="w-10 h-10 rounded-full border border-ink/30 flex items-center justify-center text-ink hover:border-ink hover:bg-ink hover:text-cream transition-all duration-300 focus:outline-none"
                aria-label="Previous fragrance"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleScroll("right")}
                className="w-10 h-10 rounded-full border border-ink/30 flex items-center justify-center text-ink hover:border-ink hover:bg-ink hover:text-cream transition-all duration-300 focus:outline-none"
                aria-label="Next fragrance"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: 4 Cards (3 Products + 1 Editorial Dark Rock Card) */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 w-full">
              {/* 3 Product Cards */}
              {productsData.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={isMounted ? { opacity: 0, y: 30 } : false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="w-full group flex flex-col justify-between"
                >
                  {/* Product Image */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream-dark/50 mb-3 shadow-sm">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-ink/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-col flex-1 justify-between">
                    <div>
                      {/* Name */}
                      <h3 className="font-serif text-base md:text-lg font-normal text-ink leading-tight">
                        {product.name}
                      </h3>

                      {/* Subtitle */}
                      <p className="text-[11px] text-text-muted-light mt-0.5">
                        {product.subtitle}
                      </p>

                      {/* Price */}
                      <p className="text-[12px] font-medium text-ink mt-1.5">
                        {product.formattedPrice}
                      </p>
                    </div>

                    {/* Button Row: Black Rectangular ADD TO CART + Arrow Button */}
                    <div className="flex items-center gap-1.5 mt-4">
                      <button
                        onClick={() => addToCart(product)}
                        className="btn-cart-black flex-1 justify-center group/btn cursor-pointer py-2 px-3 text-[9.5px]"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        <ShoppingBag className="w-3 h-3 opacity-80" />
                        <span>ADD TO CART</span>
                      </button>

                      <button
                        onClick={() => addToCart(product)}
                        className="w-8 h-8 border border-ink/40 flex items-center justify-center text-ink hover:bg-ink hover:text-cream transition-colors duration-200 flex-shrink-0"
                        aria-label={`Quick view ${product.name}`}
                      >
                        <span className="text-xs">→</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* 4th Card: Editorial Dark Rock Card */}
              <motion.div
                initial={isMounted ? { opacity: 0, y: 30 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="w-full relative aspect-[3/4] overflow-hidden bg-ink shadow-lg flex flex-col justify-center items-center text-center p-5 self-start"
              >
                {/* Background Rock Texture */}
                <Image
                  src="/images/rock-texture.jpg"
                  alt="Raw textured volcanic cliff face"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-ink/65" />

                {/* Overlaid Tracked Text & Hairline */}
                <div className="relative z-10 flex flex-col items-center max-w-[180px]">
                  <p className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-cream leading-relaxed text-center">
                    SOME SCENTS <br />
                    DON&apos;T FADE, <br />
                    THEY BECOME <br />
                    A PART OF YOU.
                  </p>
                  {/* Hairline Divider */}
                  <div className="w-6 h-[1px] bg-cream/40 mt-4" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
