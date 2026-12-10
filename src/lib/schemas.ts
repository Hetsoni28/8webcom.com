/**
 * Schema builders — generates JSON-LD structured data using only real,
 * verified company information. No fabricated stats, reviews or claims.
 *
 * All data sourced from src/lib/constants.ts and src/lib/seo.ts.
 */

import { SEO, absoluteUrl } from './seo';

const BASE = SEO.siteUrl;
const ORG_ID = absoluteUrl('/#organization');

// ─── Breadcrumb ───────────────────────────────────────────────
export function breadcrumbSchema(
  items: { name: string; href: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

// ─── WebPage ─────────────────────────────────────────────────
export function webPageSchema({
  name,
  description,
  url,
  dateModified,
  breadcrumbs,
}: {
  name: string;
  description: string;
  url: string;
  dateModified?: string;
  breadcrumbs?: { name: string; href: string }[];
}) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': absoluteUrl(url),
    name,
    description,
    url: absoluteUrl(url),
    inLanguage: 'en-IN',
    isPartOf: { '@id': absoluteUrl('/#website') },
    about: { '@id': ORG_ID },
    // Real last-edit date only (src/sanity/page-dates.ts); never the build/request time
    ...(dateModified && { dateModified }),
    publisher: {
      '@id': ORG_ID,
    },
  };

  if (breadcrumbs) {
    schema.breadcrumb = breadcrumbSchema(breadcrumbs);
  }

  return schema;
}

// ─── Service ─────────────────────────────────────────────────
export function serviceSchema({
  name,
  description,
  url,
  serviceType,
  keywords,
}: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  keywords?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(url)}#service`,
    name,
    description,
    url: absoluteUrl(url),
    serviceType,
    keywords: keywords ?? [],
    // References the single business entity declared in the root layout graph
    provider: {
      '@type': 'ProfessionalService',
      '@id': ORG_ID,
      name: '8webcom.com',
      url: BASE,
    },
    areaServed: [
      { '@type': 'City', name: 'Ahmedabad' },
      { '@type': 'Country', name: 'India' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Australia' },
    ],
    audience: {
      '@type': 'BusinessAudience',
      audienceType: 'Small and Medium Businesses',
    },
  };
}

// ─── Service schemas keyed by slug ────────────────────────────
export const SERVICE_SCHEMAS: Record<
  string,
  { name: string; description: string; serviceType: string; keywords: string[] }
> = {
  'web-development': {
    name: 'Web Development Services in Ahmedabad',
    description:
      'Professional web development services in Ahmedabad — custom websites, e-commerce, CMS integration and responsive design using WordPress, Next.js, React and PHP.',
    serviceType: 'Web Development',
    keywords: [
      'web development Ahmedabad',
      'custom website development',
      'WordPress development',
      'Next.js development',
      'React JS development',
      'e-commerce website development',
    ],
  },
  'web-portal': {
    name: 'Web Portal Development Company',
    description:
      'Custom web portal development — B2B portals, B2C portals, employee self-service, vendor management and admin dashboards with role-based access and real-time data.',
    serviceType: 'Web Portal Development',
    keywords: [
      'web portal development India',
      'B2B portal development',
      'employee portal',
      'vendor management portal',
      'custom web portal Ahmedabad',
    ],
  },
  'digital-marketing': {
    name: 'Digital Marketing Services in Ahmedabad',
    description:
      'Result-driven digital marketing services in Ahmedabad — SEO, PPC (Google & Meta Ads), social media marketing, content marketing and email campaigns.',
    serviceType: 'Digital Marketing',
    keywords: [
      'digital marketing Ahmedabad',
      'SEO company Ahmedabad',
      'Google Ads management India',
      'Meta Ads management',
      'social media marketing Ahmedabad',
      'content marketing India',
    ],
  },
  'crm-solutions': {
    name: 'Custom CRM Development for Indian Businesses',
    description:
      'Custom CRM software for Indian businesses: lead management, sales pipeline, customer database, WhatsApp & email automation. Built in Ahmedabad.',
    serviceType: 'CRM Software Development',
    keywords: [
      'CRM development company India',
      'custom CRM Ahmedabad',
      'enterprise CRM solutions',
      'managed CRM services',
      'CRM migration',
      'lead management CRM',
      'sales pipeline CRM',
      'WhatsApp CRM integration',
    ],
  },
};

// ─── FAQ Schema ───────────────────────────────────────────────
export function faqSchema(
  items: { question: string; answer: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

// ─── Contact / About page schemas ─────────────────────────────
// The business itself (phone, email, address, socials, hours) is described once, in
// the root layout graph built from Sanity → Site Settings. These pages only point at
// it by @id, so a contact change in Sanity reaches every page's structured data.
export function contactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${absoluteUrl('/contacts')}#contactpage`,
    name: 'Contact 8webcom.com',
    url: absoluteUrl('/contacts'),
    mainEntity: { '@id': ORG_ID },
  };
}

export function aboutPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${absoluteUrl('/about-us')}#aboutpage`,
    name: 'About 8webcom.com',
    url: absoluteUrl('/about-us'),
    mainEntity: { '@id': ORG_ID },
  };
}
