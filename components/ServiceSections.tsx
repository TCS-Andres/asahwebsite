import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { Section, type SectionBackground } from "./Section";
import { CARD_ICONS, ServiceIcon } from "./ServiceIcon";
import { ServiceProse } from "./ServiceProse";
import type { ServiceSectionImage } from "@/lib/content";
import type {
  ServiceFinding,
  ServiceHighlight,
  ServiceQuote,
  ServiceSectionModel,
  ServiceSubsection,
} from "@/lib/service-layout";

type Surface = "white" | "cream";

interface SectionImage {
  src: string;
  alt: string;
}

/*
  Background for each body section. Light sections alternate cream and white,
  starting with cream under the white intro band. The research section sits on
  the forest band and does not break the alternation around it.
*/
export function assignSectionBackgrounds(
  models: ServiceSectionModel[],
): SectionBackground[] {
  let light = 0;
  return models.map((model) => {
    if (model.kind === "evidence") {
      return "forest";
    }
    const background: SectionBackground = light % 2 === 0 ? "cream" : "white";
    light += 1;
    return background;
  });
}

/* Card fill that reads against the section background. */
function surfaceFor(background: SectionBackground): Surface {
  return background === "cream" ? "white" : "cream";
}

const surfaceClass: Record<Surface, string> = {
  white: "bg-white",
  cream: "bg-cream",
};

function SectionHeader({
  number,
  heading,
  kicker,
  tone = "light",
}: {
  number: string;
  heading: string;
  kicker?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div>
      <div aria-hidden="true" className="flex items-center gap-3">
        <span className="font-display text-lg leading-none tabular-nums text-gold">
          {number}
        </span>
        <span className={`h-px w-12 ${dark ? "bg-cream/30" : "bg-forest/20"}`} />
      </div>
      <h2
        className={`text-h2 mt-5 text-balance ${dark ? "text-cream" : "text-forest"}`}
      >
        {heading}
      </h2>
      {kicker && (
        <p
          className={`mt-4 text-lg font-semibold ${dark ? "text-cream/85" : "text-sage"}`}
        >
          {kicker}
        </p>
      )}
    </div>
  );
}

/* Rounded photo with a soft offset frame on wide screens. */
function FramedImage({
  image,
  frame = "bg-sage/12",
}: {
  image: SectionImage;
  frame?: string;
}) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className={`absolute inset-0 hidden translate-x-4 translate-y-4 rounded-[1.75rem] lg:block ${frame}`}
      />
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] shadow-soft-lg">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
        />
      </div>
    </div>
  );
}

function HighlightList({
  highlights,
  surface,
}: {
  highlights: ServiceHighlight[];
  surface: Surface;
}) {
  return (
    <ul role="list" className="mt-8 grid gap-3">
      {highlights.map((item) => (
        <li
          key={item.title}
          className={`flex gap-4 rounded-2xl border border-sage/15 p-5 ${surfaceClass[surface]}`}
        >
          <span
            aria-hidden="true"
            className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage/12 text-sage"
          >
            <ServiceIcon name="check" className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <div>
            <p className="font-semibold text-forest">{item.title}</p>
            <p className="text-small mt-1 text-ink/70">{item.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Callout({
  subsection,
  surface,
}: {
  subsection: ServiceSubsection;
  surface: Surface;
}) {
  return (
    <div
      className={`mt-10 rounded-3xl border border-sage/15 p-6 sm:p-7 ${surfaceClass[surface]}`}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-terracotta/12 text-terracotta"
        >
          <ServiceIcon name="info" className="h-5 w-5" />
        </span>
        <h3 className="font-display text-xl leading-snug text-forest">
          {subsection.heading}
        </h3>
      </div>
      <ServiceProse markdown={subsection.body} size="base" className="mt-4" />
    </div>
  );
}

function PullQuote({
  quote,
  variant,
}: {
  quote: ServiceQuote;
  variant: "card" | "band";
}) {
  if (variant === "card") {
    return (
      <figure className="mt-10 rounded-3xl bg-forest p-7 text-cream sm:p-8">
        <ServiceIcon name="quote" className="h-7 w-7 text-gold" />
        <p className="text-small mt-4 text-cream/75">{quote.lead}</p>
        <blockquote className="mt-2 font-display text-2xl leading-snug text-cream">
          {quote.text}
        </blockquote>
      </figure>
    );
  }

  return (
    <figure className="mx-auto mt-16 max-w-3xl text-center">
      <ServiceIcon name="quote" className="mx-auto h-9 w-9 text-gold" />
      <p className="text-small mt-5 text-cream/75">{quote.lead}</p>
      <blockquote className="mt-3 font-display text-2xl leading-snug text-cream sm:text-3xl">
        {quote.text}
      </blockquote>
    </figure>
  );
}

/* Narrative copy beside a sticky photo. */
function SplitSection({
  model,
  number,
  image,
  flip,
  surface,
}: {
  model: ServiceSectionModel;
  number: string;
  image: SectionImage;
  flip: boolean;
  surface: Surface;
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <Reveal>
          <SectionHeader
            number={number}
            heading={model.heading}
            kicker={model.kicker}
          />
          <ServiceProse markdown={model.lead} className="mt-6" />
          {model.highlights.length > 0 && (
            <HighlightList highlights={model.highlights} surface={surface} />
          )}
          {model.subsections.map((subsection) => (
            <Callout
              key={subsection.heading}
              subsection={subsection}
              surface={surface}
            />
          ))}
          {model.quote && <PullQuote quote={model.quote} variant="card" />}
        </Reveal>
      </div>
      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div className="lg:sticky lg:top-32">
          <Reveal delayMs={90}>
            <FramedImage image={image} />
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function OptionCard({
  subsection,
  index,
  surface,
}: {
  subsection: ServiceSubsection;
  index: number;
  surface: Surface;
}) {
  const research = /research/i.test(subsection.heading);
  const icon = research ? "bookOpen" : CARD_ICONS[index % CARD_ICONS.length];

  return (
    <article
      className={`flex h-full flex-col rounded-3xl p-7 transition duration-300 ease-out sm:p-8 ${
        research
          ? "bg-forest text-cream shadow-soft-lg"
          : `border border-sage/15 shadow-soft hover:shadow-soft-lg motion-safe:hover:-translate-y-1 ${surfaceClass[surface]}`
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className={`grid h-12 w-12 place-items-center rounded-2xl ${
            research ? "bg-cream/10 text-gold" : "bg-sage/12 text-sage"
          }`}
        >
          <ServiceIcon name={icon} className="h-6 w-6" />
        </span>
        <span
          aria-hidden="true"
          className={`font-display text-sm tabular-nums ${research ? "text-cream/50" : "text-sage/60"}`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      {subsection.kicker && (
        <p
          className={`text-eyebrow mt-7 text-[0.75rem] ${research ? "text-cream/75" : ""}`}
        >
          {subsection.kicker}
        </p>
      )}
      <h3
        className={`font-display text-[1.375rem] leading-snug ${
          subsection.kicker ? "mt-2" : "mt-7"
        } ${research ? "text-cream" : "text-forest"}`}
      >
        {subsection.heading}
      </h3>
      <ServiceProse
        markdown={subsection.body}
        size="base"
        tone={research ? "dark" : "light"}
        className="mt-3"
      />
    </article>
  );
}

/* Heading and lead, then the H3 blocks as a card grid with the photo. */
function OptionsSection({
  model,
  number,
  image,
  surface,
}: {
  model: ServiceSectionModel;
  number: string;
  image: SectionImage;
  surface: Surface;
}) {
  const count = model.subsections.length;
  const even = count % 2 === 0;
  // With an even count the photo takes the first column and spans the card
  // rows. With an odd count it runs as a banner above a three column grid.
  const imageCell = even
    ? `aspect-[4/3] sm:col-span-2 sm:aspect-[16/9] lg:col-span-1 lg:aspect-auto lg:min-h-[18rem] ${
        count >= 4 ? "lg:row-span-2" : ""
      }`
    : "aspect-[4/3] sm:col-span-2 sm:aspect-[16/9] lg:col-span-3 lg:aspect-[21/8]";

  return (
    <>
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeader
              number={number}
              heading={model.heading}
              kicker={model.kicker}
            />
          </div>
          {model.lead && (
            <div className="lg:col-span-6">
              <ServiceProse markdown={model.lead} />
            </div>
          )}
        </div>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal
          className={`relative overflow-hidden rounded-3xl shadow-soft ${imageCell}`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={even ? "(min-width: 1024px) 33vw, 100vw" : "100vw"}
            className="object-cover"
          />
        </Reveal>
        {model.subsections.map((subsection, index) => (
          <Reveal
            key={subsection.heading}
            className="h-full"
            delayMs={(index % 3) * 80}
          >
            <OptionCard subsection={subsection} index={index} surface={surface} />
          </Reveal>
        ))}
      </div>
    </>
  );
}

/* Sticky intro and photo beside a numbered timeline of the visit. */
function StepsSection({
  model,
  number,
  image,
  surface,
}: {
  model: ServiceSectionModel;
  number: string;
  image: SectionImage;
  surface: Surface;
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <SectionHeader
              number={number}
              heading={model.heading}
              kicker={model.kicker}
            />
            <ServiceProse markdown={model.lead} className="mt-6" />
            <div className="mt-10">
              <FramedImage image={image} />
            </div>
          </Reveal>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute bottom-10 left-[1.3125rem] top-10 w-0 border-l-2 border-dashed border-sage/30"
          />
          <ol role="list" className="relative space-y-5">
            {model.steps.map((step, index) => (
              <li
                key={`${step.title}-${index}`}
                className="grid grid-cols-[2.75rem_1fr] gap-4 sm:gap-6"
              >
                <span
                  aria-hidden="true"
                  className="relative mt-4 grid h-11 w-11 place-items-center rounded-full border border-sage/25 bg-white font-display text-sm tabular-nums text-forest shadow-soft"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Reveal delayMs={Math.min(index, 4) * 60}>
                  <div
                    className={`rounded-2xl border border-sage/15 p-5 shadow-soft sm:p-6 ${surfaceClass[surface]}`}
                  >
                    {step.title && (
                      <h3 className="font-display text-xl leading-snug text-forest">
                        {step.title}
                      </h3>
                    )}
                    <ServiceProse
                      markdown={step.body}
                      size="base"
                      className={step.title ? "mt-2" : ""}
                    />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {model.outro && (
          <Reveal>
            <div className="mt-8 flex gap-4 rounded-2xl bg-sage/10 p-5 sm:p-6">
              <ServiceIcon name="info" className="mt-1 h-5 w-5 shrink-0 text-sage" />
              <ServiceProse markdown={model.outro} size="base" />
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}

function hostOf(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

function FindingCard({ finding }: { finding: ServiceFinding }) {
  return (
    <article className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-soft-lg sm:p-8">
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sage/12 text-sage"
        >
          <ServiceIcon name="bookOpen" className="h-5 w-5" />
        </span>
        {finding.lead && (
          <h3 className="pt-1.5 font-display text-xl leading-snug text-forest">
            {finding.lead}
          </h3>
        )}
      </div>
      <ServiceProse markdown={finding.body} size="base" className="mt-4" />
      {finding.citation && (
        <div className="mt-auto pt-6">
          <a
            href={finding.citation.href}
            className="group flex items-start gap-3 rounded-2xl border border-sage/15 bg-cream/70 p-4 transition-colors hover:border-sage/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          >
            <ServiceIcon
              name="fileText"
              className="mt-0.5 h-5 w-5 shrink-0 text-sage"
            />
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                {hostOf(finding.citation.href)}
              </span>
              <span className="text-small mt-1 block font-medium text-forest underline decoration-terracotta/60 decoration-2 underline-offset-4 group-hover:decoration-terracotta">
                {finding.citation.label}
              </span>
            </span>
          </a>
        </div>
      )}
    </article>
  );
}

/* Research findings as source cards on the forest band. */
function EvidenceSection({
  model,
  number,
  image,
}: {
  model: ServiceSectionModel;
  number: string;
  image: SectionImage;
}) {
  return (
    <>
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="lg:col-span-7">
          <SectionHeader
            number={number}
            heading={model.heading}
            kicker={model.kicker}
            tone="dark"
          />
          <ServiceProse markdown={model.lead} tone="dark" className="mt-6" />
        </Reveal>
        <Reveal className="lg:col-span-5" delayMs={90}>
          <FramedImage image={image} frame="bg-cream/10" />
        </Reveal>
      </div>

      <ul role="list" className="mt-14 grid gap-5 md:grid-cols-2">
        {model.findings.map((finding, index) => (
          <li key={finding.lead ?? index}>
            <Reveal className="h-full" delayMs={(index % 2) * 80}>
              <FindingCard finding={finding} />
            </Reveal>
          </li>
        ))}
      </ul>

      {model.outro && (
        <ServiceProse
          markdown={model.outro}
          tone="dark"
          className="mx-auto mt-12 max-w-3xl"
        />
      )}
      {model.quote && <PullQuote quote={model.quote} variant="band" />}
    </>
  );
}

export interface ServiceSectionsProps {
  slug: string;
  models: ServiceSectionModel[];
  backgrounds: SectionBackground[];
  /* Optional per section images from the service frontmatter. A section
     without an entry falls back to the generated image path below. */
  images?: ServiceSectionImage[];
}

/*
  Renders the service body. Each H2 section picks a layout from its shape (see
  lib/service-layout.ts): narrative sections sit beside a sticky photo, H3
  groups become a card grid, numbered lists become a visit timeline, and the
  research section becomes source cards on the forest band. Section images
  come from the service's sectionImages when listed, otherwise from
  /images/generated/{slug}-{n}.jpg. Every section carries an anchor id for the
  on this page navigation.
*/
export function ServiceSections({
  slug,
  models,
  backgrounds,
  images,
}: ServiceSectionsProps) {
  // Narrative sections alternate which side their photo sits on.
  const flips: boolean[] = [];
  let splitCount = 0;
  for (const model of models) {
    flips.push(model.kind === "split" && splitCount % 2 === 1);
    if (model.kind === "split") {
      splitCount += 1;
    }
  }

  return (
    <>
      {models.map((model, index) => {
        const background = backgrounds[index] ?? "white";
        const surface = surfaceFor(background);
        const number = String(index + 1).padStart(2, "0");
        const custom = images?.[index];
        const image: SectionImage = {
          src: custom?.src ?? `/images/generated/${slug}-${index + 1}.jpg`,
          alt: custom?.alt ?? model.heading,
        };

        let body: ReactNode;
        if (model.kind === "steps") {
          body = (
            <StepsSection
              model={model}
              number={number}
              image={image}
              surface={surface}
            />
          );
        } else if (model.kind === "evidence") {
          body = <EvidenceSection model={model} number={number} image={image} />;
        } else if (model.kind === "options") {
          body = (
            <OptionsSection
              model={model}
              number={number}
              image={image}
              surface={surface}
            />
          );
        } else {
          body = (
            <SplitSection
              model={model}
              number={number}
              image={image}
              flip={flips[index]}
              surface={surface}
            />
          );
        }

        return (
          <Section
            key={model.id}
            id={model.id}
            background={background}
            className="scroll-mt-24 overflow-x-clip"
          >
            <Container>{body}</Container>
          </Section>
        );
      })}
    </>
  );
}
