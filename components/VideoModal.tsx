"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Volume2, Sparkles } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/90 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl bg-ink-soft border border-text-muted-dark/30 shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Brand Story"
          >
            {/* Top Bar */}
            <div className="px-6 py-4 border-b border-text-muted-dark/20 flex items-center justify-between text-text-light">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-text-muted-dark">
                  Maison NOIRÉ • The Story
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-text-muted-dark hover:text-text-light transition-colors p-1"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Viewport / Atmospheric Presentation */}
            <div className="relative aspect-video w-full bg-ink flex items-center justify-center overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                poster="/images/hero-perfume.jpg"
              >
                {/* Fallback to high-end ambient imagery if video format is not supplied */}
                <source src="https://assets.mixkit.co/videos/preview/mixkit-perfume-bottle-with-water-drops-in-the-dark-42861-large.mp4" type="video/mp4" />
              </video>

              {/* Overlaid Editorial Text */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent flex flex-col justify-end p-8 md:p-12 text-text-light pointer-events-none">
                <p className="font-serif italic text-gold text-2xl md:text-3xl mb-2 font-normal">
                  &ldquo;A perfume must not speak before you do; it lingers after you depart.&rdquo;
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted-dark font-sans">
                  GRASSE • DESERT TERROIR • HAUTE EXTRACTION
                </p>
              </div>
            </div>

            {/* Footer with close button */}
            <div className="p-4 bg-ink flex items-center justify-between text-[11px] text-text-muted-dark tracking-widest uppercase">
              <span>Chapter 1: The Alchemy of Stillness</span>
              <button
                onClick={onClose}
                className="text-text-light hover:text-gold transition-colors font-medium"
              >
                CLOSE [ESC]
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

