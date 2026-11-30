import Link from "next/link";
import WhiteLabelNavbar from "@/components/white-label-navbar";
import Hero from "@/components/white-label/Hero";
import ValueProp from "@/components/white-label/ValueProp";
import Features from "@/components/white-label/Features";
import HowItWorks from "@/components/white-label/HowItWorks";
import Pricing from "@/components/white-label/Pricing";
import Benefits from "@/components/white-label/Benefits";
import FAQ from "@/components/white-label/FAQ";
import CTA from "@/components/white-label/CTA";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { whitelabelCaseStudies } from "@/lib/whitelabel-case-studies";
import { SectionHeader } from "@/components/ui/section-header";

// Light-theme PREVIEW of the /whitelabel hub — visual evaluation only.
// Unlinked route, noindex, no JSON-LD: search engines must never see it.
// Same section stack as app/whitelabel/page.tsx; the palette flip happens in
// the scoped .theme-light rules at the bottom of globals.css.
const PROVIDER_LINKS = [
  {
    href: "/whitelabel/vapi",
    title: "Vapi white-label reselling",
    description: "Import Vapi agents, brand them as your own, and resell as white-label Vapi voice agents with pricing you control.",
  },
  {
    href: "/whitelabel/retell",
    title: "Retell AI white-label reselling",
    description: "Bring Retell AI agents into your branded dashboard and keep 100% of client revenue as a Retell AI white-label reseller.",
  },
  {
    href: "/whitelabel/elevenlabs",
    title: "ElevenLabs white-label reselling",
    description: "Resell ElevenLabs voice agents under your agency brand with your own domain and portal — ElevenLabs white-label built in.",
  },
  {
    href: "/whitelabel/gohighlevel",
    title: "GoHighLevel voice AI integration",
    description: "Plug AI voice calling into GoHighLevel sub-accounts and sell it to your clients.",
  },
];

export const metadata: Metadata = {
  title: "Whitelabel Light Theme Preview",
  robots: { index: false, follow: false },
};

export default function WhiteLabelLightPreview() {
  return (
    <main id="main" className="theme-light min-h-screen w-full bg-black">
      <WhiteLabelNavbar />
      <section id="hero" className="scroll-mt-24">
        <Hero />
      </section>
      <section id="value-prop" className="scroll-mt-24">
        <ValueProp />
      </section>
      <section id="features" className="scroll-mt-24">
        <Features />
      </section>
      <section className="w-full bg-black section-rhythm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <SectionHeader
            title="Resell Vapi, Retell & ElevenLabs Under Your Brand"
            highlight="Vapi, Retell & ElevenLabs"
            subtitle="Fusion Calling is provider-agnostic — pick the engine that fits each client and resell real-time phone agents under your own brand."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {PROVIDER_LINKS.map((link, i) => (
              <Reveal key={link.href} delay={i * 0.06}>
                <Link
                  href={link.href}
                  className="glass-light block rounded-xl p-5 md:p-6 border border-brand/20 hover:border-brand/40 transition-premium group"
                >
                  <h3 className="text-base md:text-lg font-bold text-brand-light mb-1 group-hover:text-brand transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-400">{link.description}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <Link
              href="/whitelabel/case-studies"
              className="text-gray-400 hover:text-brand underline-offset-4 hover:underline transition-colors"
            >
              White-label case studies
            </Link>
            <Link
              href="/whitelabel/locations"
              className="text-gray-400 hover:text-brand underline-offset-4 hover:underline transition-colors"
            >
              White-label availability by location
            </Link>
            <Link
              href="/whitelabel/onboarding"
              className="text-gray-400 hover:text-brand underline-offset-4 hover:underline transition-colors"
            >
              White-label onboarding guide
            </Link>
          </div>
        </div>
      </section>
      <section id="reseller-program" className="w-full bg-black section-rhythm scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <SectionHeader
            title="Resell AI Voice Under Your Own Brand"
            highlight="Your Own Brand"
            subtitle="Buy wholesale from $99/month, set your own client pricing, and keep 100% of the margin. Sub-accounts, Stripe rebilling, and a 24-hour launch after approval are included on every plan."
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: "Your pricing, your margins",
                text: "Package an AI receptionist at $197–$497/month and keep every dollar above the wholesale rate.",
              },
              {
                title: "Stripe rebilling built in",
                text: "Bill clients on your own Stripe account with automated recurring invoices in your brand.",
              },
              {
                title: "Launch in 24 hours",
                text: "Add your logo, colors, and domain, then import Vapi, Retell, or ElevenLabs agents the same day.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06}>
                <div className="glass-light rounded-xl p-5 md:p-6 border border-brand/20">
                  <h3 className="text-base md:text-lg font-bold text-brand-light mb-1">
                    {card.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-400">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="text-center mt-6 text-sm text-gray-400">
            Model your margins in the{" "}
            <Link
              href="/calculator"
              className="text-brand hover:text-brand-light underline-offset-4 hover:underline transition-colors"
            >
              white-label margin calculator
            </Link>
            , see real partner results in our{" "}
            <Link
              href="/whitelabel/case-studies"
              className="text-brand hover:text-brand-light underline-offset-4 hover:underline transition-colors"
            >
              reseller case studies
            </Link>
            , or explore the full{" "}
            <Link
              href="/whitelabel/reseller-program"
              className="text-brand hover:text-brand-light underline-offset-4 hover:underline transition-colors"
            >
              AI voice agent reseller program
            </Link>
            .
          </p>
        </div>
      </section>
      <section
        id="white-label-receptionist"
        className="w-full bg-black section-rhythm scroll-mt-24"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <SectionHeader
            title="White-Label AI Receptionist & Answering Service"
            highlight="AI Receptionist"
            subtitle="Package the platform as a white-label AI receptionist for your clients: it answers every call 24/7, books appointments, takes messages, and transfers urgent callers — all under your agency brand."
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: "24/7 call answering",
                text: "Every call picked up in two rings — nights, weekends, and holidays included.",
              },
              {
                title: "Booking & reminders",
                text: "Books straight into your client's calendar and sends automated appointment reminders.",
              },
              {
                title: "Smart transfer & messages",
                text: "Screens callers, takes detailed messages, and warm-transfers urgent calls to your client's team.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06}>
                <div className="glass-light rounded-xl p-5 md:p-6 border border-brand/20">
                  <h3 className="text-base md:text-lg font-bold text-brand-light mb-1">
                    {card.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-400">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="text-center mt-6 text-sm text-gray-400">
            Ship it to any vertical — explore{" "}
            <Link
              href="/industries"
              className="text-brand hover:text-brand-light underline-offset-4 hover:underline transition-colors"
            >
              AI voice solutions by industry
            </Link>{" "}
            or browse our{" "}
            <Link
              href="/whitelabel/case-studies"
              className="text-brand hover:text-brand-light underline-offset-4 hover:underline transition-colors"
            >
              white-label answering service case studies
            </Link>
            .
          </p>
        </div>
      </section>
      <section id="how-it-works" className="scroll-mt-24">
        <HowItWorks />
      </section>
      <section id="partner-results" className="w-full bg-black section-rhythm scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <SectionHeader
            title="Real Partners, Real White-Label AI Voice Revenue"
            highlight="White-Label AI Voice Revenue"
            subtitle="Agency partners resell white-label AI voice under their own brand on Fusion Calling — a private-label AI answering service they sell as their own product. The numbers below come straight from our published case studies — in their words."
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {whitelabelCaseStudies.map((cs, i) => {
              const stat = cs.heroStats[0];
              return (
                <Reveal key={cs.slug} delay={i * 0.06} className="h-full">
                  <figure className="glass-light rounded-xl border border-brand/20 hover:border-brand/40 transition-premium p-5 md:p-6 flex h-full flex-col">
                    <p className="font-display text-3xl md:text-4xl font-bold bg-gradient-to-r from-brand-light via-brand to-brand-strong text-transparent bg-clip-text">
                      {stat.value}
                    </p>
                    <p className="text-xs uppercase tracking-wider text-gray-500 mt-1">
                      {stat.label}
                    </p>
                    <blockquote className="mt-4 flex-1 text-sm md:text-base text-gray-300 leading-relaxed">
                      &ldquo;{cs.testimonial.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-5 pt-4 border-t border-white/10 flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-strong text-sm font-bold text-black"
                      >
                        {cs.testimonial.attribution
                          .split(" ")
                          .map((w) => w[0])
                          .join("")}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-white">
                          {cs.testimonial.attribution}
                        </span>
                        <span className="block text-xs text-gray-400">
                          {cs.testimonial.role}
                        </span>
                      </span>
                    </figcaption>
                    <Link
                      href={`/whitelabel/case-studies/${cs.slug}`}
                      className="mt-4 text-sm text-brand-light hover:text-brand underline-offset-4 hover:underline transition-colors"
                    >
                      Read the {cs.agencyName} case study →
                    </Link>
                  </figure>
                </Reveal>
              );
            })}
          </div>
          <p className="text-center mt-6 text-sm text-gray-400">
            See the full revenue, margin, and timeline breakdowns in our{" "}
            <Link
              href="/whitelabel/case-studies"
              className="text-brand hover:text-brand-light underline-offset-4 hover:underline transition-colors"
            >
              white-label case studies
            </Link>
            .
          </p>
        </div>
      </section>
      <section id="pricing" className="scroll-mt-24">
        <Pricing />
      </section>
      <section id="benefits" className="scroll-mt-24">
        <Benefits />
      </section>
      <section id="faq" className="scroll-mt-24">
        <FAQ />
      </section>
      <section id="cta" className="scroll-mt-24">
        <CTA theme="light" />
      </section>
    </main>
  );
}
