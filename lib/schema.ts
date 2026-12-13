import { company, fullAddress, phoneE164, brandLabel } from "./company";
import { absoluteUrl, siteUrl } from "./site";
import type { Faq, Service } from "@/content/types";

const businessId = `${siteUrl}/#business`;

/** HVACBusiness (subtipo de LocalBusiness). NAP idêntico ao do Google Business Profile. */
export function localBusinessSchema(): Record<string, unknown> {
  const sameAs = [company.googleBusinessProfileUrl, company.social.instagram, company.social.facebook].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": businessId,
    name: company.name,
    legalName: company.legalName,
    description: `${brandLabel} em Parada de Lucas, Rio de Janeiro.`,
    url: siteUrl,
    telephone: phoneE164(company.phones[0]),
    ...(company.email ? { email: company.email } : {}),
    image: absoluteUrl(company.photos.storefront ?? "/opengraph-image"),
    foundingDate: company.foundingDate,
    taxID: company.cnpj,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.postalCode,
      addressCountry: company.address.country,
    },
    ...(company.geo ? { geo: { "@type": "GeoCoordinates", ...company.geo } } : {}),
    ...(company.openingHours.length
      ? {
          openingHoursSpecification: company.openingHours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    ...(company.serviceAreas.length
      ? { areaServed: company.serviceAreas.map((name) => ({ "@type": "Place", name: `${name}, Rio de Janeiro` })) }
      : { areaServed: { "@type": "City", name: "Rio de Janeiro" } }),
    ...(sameAs.length ? { sameAs } : {}),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  };
}

export function serviceSchema(service: Service, path: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    serviceType: service.serviceType,
    description: service.description,
    url: absoluteUrl(path),
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: "Rio de Janeiro" },
    brand: { "@type": "Brand", name: company.brands.primary },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faq: Faq[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
