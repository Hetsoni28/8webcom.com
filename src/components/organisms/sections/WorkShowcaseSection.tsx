'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useInView, useReducedMotion, PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SectionTitle } from '@/components/molecules/SectionTitle';
import { EASE_OUT } from '@/lib/animations';
import { DETAIL_QUALITY } from '@/lib/images';

export interface CaseStudyItem {
  id: string | number;
  title: string;
  category: string;
  image: string;
  url: string;
}

export interface WorkShowcaseSectionProps {
  subTitle?: string;
  heading?: string;
  items?: CaseStudyItem[];
}

const AUTOPLAY_MS = 4500;
const SPRING = { type: 'spring' as const, stiffness: 170, damping: 26, mass: 0.9 };

// Where a card sits by its distance from the one in focus. x is a share of the
// card's own width; side cards turn slightly away so the row has some depth.
const SLOTS = [
  { x: 0, scale: 1, rotateY: 0, opacity: 1 },
  { x: 95, scale: 0.82, rotateY: 8, opacity: 1 },
  { x: 173, scale: 0.66, rotateY: 12, opacity: 0.85 },
  { x: 235, scale: 0.55, rotateY: 14, opacity: 0 },
];

// The screenshots are 425 × 470 (Sanity → Case Studies); the centre card stays
// near that size so they stay sharp.
const CARD_RATIO = '425 / 470';

export function WorkShowcaseSection({
  subTitle = 'Case Studies',
  heading = 'Let’s See Our Work Showcase',
  items = [],
}: WorkShowcaseSectionProps) {
  const total = items.length;
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  // Autoplay only while the section is on screen
  const inView = useInView(sectionRef, { amount: 0.3 });

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => setActive(((i % total) + total) % total), [total]);
  const next = useCallback(() => go(active + 1), [go, active]);
  const prev = useCallback(() => go(active - 1), [go, active]);

  useEffect(() => {
    if (total < 2 || !inView || paused || reduceMotion) return;
    const t = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [total, inView, paused, reduceMotion, next]);

  // Swipe / drag: the cards don't follow the finger, a flick moves one step
  const dragged = useRef(false);
  const onPanEnd = (_: unknown, info: PanInfo) => {
    const dx = info.offset.x + info.velocity.x * 0.15;
    if (Math.abs(dx) > 40) {
      dragged.current = true;
      if (dx < 0) next();
      else prev();
      setTimeout(() => (dragged.current = false), 0);
    }
  };

  if (total === 0) return null;
  const current = items[active];

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Case Studies Carousel"
      ref={sectionRef}
      id="case-studies-sec"
      className="py-24 lg:py-32 scroll-mt-28 bg-white overflow-hidden"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
      }}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Showing case study {active + 1} of {total}: {current.title}
      </div>

      <div className="container-site">
        <SectionTitle subTitle={subTitle} heading={heading} align="center" size="lg" className="mb-14 lg:mb-16" />
      </div>

      {/* Stage: the invisible box gives it the centre card's size; the cards sit on top */}
      <motion.div
        className="relative mx-auto w-[min(76vw,440px)] touch-pan-y select-none"
        style={{ perspective: 1600 }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1, ease: EASE_OUT }}
        onPanEnd={onPanEnd}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="invisible" style={{ aspectRatio: CARD_RATIO }} aria-hidden="true" />

        {items.map((item, i) => {
          let d = (i - active + total) % total;
          if (d > total / 2) d -= total;
          const slot = SLOTS[Math.min(Math.abs(d), SLOTS.length - 1)];
          const side = Math.sign(d);
          const isActive = d === 0;

          return (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              tabIndex={isActive ? 0 : -1}
              aria-hidden={!isActive || undefined}
              onClick={(e) => {
                if (dragged.current) return e.preventDefault();
                // A side card comes to the centre first; the centre one opens the site
                if (!isActive) {
                  e.preventDefault();
                  go(i);
                }
              }}
              className={`group absolute inset-0 block rounded-2xl overflow-hidden bg-[#F1F4F6] border border-gray-200/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0799B3] focus-visible:ring-offset-4 ${
                isActive ? 'shadow-[0_24px_60px_-28px_rgba(31,36,41,0.45)]' : 'cursor-pointer'
              }`}
              style={{ zIndex: 10 - Math.abs(d), pointerEvents: slot.opacity === 0 ? 'none' : undefined }}
              initial={false}
              animate={{
                x: `${side * slot.x}%`,
                scale: slot.scale,
                rotateY: -side * slot.rotateY,
                opacity: slot.opacity,
              }}
              transition={reduceMotion ? { duration: 0 } : SPRING}
            >
              <Image
                src={item.image}
                alt={`${item.title} website designed and developed by 8webcom.com`}
                fill
                draggable={false}
                sizes="(max-width: 640px) 76vw, 440px"
                quality={DETAIL_QUALITY}
                className="object-cover object-top"
              />
              {/* Side cards sit a step back */}
              <span
                className={`absolute inset-0 bg-white transition-opacity duration-500 ${isActive ? 'opacity-0' : 'opacity-15 group-hover:opacity-0'}`}
                aria-hidden="true"
              />
            </motion.a>
          );
        })}
      </motion.div>

      {/* The project in focus + controls */}
      <div className="mx-auto w-[min(76vw,440px)] mt-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5 sm:gap-6">
        <div className="flex-1 min-w-0 sm:min-h-[76px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              <span className="block text-[12px] font-bold uppercase tracking-[0.16em] text-[#078097] mb-1.5">{current.category}</span>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-lg sm:text-xl font-bold text-[#1F2429] tracking-tight leading-snug hover:text-[#0799B3] transition-colors duration-300"
              >
                {current.title}
                <ArrowUpRight className="inline-block align-[-2px] ml-1.5 w-4.5 h-4.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="shrink-0 flex items-center gap-3">
          <button
            type="button"
            onClick={() => prev()}
            aria-label="Previous case study"
            className="w-11 h-11 rounded-full border border-gray-200 bg-white text-[#1F2429] flex items-center justify-center cursor-pointer transition-colors duration-300 hover:bg-[#1F2429] hover:border-[#1F2429] hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0799B3] focus-visible:ring-offset-2"
          >
            <ArrowLeft className="w-4.5 h-4.5" aria-hidden="true" />
          </button>
          <span className="w-14 text-center font-semibold tabular-nums text-sm text-gray-400" aria-hidden="true">
            <span className="text-[#1F2429]">{String(active + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => next()}
            aria-label="Next case study"
            className="w-11 h-11 rounded-full border border-gray-200 bg-white text-[#1F2429] flex items-center justify-center cursor-pointer transition-colors duration-300 hover:bg-[#1F2429] hover:border-[#1F2429] hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0799B3] focus-visible:ring-offset-2"
          >
            <ArrowRight className="w-4.5 h-4.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
