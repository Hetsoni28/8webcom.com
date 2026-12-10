import { getPageModified } from '@/sanity/page-dates';
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PageHero } from "@/components/organisms/sections/PageHero";
import { ServiceEnquirySection } from "@/components/organisms/sections/ServiceEnquirySection";
import { ServiceProcess } from "@/components/organisms/sections/ServiceProcess";
import { TextBlocksSection } from "@/components/organisms/sections/TextBlocksSection";
import { SectionTitle } from "@/components/molecules/SectionTitle";
import { Reveal } from "@/components/atoms/Reveal";
import { fadeUp, fadeLeft, fadeRight, staggerContainer, staggerItem } from "@/lib/animations";
import { CheckCircle2, Zap, Shield, TrendingUp } from "lucide-react";
import { JsonLd } from "@/components/atoms/JsonLd";
import { breadcrumbSchema, webPageSchema, serviceSchema, SERVICE_SCHEMAS } from "@/lib/schemas";
import {
  buildMetadata,
  getServiceDetail,
  getServiceSlugs,
  getServicesPageContent,
} from "@/sanity/content";
import { DETAIL_QUALITY, imageAspect } from '@/lib/images';
import { NOT_FOUND_METADATA } from '@/lib/seo';

const WHY_ICONS = {
  shield: { Icon: Shield, color: "text-[#0799B3]", border: "hover:border-[#0799B3]/50" },
  zap: { Icon: Zap, color: "text-[#F58220]", border: "hover:border-[#F58220]/50" },
  trending: { Icon: TrendingUp, color: "text-[#0799B3]", border: "hover:border-[#0799B3]/50" },
} as const;

export async function generateStaticParams() {
  return (await getServiceSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceDetail(slug);
  if (!service) return NOT_FOUND_METADATA;

  const seo = {
    metaTitle: service.seo.metaTitle || `${service.title} | 8webcom.com`,
    metaDescription: service.seo.metaDescription || service.description,
    ogImage: service.seo.ogImage,
  };
  return buildMetadata(seo, `/services/${slug}`, {
    keywords: service.keywords.length ? service.keywords : [`${service.title} Ahmedabad`, "8webcom services"],
  });
}

// Content: Sanity → Services (this service) + Services Pages (shared sections,
// including the enquiry form's text).
export default async function ServiceInnerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [service, page] = await Promise.all([getServiceDetail(slug), getServicesPageContent()]);
  if (!service) notFound();

  const { detail, process, whyChoose, enquiry } = page;
  const headline = service.headline || `${service.title} Services`;
  const description = service.seo.metaDescription || service.description;

  return (
    <div className="bg-white">
      <JsonLd
        schema={[
          serviceSchema({
            name: headline,
            description,
            url: `/services/${slug}`,
            serviceType: SERVICE_SCHEMAS[slug]?.serviceType ?? service.title,
            keywords: service.keywords,
          }),
          webPageSchema({ name: `${headline} — 8webcom.com`, description, url: `/services/${slug}`, dateModified: await getPageModified(`/services/${slug}`) }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: service.title, href: `/services/${slug}` },
          ]),
        ]}
      />

      <PageHero title={service.title} subTitle={detail.heroEyebrow} image={service.image} />

      {/* Overview */}
      <section className="py-24 lg:py-32">
        <div className="container-site">
          {/* items-start + sticky image: the image is wide and short (its own shape), the text
              column is tall — centring left big empty gaps above and below the image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <Reveal variants={fadeLeft} className="reveal-media lg:sticky lg:top-32">
              {/* The image keeps its own shape (its title is designed into it), so the
                  Sanity image card sits below it instead of over it. */}
              <div className="group rounded-2xl overflow-hidden bg-[#12161C]">
                <div className="relative aspect-4/5 overflow-hidden bg-gray-100" style={{ aspectRatio: imageAspect(service.image) }}>
                  <Image
                    src={service.image}
                    alt={`${service.title} services in Ahmedabad – 8webcom.com`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    quality={DETAIL_QUALITY}
                    // Now shown whole, this is the page's largest image (LCP) — the dimmed banner
                    // behind the title doesn't count — and it's near the top on phones: load it at once
                    loading="eager"
                    className="object-cover"
                  />
                </div>

                {(detail.imageCardTitle || detail.imageCardText) && (
                  <div className="flex items-center gap-5 p-6 sm:p-7">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-[#0799B3] flex items-center justify-center transition-transform duration-700 ease-out-expo group-hover:-translate-y-1">
                      <Zap className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight mb-1">{detail.imageCardTitle}</p>
                      <p className="text-white/75 font-medium">{detail.imageCardText}</p>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal variants={fadeRight}>
              <SectionTitle
                subTitle={detail.overviewEyebrow}
                heading={headline}
                description={service.intro}
                size="lg"
                noAnimate
                className="mb-10"
              />

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {service.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 p-4 rounded-2xl bg-gray-50 hover:bg-[#0799B3]/5 transition-colors duration-300 border border-transparent hover:border-[#0799B3]/20">
                    <CheckCircle2 className="w-6 h-6 text-[#F58220] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-[#1F2429] font-bold leading-snug">{feat.title}</h3>
                      {feat.description && <p className="text-gray-600 text-sm leading-relaxed mt-1">{feat.description}</p>}
                    </div>
                  </li>
                ))}
              </ul>

              {service.technologies.length > 0 && (
                <div className="mt-10">
                  <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-gray-500 mb-4">{detail.technologiesLabel}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <li key={tech} className="text-sm font-semibold text-[#1F2429] bg-white border border-gray-200 rounded-full px-3.5 py-1.5">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* More about this service (Sanity → Services → "More about this service");
          white like the overview above, so it drops its top padding to keep one gap */}
      <TextBlocksSection
        subTitle={service.sections.eyebrow}
        heading={service.sections.heading}
        description={service.sections.intro}
        items={service.sections.items}
        className="pt-0 lg:pt-0"
      />

      <ServiceProcess subTitle={process.subTitle} heading={process.heading} description={process.description} steps={process.steps} />

      {/* Why choose */}
      <section className="py-24 lg:py-32 bg-[#1F2429] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
        </div>

        <div className="container-site relative z-10">
          <Reveal variants={fadeUp} className="mb-16 lg:mb-20">
            <SectionTitle
              heading={whyChoose.headingPrefix}
              highlight={service.title}
              headingSuffix={whyChoose.headingSuffix}
              description={whyChoose.description}
              align="center"
              size="beast"
              theme="dark"
              noAnimate
            />
          </Reveal>

          <Reveal variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {whyChoose.items.map((item, i) => {
              const { Icon, color, border } = WHY_ICONS[item.icon as keyof typeof WHY_ICONS] ?? WHY_ICONS.shield;
              return (
                <Reveal key={`${item.title}-${i}`} variants={staggerItem} margin="0px">
                  <div className={`group bg-white/3 border border-white/10 p-8 lg:p-10 rounded-2xl hover:bg-white/6 ${border} transition-all duration-500 h-full`}>
                    <Icon className={`w-12 h-12 ${color} mb-7 transition-transform duration-500 group-hover:scale-110`} aria-hidden="true" />
                    <h3 className="text-2xl font-bold tracking-tight mb-3">{item.title}</h3>
                    <p className="text-gray-400 text-[15px] leading-relaxed">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Enquiry for this service: the service is filled in, and the email names it */}
      <ServiceEnquirySection
        service={service.title}
        pagePath={`/services/${slug}`}
        subTitle={enquiry.subTitle}
        headingPrefix={enquiry.headingPrefix}
        description={enquiry.description}
      />
    </div>
  );
}
