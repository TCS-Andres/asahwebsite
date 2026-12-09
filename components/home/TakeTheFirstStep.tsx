import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { EyebrowHeading } from "@/components/EyebrowHeading";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { Sunburst } from "@/components/Sunburst";
import { siteConfig } from "@/lib/site";

export interface FirstStep {
  title: string;
  body: string;
}

/*
  Section copy, shared with the service page variant (ServiceFirstStep) so the
  wording stays identical wherever the three steps appear.
*/
export const firstStepCopy = {
  eyebrow: "Take the First Step",
  heading: "A Simple Path to Better Sleep and Airway Health",
  intro:
    "Ready to improve your health and start feeling better? Here’s how to begin",
  cta: "Schedule An Appointment",
} as const;

/*
  The three step process. The live titles linked to leftover theme demo pages,
  so they are plain text now. One scheduling CTA closes the section.
*/
export const firstSteps: FirstStep[] = [
  {
    title: "Book A Consultation",
    body: "Schedule your initial airway evaluation with Dr. Culotta. This is where we take the time to understand your unique health challenges and concerns.",
  },
  {
    title: "Receive Your Personalized Plan",
    body: "Based on your evaluation, Dr. Culotta will design a treatment plan specifically for you. We make sure it’s realistic, manageable, and effective.",
  },
  {
    title: "Breathe Better, Live Better",
    body: "With your custom plan in place, you’ll begin your journey to better health, improved sleep, and more energy. Follow your steps and get back to living your healthiest lives.",
  },
];

/*
  Take the First Step: the simple three step path to care.
*/
export function TakeTheFirstStep() {
  return (
    <Section background="cream" className="relative overflow-hidden">
      <Sunburst
        opacity={0.12}
        rotation={180}
        className="pointer-events-none absolute -bottom-10 left-0 h-40 w-80"
      />
      <Container className="relative">
        <div className="max-w-3xl">
          <EyebrowHeading
            eyebrow={firstStepCopy.eyebrow}
            heading={firstStepCopy.heading}
          />
          <p className="text-body mt-6 text-ink/75">{firstStepCopy.intro}</p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {firstSteps.map((step, index) => (
            <li key={step.title}>
              <Reveal className="h-full" delayMs={index * 90}>
                <div className="h-full rounded-3xl bg-white p-8 shadow-soft transition duration-200 ease-out hover:-translate-y-1.5 hover:shadow-soft-lg">
                  <span
                    aria-hidden="true"
                    className="block font-display text-6xl leading-none tabular-nums text-sage/20"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-h3 mt-4 text-forest">{step.title}</h3>
                  <p className="text-body mt-3 text-ink/75">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <Button href={siteConfig.scheduleHref}>{firstStepCopy.cta}</Button>
        </div>
      </Container>
    </Section>
  );
}
