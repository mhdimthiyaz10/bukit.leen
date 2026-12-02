"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PHILOSOPHY_PILLARS = [
  {
    index: "01",
    title: "Thoughtfully Crafted",
    subtitle: "CONCEPT & CARE IN EVERY POUR",
    description:
      "Every tin begins with intention — botanical extracts folded slowly into refined natural wax, calibrated so the scent opens gently and lingers close to the skin without overwhelming a room.",
  },
  {
    index: "02",
    title: "Made for Every Moment",
    subtitle: "EFFORTLESS DAILY COMPANION",
    description:
      "Designed for motion. A slim, pocket-ready vessel with a smooth sliding lid lets you carry your signature scent anywhere — spill-proof, travel-safe, and composed for quiet ritual on the go.",
  },
  {
    index: "03",
    title: "A Different Way to Wear Fragrance",
    subtitle: "THE WAX-BASED EXPERIENCE",
    description:
      "Free from harsh alcohol evaporation, solid perfume melts softly at the warmth of your fingertips and pulse points, creating an intimate, skin-hugging trail that evolves with your body heat.",
  },
];

export const AboutSection: React.FC = () => {
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const storyStageRef = useRef<HTMLDivElement | null>(null);
  const explodedStageRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroStageRef,
    offset: ["start end", "end start"],
  });
  const heroBgTinY = useTransform(heroProgress, [0, 1], [40, -50]);
  const heroFrameY = useTransform(heroProgress, [0, 1], [24, -24]);

  const { scrollYProgress: storyProgress } = useScroll({
    target: storyStageRef,
    offset: ["start end", "end start"],
  });
  const storyTinY = useTransform(storyProgress, [0, 1], [55, -55]);
  const storyTinRotate = useTransform(storyProgress, [0, 1], [-4, 3]);
  const ghostTextX = useTransform(storyProgress, [0, 1], [30, -40]);

  const { scrollYProgress: explodedProgress } = useScroll({
    target: explodedStageRef,
    offset: ["start end", "end start"],
  });
  const explodedScale = useTransform(explodedProgress, [0, 0.5, 1], [0.95, 1.02, 0.98]);

  return (
    <section
      id="about"
      className="relative w-full overflow-x-clip bg-[#060509] text-[#F5EFE6]"
      aria-label="About Bukit Leen"
    >
      {/* Ambient Deep Plum & Charcoal Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-40 left-1/2 h-[680px] w-[1100px] -translate-x-1/2 rounded-full opacity-50 blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(84,38,112,0.32) 0%, rgba(30,15,42,0.18) 45%, rgba(6,5,9,0) 75%)",
          }}
        />
        <div
          className="absolute top-[32%] -left-48 h-[720px] w-[720px] rounded-full opacity-45 blur-[150px]"
          style={{
            background:
              "radial-gradient(circle, rgba(96,42,126,0.28) 0%, rgba(20,12,28,0.12) 55%, transparent 80%)",
          }}
        />
        <div
          className="absolute top-[64%] -right-40 h-[760px] w-[760px] rounded-full opacity-40 blur-[160px]"
          style={{
            background:
              "radial-gradient(circle, rgba(226,210,185,0.12) 0%, rgba(72,32,98,0.2) 45%, transparent 78%)",
          }}
        />
      </div>

      {/* ===================================================================== */}
      {/* 1. HERO BLOCK — "THE ART OF PERSONAL FRAGRANCE"                       */}
      {/* ===================================================================== */}
      <div
        ref={heroStageRef}
        className="relative z-10 border-t border-white/[0.06] pt-20 pb-24 md:pt-28 md:pb-36 lg:pt-36 lg:pb-44"
      >
        {/* Top Pedestal Rim Spotlight (inspired by reference top showcase) */}
        <div
          className="pointer-events-none mx-auto mb-16 flex max-w-md flex-col items-center justify-center px-6 md:mb-24"
          aria-hidden="true"
        >
          <div className="relative flex w-full flex-col items-center">
            <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-[#C7B9D9]/55 to-transparent" />
            <div
              className="h-10 w-64 rounded-[100%] border-t border-[#E6DCF2]/25"
              style={{
                background:
                  "radial-gradient(ellipse at center top, rgba(164,120,210,0.16) 0%, rgba(6,5,9,0) 70%)",
              }}
            />
            <span className="mt-1 text-[10px] uppercase tracking-[0.34em] text-[#9E96A8]">
              BUKIT LEEN • SOLID PARFUMERIE
            </span>
          </div>
        </div>

        {/* Oversized Cropped Product Visual in Background for Depth */}
        <motion.div
          style={{ y: heroBgTinY }}
          className="pointer-events-none absolute -right-24 top-28 hidden h-[540px] w-[760px] opacity-[0.07] blur-[1px] lg:block"
          aria-hidden="true"
        >
          <Image
            src="/images/bukit-leen-tin-cutout.png"
            alt=""
            fill
            sizes="760px"
            className="object-contain -rotate-12 scale-125"
          />
        </motion.div>

        <div className="container-luxury relative">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Oversized Display Heading + Intro + Pill CTA */}
            <div className="lg:col-span-5 xl:col-span-5">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: LUXURY_EASE }}
                className="mb-6 text-[10.5px] uppercase tracking-[0.28em] text-[#A89FB4]"
              >
                ABOUT THE MAISON
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: 0.08, ease: LUXURY_EASE }}
                className="font-display text-[40px] font-semibold uppercase leading-[0.98] tracking-[-0.02em] text-[#F5EFE6] sm:text-5xl md:text-6xl lg:text-[58px] xl:text-[66px]"
              >
                THE ART OF <br />
                <span className="text-[#C8C2CE]">PERSONAL</span> <br />
                FRAGRANCE
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.18, ease: LUXURY_EASE }}
                className="mt-7 max-w-md text-[13.5px] font-light leading-[1.75] text-[#A69FAD] sm:text-[14.5px]"
              >
                Discover a different expression of fragrance. Thoughtfully crafted solid perfumes
                that bring together simplicity, elegance, and the quiet beauty of personal scent.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.26, ease: LUXURY_EASE }}
                className="mt-9"
              >
                <Link
                  href="#our-story"
                  className="group inline-flex items-center gap-3 rounded-full border border-[#8E6FB8]/45 bg-[#120C18]/70 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5EFE6] shadow-[0_0_28px_rgba(116,74,168,0.18)] transition-all duration-500 hover:border-[#D9CBB6] hover:bg-[#1B1224] hover:shadow-[0_0_38px_rgba(148,104,204,0.3)]"
                >
                  <span>Discover Our Story</span>
                  <span className="inline-block text-[#C8C2CE] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#E7DCC8]">
                    →
                  </span>
                </Link>
              </motion.div>
            </div>

            {/* Right Column: Large Dark Studio Showcase of the Solid Perfume Tin */}
            <motion.div
              style={{ y: heroFrameY }}
              className="relative lg:col-span-7"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1, ease: LUXURY_EASE }}
                className="relative mx-auto aspect-[4/4.3] w-full max-w-[660px] overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#0D0A12] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
              >
                {/* Studio Spotlight Behind Tin */}
                <div
                  className="pointer-events-none absolute inset-0 z-[1]"
                  style={{
                    background:
                      "radial-gradient(circle at 52% 58%, rgba(128,82,168,0.22) 0%, rgba(231,220,200,0.08) 32%, rgba(6,5,9,0.55) 75%)",
                  }}
                />
                <Image
                  src="/images/albani-hero.png"
                  alt="Bukit Leen Albani wax-based solid perfume in matte black sliding metal tin"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
                />
                {/* Bottom Editorial Vignette */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-[#060509]/95 via-[#060509]/40 to-transparent" />

                {/* Subtle Studio Plate Caption */}
                <div className="absolute bottom-6 left-6 right-6 z-[3] flex items-end justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[#A89FB4]">
                      EDITION 01 • ALBANI
                    </p>
                    <p className="mt-1 text-xs font-light tracking-wide text-[#E7DCC8]">
                      Touch It &amp; Feel It — Wax-Based Solid Perfume
                    </p>
                  </div>
                  <span className="hidden text-[10px] uppercase tracking-[0.24em] text-[#C8C2CE]/70 sm:inline">
                    15G / 0.5 OZ
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. OUR STORY — "A STORY BEYOND FRAGRANCE" (Left-Bleeding Visual)      */}
      {/* ===================================================================== */}
      <div
        id="our-story"
        ref={storyStageRef}
        className="relative z-10 py-20 md:py-28 lg:py-36"
      >
        {/* Massive Ghost Watermark Typography (matching "15 tons" reference depth) */}
        <motion.div
          style={{ x: ghostTextX }}
          className="pointer-events-none absolute left-[18%] top-[44%] z-0 hidden select-none lg:block"
          aria-hidden="true"
        >
          <span className="font-display text-[150px] font-bold uppercase leading-none tracking-tighter text-white/[0.03] xl:text-[210px]">
            SOLID WAX
          </span>
        </motion.div>

        <div className="container-luxury relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
            {/* Left: Huge Product Cutout Extending Outside Container */}
            <div className="relative lg:col-span-7">
              {/* Spotlight Glow under the floating tin */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(231,220,200,0.16) 0%, rgba(108,58,150,0.2) 48%, transparent 78%)",
                }}
                aria-hidden="true"
              />

              <motion.div
                style={{ y: storyTinY, rotate: storyTinRotate }}
                className="relative -mx-8 sm:-mx-12 lg:-ml-28 lg:mr-0 xl:-ml-40"
              >
                <motion.div
                  initial={{ opacity: 0, x: -45 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.95, ease: LUXURY_EASE }}
                  className="relative aspect-[4/5] w-full max-w-[680px] overflow-hidden"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 68% 68% at 50% 50%, black 35%, transparent 74%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 68% 68% at 50% 50%, black 35%, transparent 74%)",
                  }}
                >
                  <Image
                    src="/images/bukit-leen-smoke.jpg"
                    alt="Bukit Leen solid perfume open black tin surrounded by smoke"
                    fill
                    sizes="(max-width: 1024px) 110vw, 55vw"
                    className="object-cover object-center mix-blend-lighten"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Right: Oversized Asymmetric Story Heading & Narrative */}
            <div className="lg:col-span-5 lg:pl-4">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: LUXURY_EASE }}
                className="mb-5 text-[10.5px] uppercase tracking-[0.28em] text-[#A89FB4]"
              >
                OUR STORY
              </motion.p>

              <motion.h3
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: 0.08, ease: LUXURY_EASE }}
                className="font-display text-4xl font-semibold uppercase leading-[0.98] tracking-[-0.02em] text-[#F5EFE6] sm:text-5xl xl:text-[56px]"
              >
                A STORY <br />
                <span className="text-[#8E8898]">BEYOND</span> <br />
                FRAGRANCE
              </motion.h3>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: 0.18, ease: LUXURY_EASE }}
                className="mt-8 space-y-5 border-l border-[#C8C2CE]/20 pl-6 text-[14px] font-light leading-[1.85] text-[#ABA4B2]"
              >
                <p>
                  <span className="font-normal text-[#E7DCC8]">Bukit Leen</span> was born from a
                  quiet frustration with modern perfumery — fragile glass flacons, fleeting alcohol
                  bursts, and scents engineered to announce a room before you even arrive.
                </p>
                <p>
                  We returned to the tactile origins of scent: natural waxes infused with deep
                  aromatic oils, encased in a matte black sliding vessel designed to age gracefully
                  in your hand. Just a touch of warmth releases an intimate veil of fragrance that
                  moves at your pace.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3. OUR PHILOSOPHY — Three Visually Distinct Editorial Areas           */}
      {/* ===================================================================== */}
      <div id="philosophy" className="relative z-10 border-t border-white/[0.06] py-20 md:py-28 lg:py-36">
        <div className="container-luxury">
          {/* Header Row */}
          <div className="mb-16 grid grid-cols-1 items-end gap-8 lg:mb-24 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: LUXURY_EASE }}
                className="mb-4 text-[10.5px] uppercase tracking-[0.28em] text-[#A89FB4]"
              >
                OUR PHILOSOPHY
              </motion.p>
              <motion.h3
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: 0.08, ease: LUXURY_EASE }}
                className="font-display text-3xl font-semibold uppercase leading-[1.02] tracking-[-0.02em] text-[#F5EFE6] sm:text-5xl lg:text-[52px]"
              >
                SCENT MEANT TO BE <br />
                <span className="text-[#C8C2CE]">FELT, NOT ANNOUNCED.</span>
              </motion.h3>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="relative h-24 w-full max-w-[300px] overflow-hidden rounded-xl border border-white/10 bg-[#0D0A12]">
                <Image
                  src="/images/albani-macro-swipe.png"
                  alt="Macro detail of cream solid perfume wax inside metallic tin"
                  fill
                  sizes="300px"
                  className="object-cover object-center opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#060509]/80 via-transparent to-[#060509]/60" />
                <span className="absolute bottom-2.5 left-3.5 text-[9.5px] uppercase tracking-[0.24em] text-[#E7DCC8]">
                  BOTANICAL WAX TEXTURE
                </span>
              </div>
            </div>
          </div>

          {/* Three Editorial Pillars */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: idx * 0.08, ease: LUXURY_EASE }}
                className="group grid grid-cols-1 items-baseline gap-6 py-10 transition-colors duration-500 hover:bg-white/[0.015] md:grid-cols-12 md:gap-8 md:py-14 lg:px-4"
              >
                <div className="flex items-center gap-4 md:col-span-2">
                  <span className="font-display text-2xl font-semibold tracking-tight text-[#6F667C] transition-colors duration-300 group-hover:text-[#E7DCC8] md:text-3xl">
                    {pillar.index}
                  </span>
                  <div className="h-[1px] w-8 bg-white/15 transition-all duration-500 group-hover:w-12 group-hover:bg-[#C9965B]/60" />
                </div>

                <div className="md:col-span-5">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#8E8898]">
                    {pillar.subtitle}
                  </p>
                  <h4 className="font-display text-2xl font-semibold leading-tight tracking-[-0.01em] text-[#F5EFE6] transition-colors duration-300 group-hover:text-[#E7DCC8] sm:text-3xl">
                    {pillar.title}
                  </h4>
                </div>

                <div className="md:col-span-5">
                  <p className="text-[14px] font-light leading-[1.8] text-[#A69FAD]">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 4. PRODUCT SHOWCASE — "SMALL FORM. DISTINCTIVE FRAGRANCE."            */}
      {/* ===================================================================== */}
      <div
        id="craft"
        ref={explodedStageRef}
        className="relative z-10 py-24 md:py-32 lg:py-40"
      >
        <div className="container-luxury">
          {/* Top Heading + Format Explanation */}
          <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:mb-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: LUXURY_EASE }}
                className="mb-4 text-[10.5px] uppercase tracking-[0.28em] text-[#A89FB4]"
              >
                PRECISION VESSEL &amp; FORMULA
              </motion.p>
              <motion.h3
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: 0.08, ease: LUXURY_EASE }}
                className="font-display text-4xl font-semibold uppercase leading-[0.98] tracking-[-0.02em] text-[#F5EFE6] sm:text-5xl lg:text-[58px]"
              >
                SMALL FORM. <br />
                <span className="text-[#C8C2CE]">DISTINCTIVE</span> <br />
                FRAGRANCE.
              </motion.h3>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.16, ease: LUXURY_EASE }}
              className="lg:col-span-5"
            >
              <p className="text-[14px] font-light leading-[1.85] text-[#ABA4B2]">
                Housed in a rounded matte-black metal tin with a smooth sliding cover, our solid
                perfume replaces pressurized spray with an intimate cream-colored wax core. Every
                element — lid tension, metal finish, and botanical matrix — is engineered for tactile
                permanence.
              </p>
            </motion.div>
          </div>

          {/* Exploded Technical Diagram (inspired by bottom of Reference Image 2) */}
          <motion.div
            style={{ scale: explodedScale }}
            className="relative mx-auto max-w-5xl"
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#07060A] shadow-[0_36px_100px_rgba(0,0,0,0.9)] sm:aspect-[16/10]">
              {/* Subtle radial plum spotlight */}
              <div
                className="pointer-events-none absolute inset-0 z-[1]"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(112,68,158,0.16) 0%, rgba(6,5,9,0.2) 55%, rgba(6,5,9,0.92) 95%)",
                }}
              />

              <Image
                src="/images/buckit-lean-exploded.jpg"
                alt="Exploded studio view of Bukit Leen solid perfume sliding lid, cream wax block, and rounded metal tin"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain object-center p-2 sm:p-6"
              />

              {/* Architectural Callout Lines (Desktop & Tablet) */}
              <div className="pointer-events-none absolute inset-0 z-[3] hidden md:block">
                {/* Callout 1: Sliding Black Lid */}
                <div className="absolute right-[6%] top-[14%] flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full border border-[#E7DCC8] bg-[#060509]" />
                  <div className="h-[1px] w-16 bg-gradient-to-r from-[#C8C2CE]/70 to-transparent lg:w-24" />
                  <div className="text-left">
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F5EFE6]">
                      Sliding Matte Lid
                    </p>
                    <p className="text-[11px] font-light text-[#9E96A8]">
                      Original debossed monochrome typography
                    </p>
                  </div>
                </div>

                {/* Callout 2: Cream Perfume Wax */}
                <div className="absolute left-[4%] top-[44%] flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E7DCC8]">
                      Cream Wax Core
                    </p>
                    <p className="text-[11px] font-light text-[#9E96A8]">
                      Slow-release botanical oil &amp; beeswax
                    </p>
                  </div>
                  <div className="h-[1px] w-16 bg-gradient-to-l from-[#E7DCC8]/70 to-transparent lg:w-24" />
                  <div className="h-2 w-2 rounded-full border border-[#E7DCC8] bg-[#060509]" />
                </div>

                {/* Callout 3: Rounded Metal Tin */}
                <div className="absolute bottom-[14%] right-[7%] flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full border border-[#C8C2CE] bg-[#060509]" />
                  <div className="h-[1px] w-14 bg-gradient-to-r from-[#C8C2CE]/70 to-transparent lg:w-20" />
                  <div className="text-left">
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F5EFE6]">
                      Rounded Metal Tin
                    </p>
                    <p className="text-[11px] font-light text-[#9E96A8]">
                      Anodized pocket chassis, brushed rim
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Spec Strip for the 3 exploded layers */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 md:hidden">
              <div className="border-l border-white/15 pl-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#F5EFE6]">
                  Sliding Matte Lid
                </p>
                <p className="mt-0.5 text-xs font-light text-[#9E96A8]">
                  Monochrome signature label
                </p>
              </div>
              <div className="border-l border-[#E7DCC8]/40 pl-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#E7DCC8]">
                  Cream Wax Core
                </p>
                <p className="mt-0.5 text-xs font-light text-[#9E96A8]">
                  Alcohol-free solid base
                </p>
              </div>
              <div className="border-l border-white/15 pl-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#F5EFE6]">
                  Rounded Metal Tin
                </p>
                <p className="mt-0.5 text-xs font-light text-[#9E96A8]">
                  Brushed rim pocket casing
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

