import Image from "next/image";
import Link from "next/link";
import { EyebrowHeading } from "./EyebrowHeading";
import { ServiceIcon } from "./ServiceIcon";

export interface RelatedServiceCard {
  title: string;
  slug: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface RelatedServicesProps {
  services: RelatedServiceCard[];
  eyebrow?: string;
  heading?: string;
  className?: string;
}

/*
  RelatedServices renders a short row of service cards, introduced by the
  signature eyebrow heading and a link to the full services index. Each card
  shows its photo, name, and summary. The title link is stretched over the
  whole card, so the card is one tab stop whose accessible name is the service
  name, and the focus ring draws around the card. It is inner content: wrap it
  in a Section and Container at the page level. Renders nothing when passed no
  services.
*/
export function RelatedServices({
  services,
  eyebrow = "Keep Exploring",
  heading = "Related Services",
  className = "",
}: RelatedServicesProps) {
  if (services.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <EyebrowHeading eyebrow={eyebrow} heading={heading} />
        <Link
          href="/services/"
          className="group inline-flex items-center gap-2 rounded-full font-semibold text-forest transition-colors hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-4"
        >
          View all services
          <ServiceIcon
            name="arrowRight"
            className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </div>

      <ul role="list" className="mt-10 grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <li key={service.slug}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest/5 transition-shadow duration-300 hover:shadow-soft-lg has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sage">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="font-display text-2xl leading-snug text-forest">
                  <Link
                    href={`/services/${service.slug}/`}
                    className="after:absolute after:inset-0 focus-visible:outline-none"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="text-small mt-3 text-ink/70">
                  {service.summary}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-small font-semibold text-forest"
                >
                  Learn more
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-terracotta text-white transition-transform duration-300 motion-safe:group-hover:translate-x-1">
                    <ServiceIcon name="arrowRight" className="h-4 w-4" strokeWidth={2.25} />
                  </span>
                </span>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
