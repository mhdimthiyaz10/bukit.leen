"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

const VIDEO_SRC_DESKTOP = "/videos/hero-scroll.mp4";
const VIDEO_SRC_MOBILE = "/videos/hero-scroll-mobile.mp4";
const POSTER_SRC = "/images/hero-first-frame.jpg";

// Frame-rate-independent exponential damping factor.
// 9.5 glides smoothly over discrete mouse-wheel ticks while staying responsive.
const SMOOTH_LAMBDA = 9.5;
const SEEK_EPSILON_SEC = 0.002;
const IDLE_EPSILON_SEC = 0.0004;
const SEEK_STALL_RECOVERY_MS = 100;

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Mutable animation state kept in refs to avoid React re-renders on scroll
  const targetProgressRef = useRef(0);
  const smoothedTimeRef = useRef(0);
  const durationRef = useRef(0);
  const isReadyRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTsRef = useRef<number>(0);
  const lastSeekTsRef = useRef<number>(0);
  const reducedMotionRef = useRef(false);

  // Pick mobile-optimized 720p all-intra stream on narrow viewports
  const [videoSrc, setVideoSrc] = useState(VIDEO_SRC_DESKTOP);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    if (window.innerWidth < 768) {
      setVideoSrc(VIDEO_SRC_MOBILE);
    }
  }, []);

  const computeScrollProgress = useCallback((): number => {
    const container = containerRef.current;
    if (!container) return 0;

    const rect = container.getBoundingClientRect();
    const viewportHeight = stickyRef.current?.offsetHeight || window.innerHeight;
    const scrollableDistance = Math.max(1, container.offsetHeight - viewportHeight);

    const raw = -rect.top / scrollableDistance;
    return Math.min(1, Math.max(0, raw));
  }, []);

  const stepAnimation = useCallback((now: number) => {
      const video = videoRef.current;
      const duration = durationRef.current;

      if (!lastFrameTsRef.current) {
        lastFrameTsRef.current = now;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTsRef.current) / 1000));
      lastFrameTsRef.current = now;

      const targetProgress = targetProgressRef.current;

      if (!video || !isReadyRef.current || !Number.isFinite(duration) || duration <= 0) {
        rafIdRef.current = null;
        return;
      }

      if (!video.paused) {
        video.pause();
      }

      const maxTime = Math.max(0, duration - 0.001);
      const targetTime = Math.min(maxTime, Math.max(0, targetProgress * duration));

      if (reducedMotionRef.current) {
        smoothedTimeRef.current = targetTime;
      } else {
        const alpha = 1 - Math.exp(-SMOOTH_LAMBDA * dt);
        smoothedTimeRef.current += (targetTime - smoothedTimeRef.current) * alpha;
      }

      const nextTime = Math.min(maxTime, Math.max(0, smoothedTimeRef.current));
      const canSeek =
        !video.seeking || now - lastSeekTsRef.current > SEEK_STALL_RECOVERY_MS;

      if (canSeek && Math.abs(video.currentTime - nextTime) > SEEK_EPSILON_SEC) {
        try {
          video.currentTime = nextTime;
          lastSeekTsRef.current = now;
        } catch {
          // Ignore transient seek errors while media buffers
        }
      }

      const isAtTarget =
        Math.abs(targetTime - smoothedTimeRef.current) < IDLE_EPSILON_SEC &&
        Math.abs(video.currentTime - targetTime) < SEEK_EPSILON_SEC * 2 &&
        !video.seeking;

      if (isAtTarget) {
        smoothedTimeRef.current = targetTime;
        rafIdRef.current = null;
        lastFrameTsRef.current = 0;
        return;
      }

      rafIdRef.current = requestAnimationFrame(stepAnimation);
    }, []);

  const startLoop = useCallback(() => {
    if (rafIdRef.current === null) {
      lastFrameTsRef.current = 0;
      rafIdRef.current = requestAnimationFrame(stepAnimation);
    }
  }, [stepAnimation]);

  // Initialize video readiness, seeked pipelining, scroll listeners, and cleanup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Ensure video never auto-plays or loops
    video.pause();
    video.loop = false;

    const markMetadataReady = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
      }
      video.pause();
    };

    const markFirstFrameReady = () => {
      markMetadataReady();
      if (video.readyState >= 2 && durationRef.current > 0) {
        isReadyRef.current = true;
        setIsVideoReady(true);

        const initialProgress = computeScrollProgress();
        targetProgressRef.current = initialProgress;
        const maxTime = Math.max(0, durationRef.current - 0.001);
        const initialTime = Math.min(
          maxTime,
          Math.max(0, initialProgress * durationRef.current)
        );
        smoothedTimeRef.current = initialTime;

        if (Math.abs(video.currentTime - initialTime) > SEEK_EPSILON_SEC) {
          try {
            video.currentTime = initialTime;
          } catch {
            // Will sync on next rAF
          }
        }
      }
    };

    // Pipeline next seek immediately when a seek completes
    const handleSeeked = () => {
      if (Math.abs(video.currentTime - smoothedTimeRef.current) > SEEK_EPSILON_SEC) {
        startLoop();
      }
    };

    if (video.readyState >= 1) {
      markMetadataReady();
    }
    if (video.readyState >= 2) {
      markFirstFrameReady();
    }

    const handleScroll = () => {
      targetProgressRef.current = computeScrollProgress();
      startLoop();
    };

    const handleResize = () => {
      targetProgressRef.current = computeScrollProgress();
      startLoop();
    };

    video.addEventListener("loadedmetadata", markMetadataReady);
    video.addEventListener("loadeddata", markFirstFrameReady);
    video.addEventListener("canplay", markFirstFrameReady);
    video.addEventListener("seeked", handleSeeked);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    if (video.readyState === 0) {
      video.load();
    }

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      video.removeEventListener("loadedmetadata", markMetadataReady);
      video.removeEventListener("loadeddata", markFirstFrameReady);
      video.removeEventListener("canplay", markFirstFrameReady);
      video.removeEventListener("seeked", handleSeeked);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [videoSrc, computeScrollProgress, startLoop]);

  return (
    <section
      ref={containerRef}
      className="relative h-[320svh] sm:h-[360svh] lg:h-[420vh] w-full bg-ink"
      aria-label="Hero Showcase"
    >
      {/* Sticky Viewport pinned for the full scroll sequence */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center bg-ink"
      >
        {/* Video & Poster Layer */}
        <div className="absolute inset-0 z-0 bg-ink">
          <video
            ref={videoRef}
            src={videoSrc}
            poster={POSTER_SRC}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            onPlay={(e) => e.currentTarget.pause()}
            className="w-full h-full object-cover object-center will-change-transform"
            aria-hidden="true"
          />

          {/* Exact frame-0 poster overlay to prevent any blank frame or flash before video decodes */}
          <div
            className={`absolute inset-0 transition-opacity duration-300 ease-out pointer-events-none ${
              isVideoReady ? "opacity-0" : "opacity-100"
            }`}
            aria-hidden="true"
          >
            <Image
              src={POSTER_SRC}
              alt="NOIRÉ luxury perfume showcase"
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>

          {/* Ambient Overlays for luxury editorial contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-transparent w-full lg:w-[65%] z-[1] pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink via-ink/40 to-transparent z-[1] pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/80 to-transparent z-[1] pointer-events-none" />
        </div>

        {/* Main Hero Content */}
        <div className="container-luxury relative z-10 w-full pt-24 pb-12 md:pt-32 md:pb-16 lg:pt-36 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[420px] lg:min-h-[520px]">
            {/* Left Column: Typography */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[96px] xl:text-[102px] font-normal leading-[0.94] tracking-tight text-text-light mb-5 md:mb-8">
                Scents <br />
                That{" "}
                <span className="font-serif italic text-gold font-normal">
                  Stay.
                </span>
              </h1>

              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-text-muted-dark/90 font-normal max-w-md leading-relaxed">
                CRAFTED FOR QUIETER MOMENTS AND BOLDER VERSIONS OF YOU.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
