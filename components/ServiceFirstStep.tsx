import { Button } from "./Button";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { Section, type SectionBackground } from "./Section";
import { Sunburst } from "./Sunburst";
import { firstStepCopy, firstSteps } from "./home/TakeTheFirstStep";
import { siteConfig } from "@/lib/site";

export interface ServiceFirstStepProps {
  background?: SectionBackground;
}

/*
  Service page version of Take the First Step, set as a call to action card:
  the heading, intro, and scheduling button on the left, the three steps as a
  connected sequence on the right, all on a rounded forest panel. The copy is
  imported from TakeTheFirstStep so it matches the homepage word for word.
*/
export function ServiceFirstStep({ background = "white" }: ServiceFirstStepProps) {
  return (
    <Section background={background}>
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-12 shadow-soft-lg sm:px-10 md:px-14 md:py-16 lg:px-16">
            <Sunburst
              color="var(--color-gold)"
              opacity={0.16}
              className="pointer-events-none absolute -top-6 right-0 h-40 w-80"
            />
            <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-eyebrow text-cream/80">
                  {firstStepCopy.eyebrow}
                </p>
                <h2 className="text-h2 mt-3 text-balance text-cream">
                  {firstStepCopy.heading}
                </h2>
                <p className="text-body mt-5 text-cream/80">
                  {firstStepCopy.intro}
                </p>
                <div className="mt-9">
                  <Button href={siteConfig.scheduleHref}>
                    {firstStepCopy.cta}
                  </Button>
                </div>
              </div>

              <div className="relative lg:col-span-7">
                <span
                  aria-hidden="true"
                  className="absolute bottom-10 left-[1.3125rem] top-10 w-0 border-l-2 border-dashed border-cream/25"
                />
                <ol role="list" className="relative flex flex-col gap-4">
                  {firstSteps.map((step, index) => (
                    <li
                      key={step.title}
                      className="grid grid-cols-[2.75rem_1fr] gap-4 sm:gap-5"
                    >
                      <span
                        aria-hidden="true"
                        className="relative mt-5 grid h-11 w-11 place-items-center rounded-full bg-cream font-display text-sm tabular-nums text-forest"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="rounded-2xl bg-white/[0.07] p-5 ring-1 ring-white/10 sm:p-6">
                        <h3 className="font-display text-xl leading-snug text-cream">
                          {step.title}
                        </h3>
                        <p className="text-small mt-2 text-cream/75">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
