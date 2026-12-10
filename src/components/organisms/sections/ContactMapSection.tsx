'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useSiteSettings } from '@/components/providers/SiteSettingsProvider';

// Map: Sanity → Site Settings → Contact details (map embed link).
export function ContactMapSection() {
  const { contact } = useSiteSettings();
  return (
    <section className="pb-24 lg:pb-32 bg-white relative">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden border border-gray-200/80 shadow-xl bg-gray-100 h-[450px] lg:h-[500px]"
        >
          {/* Responsive Google Maps Embed centered on Sun Gravitas Satellite Ahmedabad */}
          <iframe
            title="8webcom Office Location"
            src={contact.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full grayscale-[20%] contrast-[1.05]"
          />
        </motion.div>
      </div>
    </section>
  );
}
