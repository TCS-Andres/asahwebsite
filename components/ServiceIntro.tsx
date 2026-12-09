import { Container } from "./Container";
import { Section } from "./Section";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceProse } from "./ServiceProse";

export interface ServiceIntroLink {
  id: string;
  label: string;
}

export interface ServiceIntroProps {
  intro: string;
  links: ServiceIntroLink[];
}

/*
  The service lead paragraphs beside an "On this page" card. The first
  paragraph is set larger as a lede. The card lists the body sections (and the
  FAQ) as numbered anchor links, so a reader can jump straight to what they
  came for. Renders the card alone when a service has no intro copy.
*/
export function ServiceIntro({ intro, links }: ServiceIntroProps) {
  return (
    <Section background="white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {intro && (
            <div className="lg:col-span-7">
              <ServiceProse
                markdown={intro}
                className="[&>p:first-of-type]:text-xl [&>p:first-of-type]:leading-relaxed [&>p:first-of-type]:text-ink sm:[&>p:first-of-type]:text-[1.375rem]"
              />
            </div>
          )}

          {links.length > 0 && (
            <nav
              aria-labelledby="service-on-this-page"
              className={intro ? "lg:col-span-5" : "lg:col-span-6"}
            >
              <div className="rounded-3xl border border-sage/15 bg-cream p-6 sm:p-8 lg:sticky lg:top-32">
                <p id="service-on-this-page" className="text-eyebrow">
                  On this page
                </p>
                <ol role="list" className="mt-5 flex flex-col gap-1">
                  {links.map((link, index) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        className="group -mx-3 flex items-start gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 w-6 shrink-0 font-display text-sm tabular-nums text-sage"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 font-medium leading-snug text-forest transition-colors group-hover:text-terracotta">
                          {link.label}
                        </span>
                        <ServiceIcon
                          name="arrowRight"
                          className="mt-0.5 h-4 w-4 shrink-0 text-terracotta opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                        />
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          )}
        </div>
      </Container>
    </Section>
  );
}
