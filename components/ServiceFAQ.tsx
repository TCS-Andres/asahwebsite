import { Container } from "./Container";
import { EyebrowHeading } from "./EyebrowHeading";
import { FAQAccordion, type FAQAccordionItem } from "./FAQAccordion";
import { Section, type SectionBackground } from "./Section";
import { ServiceIcon } from "./ServiceIcon";
import { siteConfig } from "@/lib/site";

export interface ServiceFAQProps {
  items: FAQAccordionItem[];
  background?: SectionBackground;
}

/*
  Two column FAQ for service pages. The heading and a contact card stay
  sticky on the left on wide screens while the questions scroll on the right.
  The contact card uses the phone and the one site email from siteConfig.
*/
export function ServiceFAQ({ items, background = "white" }: ServiceFAQProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <Section id="faq" background={background} className="scroll-mt-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <EyebrowHeading
                eyebrow="Your Questions Answered"
                heading="Frequently Asked Questions"
              />

              <div className="mt-10 rounded-3xl bg-forest p-6 text-cream shadow-soft-lg sm:p-8">
                <p className="font-display text-2xl leading-snug text-cream">
                  Still have a question?
                </p>
                <p className="text-small mt-2 text-cream/80">
                  Call or email our Austin office and our team will help you
                  with next steps.
                </p>
                <div className="mt-6 flex flex-col gap-4">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center gap-3 self-start rounded-full bg-cream px-5 py-3 font-semibold text-forest transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                  >
                    <ServiceIcon name="phone" className="h-4 w-4 shrink-0" />
                    {siteConfig.phone}
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-3 self-start rounded-md px-1 py-1 text-[0.9375rem] font-semibold text-cream underline decoration-salmon/70 decoration-2 underline-offset-4 transition-colors hover:decoration-salmon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                  >
                    <ServiceIcon name="mail" className="h-4 w-4 shrink-0" />
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FAQAccordion items={items} defaultOpenIndex={0} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
