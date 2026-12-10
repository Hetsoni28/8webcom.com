'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heading } from '@/components/atoms/Heading';
import { Badge } from '@/components/atoms/Badge';
import { useSiteSettings } from '@/components/providers/SiteSettingsProvider';
import { EnquiryForm } from '@/components/molecules/EnquiryForm';

import {
  Clock,
  Shield,
  Zap
} from 'lucide-react';

// Same three icons/colours as before, cycled for any number of trust points
const HIGHLIGHT_STYLE = [
  { Icon: Clock, accent: 'var(--brand-primary)' },
  { Icon: Shield, accent: 'var(--brand-secondary)' },
  { Icon: Zap, accent: 'var(--brand-primary)' },
];

export interface ContactIntro {
  subTitle?: string;
  heading: string;
  highlight?: string;
  description: string;
  highlights: { title: string; description?: string }[];
  channelsTitle: string;
}

export function ContactMainSection({ intro, formServices }: { intro: ContactIntro; formServices: string[] }) {
  const { socialLinks } = useSiteSettings();

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Decorative ambient background glows with smooth floating animations */}

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* ── Left Content Column (Beast Typography & Trust Highlights) ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-10 pt-2"
          >
            <div>
              {intro.subTitle && <Badge variant="primary" label={intro.subTitle} className="mb-4" />}

              <Heading as="h2" size="beast" className="mb-6">
                {intro.heading}
                {intro.highlight && (
                  <>
                    {' '}
                    <br className="hidden sm:inline" />
                    <span className="text-primary">{intro.highlight}</span>
                  </>
                )}
              </Heading>

              <p className="text-gray-600 text-base md:text-lg leading-relaxed">{intro.description}</p>
            </div>

            {/* Trust points (Sanity → Contact Page → Form section) */}
            <div className="space-y-5 pt-2">
              {intro.highlights.map((item, i) => {
                const { Icon, accent } = HIGHLIGHT_STYLE[i % HIGHLIGHT_STYLE.length];
                return (
                  <motion.div
                    key={`${item.title}-${i}`}
                    whileHover={{ y: -4, scale: 1.012 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-gray-50/80 border border-gray-100 hover:bg-white hover:shadow-lg transition-all duration-300 group cursor-default"
                    style={{ ["--accent" as string]: accent }}
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 shadow-sm text-(--accent) bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] group-hover:scale-110 group-hover:bg-(--accent) group-hover:text-white">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-neutral mb-1 transition-colors duration-300 group-hover:text-(--accent)">{item.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Social links (Sanity → Site Settings → Social media) */}
            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-4">
                {intro.channelsTitle}
              </span>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.slice(0, 5).map((item) => (
                  <motion.a
                    key={item.platform}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-primary hover:text-white text-xs font-bold text-gray-600 shadow-sm hover:shadow-md transition-colors duration-300"
                  >
                    {item.platform}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Right Form Column (Full Interactive Contact Card) ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <EnquiryForm services={formServices} formName="contact" pagePath="/contacts" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
