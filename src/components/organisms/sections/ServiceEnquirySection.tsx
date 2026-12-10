'use client';

import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { SectionTitle } from '@/components/molecules/SectionTitle';
import { EnquiryForm } from '@/components/molecules/EnquiryForm';
import { Reveal } from '@/components/atoms/Reveal';
import { fadeLeft, fadeRight } from '@/lib/animations';
import { useSiteSettings } from '@/components/providers/SiteSettingsProvider';

export interface ServiceEnquirySectionProps {
  /** The service's name: shown in the heading and sent with the enquiry */
  service: string;
  /** e.g. /services/web-development — shown in the email */
  pagePath: string;
  subTitle?: string;
  headingPrefix?: string;
  description?: string;
}

// The enquiry form on each service page. Text: Sanity → Services Pages →
// "Enquiry form section"; phone & email: Site Settings → Contact details.
export function ServiceEnquirySection({ service, pagePath, subTitle, headingPrefix, description }: ServiceEnquirySectionProps) {
  const { contact } = useSiteSettings();
  const channels = [
    { href: `tel:${contact.phone.replace(/[^\d+]/g, '')}`, label: 'Call us', value: contact.phone, Icon: Phone },
    { href: `mailto:${contact.email}`, label: 'Email us', value: contact.email, Icon: Mail },
  ];

  return (
    <section id="enquiry" className="py-24 lg:py-32 bg-white scroll-mt-28">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal variants={fadeLeft} className="lg:col-span-5 lg:sticky lg:top-32">
            <SectionTitle
              subTitle={subTitle}
              heading={headingPrefix ?? ''}
              highlight={service}
              description={description}
              size="lg"
              noAnimate
              className="mb-10"
            />

            <ul className="space-y-4">
              {channels.map(({ href, label, value, Icon }) => (
                <li key={href}>
                  <a href={href} className="group inline-flex items-center gap-4">
                    <span className="w-11 h-11 rounded-full bg-[#0799B3]/10 text-[#0799B3] flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#0799B3] group-hover:text-white">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-gray-500">{label}</span>
                      <span className="block text-base sm:text-lg font-semibold text-[#1F2429] transition-colors duration-300 group-hover:text-[#0799B3]">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variants={fadeRight} className="lg:col-span-7">
            <EnquiryForm service={service} formName="service_enquiry" pagePath={pagePath} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
