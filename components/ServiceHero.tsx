import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { Button } from "./Button";
import { Container } from "./Container";
import { ServiceIcon } from "./ServiceIcon";
import { Sunburst } from "./Sunburst";
import { siteConfig } from "@/lib/site";

export interface ServiceHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  heading: string;
  summary: string;
  image: string;
  imageAlt: string;
}

/*
  Service page hero. A split layout: the eyebrow pill, the single H1, the
  summary, and the two calls to action on the left, with a trust row for
  Dr. Culotta and her board credential underneath. The service photo sits on
  the right with a soft offset frame and a floating card for the office. The
  credential and the address come from existing site content and siteConfig;
  nothing here is new clinical copy.
*/
export function ServiceHero({
  breadcrumbs,
  eyebrow,
  heading,
  summary,
  image,
  imageAlt,
}: ServiceHeroProps) {
  const { address } = siteConfig;

  return (
    <section className="relative overflow-hidden bg-cream">
      <Sunburst
        opacity={0.12}
        className="pointer-events-none absolute -top-10 right-0 h-44 w-96"
      />
      <Container className="relative pb-20 pt-10 md:pb-28 md:pt-12">
        <Breadcrumbs items={breadcrumbs} />

        <div className="mt-10 grid items-center gap-14 lg:mt-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-6">
            <p className="inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-sage/20 bg-white/80 px-4 py-2 shadow-soft sm:rounded-full">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-terracotta"
              />
              <span className="text-eyebrow text-[0.72rem] leading-snug text-forest">
                {eyebrow}
              </span>
            </p>
            <h1 className="text-h1 mt-6 text-balance text-forest">{heading}</h1>
            <p className="text-body mt-6 max-w-xl text-ink/75 sm:text-lg sm:leading-relaxed">
              {summary}
            </p>
            <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
              <Button href={siteConfig.scheduleHref}>Schedule a visit</Button>
              <Button variant="outline" href={siteConfig.quizHubHref}>
                Take the sleep screening
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-4 border-t border-forest/10 pt-8">
              <Image
                src="/images/doctor/dr-kacie-culotta-avatar.webp"
                alt="Dr. Kacie Culotta"
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-full object-cover ring-4 ring-white"
              />
              <div className="min-w-0">
                <p className="font-semibold text-forest">
                  Dr. Kacie Culotta, DMD
                </p>
                <p className="text-small text-ink/65">
                  Diplomate, American Board of Dental Sleep Medicine
                </p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden translate-x-5 translate-y-5 rounded-[2rem] bg-sage/15 lg:block"
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] shadow-soft-lg">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-7 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft-lg ring-1 ring-forest/5 sm:left-6 sm:right-auto sm:pr-6">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sage/12 text-sage"
              >
                <ServiceIcon name="mapPin" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-small font-semibold leading-tight text-forest">
                  {siteConfig.name}
                </p>
                <p className="mt-0.5 text-[0.8125rem] leading-snug text-ink/65">
                  {address.street}, {address.city}, {address.state}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
