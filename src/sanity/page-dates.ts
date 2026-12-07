import { getSitemapEntries, type SitemapEntry } from './content';

// Used when Sanity is unreachable or a page has no CMS document yet
export const SITE_UPDATED = new Date('2026-10-24');

// The Sanity types each page renders; its last-modified date is the newest edit among them.
// Shared by the sitemap (<lastmod>) and each page's WebPage schema (dateModified) so
// Google and AI search see one honest date, not the build time.
export const PAGE_SOURCES: Record<string, string[]> = {
  '/': ['homepageSettings', 'heroSlide', 'service', 'techPlatform', 'crmCard', 'caseStudy', 'testimonial', 'clientLogo'],
  '/services': ['servicesPageSettings', 'service'],
  '/about-us': ['aboutSettings', 'testimonial'],
  '/projects': ['projectsPageSettings', 'project', 'caseStudy'],
  '/contacts': ['contactPageSettings'],
  '/careers': ['careersSettings'],
};

const POLICIES = ['privacy-policy', 'disclaimer-policy', 'refund-and-cancellation-policy'];

function matcherFor(path: string): (e: SitemapEntry) => boolean {
  const types = PAGE_SOURCES[path];
  if (types) return (e) => types.includes(e._type);
  const service = path.match(/^\/services\/([^/]+)$/);
  if (service) return (e) => e._type === 'service' && e.slug === service[1];
  const policy = path.slice(1);
  if (POLICIES.includes(policy)) return (e) => e._type === 'policyPage' && e.slug === policy;
  return () => false;
}

export function latestFor(entries: SitemapEntry[], path: string): Date {
  const match = matcherFor(path);
  const times = entries.filter(match).map((e) => Date.parse(e._updatedAt)).filter(Number.isFinite);
  return times.length ? new Date(Math.max(...times)) : SITE_UPDATED;
}

/** YYYY-MM-DD of the page's last real content edit (path without trailing slash, e.g. "/about-us"). */
export async function getPageModified(path: string): Promise<string> {
  return latestFor(await getSitemapEntries(), path).toISOString().split('T')[0];
}

export { POLICIES };
