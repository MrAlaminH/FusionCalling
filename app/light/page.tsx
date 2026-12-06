import dynamic from "next/dynamic";
import Link from "next/link";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Tools from "@/components/Tools";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import { comparisons } from "@/lib/comparisons";

// Light-theme PREVIEW of the homepage — visual evaluation only.
// Unlinked route, noindex, no JSON-LD: search engines must never see it.
// Same section stack as app/page.tsx; the palette flip happens in the
// scoped .theme-light rules at the bottom of globals.css.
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

export const metadata: Metadata = {
  title: "Light Theme Preview",
  robots: { index: false, follow: false },
};

export default function LightPreview() {
  return (
    <main id="main" className="theme-light min-h-screen w-full bg-black">
      <Navbar />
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
        <p className="text-center text-gray-400 text-xs pb-8">
          Want the full breakdown?{" "}
          <Link
            href="/pricing"
            className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
          >
            See pricing details for every plan
          </Link>
          . Comparing vendors?{" "}
          <Link
            href="/ai-receptionist-pricing"
            className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
          >
            See the 2026 AI receptionist pricing benchmark
          </Link>
          . New to the technology?{" "}
          <Link
            href="/ai-phone-call-receptionist"
            className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
          >
            Learn how an AI phone call receptionist works in the 2026 guide
          </Link>{" "}
          or{" "}
          <Link
            href="/ai-phone-call-automation"
            className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
          >
            explore the AI phone call automation platform
          </Link>
          . Weighing engines? Read the{" "}
          <Link
            href="/alternative/vapi"
            className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
          >
            Vapi alternatives
          </Link>{" "}
          or{" "}
          <Link
            href="/alternative/bland-ai"
            className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
          >
            Bland AI alternatives
          </Link>{" "}
          breakdowns, or see all{" "}
          <Link
            href="/alternative"
            className="text-brand hover:text-brand-light underline underline-offset-4 hover:underline transition-colors"
          >
            {comparisons.length} platforms compared
          </Link>
          .
        </p>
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
              </span>{" "}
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
            <Calendar calUsername={"mralamin"} eventSlug={"discovery-call"} showHeader={false} theme="light" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
