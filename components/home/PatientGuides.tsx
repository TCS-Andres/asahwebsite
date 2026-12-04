import Image from "next/image";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { EyebrowHeading } from "@/components/EyebrowHeading";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { featuredGuide, guides } from "@/lib/patient-guides";

/*
  Homepage highlight for the free guides on the Patient Resources page.
  Left column: short pitch, a few guide titles, and two CTAs. Right column: a
  fanned stack of guide previews. Sits on cream between Root Causes (white)
  and Meet Dr. Culotta (forest).
*/

const highlights = [
  featuredGuide.title,
  "Tongue tie handouts for your evaluation",
  "Car ride mouth exercises for kids",
  "Sleep habit and appliance care cards",
];

const fan = [
  guides.find((guide) => guide.slug === "car-ride-mouth-exercises"),
  guides.find((guide) => guide.slug === "sleep-hygiene-wind-down-card"),
].filter((guide) => guide !== undefined);

export function PatientGuides() {
  return (
    <Section background="cream" className="relative overflow-hidden">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <EyebrowHeading
              eyebrow="Free Patient Guides"
              heading="Learn More Before Your Visit"
            />
            <p className="text-body mt-6 max-w-xl text-ink/75">
              Awareness is the first step. Our free guides and printables help
              you understand tongue function, breathing, and sleep, and give you
              simple habits to practice at home. Read them on screen or print
              them out.
            </p>

            <ul className="mt-8 space-y-4">
              {highlights.map((item, index) => (
                <li key={item}>
                  <Reveal className="flex gap-4" delayMs={index * 70}>
                    <span
                      className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage"
                      aria-hidden="true"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    <span className="text-body font-semibold text-forest">
                      {item}
                    </span>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/patient-resources/#guides">
                Browse Free Guides
              </Button>
              <a
                href={featuredGuide.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center rounded-full border-2 border-sage px-7 py-3 text-base font-semibold text-sage transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-sage hover:text-white hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
              >
                Download the Tongue Tie Guide
              </a>
            </div>
          </div>

          <Reveal>
            <div
              className="relative mx-auto h-[26rem] w-full max-w-md sm:h-[30rem]"
              aria-hidden="true"
            >
              {fan[0] ? (
                <Image
                  src={fan[0].image}
                  alt=""
                  width={900}
                  height={1165}
                  sizes="16rem"
                  className="absolute left-0 top-10 w-52 -rotate-6 rounded-lg shadow-soft-lg sm:w-60"
                />
              ) : null}
              {fan[1] ? (
                <Image
                  src={fan[1].image}
                  alt=""
                  width={600}
                  height={1350}
                  sizes="10rem"
                  className="absolute right-0 top-4 w-36 rotate-6 rounded-lg shadow-soft-lg sm:w-40"
                />
              ) : null}
              <Image
                src={featuredGuide.image}
                alt=""
                width={900}
                height={1165}
                sizes="18rem"
                className="absolute left-1/2 top-0 w-56 -translate-x-1/2 rounded-lg shadow-soft-lg ring-1 ring-forest/10 sm:w-64"
              />
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-forest px-5 py-2 text-sm font-semibold text-cream shadow-soft">
                7 free guides &amp; printables
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
