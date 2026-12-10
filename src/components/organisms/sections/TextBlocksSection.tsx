import { SectionTitle } from "@/components/molecules/SectionTitle";
import { Reveal } from "@/components/atoms/Reveal";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { cn } from "@/lib/utils";

export interface TextBlock {
  title: string;
  description?: string;
}

/** Blank lines in a Sanity text field start a new paragraph. */
export function paragraphs(text?: string) {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

// Heading (+ intro) and titled text cards, in the same card style as the service features list.
// Used for the longer write-ups on the service pages and /services.
export function TextBlocksSection({
  subTitle,
  heading,
  description,
  items,
  align = "left",
  className,
}: {
  subTitle?: string;
  heading?: string;
  description?: string;
  items?: readonly TextBlock[];
  align?: "left" | "center";
  className?: string;
}) {
  if (!items?.length && !heading) return null;
  const intro = paragraphs(description);

  return (
    <section className={cn("py-24 lg:py-32 bg-white", className)}>
      <div className="container-site">
        {heading && (
          <Reveal variants={fadeUp} className={cn(items?.length && "mb-14 lg:mb-16")}>
            <SectionTitle
              subTitle={subTitle}
              heading={heading}
              description={intro.length ? intro.map((p, i) => <span key={i} className={cn("block", i > 0 && "mt-4")}>{p}</span>) : undefined}
              size="lg"
              align={align}
              noAnimate
            />
          </Reveal>
        )}

        {!!items?.length && (
          <Reveal variants={staggerContainer} className={cn("grid grid-cols-1 gap-6", items.length > 1 && "md:grid-cols-2")}>
            {items.map((item, i) => (
              <Reveal key={`${item.title}-${i}`} variants={staggerItem} margin="0px">
                <div className="h-full p-7 lg:p-8 rounded-2xl bg-gray-50 hover:bg-[#0799B3]/5 transition-colors duration-300 border border-transparent hover:border-[#0799B3]/20">
                  <h3 className="text-xl font-bold text-[#1F2429] tracking-tight mb-3">{item.title}</h3>
                  {paragraphs(item.description).map((p, j) => (
                    <p key={j} className={cn("text-gray-600 leading-relaxed", j > 0 && "mt-3")}>
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
