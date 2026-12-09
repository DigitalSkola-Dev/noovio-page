import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const SITE_NAME = "Noovio";

/** Google Tag container from the SEO team; it sends data to GA4. */
export const GTM_ID = "GTM-M6PX396G";

export const HOME_TITLE =
  "Noovio: Platform Knowledge Management AI Perusahaan (Nio)";

export const HOME_DESCRIPTION =
  "Noovio adalah platform knowledge management AI untuk perusahaan. Asisten AI Nio menjawab pertanyaan karyawan dari SOP, katalog, dan manual langsung dari HP.";

/** Served by `src/app/opengraph-image.tsx`. */
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: HOME_TITLE,
};

/**
 * Next.js replaces a parent's `openGraph` object entirely when a child
 * segment defines its own, so every page spreads this base to keep the
 * shared fields. The root layout gets its image from `opengraph-image.tsx`
 * directly; child pages must list it again via `pageMetadata`.
 */
export const baseOpenGraph = {
  siteName: SITE_NAME,
  locale: "id_ID",
  type: "website",
} satisfies Metadata["openGraph"];

export const baseTwitter = {
  card: "summary_large_image",
} satisfies Metadata["twitter"];

/** Builds per-page metadata: title, description, canonical, OG and Twitter. */
export const pageMetadata = ({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata => {
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      title: fullTitle,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      ...baseTwitter,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
};

/**
 * Schema.org JSON-LD from the SEO team, copied as-is from their guide.
 * URLs are hard-coded to production (not `SITE_URL`) because they name
 * Noovio's official entity; dev must not announce its own host as Noovio.
 */
export const SCHEMA_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://noovio.co.id/#organization",
      name: "Noovio",
      legalName: "PT Digitalisasi Talenta Dunia",
      url: "https://noovio.co.id",
      description:
        "Noovio adalah platform knowledge management berbasis AI untuk perusahaan di Indonesia dengan asisten AI bernama Nio.",
      parentOrganization: {
        "@type": "Organization",
        name: "Digital Skola",
      },
      areaServed: {
        "@type": "Country",
        name: "Indonesia",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        availableLanguage: ["Indonesian", "English"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "17:00",
        },
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://noovio.co.id/#website",
      url: "https://noovio.co.id",
      name: "Noovio",
      inLanguage: "id-ID",
      publisher: {
        "@id": "https://noovio.co.id/#organization",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://noovio.co.id/#software",
      name: "Noovio & Nio AI Assistant",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Mobile, Telegram",
      url: "https://noovio.co.id",
      inLanguage: "id-ID",
      description:
        "Noovio adalah platform knowledge management berbasis AI untuk perusahaan. Asisten AI-nya, Nio, menjawab pertanyaan karyawan langsung dari dokumen internal perusahaan, seperti SOP, katalog, price list, dan manual, lengkap dengan dokumen sumbernya, dan bisa diakses dari HP kapan saja.",
      featureList: [
        "Noovio Core",
        "Nio AI Assistant",
        "Knowledge Hub",
        "Unit-Based Access Control",
        "Noovio Insight",
        "Team Communication Add-on (Broadcast Channel, Team Chat, Reminder)",
        "Nio API",
      ],
      provider: {
        "@id": "https://noovio.co.id/#organization",
      },
    },
  ],
};
