import type { Metadata, Viewport } from "next";
import { Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";
import Script from "next/script";
import dynamic from "next/dynamic";
import "./globals.css";
import { PostHogProvider } from "./providers";
import ThemeSync from "@/components/theme-sync";
import { SITE_URL } from "@/lib/site-url";
import { DIRECT_PLANS } from "@/lib/product-facts";
import { jsonLdStringify } from "@/lib/seo";

// WhatsApp launcher is below-the-fold UI (fixed button) with its own client JS.
// Loaded client-only and deferred so it never competes with LCP/hydration.
const WhatsAppLauncher = dynamic(
  () => import("@/components/WhatsAppLauncher"),
  {
    ssr: false,
  }
);

// Type system (2026-12): Geist Sans/Mono as the base — the de-facto AI-industry
// face (Vercel, Factory.ai; Bland/PolyAI/Vapi all ship Geist Mono) — plus
// Instrument Serif italic for single accent words in landing-page headlines.
// Geist Sans is the LCP headline font, so it must stay preloaded; Instrument
// Serif is preloaded too because its accent word renders inside that same H1.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "serif"],
  adjustFontFallback: true,
});

// Mono/Pixel sit below the fold on most pages; defined locally (verbatim from
// geist/dist) with preload off so they don't compete with the LCP headline font.
const geistMono = localFont({
  src: "../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  adjustFontFallback: false,
  preload: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Roboto Mono", "Menlo", "Monaco", "Liberation Mono", "DejaVu Sans Mono", "Courier New", "monospace"],
});

const geistPixelSquare = localFont({
  src: "../node_modules/geist/dist/fonts/geist-pixel/GeistPixel-Square.woff2",
  variable: "--font-geist-pixel-square",
  weight: "500",
  adjustFontFallback: false,
  preload: false,
  fallback: ["Geist Mono", "ui-monospace", "SFMono-Regular", "Roboto Mono", "Menlo", "Monaco", "Liberation Mono", "DejaVu Sans Mono", "Courier New", "monospace"],
});

export const viewport: Viewport = {
  // Matches manifest theme_color so browser UI matches PWA install color.
  themeColor: "#ff7d00",
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Fusion Calling | AI Phone Call Automation for Businesses",
    template: "%s | Fusion Calling",
  },
  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  description:
    "Boost business efficiency with Fusion Calling's AI-powered phone call automation. Streamline customer interactions, save time, and increase productivity.",
  twitter: {
    card: "summary_large_image",
    site: "@fusioncalling",
    title: "Fusion Calling | AI Phone Call Automation for Businesses",
    description:
      "Boost business efficiency with Fusion Calling's AI-powered phone call automation. Streamline customer interactions, save time, and increase productivity.",
    images: ["/opengraph-image.png"],
  },
  openGraph: {
    title: "Fusion Calling | AI Phone Call Automation for Businesses",
    description:
      "Boost your business efficiency with Fusion Calling's AI-powered phone call automation. Streamline customer interactions, save time, and increase productivity.",
    url: `${SITE_URL}/`,
    siteName: "Fusion Calling",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Fusion Calling - AI Phone Call Automation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${geistMono.variable} ${geistPixelSquare.variable} ${instrumentSerif.variable} scroll-smooth`}
    >
      <head>
        {/* Search-engine verification tags. Rendered only when the matching
            env var is provided, so deploying without them is harmless. The user
            pastes their Google Search Console / Bing WMT codes into env. */}
        {process.env.NEXT_PUBLIC_GSC_VERIFICATION ? (
          <meta
            name="google-site-verification"
            content={process.env.NEXT_PUBLIC_GSC_VERIFICATION}
          />
        ) : null}
        {process.env.NEXT_PUBLIC_BING_VERIFICATION ? (
          <meta
            name="msvalidate.01"
            content={process.env.NEXT_PUBLIC_BING_VERIFICATION}
          />
        ) : null}
        {process.env.NEXT_PUBLIC_YANDEX_VERIFICATION ? (
          <meta
            name="yandex-verification"
            content={process.env.NEXT_PUBLIC_YANDEX_VERIFICATION}
          />
        ) : null}
        <meta
          name="scrolllaunch-verify"
          content="a4cbbbed6599f0c56272e29cf27df080"
        />
        {/* Resource hints for third-party origins used on the page.
            dns-prefetch only: Cal.com and the voice-sample CDN are
            below-the-fold (IntersectionObserver-gated embed, click-to-play
            audio), so an early preconnect would burn connections inside the
            LCP window. DNS is cheap and keeps later loads fast. */}
        <link rel="dns-prefetch" href="https://cal.com" />
        <link rel="dns-prefetch" href="https://peregrine-results.s3.amazonaws.com" />
        <link rel="dns-prefetch" href="https://n8n.deployify.xyz" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdStringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${SITE_URL}/#organization`,
                  name: "Fusion Calling",
                  alternateName: "FusionCalling",
                  url: `${SITE_URL}/`,
                  logo: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/logo.webp`,
                    width: 512,
                    height: 492,
                  },
                  description:
                    "AI-powered phone call automation for businesses. Streamline customer interactions, save time, and increase productivity with advanced voice technology.",
                  slogan: "No call goes unanswered.",
                  knowsAbout: [
                    "AI Phone Call Automation",
                    "AI Receptionists",
                    "White-Label Voice AI",
                    "Voice AI Agencies",
                    "Conversational AI",
                  ],
                  foundingDate: "2025",
                  founder: {
                    "@type": "Person",
                    // Canonical @id shared with /team/alamin + /about Person
                    // nodes so the founder is one entity, not three fragments.
                    "@id": `${SITE_URL}/team/alamin#person`,
                    name: "Alamin",
                    url: `${SITE_URL}/team/alamin`,
                  },
                  address: {
                    "@type": "PostalAddress",
                    addressCountry: "BD",
                  },
                  areaServed: "Worldwide",
                  // Only profiles that verifiably belong to Fusion Calling.
                  // facebook.com/fusioncalling is a different company's page;
                  // the founder's personal X stays on Person nodes only.
                  sameAs: [
                    "https://www.linkedin.com/company/fusion-calling/",
                    "https://x.com/fusioncalling",
                    "https://www.instagram.com/fusioncalling/",
                    "https://www.youtube.com/@FusionCalling_HQ",
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+1-914-639-4069",
                    contactType: "sales",
                    areaServed: "Worldwide",
                    availableLanguage: "English",
                    email: "hello@fusioncalling.com",
                  },
                },
                {
                  "@type": "Service",
                  "@id": `${SITE_URL}/#service`,
                  name: "AI Phone Call Automation",
                  serviceType: "AI phone call automation and AI receptionist",
                  provider: { "@id": `${SITE_URL}/#organization` },
                  areaServed: "Worldwide",
                  description:
                    "Human-like AI voice agents that handle inbound and outbound business calls 24/7: answering, appointment booking, lead qualification, and white-label reselling for agencies.",
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Fusion Calling business plans",
                    itemListElement: DIRECT_PLANS.map((plan) => ({
                      "@type": "Offer",
                      name: `${plan.name} plan`,
                      price: plan.price,
                      priceCurrency: "USD",
                      description: `${plan.includedMinutes.toLocaleString("en-US")} included minutes per month, ${plan.overageRate} overage.`,
                    })),
                  },
                },
                {
                  "@type": "Person",
                  "@id": `${SITE_URL}/team/voice-team#person`,
                  name: "Fusion Calling Voice Team",
                  url: `${SITE_URL}/team/voice-team`,
                  jobTitle: "Product & Voice Engineering",
                  worksFor: {
                    "@id": `${SITE_URL}/#organization`,
                  },
                  description:
                    "The team behind Fusion Calling's voice AI platform. 100+ agencies and projects, 50,000+ calls automated.",
                  image: `${SITE_URL}/avatars/female_avatar.png`,
                  sameAs: [
                    "https://www.linkedin.com/company/fusion-calling/",
                    "https://x.com/fusioncalling",
                    "https://www.instagram.com/fusioncalling/",
                    "https://www.youtube.com/@FusionCalling_HQ",
                  ],
                  email: "team@fusioncalling.com",
                  knowsAbout: [
                    "Voice AI",
                    "Conversational AI",
                    "White-label SaaS",
                    "Agency Growth",
                    "AI Phone Automation",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  url: `${SITE_URL}/`,
                  name: "Fusion Calling",
                  description:
                    "AI-powered phone call automation for businesses",
                  publisher: {
                    "@id": `${SITE_URL}/#organization`,
                  },
                  potentialAction: {
                    "@type": "SearchAction",
                    target: {
                      "@type": "EntryPoint",
                      urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
                    },
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="relative bg-black">
        {/* Google "Preferred Sources" widget — the flow that lets visitors mark
            fusioncalling.com as a preferred source in AI Mode / AI Overviews.
            Without `preferred-sources-control="manual"` it auto-renders every
            [google-add-preferred-source-btn] element (see components/Footer.tsx).
            afterInteractive keeps it out of the critical path entirely. */}
        <Script
          src="https://news.google.com/swg/js/v1/publisher.js"
          strategy="afterInteractive"
        />
        {/* Subtle film-grain texture across the whole site */}
        <div className="grain-overlay" aria-hidden />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-btn focus:bg-brand focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-foreground"
        >
          Skip to content
        </a>
        <PostHogProvider>
          {/* Re-applies the stored theme on client-side navigations — see
              components/theme-sync.tsx. */}
          <ThemeSync />
          <WhatsAppLauncher />
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}
