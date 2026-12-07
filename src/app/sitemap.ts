import { MetadataRoute } from 'next';
import {
  getAboutContent,
  getCareersContent,
  getCaseStudies,
  getContactContent,
  getCrmCards,
  getHeroSlides,
  getProjects,
  getProjectsPageContent,
  getServiceDetail,
  getServiceSlugs,
  getServices,
  getServicesPageContent,
  getSitemapEntries,
  getTechPlatforms,
} from '@/sanity/content';
import { POLICIES, latestFor } from '@/sanity/page-dates';
import { SEO, absoluteUrl } from '@/lib/seo';

type Freq = MetadataRoute.Sitemap[number]['changeFrequency'];

// lastModified = newest edit among the Sanity types each page renders (src/sanity/page-dates.ts)
const PAGES: { path: string; changeFrequency: Freq; priority: number }[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/services', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/about-us', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/projects', changeFrequency: 'weekly', priority: 0.75 },
  { path: '/contacts', changeFrequency: 'yearly', priority: 0.85 },
  { path: '/careers', changeFrequency: 'monthly', priority: 0.6 },
];

const SERVICE_PRIORITY: Record<string, number> = {
  'web-development': 0.95,
  'web-portal': 0.9,
  'digital-marketing': 0.9,
  'crm-solutions': 0.85,
};

/**
 * Image sitemap entries (Google Images): the images each page shows, read from Sanity
 * so uploads and removals are picked up on the next revalidation. Only images this site
 * owns are listed — Sanity uploads and files under /public. Stock fallbacks (Unsplash)
 * are skipped: Google credits those to their original source, not to 8webcom.com.
 */
function ownImages(...sources: (string | null | undefined)[]): string[] {
  const urls = sources
    .filter((s): s is string => Boolean(s))
    .map((s) => (s.startsWith('/') ? absoluteUrl(s) : s))
    .filter((u) => u.startsWith('https://cdn.sanity.io/') || u.startsWith(SEO.siteUrl));
  return Array.from(new Set(urls));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [
    entries, serviceSlugs, slides, services, platforms, crmCards, caseStudies,
    projects, servicesPage, about, projectsPage, careers, contact,
  ] = await Promise.all([
    getSitemapEntries(), getServiceSlugs(), getHeroSlides(), getServices(), getTechPlatforms(),
    getCrmCards(), getCaseStudies(), getProjects(), getServicesPageContent(), getAboutContent(),
    getProjectsPageContent(), getCareersContent(), getContactContent(),
  ]);
  const serviceDetails = await Promise.all(serviceSlugs.map((slug) => getServiceDetail(slug)));

  const pageImages: Record<string, string[]> = {
    '/': ownImages(
      ...slides.map((s) => s.image),
      ...services.map((s) => s.image),
      ...platforms.map((p) => p.image),
      ...crmCards.map((c) => c.image),
      ...caseStudies.map((c) => c.image),
    ),
    '/services': ownImages(servicesPage.hero?.image, ...services.map((s) => s.image), ...platforms.map((p) => p.image)),
    '/about-us': ownImages(about.hero?.image, ...(about.story?.images ?? []).map((i) => i.src)),
    '/projects': ownImages(projectsPage.hero?.image, ...projects.map((p) => p.image)),
    '/careers': ownImages(careers.hero?.image),
    '/contacts': ownImages(contact.hero?.image),
  };

  return [
    ...PAGES.map(({ path, changeFrequency, priority }) => ({
      url: absoluteUrl(path),
      lastModified: latestFor(entries, path),
      changeFrequency,
      priority,
      ...(pageImages[path]?.length ? { images: pageImages[path] } : {}),
    })),
    ...serviceSlugs.map((slug, i) => {
      const images = ownImages(serviceDetails[i]?.image);
      return {
        url: absoluteUrl(`/services/${slug}`),
        lastModified: latestFor(entries, `/services/${slug}`),
        changeFrequency: 'monthly' as const,
        priority: SERVICE_PRIORITY[slug] ?? 0.8,
        ...(images.length ? { images } : {}),
      };
    }),
    ...POLICIES.map((slug) => ({
      url: absoluteUrl(`/${slug}`),
      lastModified: latestFor(entries, `/${slug}`),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ];
}
