import { absoluteUrl } from "@lib/content";
import { productionImage, siteConfig } from "@data/site";

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.origin,
    description: siteConfig.positioning,
    knowsAbout: siteConfig.knowsAbout,
  };
}

export function articleJsonLd({
  title,
  description,
  publicationDate,
  updatedDate,
  canonicalUrl,
  image = productionImage,
}: {
  title: string;
  description: string;
  publicationDate: Date;
  updatedDate?: Date;
  canonicalUrl: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.origin,
    },
    datePublished: publicationDate.toISOString(),
    dateModified: (updatedDate ?? publicationDate).toISOString(),
    mainEntityOfPage: canonicalUrl,
    image: absoluteUrl(image, siteConfig.origin),
  };
}

export function pageTitle(title?: string): string {
  if (!title) {
    return siteConfig.defaultTitle;
  }

  return siteConfig.titleTemplate.replace("%s", title);
}
