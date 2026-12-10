import { PageShell } from '@/components/templates/PageShell';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { SiteSettingsProvider } from '@/components/providers/SiteSettingsProvider';
import { getSiteSettings } from '@/sanity/content';

/**
 * Site layout — wraps all public-facing pages with the site chrome:
 * Header, Footer, SmoothScroll, FloatingSocial, ScrollToTop.
 * Site Settings (menu, footer, contact, socials) come from Sanity.
 * The studio route lives outside this group and gets none of this.
 */
const HEX = /^#[0-9a-fA-F]{6}$/;

// Sanity → Site Settings → Brand colours: each colour that's filled in replaces the
// standard one (globals.css). Only real hex codes get through, so a typo can't
// break the page's styles.
function brandColorCss(colors?: { primary?: string; secondary?: string; dark?: string } | null) {
  const vars = (
    [
      ['--brand-primary', colors?.primary],
      ['--brand-secondary', colors?.secondary],
      ['--brand-dark', colors?.dark],
    ] as const
  )
    .filter(([, v]) => v && HEX.test(v))
    .map(([k, v]) => `${k}:${v}`);
  return vars.length ? `:root{${vars.join(';')}}` : '';
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const brandCss = brandColorCss(settings.brandColors);
  return (
    <SiteSettingsProvider value={settings}>
      {brandCss && <style dangerouslySetInnerHTML={{ __html: brandCss }} />}
      <SmoothScrollProvider>
        <PageShell settings={settings}>{children}</PageShell>
      </SmoothScrollProvider>
    </SiteSettingsProvider>
  );
}
