import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import { JsonLd } from "@/components/json-ld";
import { getDefaultMetadata, getSiteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

const UMAMI_WEBSITE_ID = "c25ec96d-6cba-44e6-87f8-eb9654655c54";
const UMAMI_SCRIPT_URL =
  process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL ?? "https://umami.yesidlopez.de/umami";

export const metadata: Metadata = getDefaultMetadata();

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={site.language}>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased`}
      >
        <JsonLd data={getSiteJsonLd()} />
        {children}
        {process.env.NODE_ENV === "production" ? (
          <Script
            id="umami-analytics"
            src={UMAMI_SCRIPT_URL}
            data-website-id={UMAMI_WEBSITE_ID}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
