import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { Section, type SectionBackground } from "@/components/Section";
import { QuizCTA } from "@/components/QuizCTA";
import { RelatedServices } from "@/components/RelatedServices";
import { ServiceFAQ } from "@/components/ServiceFAQ";
import { ServiceFirstStep } from "@/components/ServiceFirstStep";
import { ServiceHero } from "@/components/ServiceHero";
import { ServiceIntro } from "@/components/ServiceIntro";
import {
  ServiceSections,
  assignSectionBackgrounds,
} from "@/components/ServiceSections";
import { JsonLd } from "@/components/JsonLd";
import {
  getAllServices,
  getServiceBySlug,
  parseServiceBody,
} from "@/lib/content";
import { buildSectionModel } from "@/lib/service-layout";
import { buildMetadata } from "@/lib/seo";
import {
  serviceSchema,
  faqPageSchema,
  breadcrumbSchema,
} from "@/lib/schema";

export function generateStaticParams() {
  return getAllServices().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  // The frontmatter metaTitle already carries branding, so use it verbatim.
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${slug}/`,
    titleAbsolute: true,
  });
}

/* The light band that follows a given background, so neighbors never match. */
function nextLight(background: SectionBackground): SectionBackground {
  return background === "cream" ? "white" : "cream";
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = service.relatedServices
    .map((relatedSlug) => getServiceBySlug(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => item !== undefined)
    .map((item) => ({
      title: item.title,
      slug: item.slug,
      summary: item.summary,
      image: item.image,
      imageAlt: item.imageAlt,
    }));

  const jsonLd = [
    serviceSchema({
      title: service.title,
      summary: service.summary,
      slug: service.slug,
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Services", url: "/services/" },
      { name: service.title },
    ]),
  ];

  if (service.faqs.length > 0) {
    jsonLd.push(
      faqPageSchema(service.faqs.map((faq) => ({ q: faq.q, a: faq.a }))),
    );
  }

  const { intro, sections } = parseServiceBody(service.body);
  const models = sections.map(buildSectionModel);
  const backgrounds = assignSectionBackgrounds(models);

  // Closing bands alternate from wherever the body ends.
  const firstStepBackground = nextLight(backgrounds.at(-1) ?? "white");
  const faqBackground = nextLight(firstStepBackground);
  const relatedBackground =
    service.faqs.length > 0 ? nextLight(faqBackground) : faqBackground;

  const links = models.map((model) => ({ id: model.id, label: model.heading }));
  if (service.faqs.length > 0) {
    links.push({ id: "faq", label: "Frequently Asked Questions" });
  }

  return (
    <main className="flex-1">
      <JsonLd data={jsonLd} />

      <ServiceHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/" },
          { label: service.title },
        ]}
        eyebrow={service.heroEyebrow}
        heading={service.heroHeading}
        summary={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
      />

      <ServiceIntro intro={intro} links={links} />

      <ServiceSections
        slug={service.slug}
        models={models}
        backgrounds={backgrounds}
        images={service.sectionImages}
      />

      <ServiceFirstStep background={firstStepBackground} />

      <ServiceFAQ
        background={faqBackground}
        items={service.faqs.map((faq) => ({
          question: faq.q,
          answer: faq.a,
        }))}
      />

      {related.length > 0 && (
        <Section background={relatedBackground}>
          <Container>
            <RelatedServices services={related} />
          </Container>
        </Section>
      )}

      <QuizCTA />
    </main>
  );
}
