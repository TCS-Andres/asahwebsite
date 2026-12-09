import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { ServiceCard } from "@/components/ServiceCard";
import { EyebrowHeading } from "@/components/EyebrowHeading";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { Sunburst } from "@/components/Sunburst";
import { QuizCTA } from "@/components/QuizCTA";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { getAllServices } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Services",
  description:
    "Explore sleep apnea, snoring, and airway services at Austin Sleep and Airway Health in Austin, TX, from oral appliance therapy to kids' airway care and CBCT screenings.",
  path: "/services/",
});

export default function ServicesIndexPage() {
  const services = getAllServices();

  return (
    <main className="flex-1">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Services" },
        ])}
      />
      <Section background="cream" className="relative overflow-hidden">
        <Sunburst
          opacity={0.1}
          className="pointer-events-none absolute -top-10 right-0 h-44 w-96"
        />
        <Container className="relative">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
          />
          <div className="mt-10 max-w-3xl">
            <EyebrowHeading
              eyebrow="Our Services"
              heading="Personalized Treatments for a Healthier You"
              as="h1"
            />
            <p className="text-body mt-6">
              Every treatment at Austin Sleep and Airway Health starts with your
              airway. Explore the ways Dr. Culotta helps patients in Austin, TX
              breathe easier, sleep more soundly, and feel better, with care
              shaped around your needs at every stage of life.
            </p>
          </div>
        </Container>
      </Section>

      <Section background="white">
        <Container>
          {/*
            Bento grid on a 12 column track that repeats in groups of seven:
            a row of three wider cards, then a row of four narrower cards. With
            ten services that reads 3, 4, 3. Matches the homepage Our Services
            layout so the two read as one system.
          */}
          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-12">
            {services.map((service, index) => (
              <li
                key={service.slug}
                className={
                  index % 7 < 3 ? "lg:col-span-4" : "lg:col-span-3"
                }
              >
                <Reveal delayMs={(index % 4) * 70}>
                  <ServiceCard
                    title={service.title}
                    summary={service.summary}
                    href={`/services/${service.slug}/`}
                    image={service.image}
                    imageAlt={service.imageAlt}
                    number={String(service.order).padStart(2, "0")}
                    sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
                  />
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <QuizCTA />
    </main>
  );
}
