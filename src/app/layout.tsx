import type { Metadata, Viewport } from "next";
import {
  Geist,
  Geist_Mono,
  Instrument_Serif,
  Tiro_Devanagari_Sanskrit,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { contact, instagramUrl, SITE_INDEXABLE } from "@/content/site";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});
const tiro = Tiro_Devanagari_Sanskrit({
  variable: "--font-tiro",
  weight: "400",
  // latin-ext carries the marked letters of the transliteration (ā, ī, ś, ṇ)
  subsets: ["devanagari", "latin", "latin-ext"],
});

// The live site redirects the bare domain to www, so every absolute link uses www
// (link previews like WhatsApp do not follow redirects for the image).
const siteUrl = "https://www.yogsutradhar.in";
const description = "Hatha & Ashtanga Vinyasa yoga teacher in Gokulam, Mysore.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jayraj Jadeja · Ashtanga & Hatha Yoga in Mysore",
    template: "%s · Jayraj Jadeja",
  },
  description,
  // Hidden from search until Jayraj approves the content (see SITE_INDEXABLE in content/site.ts).
  robots: SITE_INDEXABLE ? { index: true, follow: true } : { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Yogsutradhar",
    title: "Jayraj Jadeja",
    description,
    // Wide 1200×630 crop, ~100 KB, so WhatsApp and others show it as the big preview image.
    images: [{ url: "/images/og-bhujangasana.jpg", width: 1200, height: 630, alt: "Jayraj Jadeja in Bhujangasana" }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jayraj Jadeja",
    description,
    images: ["/images/og-bhujangasana.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#jayraj`,
      name: contact.name,
      alternateName: contact.brand,
      jobTitle: "Ashtanga & Hatha Yoga Teacher",
      url: siteUrl,
      email: contact.email,
      telephone: contact.phoneE164,
      sameAs: [instagramUrl],
      knowsAbout: ["Ashtanga Vinyasa Yoga", "Hatha Yoga", "Pranayama", "Chanting", "Inversions", "Backbending", "Hip opening"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mysuru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    {
      "@type": "SportsActivityLocation",
      "@id": `${siteUrl}/#classes`,
      name: "Yogsutradhar · Yoga with Jayraj Jadeja",
      description,
      url: siteUrl,
      telephone: contact.phoneE164,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Anokhi Garden, Gokulam",
        addressLocality: "Mysuru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      founder: { "@id": `${siteUrl}/#jayraj` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} ${tiro.variable}`}
    >
      <head>
        {/* Hide motion targets until GSAP takes over; never strand content if JS fails. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('motion-pending');setTimeout(function(){if(!window.__motionReady)d.classList.remove('motion-pending')},3500)})();`,
          }}
        />
      </head>
      <body className="min-h-full bg-ink text-baryta">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
