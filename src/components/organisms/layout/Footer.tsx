import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/atoms/Logo';
import { SocialLink } from '@/components/molecules/SocialLink';
import { MapPin, Phone, Mail, Globe, ChevronRight } from 'lucide-react';
import type { ResolvedSiteSettings } from '@/sanity/content';

// Server Component: no client JS ships for the footer on any page.
// All content comes from Sanity → Site Settings.

function FooterNavLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 text-base sm:text-lg text-gray-300 hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
    >
      <ChevronRight
        className="w-4 h-4 text-white shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"
        aria-hidden="true"
      />
      <span className="sm:whitespace-nowrap transition-transform duration-500 ease-out-expo group-hover:translate-x-1">{label}</span>
    </Link>
  );
}

export function Footer({ settings }: { settings: ResolvedSiteSettings }) {
  const currentYear = new Date().getFullYear();
  const { contact, footer, socialLinks } = settings;
  const websiteHref = contact.website.startsWith('http') ? contact.website : `https://${contact.website}`;

  const linkColumns = [
    { title: footer.usefulTitle, links: footer.usefulLinks },
    { title: footer.servicesTitle, links: footer.serviceLinks },
  ].filter((col) => col.links.length > 0);

  const contactRows = [
    { Icon: MapPin, content: <span className="whitespace-pre-line">{contact.address}</span> },
    { Icon: Phone, content: <a href={`tel:${contact.phoneTel}`} className="hover:text-primary transition-colors">{contact.phone}</a> },
    { Icon: Mail, content: <a href={`mailto:${contact.email}`} className="hover:text-primary transition-colors">{contact.email}</a> },
    {
      Icon: Globe,
      content: (
        <a href={websiteHref} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
          {contact.website}
        </a>
      ),
    },
  ];

  // Same layout as the original 8webcom.com footer: brand | Useful Link | Our Service | Get In Touch
  return (
    <footer className="relative bg-[#0B131D] text-white">
      <div className="mx-auto w-full max-w-[1720px] px-5 sm:px-8 lg:px-14 xl:px-20 pt-20 pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 2xl:flex 2xl:justify-between 2xl:gap-12">
          {/* Brand */}
          <div className="col-span-2 2xl:basis-[30%] 2xl:max-w-[440px] space-y-7">
            <Logo src={settings.logo.url} width={180} height={Math.round((180 * settings.logo.height) / settings.logo.width)} className="h-14 sm:h-14 lg:h-16" />
            {/* Sanity → Site Settings → Footer → Text under the logo */}
            {footer.aboutText && <p className="text-gray-300 text-base sm:text-[17px] leading-[1.75]">{footer.aboutText}</p>}
            <div className="flex items-center gap-3 flex-wrap">
              {socialLinks.map((s) => (
                <SocialLink key={s.platform} platform={s.platform} href={s.url} iconSize={17} className="w-10 h-10 hover:scale-100" />
              ))}
            </div>
          </div>

          {/* Link columns */}
          {linkColumns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="col-span-1 2xl:shrink-0">
              <h2 className="text-2xl font-bold tracking-tight text-white mb-8">{col.title}</h2>
              <ul className="flex flex-col gap-5">
                {col.links.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <FooterNavLink label={link.label} href={link.href} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Get In Touch */}
          <div className="col-span-2 2xl:max-w-[480px]">
            <h2 className="text-2xl font-bold tracking-tight text-white mb-8">{footer.contactTitle}</h2>
            <ul className="space-y-5">
              {contactRows.map(({ Icon, content }, i) => (
                <li key={i} className="flex items-center gap-4 text-base sm:text-lg text-gray-300 leading-relaxed">
                  <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
                    <Icon className="w-[18px] h-[18px] text-primary" aria-hidden="true" />
                  </span>
                  {content}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/10">
        <div className="mx-auto w-full max-w-[1720px] px-5 sm:px-8 lg:px-14 xl:px-20 py-7 flex flex-col 2xl:flex-row items-center justify-between gap-4 text-center">
          <p className="text-white text-base sm:text-lg">
            Copyright &copy; {currentYear}{' '}
            {/* Brand wordmark colours exactly as on the original site */}
            <Link href="/" className="hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded">
              <span className="text-[#f58634]">8</span>
              <span className="text-[#0096b3]">web</span>
              <span className="text-[#f58634]">com.</span>
              <span className="text-[#0096b3]">com</span>
            </Link>
            {' '}by All Rights Reserved
          </p>
          <ul className="flex items-center gap-x-8 lg:gap-x-10 gap-y-2 flex-wrap justify-center text-base sm:text-lg">
            {footer.legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
