'use client';

import { useRef, useEffect } from 'react';
import { motion, animate, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Stat } from '@/types';
import { EASE_OUT } from '@/lib/animations';

const ACCENTS = ['var(--brand-primary)', 'var(--brand-secondary)'];
// How far round each ring draws (decorative), so the dots land at different points
const RING_FILL = [0.8, 0.62, 0.86, 0.7];

const R = 96; // ring radius in the 200 × 200 viewBox
const DURATION = 2.2;

function StatCircle({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();

  // One value drives the ring, the dot and the number, so they finish together
  const progress = useMotionValue(0);
  const fill = RING_FILL[index % RING_FILL.length];
  const accent = ACCENTS[index % ACCENTS.length];

  const arc = useTransform(progress, (p) => p * fill);
  const dotX = useTransform(progress, (p) => 100 + R * Math.sin(2 * Math.PI * p * fill));
  const dotY = useTransform(progress, (p) => 100 - R * Math.cos(2 * Math.PI * p * fill));
  const number = useTransform(progress, (p) => Math.round(p * stat.value).toLocaleString('en-IN'));

  useEffect(() => {
    if (!isInView) return;
    if (reduce) {
      progress.set(1);
      return;
    }
    const controls = animate(progress, 1, { duration: DURATION, delay: index * 0.15, ease: EASE_OUT });
    return () => controls.stop();
  }, [isInView, reduce, progress, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, delay: index * 0.1, ease: EASE_OUT }}
      className="group relative mx-auto w-full max-w-72 aspect-square @container"
    >
      {/* Ring + travelling dot */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <circle cx="100" cy="100" r={R} fill="none" stroke="#DDE3E9" strokeWidth="1.25" />
        <motion.circle
          cx="100"
          cy="100"
          r={R}
          fill="none"
          strokeWidth="1.75"
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          style={{ stroke: accent, pathLength: arc }}
        />
        <motion.circle cx={dotX} cy={dotY} r="9" style={{ fill: accent }} fillOpacity="0.22" />
        <motion.circle cx={dotX} cy={dotY} r="4.5" style={{ fill: accent }} />
      </svg>

      {/* Inner disc */}
      <div className="absolute inset-[8%] rounded-full bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.12)] flex flex-col items-center justify-center text-center px-[10%] transition-[box-shadow,transform] duration-500 ease-out-expo group-hover:shadow-[0_18px_44px_-18px_rgba(15,23,42,0.22)] group-hover:-translate-y-1">
        <p className="flex items-baseline font-extrabold text-neutral tracking-[-0.03em] leading-none tabular-nums text-[length:clamp(30px,17cqw,60px)]">
          <motion.span>{number}</motion.span>
          <span style={{ color: accent }}>{stat.suffix}</span>
        </p>
        <p className="mt-3 font-semibold text-gray-600 leading-snug text-[length:clamp(13px,6cqw,18px)]">{stat.label}</p>
      </div>
    </motion.div>
  );
}

export interface StatsSectionProps {
  stats: Stat[];
}

export function StatsSection({ stats }: StatsSectionProps) {
  if (!stats || stats.length === 0) return null;

  return (
    <section className="py-20 lg:py-28 bg-[#F6F8F9] border-y border-gray-200/60" id="counters-sec" aria-label="Company milestones">
      <div className="container-site">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-10 lg:gap-x-12">
          {stats.map((stat, idx) => (
            <StatCircle key={stat.label || idx} stat={stat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
