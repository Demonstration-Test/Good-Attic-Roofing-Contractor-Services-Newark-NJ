import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowIcon } from "@/components/icons";
import { PageIntro } from "@/components/page-intro";
import { PhoneLink } from "@/components/phone-link";
import { services, type ServiceId } from "@/content/services";
import { siteConfig } from "@/content/site-config";

type ServicePageProps = {
  params: Promise<{ serviceId: string }>;
};

const serviceCopy: Record<ServiceId, string> = {
  roofing:
    "Use this page when your concern involves roofing work. Call to describe what you need and ask what help is available.",
  "gutter-cleaning":
    "Use this page when you want to discuss cleaning for gutters or downspouts. Call to describe the property concern and ask what help is available.",
  "attic-insulation":
    "Use this page when you want to discuss attic insulation. Call to describe the attic concern and ask what help is available.",
  "air-duct-dryer-vent-cleaning":
    "Use this page when you want to discuss air-duct or dryer-vent cleaning. Call to identify the service you need and ask what help is available.",
  "chimney-repair":
    "Use this page when your concern involves chimney repair. Call to describe what you need and ask what help is available.",
  "attic-fan-work":
    "Use this page when your concern involves attic-fan work. Call to describe what you need and ask what help is available.",
};

function findService(serviceId: string) {
  return services.find((service) => service.id === serviceId);
}

export function generateStaticParams() {
  return services.map((service) => ({ serviceId: service.id }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { serviceId } = await params;
  const service = findService(serviceId);
  if (!service) return {};
  return {
    title: service.name,
    description: `${service.summary} Good Attic & Roofing Contractor Services in Newark, New Jersey.`,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { serviceId } = await params;
  const service = findService(serviceId);
  if (!service) notFound();

  return (
    <main id="main-content" className="inner-page service-detail">
      <PageIntro title={service.name}>
        <p>{service.summary}</p>
      </PageIntro>
      <section className="service-detail__body">
        <div>
          <p className="service-detail__statement">{serviceCopy[service.id]}</p>
          <h2>Start with a conversation.</h2>
          <p>
            The phone call is the direct contact path. The request page can help organize your
            details locally, but it does not send them to the business.
          </p>
        </div>
        <aside className="service-detail__actions">
          <PhoneLink className="action action--primary">Call {siteConfig.phone.display}</PhoneLink>
          <Link className="action action--secondary-light" href="/request/" prefetch={false}>
            <span>Prepare a service request</span>
            <ArrowIcon className="icon" />
          </Link>
          <p>{siteConfig.hours.display}</p>
        </aside>
      </section>
      <nav className="back-link" aria-label="Back to services">
        <Link href="/services/" prefetch={false}>← All services</Link>
      </nav>
    </main>
  );
}
