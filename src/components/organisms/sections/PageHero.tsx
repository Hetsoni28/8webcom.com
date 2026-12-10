import React from 'react';
import Image from 'next/image';

export interface PageHeroProps {
  title: React.ReactNode;
  highlight?: string;
  titleSuffix?: string;
  subTitle?: string;
  image?: string;
}

/**
 * Inner-page hero — same framed panel language as the homepage hero.
 * Server Component; the intro uses the CSS-only .hero-fade animation so the
 * H1 paints immediately (no waiting on hydration).
 */
export function PageHero({ title, highlight, titleSuffix, subTitle, image }: PageHeroProps) {
  // Background is decorative for screen readers (aria-hidden) but still described for image search
  const pageName = [title, highlight, titleSuffix].filter((t) => typeof t === 'string' && t).join(' ');
  return (
    <section className="bg-white px-2.5 sm:px-4 pt-[100px] sm:pt-[118px] lg:pt-[130px]">
      <div className="relative min-h-[340px] sm:min-h-[400px] lg:min-h-[460px] rounded-[20px] sm:rounded-[28px] overflow-hidden bg-neutral-deep flex items-end">
        {image && (
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src={image}
              alt={pageName ? `${pageName} – 8webcom.com, Ahmedabad` : ''}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="object-cover"
            />
          </div>
        )}
        {/* Legibility shading only behind the title (left + bottom); the rest of the photo stays bright */}
        <div className="absolute inset-0 bg-linear-to-r from-neutral-deep/80 via-neutral-deep/35 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-neutral-deep/75 to-transparent" aria-hidden="true" />

        <div className="relative z-10 w-full px-6 sm:px-10 lg:px-14 pt-16 pb-10 sm:pb-14 lg:pb-16">
          {subTitle && (
            <div className="hero-fade flex items-center gap-3 mb-6" style={{ animationDelay: '0.05s' }}>
              <span className="h-px w-10 bg-primary" aria-hidden="true" />
              <span className="text-primary text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em]">
                {subTitle}
              </span>
            </div>
          )}
          <h1
            className="hero-fade max-w-4xl text-[40px] sm:text-[56px] lg:text-[72px] font-extrabold text-white tracking-[-0.04em] leading-[1.02] wrap-break-word"
            style={{ animationDelay: '0.15s' }}
          >
            {title}
            {highlight && (
              <>
                {' '}
                <span className="text-primary">{highlight}</span>
              </>
            )}
            {titleSuffix && ` ${titleSuffix}`}
          </h1>
        </div>
      </div>
    </section>
  );
}
