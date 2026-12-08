import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const SITE_NAME = "Noovio";

/** Google Tag container from the SEO team; it sends data to GA4. */
export const GTM_ID = "GTM-PL6BXTJP";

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
