import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeInit from "@/components/theme-init";
import Sources from "@/components/sources";
import { buildOpenGraph, jsonLdStringify } from "@/lib/seo";
import { SITE_URL, CONTENT_LAST_UPDATED } from "@/lib/site-url";
import { DIRECT_PLANS } from "@/lib/product-facts";
import { aiReceptionistFaqs as faqs } from "@/lib/page-faqs";
import {
  PRODUCT_TUTORIAL_VIDEO,
  videoObjectSchema,
} from "@/lib/videos";
import VideoEmbed from "@/components/video-embed";

const title = "AI Receptionist for Business Calls";
const description =
  "An AI receptionist answers your business calls 24/7 — bookings, messages, smart transfers, SMS follow-ups. See how it works and pricing from $149/mo.";

const handles = [
  {
    title: "24/7 call answering",
    text: "Every caller is greeted in two rings — nights, weekends, and holidays included. No voicemail, no hold queue, no missed first impression.",
  },
  {
    title: "Appointment booking",
    text: "Checks real availability in your connected calendar, books or reschedules on the call, and sends a confirmation instantly.",
  },
  {
    title: "Appointment reminders",
    text: "Places outbound reminder calls that cut no-shows, and reschedules cancellations on the spot to keep the day full.",
  },
  {
    title: "Message-taking & smart transfer",
    text: "Screens callers, captures detailed messages, and warm-transfers urgent calls to you or your team with the context attached.",
  },
  {
    title: "Answers common questions",
    text: "Hours, directions, pricing, service areas, policies — the receptionist learns your business knowledge and answers in your tone.",
  },
  {
    title: "SMS follow-ups",
    text: "Texts links, addresses, intake forms, or booking confirmations during or after the call, so next steps arrive in writing.",
  },
];

const howItWorks = [
  {
    title: "A caller dials your number",
    text: "Keep your existing business number and carrier. The AI receptionist answers on the first or second ring with a greeting you write, in a voice you choose.",
  },
  {
    title: "It understands what the caller needs",
    text: "Speech recognition and a language model interpret intent in natural conversation — booking, rescheduling, a question about hours, an urgent situation — with follow-up questions when details are missing.",
  },
  {
    title: "It completes the task during the call",
    text: "The receptionist books into your calendar, checks your business knowledge for answers, logs the caller and the outcome, and sends an SMS confirmation while the caller is still on the line.",
  },
  {
    title: "It hands off when judgment is needed",
    text: "For emergencies, negotiations, or anything you flag as human-only, the call transfers to you or your team with a transcript and the reason for the handoff, so nobody repeats themselves.",
  },
];

const comparisons = [
  {
    title: "vs. a full-time receptionist",
    text: "A receptionist covers about 40 hours a week, one call at a time, and typically costs $3,000+/month once salary and benefits are counted. An AI receptionist answers unlimited concurrent calls around the clock from $149/month — and your human team handles the conversations that genuinely need a person.",
  },
  {
    title: "vs. a human answering service",
    text: "Traditional answering services bill $1–3 per minute, work in shifts, and read from scripts about your business. An AI receptionist answers instantly at a flat monthly rate with your full business knowledge — hours, policies, services — not a crib sheet.",
  },
  {
    title: "vs. voicemail",
    text: "Most first-time callers who reach voicemail never call back — they move on to the next result. An AI receptionist answers every call live, captures the lead, and books the job — which is exactly the revenue voicemail quietly loses.",
  },
];

const industryLinks = [
  {
    name: "Real Estate",
    href: "/industries/ai-voice-for-real-estate",
    text: "Capture buyer and seller leads, qualify them, and book showings the moment they call.",
  },
  {
    name: "Dental & Healthcare",
    href: "/industries/ai-voice-for-dental",
    text: "Book and reschedule patients, run recall reminders, and handle HIPAA-conscious intake.",
  },
  {
    name: "Insurance",
    href: "/industries/ai-voice-for-insurance",
    text: "Take quote requests, route policy questions, and follow up consistently within TCPA rules.",
  },
  {
    name: "Home Services",
    href: "/industries/ai-voice-for-home-services",
    text: "Answer emergency calls after hours, book estimates, and route jobs to the right tech.",
  },
  {
    name: "Law Firms",
    href: "/industries/ai-voice-for-law-firms",
    text: "Run client intake, book consultations, and capture every after-hours inquiry.",
  },
  {
    name: "Automotive",
    href: "/industries/ai-voice-for-automotive",
    text: "Book service appointments, handle recall outreach, and answer parts questions.",
  },
  {
    name: "Call Centers & BPO",
    href: "/industries/ai-voice-for-call-centers",
    text: "Absorb overflow and after-hours volume without adding seats or hold time.",
  },
  {
    name: "Financial Services",
    href: "/industries/ai-voice-for-financial-services",
    text: "Qualify prospects, schedule advisor meetings, and follow up on applications.",
  },
  {
    name: "E-commerce & Retail",
    href: "/industries/ai-voice-for-ecommerce-retail",
    text: "Answer order-status and returns questions and run cart-recovery calls.",
  },
  {
    name: "Education & Tutoring",
    href: "/industries/ai-voice-for-education-tutoring",
    text: "Answer enrollment questions, book sessions, and remind students of upcoming classes.",
  },
  {
    name: "Restaurants & Hospitality",
    href: "/industries/ai-voice-for-restaurants-hospitality",
    text: "Take reservations and phone orders, and answer hours, menu, and directions questions.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  ...buildOpenGraph({ title, description, path: "/ai-receptionist" }),
};

export default function AiReceptionistPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/ai-receptionist#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "AI Receptionist",
            item: `${SITE_URL}/ai-receptionist`,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/ai-receptionist#service`,
        name: "Fusion Calling AI Receptionist",
        description:
          "A 24/7 AI receptionist that answers business calls, books appointments, takes messages, sends SMS follow-ups, and warm-transfers urgent calls to your team.",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "US, CA, GB, AU",
        audience: {
          "@type": "Audience",
          audienceType:
            "Small businesses, clinics, home services, restaurants, real estate teams, law firms",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/ai-receptionist#webpage`,
        url: `${SITE_URL}/ai-receptionist`,
        name: title,
        description,
        inLanguage: "en-US",
        dateModified: CONTENT_LAST_UPDATED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${SITE_URL}/ai-receptionist#breadcrumb` },
      },
      videoObjectSchema(PRODUCT_TUTORIAL_VIDEO, "/ai-receptionist"),
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/ai-receptionist#faqpage`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        id="ai-receptionist-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdStringify(jsonLd) }}
      />
      <main
        id="main"
        data-theme-scope
        suppressHydrationWarning
        className="min-h-screen w-full bg-black"
      >
        <ThemeInit />
        <Navbar themeToggle />

        <section
          id="overview"
          className="relative w-full bg-gradient-to-b from-zinc-950 via-black to-black pt-32 pb-16 md:pt-40 md:pb-24"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
            <p className="text-brand-strong text-sm font-semibold uppercase tracking-wider mb-4">
              24/7 Phone Answering
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              The{" "}
              <span className="bg-gradient-to-r from-brand-light via-brand to-brand-strong text-transparent bg-clip-text">
                AI Receptionist
              </span>{" "}
              That Answers Every Call
            </h1>
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              Your business phone answered in two rings, around the clock:
              bookings, messages, answers, and smart transfers — under your
              brand, from $149/month.{" "}
              <Link href="/pricing" className="text-brand hover:underline">
                View pricing
              </Link>{" "}
              or{" "}
              <Link
                href="/#show-case"
                className="text-brand hover:underline"
              >
                hear live demo calls
              </Link>
              .
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/#show-case"
                className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 font-semibold text-brand-foreground shadow-lg shadow-brand/25 transition duration-300 hover:bg-brand-strong"
              >
                Hear It Answer Live
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition duration-300 hover:bg-white/5"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </section>

        <section id="what-is" className="w-full bg-black py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              What is an AI receptionist?
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              An AI receptionist is software that answers your business phone
              the way a great front-desk employee would: instantly, politely,
              and with real knowledge of your business. Callers speak normally —
              no menus, no &quot;press 1&quot; — and the receptionist
              understands what they need, answers questions from your hours,
              services, and policies, and gets things done during the call.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              It is the most requested voice AI use case for small businesses
              because it maps directly to money: missed calls are missed
              bookings. Fusion Calling&apos;s AI receptionist software connects
              to your existing number, calendar, and CRM, so it works inside
              the workflow you already run. See how it fits into the full{" "}
              <Link
                href="/ai-phone-call-automation"
                className="text-brand hover:underline"
              >
                AI phone call automation platform
              </Link>
              . Curious about the technology? Read{" "}
              <Link
                href="/ai-phone-call-receptionist"
                className="text-brand hover:underline"
              >
                how an AI phone call receptionist works
              </Link>
              . For outbound workflows, see{" "}
              <Link
                href="/ai-phone-call-automation/cold-calling"
                className="text-brand hover:underline"
              >
                AI cold calling
              </Link>
              ,{" "}
              <Link
                href="/ai-phone-call-automation/lead-qualification"
                className="text-brand hover:underline"
              >
                lead qualification calls
              </Link>
              , and{" "}
              <Link
                href="/ai-phone-call-automation/appointment-reminders"
                className="text-brand hover:underline"
              >
                appointment reminder calls
              </Link>
              .
            </p>
          </div>
        </section>

        <section id="what-it-handles" className="w-full bg-black py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
              What an AI receptionist handles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {handles.map((h) => (
                <div
                  key={h.title}
                  className="rounded-xl border border-brand/20 bg-black/40 p-5"
                >
                  <h3 className="font-semibold text-brand-light mb-2">
                    {h.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {h.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="w-full bg-black py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
              How the AI receptionist works
            </h2>
            <div className="space-y-8">
              {howItWorks.map((step, i) => (
                <div key={step.title} className="flex gap-5">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-brand/15 border border-brand/30 flex items-center justify-center text-brand-strong font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <VideoEmbed
                videoId={PRODUCT_TUTORIAL_VIDEO.id}
                title={PRODUCT_TUTORIAL_VIDEO.title}
                duration="11 min"
              />
              <p className="mt-3 text-center text-xs sm:text-sm text-gray-500">
                Watch the full setup walkthrough — no code, start to finish.
              </p>
            </div>
          </div>
        </section>

        <section id="vs-human" className="w-full bg-black py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              AI receptionist vs. human receptionist
            </h2>
            <p className="text-gray-400 leading-relaxed mb-10">
              This is not a replacement story. The AI wins on availability,
              capacity, and cost; your people win on judgment and
              relationships. Most businesses run both: the AI answers
              everything first, humans get what matters.
            </p>
            <div className="space-y-4">
              {comparisons.map((c) => (
                <div
                  key={c.title}
                  className="rounded-xl border border-white/10 p-5"
                >
                  <h3 className="font-semibold text-white mb-1">{c.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="w-full bg-black py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              AI receptionist pricing
            </h2>
            <p className="text-gray-400 leading-relaxed mb-10">
              Plans start at $149/month with 500 included minutes — see the{" "}
              <Link href="/pricing" className="text-brand hover:underline">
                full plan breakdown
              </Link>
              . Prices and minutes below come straight from the live pricing
              page:
            </p>
            <div className="mb-8 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[600px] text-sm">
                <caption className="sr-only">
                  Fusion Calling AI receptionist plans: price, included
                  minutes, setup fee, and overage rate
                </caption>
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-400">
                      Plan
                    </th>
                    <th scope="col" className="px-4 py-3 text-center font-semibold text-gray-400">
                      Monthly price
                    </th>
                    <th scope="col" className="px-4 py-3 text-center font-semibold text-gray-400">
                      Included minutes
                    </th>
                    <th scope="col" className="px-4 py-3 text-center font-semibold text-gray-400">
                      Setup fee
                    </th>
                    <th scope="col" className="px-4 py-3 text-center font-semibold text-gray-400">
                      Overage
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {DIRECT_PLANS.map((plan) => (
                    <tr key={plan.name} className="border-b border-white/5 last:border-b-0">
                      <th scope="row" className="px-4 py-3 text-left font-medium text-gray-300">
                        {plan.name}
                      </th>
                      <td className="px-4 py-3 text-center text-white font-medium">
                        ${plan.price}/mo
                      </td>
                      <td className="px-4 py-3 text-center text-gray-400">
                        {plan.includedMinutes.toLocaleString("en-US")}
                      </td>
                      <td className="px-4 py-3 text-center text-gray-400">
                        {plan.setupFee === 0 ? "$0" : `$${plan.setupFee.toLocaleString("en-US")}`}
                      </td>
                      <td className="px-4 py-3 text-center text-gray-400">
                        {plan.overageRate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Every plan starts with a 3-day free trial. For context beyond
              our own plans, the{" "}
              <Link
                href="/ai-receptionist-pricing"
                className="text-brand hover:underline"
              >
                2026 AI receptionist pricing benchmark
              </Link>{" "}
              compares entry prices across 23 voice AI platforms.
            </p>
          </div>
        </section>

        <section id="industries" className="w-full bg-black py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              An AI receptionist for every industry
            </h2>
            <p className="text-gray-400 leading-relaxed mb-10">
              Same receptionist, tuned per vertical — greetings, scripts,
              calendar flows, and compliance. Pick yours:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {industryLinks.map((uc) => (
                <Link
                  key={uc.href}
                  href={uc.href}
                  className="group rounded-xl border border-brand/20 bg-black/40 p-5 hover:border-brand/40 transition-colors"
                >
                  <h3 className="font-semibold text-brand-light mb-2 group-hover:text-brand transition-colors">
                    AI receptionist for {uc.name}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {uc.text}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="w-full bg-black py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-brand/20 bg-black/40 p-5"
                >
                  <h3 className="font-semibold text-brand-light mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-gray-400 mt-8">
              Ready to stop missing calls?{" "}
              <Link href="/" className="text-brand hover:underline">
                Get your AI receptionist with a live demo on the homepage
              </Link>
              ,{" "}
              <Link href="/pricing" className="text-brand hover:underline">
                compare plans
              </Link>
              , or{" "}
              <Link href="/whitelabel" className="text-brand hover:underline">
                resell it under your agency brand
              </Link>
              . Small business? Start with{" "}
              <Link
                href="/ai-receptionist-for-small-business"
                className="text-brand hover:underline"
              >
                AI receptionist for small business
              </Link>
              . Need specific workflows? See{" "}
              <Link
                href="/ai-phone-call-automation/appointment-setting"
                className="text-brand hover:underline"
              >
                AI appointment setting
              </Link>
              ,{" "}
              <Link
                href="/ai-phone-call-automation/after-hours-answering"
                className="text-brand hover:underline"
              >
                after-hours answering
              </Link>
              , and{" "}
              <Link href="/ai-voice-agent" className="text-brand hover:underline">
                what an AI voice agent is
              </Link>
              .
            </p>
          </div>
        </section>

        <Sources />
        <Footer />
      </main>
    </>
  );
}
