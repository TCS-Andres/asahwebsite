import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { EyebrowHeading } from "@/components/EyebrowHeading";
import { Section } from "@/components/Section";
import { QuizCTA } from "@/components/QuizCTA";
import { buildMetadata } from "@/lib/seo";
import { featuredGuide, guides, guideTopics } from "@/lib/patient-guides";

export const metadata: Metadata = buildMetadata({
  title: "Patient Resources",
  description:
    "Free patient guides, printables, and forms from Austin Sleep and Airway Health in Austin, TX, including tongue tie guides, myofunctional exercises, and sleep habit cards.",
  path: "/patient-resources/",
});

/*
  Patient Resources page. The source page (content-source/patient-resources.md)
  is minimal: three downloadable resource cards, each with a title, an image,
  and a Download link. The underlying document URLs were not available to this
  worker, so each Download link points to RESOURCE_PLACEHOLDER for now.

  FLAG: replace RESOURCE_PLACEHOLDER on each card with the migrated asset URL
  (the New Patient Forms PDF, the Impact of Disorderly Breathing document, and
  the Nearby Lodging guide). See flags_for_human.
*/

const RESOURCE_PLACEHOLDER = "#";

/*
  Download links for PDFs are plain anchors, not next/link, so the browser
  opens the file directly in a new tab. Classes mirror the Button primitive.
*/
const pdfButtonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-base font-semibold transition duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sage";
const pdfButtonPrimary = `${pdfButtonBase} bg-terracotta text-white hover:brightness-95 hover:shadow-soft-lg`;
const pdfButtonOutline = `${pdfButtonBase} border-2 border-sage text-sage hover:bg-sage hover:text-white hover:shadow-soft`;

function DownloadIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 4v11" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}

const resources = [
  {
    title: "New Patient Forms",
    image: "/images/services/new-patient-forms-texas.avif",
    alt: "New patient forms for Austin Sleep & Airway Health",
    href: RESOURCE_PLACEHOLDER,
  },
  {
    title: "Impact of Disorderly Breathing",
    image: "/images/general/pexels-olly-3768582.avif",
    alt: "Restful sleep after addressing disordered breathing",
    href: RESOURCE_PLACEHOLDER,
  },
  {
    title: "Nearby Lodging",
    image:
      "/images/services/austin-tx-travel-and-local-guide-for-visitors-austin-sleep-and-airway-health-1.webp",
    alt: "Austin travel and local guide for visiting patients",
    href: RESOURCE_PLACEHOLDER,
  },
];

export default function PatientResourcesPage() {
  return (
    <main className="flex-1">
      <Section background="cream">
        <Container>
          <EyebrowHeading
            eyebrow="For Our Patients"
            heading="Patient Resources"
            as="h1"
          />
          <p className="text-body mt-6 max-w-2xl text-ink">
            Helpful documents to prepare for your visit and make the most of your
            care. Download the resources below, or reach out to our team if you
            have any questions.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#guides" className={pdfButtonPrimary}>
              Free Guides &amp; Printables
            </a>
            <a href="#forms" className={pdfButtonOutline}>
              Forms &amp; Visit Info
            </a>
          </div>
        </Container>
      </Section>

      <Section background="white" id="guides" className="scroll-mt-24">
        <Container>
          <EyebrowHeading
            eyebrow="Free Guides & Printables"
            heading="Learn at Your Own Pace"
          />
          <p className="text-body mt-6 max-w-2xl text-ink/75">
            Guides and printables from Dr. Culotta and our team. Read them on
            screen, print them for home, or bring your notes to your visit.
            They are for general education only and are not a diagnosis, so
            reach out if you have questions about your own care.
          </p>

          <article className="mt-12 grid overflow-hidden rounded-3xl bg-forest text-cream shadow-soft-lg md:grid-cols-[2fr_3fr]">
            <div className="flex items-center justify-center bg-sage/40 p-8 md:p-10">
              <Image
                src={featuredGuide.image}
                alt={featuredGuide.imageAlt}
                width={900}
                height={1165}
                sizes="(min-width: 768px) 22rem, 80vw"
                className="w-full max-w-xs rounded-lg shadow-soft-lg"
              />
            </div>
            <div className="flex flex-col items-start justify-center gap-5 p-8 md:p-12">
              <span className="text-eyebrow rounded-full bg-gold px-4 py-1 text-forest">
                Featured Guide
              </span>
              <h3 className="text-h2 text-cream">{featuredGuide.title}</h3>
              <p className="text-body text-cream/85">
                {featuredGuide.description}
              </p>
              <p className="text-small text-cream/70">{featuredGuide.format} · PDF</p>
              <a
                href={featuredGuide.href}
                target="_blank"
                rel="noopener"
                className={pdfButtonPrimary}
              >
                <DownloadIcon />
                Download the Guidebook
              </a>
            </div>
          </article>

          {guideTopics.map((topic) => {
            const items = guides.filter((guide) => guide.topic === topic);
            if (items.length === 0) {
              return null;
            }
            return (
              <div key={topic} className="mt-16">
                <h3 className="text-h3 text-forest">{topic}</h3>
                <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((guide) => (
                    <li
                      key={guide.slug}
                      className="flex flex-col overflow-hidden rounded-2xl border border-sage/20 bg-cream transition duration-200 ease-out hover:-translate-y-1 hover:shadow-soft-lg"
                    >
                      <a
                        href={guide.href}
                        target="_blank"
                        rel="noopener"
                        tabIndex={-1}
                        aria-hidden="true"
                        className="relative block aspect-[4/3] w-full overflow-hidden bg-sage/10"
                      >
                        <Image
                          src={guide.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 100vw"
                          className={
                            guide.tall
                              ? "object-contain p-5 drop-shadow-md"
                              : "object-cover object-top px-6 pt-6 drop-shadow-md"
                          }
                        />
                      </a>
                      <div className="flex flex-1 flex-col items-start gap-3 p-6">
                        <p className="text-small font-semibold uppercase tracking-wide text-sage">
                          {guide.format}
                        </p>
                        <h4 className="text-h3 text-forest">{guide.title}</h4>
                        <p className="text-body text-ink/75">{guide.description}</p>
                        <div className="mt-auto pt-3">
                          <a
                            href={guide.href}
                            target="_blank"
                            rel="noopener"
                            className={pdfButtonOutline}
                            aria-label={`Download ${guide.title} (PDF)`}
                          >
                            <DownloadIcon />
                            Download PDF
                          </a>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </Container>
      </Section>

      <Section background="cream" id="forms" className="scroll-mt-24">
        <Container>
          <EyebrowHeading eyebrow="Before Your Visit" heading="Forms & Visit Info" />
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {resources.map((resource) => (
              <li
                key={resource.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-sage/20 bg-white"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={resource.image}
                    alt={resource.alt}
                    fill
                    sizes="(min-width: 768px) 20rem, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col items-start gap-5 p-6">
                  <h3 className="text-h3 text-forest">{resource.title}</h3>
                  <div className="mt-auto">
                    <Button variant="outline" href={resource.href}>
                      Download
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <QuizCTA />
    </main>
  );
}
