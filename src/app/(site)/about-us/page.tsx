import { getPageModified } from "@/sanity/page-dates";
import { Metadata } from "next";
import { PageHero } from "@/components/organisms/sections/PageHero";
import { AboutSection } from "@/components/organisms/sections/AboutSection";
import { VisionMissionSection } from "@/components/organisms/sections/VisionMissionSection";
import { StatsSection } from "@/components/organisms/sections/StatsSection";
import { JsonLd } from "@/components/atoms/JsonLd";
import { breadcrumbSchema, webPageSchema, aboutPageSchema } from "@/lib/schemas";
import { buildMetadata, getAboutContent, getSiteSettings } from "@/sanity/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getAboutContent();
  return buildMetadata(seo, "/about-us", {
    keywords: [
      "web development agency Ahmedabad",
      "IT company Ahmedabad since 2011",
      "digital marketing agency India",
      "web portal and CRM company Ahmedabad",
      "8webcom about",
    ],
  });
}

// All content editable in Sanity → About Page (+ Site Settings for stats).
export default async function AboutUsPage() {
  const [about, site] = await Promise.all([getAboutContent(), getSiteSettings()]);
  const { hero, story, seo } = about;

  return (
    <>
      <JsonLd
        schema={[
          aboutPageSchema(),
          webPageSchema({ name: seo.metaTitle ?? "About Us — 8webcom.com", description: seo.metaDescription ?? "", url: "/about-us", dateModified: await getPageModified("/about-us") }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "About Us", href: "/about-us" },
          ]),
        ]}
      />

      <PageHero title={hero.title} highlight={hero.highlight} subTitle={hero.eyebrow} image={hero.image} />

      <AboutSection
        variant="collage"
        heading={story.heading}
        subTitle={story.subTitle}
        description={story.text}
        experienceYears={story.experienceYears}
        experienceText={story.experienceText}
        images={story.images}
        features={story.features}
        ctaLabel={story.ctaLabel}
        ctaHref={story.ctaHref}
        phone={site.contact.phone}
      />

      <StatsSection stats={site.stats} />

      <VisionMissionSection items={about.visionMission.map((v, i) => ({ ...v, id: `${v.icon}-${i}` }))} />
    </>
  );
}
