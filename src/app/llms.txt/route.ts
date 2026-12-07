import { getAboutContent, getServices, getSiteSettings } from '@/sanity/content';
import { absoluteUrl } from '@/lib/seo';

// /llms.txt — a plain-text site map for AI assistants (ChatGPT, Perplexity, Claude).
// Built from Sanity so contact details and services never drift from the site:
// intro = About Page → SEO description, contact = Site Settings, services = Services.
export const revalidate = 60;

const COMPANY_PAGES = [
  { path: '/about-us', title: 'About Us', text: 'Company story, mission and vision.' },
  { path: '/projects', title: 'Our Projects', text: 'Portfolio of delivered work.' },
  { path: '/careers', title: 'Careers', text: 'Open positions in Ahmedabad.' },
  { path: '/contacts', title: 'Contact', text: 'Request a project consultation.' },
];

export async function GET() {
  const [{ contact }, services, about] = await Promise.all([getSiteSettings(), getServices(), getAboutContent()]);
  const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();

  const lines = [
    '# 8webcom.com',
    '',
    `> ${oneLine(about.seo.metaDescription ?? '')}`,
    '',
    `Office: ${oneLine(contact.address)}`,
    `Phone: ${contact.phone}`,
    `Email: ${contact.email}`,
    '',
    '## Services',
    '',
    ...services.map((s) => `- [${s.title}](${absoluteUrl(s.href)}): ${oneLine(s.description)}`),
    '',
    '## Company',
    '',
    ...COMPANY_PAGES.map((p) => `- [${p.title}](${absoluteUrl(p.path)}): ${p.text}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
