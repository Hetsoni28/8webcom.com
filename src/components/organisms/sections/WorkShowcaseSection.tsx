'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { motion, animate, useInView, useMotionValue, useReducedMotion, PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { EASE_OUT } from '@/lib/animations';
import { DETAIL_QUALITY, imageAspect } from '@/lib/images';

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

const GAP = 24;
const AUTOPLAY_MS = 4500;
const SPRING = { type: 'spring' as const, stiffness: 220, damping: 32, mass: 0.9 };

export function WorkShowcaseSection({
  subTitle = 'Case Studies',
  heading = 'Let’s See Our Work Showcase',
  items = [],
}: WorkShowcaseSectionProps) {
  const total = items.length;
  const prefersReducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLLIElement>(null);
  const x = useMotionValue(0);
  const isDragging = useRef(false);
  // Autoplay only while the section is on screen, so it doesn't run ahead unseen
  const inView = useInView(sectionRef, { amount: 0.3 });

  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // Endless loop: the cards are rendered twice, and when the track reaches the copy
  // it jumps back to the same-looking spot in the first set. Only worth it when there
  // are more cards than fit on screen.
  const loop = total > visible;

  // Measure card width + how many fit
  useEffect(() => {
    const measure = () => {
      const vp = viewportRef.current;
      const card = cardRef.current;
      if (!vp || !card) return;
      const s = card.offsetWidth + GAP;
      setStep(s);
      setVisible(Math.max(1, Math.floor((vp.offsetWidth + GAP) / s)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    return () => ro.disconnect();
  }, [total]);

  const setIdx = useCallback((i: number) => {
    indexRef.current = i;
    setIndex(i);
  }, []);

  const goTo = useCallback(
    (i: number) => {
      if (!loop) i = 0;
      setIdx(i);
      animate(x, -i * step, {
        ...SPRING,
        // Landed on the copy → jump to the identical position in the first set
        onComplete: () => {
          if (indexRef.current >= total) {
            setIdx(indexRef.current - total);
            x.set(-indexRef.current * step);
          }
        },
      });
    },
    [loop, step, total, x, setIdx]
  );

  // Keep the track position correct after resize
  useEffect(() => {
    x.set(-indexRef.current * step);
  }, [step, x]);

  const next = useCallback(() => {
    let i = indexRef.current;
    if (i >= total) {
      i -= total;
      x.set(x.get() + total * step);
    }
    goTo(i + 1);
  }, [goTo, step, total, x]);

  const prev = useCallback(() => {
    let i = indexRef.current;
    if (i <= 0) {
      i += total;
      x.set(x.get() - total * step);
    }
    goTo(i - 1);
  }, [goTo, step, total, x]);

  // Autoplay
  useEffect(() => {
    if (!loop || !inView || isPaused || prefersReducedMotion) return;
    const t = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [loop, inView, isPaused, prefersReducedMotion, next, index]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (!step) return;
    const projected = -x.get() - info.velocity.x * 0.2;
    let i = Math.round(projected / step);
    if (i < 0) {
      // Dragged past the first card: continue from the copy's end
      i += total;
      x.set(x.get() - total * step);
    }
    goTo(Math.min(i, total));
    // Let the click that ends a drag be ignored
    setTimeout(() => {
      isDragging.current = false;
    }, 0);
  };

  if (total === 0) return null;

  const current = ((index % total) + total) % total;
  const progress = (current + 1) / total;
  const cards = loop ? [...items, ...items] : items;

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Case Studies Carousel"
      ref={sectionRef}
      className="py-24 lg:py-32 scroll-mt-28 bg-white overflow-hidden"
      id="case-studies-sec"
      // Pause only while using the keyboard here; a mouse click leaves focus on the
      // arrow button, which used to stop autoplay for good
      onFocus={(e) => {
        if ((e.target as HTMLElement).matches(':focus-visible')) setIsPaused(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setIsPaused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
      }}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Showing case study {current + 1} of {total}: {items[current]?.title}
      </div>

      <div className="container-site">
        <SectionHeader
          eyebrow={subTitle}
          title={heading}
          className="mb-12 lg:mb-14"
          aside={
            <div className="flex items-center gap-5">
              <div className="font-semibold tabular-nums text-sm text-gray-400" aria-hidden="true">
                <span className="text-[#1F2429] text-base">{String(current + 1).padStart(2, '0')}</span>
                {' / '}
                {String(total).padStart(2, '0')}
              </div>
              <div className="flex items-center gap-2.5">
                {([
                  ['prev', 'Previous case study', ArrowLeft],
                  ['next', 'Next case study', ArrowRight],
                ] as const).map(([dir, label, Icon]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => (dir === 'prev' ? prev() : next())}
                    aria-label={label}
                    className="w-12 h-12 rounded-full border border-gray-200 bg-white text-[#1F2429] flex items-center justify-center cursor-pointer transition-colors duration-300 hover:bg-[#1F2429] hover:border-[#1F2429] hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0799B3] focus-visible:ring-offset-2"
                  >
                    <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          }
        />

        {/* Track viewport — overflow visible on the right so the next card peeks */}
        <motion.div
          ref={viewportRef}
          className="reveal-media relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.1, ease: EASE_OUT }}
        >
          <motion.ul
            className="flex cursor-grab active:cursor-grabbing touch-pan-y"
            style={{ x, gap: GAP }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            drag={loop ? "x" : false}
            dragConstraints={{ left: -(cards.length - visible) * step, right: step }}
            dragElastic={0.12}
            dragMomentum={false}
            onDragStart={() => {
              isDragging.current = true;
            }}
            onDragEnd={handleDragEnd}
          >
            {cards.map((item, i) => (
              <li
                key={`${item.id}-${i}`}
                ref={i === 0 ? cardRef : undefined}
                className="shrink-0 w-[78vw] sm:w-90 lg:w-98"
                // The looping copy is for looks only
                aria-hidden={i >= total || undefined}
              >
                <a
                  href={item.url}
                  tabIndex={i >= total ? -1 : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  onClick={(e) => {
                    if (isDragging.current) e.preventDefault();
                  }}
                  className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0799B3] focus-visible:ring-offset-4 rounded-2xl"
                >
                  {/* Wider-than-4:5 screenshots get their own shape (no side crop); taller ones keep 4:5 and scroll on hover */}
                    <div className="relative aspect-4/5 rounded-2xl overflow-hidden bg-[#F1F4F6] border border-gray-200/80" style={{ aspectRatio: Math.max(imageAspect(item.image) ?? 0.8, 0.8) }}>
                    <Image
                      src={item.image}
                      alt={`${item.title} website designed and developed by 8webcom.com`}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 78vw, 392px"
                      quality={DETAIL_QUALITY}
                      className="object-cover object-top transition-[object-position,transform] duration-3500 ease-in-out group-hover:object-bottom"
                    />
                    <span className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white text-[#1F2429] flex items-center justify-center shadow-md opacity-0 translate-y-2 transition-[opacity,transform] duration-500 ease-out-expo group-hover:opacity-100 group-hover:translate-y-0">
                      <ArrowUpRight className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="pt-5 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <span className="block text-[12px] font-bold uppercase tracking-[0.16em] text-[#078097] mb-1.5">
                        {item.category}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-[#1F2429] tracking-tight leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <span className="shrink-0 mt-6 text-[13px] font-semibold text-gray-500 transition-colors duration-300 group-hover:text-[#0799B3]">
                      Visit Website<span className="sr-only"> (opens in new tab)</span>
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Progress rail */}
        <div className="mt-12 h-px w-full bg-gray-200 relative overflow-hidden" aria-hidden="true">
          <motion.span
            className="absolute inset-y-0 left-0 w-full bg-[#1F2429] origin-left"
            animate={{ scaleX: progress }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          />
        </div>
      </div>
    </section>
  );
}
