import type { Metadata } from "next";

import { getFaqs } from "@/lib/faq";
import { absoluteUrl, appFeatures, site } from "@/lib/site";

const llmsAlternate = { "text/plain": "/llms.txt" } as const;

export function getDefaultMetadata(): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { default: site.title, template: site.titleTemplate },
    description: site.description,
    keywords: [...site.keywords],
    authors: [{ name: site.company, url: site.companyUrl }],
    creator: site.company,
    publisher: site.company,
    applicationName: site.appName,
    category: site.category,
    icons: { icon: site.logo, apple: site.logo },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-video-preview": -1,
        "max-snippet": -1,
      },
    },
    alternates: { canonical: "/", types: llmsAlternate },
    openGraph: {
      type: "website",
      locale: site.locale,
      alternateLocale: ["de_DE"],
      url: "/",
      siteName: site.appName,
      title: site.title,
      description: site.description,
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
    },
    // Renders <meta name="apple-itunes-app"> → Safari Smart App Banner on iPhone.
    itunes: { appId: site.appStoreId },
  };
}

export function getPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, types: llmsAlternate },
    openGraph: {
      type: "website",
      locale: site.locale,
      url: path,
      siteName: site.appName,
      title: `${title} | ${site.name}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
    },
  };
}

type JsonLd = Record<string, unknown>;

function organizationNode(): JsonLd {
  return {
    "@type": "Organization",
    "@id": absoluteUrl("#organization"),
    name: site.company,
    url: site.companyUrl,
    email: site.supportEmail,
    logo: { "@type": "ImageObject", url: absoluteUrl(site.logo) },
  };
}

function websiteNode(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": absoluteUrl("#website"),
    url: absoluteUrl("/"),
    name: site.appName,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": absoluteUrl("#organization") },
  };
}

function appNode(): JsonLd {
  return {
    "@type": "MobileApplication",
    "@id": absoluteUrl("#app"),
    name: site.appName,
    alternateName: ["DEU", "DEU Einbürgerungstest", "DEU Leben in Deutschland"],
    description: site.description,
    url: absoluteUrl("/"),
    image: absoluteUrl("/opengraph-image"),
    applicationCategory: "EducationalApplication",
    operatingSystem: "iOS 17+, Android",
    inLanguage: ["de", "en"],
    isAccessibleForFree: true,
    featureList: [...appFeatures],
    installUrl: site.appStoreUrl,
    downloadUrl: [site.appStoreUrl, site.playStoreUrl],
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating.value,
      ratingCount: site.rating.count,
      bestRating: "5",
    },
    publisher: { "@id": absoluteUrl("#organization") },
    author: { "@id": absoluteUrl("#organization") },
  };
}

export function getSiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), websiteNode(), appNode()],
  };
}

export function getFaqJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: getFaqs().map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
