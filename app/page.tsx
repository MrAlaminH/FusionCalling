import dynamic from "next/dynamic";
import Link from "next/link";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ThemeInit from "@/components/theme-init";
import Tools from "@/components/Tools";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import { CONTENT_LAST_UPDATED, SITE_URL } from "@/lib/site-url";
import { buildOpenGraph, faqSchema, jsonLdStringify } from "@/lib/seo";
import { homepageFaqs } from "@/lib/page-faqs";

// Below-the-fold sections are code-split so their JavaScript is not part of
// the initial page bundle. They still render server-side (default ssr:true)
// for SEO and content, except Calendar which is a client-only cal.com widget.
const TryDemo = dynamic(() => import("@/components/Try-Demo"));
const Features = dynamic(() => import("@/components/Features"));
const DashboardSection = dynamic(() => import("@/components/dashboard-section"));
const SlideText = dynamic(() => import("@/components/Slide-Text"));
const StatisticsComponent = dynamic(() => import("@/components/stats"));
const CallFlowSection = dynamic(() => import("@/components/call-flow"));
const HowItWorks = dynamic(() => import("@/components/steps"));
const EndlessUseCases = dynamic(() => import("@/components/endless-use-cases"));
const VoiceCarousel = dynamic(() => import("@/components/voice-carousel"));
const Testimonials = dynamic(() => import("@/components/Testimonial"));
const ComparisonTableSection = dynamic(
  () => import("@/components/comparison-table-section")
);
const PricingSection = dynamic(() => import("@/components/pricing-section"));
const FAQSection = dynamic(() => import("@/components/FAQs"));
const Calendar = dynamic(() => import("@/components/calendar"), { ssr: false });
import { callFlowSteps } from "@/components/call-flow";

export const metadata: Metadata = {
  title: "AI Receptionist & AI Phone Call Agents | Fusion Calling",
  description:
    "AI phone call agents answer & place calls 24/7, book appointments, qualify leads. Live demo, plans from $149/mo.",
  ...buildOpenGraph({
    title: "AI Receptionist & AI Phone Call Agents | Fusion Calling",
    description:
      "AI phone call agents answer & place calls 24/7, book appointments, qualify leads. Live demo, plans from $149/mo.",
    path: "/",
  }),
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: "AI Receptionist & AI Phone Call Agents | Fusion Calling",
        description: "AI phone call agents answer & place calls 24/7, book appointments, qualify leads. Live demo, plans from $149/mo.",
        isPartOf: {
          "@id": `${SITE_URL}/#website`
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/opengraph-image.png`
        },
        dateModified: CONTENT_LAST_UPDATED,
        inLanguage: "en-US"
      },
      {
        "@type": "SoftwareApplication",
        "name": "Fusion Calling",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web-based",
        "offers": {
          "@type": "Offer",
          "price": "149.00",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": `${SITE_URL}/`,
          "seller": {
            "@type": "Organization",
            "name": "Fusion Calling"
          }
        },
        "featureList": [
          "AI voice agents for inbound calls",
          "Outbound call automation",
          "Multi-provider support (Vapi, Retell, ElevenLabs)",
          "24/7 availability",
          "CRM integration",
          "White-label capabilities",
          "SMS automation",
          "Calendar booking",
          "Pipeline management",
          "Analytics dashboard"
        ]
      },
      {
        "@type": "HowTo",
        "@id": `${SITE_URL}/#howto`,
        name: "How an AI call agent handles a business call",
        description:
          "The four stages of every Fusion Calling call, from the first ring to the completed follow-up.",
        step: callFlowSteps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.text,
        })),
      },
      faqSchema(homepageFaqs, `${SITE_URL}/#faqpage`),
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdStringify(jsonLd) }}
      />
      <main id="main" data-theme-scope suppressHydrationWarning className="min-h-screen w-full bg-black">
      {/* Pre-paint theme boot: stored choice → system preference → dark.
          The .theme-light class it may add activates the scoped light rules
          at the bottom of globals.css; ThemeToggle in the navbar flips it. */}
      <ThemeInit />
      <Navbar themeToggle />
      <section id="home" className="scroll-mt-24">
        <Hero />
      </section>
      <section id="tools" className="scroll-mt-24">
        <Tools />
      </section>
      <section id="show-case" className="scroll-mt-24">
        <TryDemo />
      </section>
      <section id="features" className="scroll-mt-24">
        <Features />
      </section>
      <section id="product" className="scroll-mt-24">
        <DashboardSection />
      </section>
      <section id="slide-text" className="scroll-mt-24">
        <SlideText />
      </section>
      <section id="StatisticsComponent" className="scroll-mt-24">
        <StatisticsComponent />
      </section>
      <section id="call-flow" className="scroll-mt-24">
        <CallFlowSection />
      </section>
      <section id="HowItWorks" className="scroll-mt-24">
        <HowItWorks />
      </section>
      <section id="EndlessUseCases" className="scroll-mt-24">
        <EndlessUseCases />
      </section>
      <section aria-label="AI voice agents by industry" className="w-full bg-black pt-16 pb-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <p className="text-center text-gray-400 text-sm sm:text-base">
            Built for your vertical:{" "}
            <Link
              href="/ai-receptionist"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              AI receptionist for business calls
            </Link>
            {" · "}
            <Link
              href="/industries/ai-voice-for-restaurants-hospitality"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              AI voice agent for restaurants
            </Link>
            {" · "}
            <Link
              href="/industries/ai-voice-for-ecommerce-retail"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              AI voice agent for ecommerce
            </Link>
            {" · "}
            <Link
              href="/industries/ai-voice-for-real-estate"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              AI voice for real estate
            </Link>
            {" · "}
            <Link
              href="/industries/ai-voice-for-dental"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              AI voice for dental
            </Link>
          </p>
        </div>
      </section>
      <section aria-label="AI phone call automation workflows" className="w-full bg-black pb-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <p className="text-center text-gray-400 text-sm sm:text-base">
            Explore automation workflows:{" "}
            <Link
              href="/ai-phone-call-automation/appointment-setting"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              AI appointment setting
            </Link>
            {" · "}
            <Link
              href="/ai-phone-call-automation/after-hours-answering"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              after-hours answering
            </Link>
            {" · "}
            <Link
              href="/ai-phone-call-receptionist"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              missed-call handling
            </Link>
            {" · "}
            <Link
              href="/ai-phone-call-automation/cold-calling"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              AI cold calling
            </Link>
            {" · "}
            <Link
              href="/ai-phone-call-automation/lead-qualification"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              lead qualification calls
            </Link>
            {" · "}
            <Link
              href="/ai-phone-call-automation/appointment-reminders"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              appointment reminder calls
            </Link>
            {" · "}
            <Link
              href="/ai-voice-agent"
              className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
            >
              what an AI voice agent is
            </Link>
          </p>
        </div>
      </section>
      <section id="VoiceCarousel" className="scroll-mt-24">
        <VoiceCarousel />
      </section>
      <section id="testimonials" className="scroll-mt-24">
        <Testimonials />
      </section>
      <section id="compare" className="scroll-mt-24">
        <ComparisonTableSection />
      </section>
      <section id="pricing" className="scroll-mt-24">
        <PricingSection />
      </section>
      <section id="faqs" className="scroll-mt-24">
        <FAQSection />
      </section>
      <section id="calendar" className="w-full bg-black section-rhythm pb-16 sm:pb-20 md:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
              Schedule a
              <span className="bg-gradient-to-r from-brand-light via-brand to-brand-strong text-transparent bg-clip-text">
                {" "}
                Discovery
              </span>
              {" "}
              Call
            </h2>
            <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
              Book a convenient time slot for us to discuss your needs and how we can help you succeed. Not sure which plan fits?{" "}
              <Link
                href="/pricing"
                className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
              >
                Compare pricing first
              </Link>
              .
            </p>
          </div>

          {/* Calendar */}
          <div>
            <Calendar calUsername={"mralamin"} eventSlug={"discovery-call"} showHeader={false} />
          </div>
        </div>
      </section>

      {/* Featured-on badges live inside the footer bottom strip so future
          launches / press logos have one compact, extensible home. */}

      <Footer builtByIndies />
    </main>
    </>
  );
}
