import { CtaLink } from '@/components/atoms/CtaLink';
import { NOT_FOUND_METADATA } from '@/lib/seo';
import { PageShell } from '@/components/templates/PageShell';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { SiteSettingsProvider } from '@/components/providers/SiteSettingsProvider';
import { getSiteSettings } from '@/sanity/content';

// Unmatched URLs and notFound() land here. Without this file the 404 inherited the
// homepage's title, description, canonical (→ "/") and "index, follow", contradicting
// the noindex Next.js adds, so Google got mixed signals about every dead URL.
export const metadata = NOT_FOUND_METADATA;

const LINKS = [
  { href: '/services/', label: 'Our Services' },
  { href: '/projects/', label: 'Projects' },
  { href: '/about-us/', label: 'About Us' },
  { href: '/contacts/', label: 'Contact' },
];

// Lives at the app root (outside the (site) group) so it catches every unmatched URL;
// it wraps itself in the same chrome as app/(site)/layout.tsx.
export default async function NotFound() {
  const settings = await getSiteSettings();
  return (
    <SiteSettingsProvider value={settings}>
      <SmoothScrollProvider>
        <PageShell settings={settings}>
          <section className="bg-white px-2.5 sm:px-4 pt-[100px] sm:pt-[118px] lg:pt-[130px] pb-20">
            <div className="rounded-[20px] sm:rounded-[28px] bg-[#12161C] px-6 sm:px-10 lg:px-14 py-16 sm:py-20 lg:py-24">
              <p className="text-[#0799B3] text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em] mb-6">
                Error 404
              </p>
              <h1 className="max-w-4xl text-[40px] sm:text-[56px] lg:text-[72px] font-extrabold text-white tracking-[-0.04em] leading-[1.02]">
                Page not <span className="text-[#0799B3]">found</span>
              </h1>
              <p className="mt-6 max-w-xl text-white/70 text-base sm:text-lg leading-relaxed">
                The page you are looking for does not exist or has moved. Try one of these instead.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <CtaLink href="/" size="lg">Back to Home</CtaLink>
                {LINKS.map((l) => (
                  <CtaLink key={l.href} href={l.href} variant="outline-light" size="lg">
                    {l.label}
                  </CtaLink>
                ))}
              </div>
            </div>
          </section>
        </PageShell>
      </SmoothScrollProvider>
    </SiteSettingsProvider>
  );
}
