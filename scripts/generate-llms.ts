/**
 * Generate llms.txt and llms-full.txt at build time
 * llms.txt = index/summary (for discovery)
 * llms-full.txt = full content (for ingestion)
 * Run with: npx tsx scripts/generate-llms.ts
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { SITE_URL } from "../lib/site-url";
import { industries } from "../lib/industries";
import { comparisons } from "../lib/comparisons";
import { glossaryTerms, slugifyTerm } from "../lib/glossary";
import { authors } from "../lib/authors";
import { blogPosts } from "../lib/blog-posts";
import { blogFaqs } from "../lib/blog-faqs";
import { whitelabelCaseStudies } from "../lib/whitelabel-case-studies";
import { whitelabelProviders } from "../lib/whitelabel-providers";
import { whitelabelFaqs } from "../lib/whitelabel-faqs";
import {
  aiPhoneCallAutomationFaqs,
  aiVoiceAgentFaqs,
  aiReceptionistFaqs,
  appointmentSettingFaqs,
  coldCallingFaqs,
  leadQualificationFaqs,
  appointmentRemindersFaqs,
  afterHoursAnsweringFaqs,
} from "../lib/page-faqs";
import {
  DIRECT_PLANS,
  OFFER,
  SATISFACTION,
  UPTIME_SLA,
  WHOLESALE_PLANS,
} from "../lib/product-facts";

// Destructured for the prose blocks below that render plan prices verbatim,
// so a price change in lib/product-facts flows through without edits here.
const [directStarter, directPro, directEnterprise] = DIRECT_PLANS;
const [wholesaleStarter, wholesaleGrowth, wholesaleScale] = WHOLESALE_PLANS;

const PAGES: { path: string; title: string; content: string }[] = [
  {
    path: "/",
    title: "AI Phone Call Automation & AI Receptionist | Fusion Calling",
    content: `Fusion Calling provides AI phone call automation for businesses. Our AI voice agents handle inbound and outbound calls 24/7: book appointments, qualify leads, and automate customer interactions with voice AI.

Key features:
- AI receptionist answers every call in two rings
- Lead qualification and appointment booking
- 24/7 coverage without additional headcount
- Multi-provider support (Vapi, Retell, ElevenLabs)
- White-label platform for agencies
- CRM integrations (HubSpot, GoHighLevel, 2,200+ apps)
- SMS automation and calendar booking

Pricing: ${DIRECT_PLANS.map((p) => `${p.name} $${p.price}/mo (${p.includedMinutes} min)`).join(", ")}. Every plan includes calendar integrations, SMS follow-ups, and full portal access; Pro adds inbound/outbound handling and private Slack support; Enterprise adds a custom trained voice plus dedicated support and a developer.`,
  },
  {
    path: "/whitelabel",
    title: "White-Label Voice AI Partner Program | Fusion Calling",
    content: `Fusion Calling White-Label Partner Program: Resell AI voice agents under your own brand. Full brand control, custom domain (app.youragency.com), white-label dashboard, and API access.

Partner tiers:
${WHOLESALE_PLANS.map((p) => `- ${p.name}: $${p.price}/mo for ${p.subAccounts} sub-accounts`).join("\n")}

Benefits:
- Keep 100% of what you charge clients
- Launch branded agency in 24 hours with guided onboarding
- 30 days of ongoing support
- Multi-provider flexibility (Vapi, Retell, ElevenLabs)
- Stripe rebilling for client billing
- 2,200+ app integrations via Zapier

Revenue calculator available at /calculator. Book a discovery call at cal.com/mralamin/discovery-call.

FAQs: ${whitelabelFaqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  },
  {
    path: "/whitelabel/onboarding",
    title: "White-Label Partner Onboarding Guide",
    content: `Step-by-step launch path for new Fusion Calling partners: create your account (3-day free trial, $0 setup), brand your dashboard, connect telephony (Twilio or Telnyx — $1.25 per number/month plus $0.005–$0.008/min carrier usage) and optional Vapi/Retell/ElevenLabs keys, set resale pricing with built-in Stripe rebilling, and launch your first client sub-account. AI call processing ~$0.10/min pay-as-you-go, or bring your own provider key and pay them directly. Platform plans: $99/mo Starter (6 sub-accounts), $299/mo Growth (20), $499/mo Scale (unlimited). Partners typically package the solution at $197–$500+/month per client. Commitments: 99.9% uptime SLA, Mon–Fri 9 AM–6 PM EST support via email/tickets/WhatsApp with 1-hour urgent response, 24/7 monitoring, per-sub-account data isolation, PII redaction, recordings/transcripts/personal data never used to train public AI models, HIPAA deployment with BAA as a $2,000 one-time add-on. The onboarding call is optional — each step links the exact guide in /docs.`,
  },
  {
    path: "/whitelabel/reseller-program",
    title: "AI Voice Agent Reseller Program",
    content: `Resell AI voice agents under your own brand: buy wholesale from $${wholesaleStarter.price}/month (${wholesaleStarter.subAccounts} client sub-accounts on ${wholesaleStarter.name}), set your own client pricing, and keep 100% of the margin. White-label dashboard and client portal on your own domain (app.youragency.com), Stripe rebilling, and Vapi + Retell + ElevenLabs voice engines included from day one.

How it works: apply and hear back within 48 hours, add your logo, colors, and domain (Fusion Calling stays invisible to your clients), then package AI voice agents at prices you choose and bill clients through your own Stripe account. Guided launch within 24 hours of approval; most partners package an AI receptionist at $197–$497/month per client. Included for resellers: isolated client sub-accounts with their own agents, numbers, minutes, and billing (${WHOLESALE_PLANS.map((p) => `${p.subAccounts} on ${p.name}`).join(", ")}), multi-provider voice engines (Vapi, Retell AI, ElevenLabs), call logs, transcripts, and analytics, and done-with-you onboarding.`,
  },
  {
    path: "/industries",
    title: "AI Voice by Industry | Fusion Calling",
    content: `Explore how white-label AI voice agents serve every industry: real estate, dental, insurance, home services, legal, automotive, call centers, finance, e-commerce, education, and restaurants.

Each industry page includes use cases, ROI statistics, agency angle, and why Fusion Calling is the best platform for that vertical. Agencies can deploy pre-built templates in 24 hours.`,
  },
  ...industries.map((ind) => ({
    path: `/industries/${ind.slug}`,
    title: ind.metaTitle,
    content: `${ind.intro.join(" ")} ${ind.useCases.map((u) => `${u.title}: ${u.description}`).join(" ")} ${ind.agencyAngle} ${ind.agencyPoints.join(" ")} Stats: ${ind.stats.map((s) => `${s.value} ${s.label}`).join(", ")} FAQs: ${ind.faqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  })),
  {
    path: "/alternative",
    title: "White-Label Voice AI Comparisons | Fusion Calling",
    content: `Side-by-side comparisons of top voice AI platforms for buyers and agencies. Compare Fusion Calling vs Vapi, Retell AI, ElevenLabs, Synthflow, Smith.ai, Goodcall, ChatDash, Vapify, Thinkrr, Bland AI, Air AI, and more.

Comparison criteria: starting price, sub-accounts included, voice providers supported, live demo availability, onboarding model, GoHighLevel integration, client billing, top-tier pricing.`,
  },
  ...comparisons.map((c) => ({
    path: `/alternative/${c.slug}`,
    title: c.metaTitle,
    content: `${c.quickAnswer} ${c.intro.join(" ")} ${c.fusionCallingOverview.join(" ")} ${c.competitorBestFor} ${c.comparisonRows.map((r) => `${r.label}: ${c.competitorName} ${r.competitor} vs Fusion ${r.fusion}`).join(" ")} ${c.whyChooseFusionCalling.points.map((p) => `${p.title}: ${p.description}`).join(" ")} ${c.expertQuote.text} FAQs: ${c.faqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  })),
  {
    path: "/glossary",
    title: "Voice AI Glossary | Fusion Calling",
    content: `Complete glossary of 80 voice AI terms for agencies and resellers. Plain-English definitions of ASR, TTS, latency, HIPAA, white-label, Vapi, Retell, GoHighLevel, and more. Organized by category: Core AI & Voice, Speech Technology, Telephony, Conversational Design, Compliance & Security, Business & Operations.`,
  },
  ...glossaryTerms.map((t) => ({
    path: `/glossary/${slugifyTerm(t.term)}`,
    title: `${t.term} | AI Glossary | Fusion Calling`,
    content: `${t.definition} ${t.whyItMatters} Related: ${t.related?.join(", ") || ""}${t.customFaqs?.length ? ` FAQs: ${t.customFaqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}` : ""}`,
  })),
  {
    path: "/blog",
    title: "Blog | White-Label Voice AI Insights",
    content: `Expert insights on white-label AI voice platforms, agency growth strategies, and voice automation trends. Learn how to build profitable AI voice businesses.`,
  },
  ...blogPosts.map((p) => ({
    path: `/blog/${p.slug}`,
    title: p.metaTitle ?? p.title,
    // Derived from the maintained record (description + rendered FAQs) so the
    // published text can never drift from the live article.
    content: `${p.description} FAQs: ${(blogFaqs[p.slug] ?? [])
      .map((f) => `Q: ${f.question} A: ${f.answer}`)
      .join(" ")}`,
  })),
  {
    path: "/calculator",
    title: "Voice AI Agency Revenue Calculator | Fusion Calling",
    content: `Estimate your recurring revenue as a white-label voice AI agency. Input: number of clients, your monthly price per client, Fusion Calling wholesale cost. Output: monthly revenue, annual revenue, profit margin.`,
  },
  {
    path: "/docs",
    title: "Documentation | Fusion Calling",
    content: `Developer docs for Fusion Calling: admin section, agent configuration, lead management, SMS messaging, API reference. Configure agents using existing Vapi or Retell API keys. Standard and custom lead fields passed to agents automatically.`,
  },
  {
    path: "/team",
    title: "Our Team | Fusion Calling",
    content: `Meet the team behind Fusion Calling — founders, voice AI engineers, and agency growth experts building the future of white-label voice automation. 100+ agencies launched.`,
  },
  ...authors.map((a) => ({
    path: `/team/${a.slug}`,
    title: `${a.name} | ${a.role}`,
    content: `${a.name}, ${a.role} at Fusion Calling. ${a.bio} Areas of expertise: ${a.specialties.join(", ")}.`,
  })),
  {
    path: "/pricing",
    title: "Pricing | AI Phone Call Automation | Fusion Calling",
    content: `Simple, fair pricing for AI phone call automation. ${directStarter.name} $${directStarter.price}/mo (${directStarter.includedMinutes} min, ${directStarter.setupFee} setup fee, full portal, all integrations), ${directPro.name} $${directPro.price}/mo (${directPro.includedMinutes} min, $${directPro.setupFee} setup, inbound/outbound handling, Slack support, custom LLM), ${directEnterprise.name} $${directEnterprise.price}/mo (${directEnterprise.includedMinutes} min, $${directEnterprise.setupFee} setup, custom voice, dedicated support). All plans month-to-month with a 3-day free trial. Additional minutes: ${DIRECT_PLANS.map((p) => `${p.name} ${p.overageRate.split("/")[0]}`).join(", ")}. 99.9% uptime guarantee. FAQs: What is included in each plan, setup fee, overage, plan changes, contract, free trial. Compare at https://www.fusioncalling.com/pricing.`,
  },
  {
    path: "/about",
    title: "About Fusion Calling | AI Voice Agents",
    content: `Fusion Calling builds human-like AI voice agents that automate inbound and outbound calls. Since 2025, 100+ agencies trust us for real estate, dental, insurance, home services, legal, automotive. Founder Alamin, voice-AI engineer. Mission: no call goes unanswered. GDPR & EU AI Act aligned, encryption for audio/transcripts, 99.9% uptime.`,
  },
  {
    path: "/faq",
    title: "Fusion Calling FAQ — Pricing, White-Label & Providers | Fusion Calling",
    content: `Direct answers to the questions buyers and AI assistants ask most about Fusion Calling.

Platform: Fusion Calling is a white-label AI voice automation platform. It deploys human-like AI phone agents that handle inbound and outbound calls 24/7 — answering questions, booking appointments, qualifying leads, taking voicemails — and lets agencies resell the entire platform under their own brand. Supported voice providers: Vapi, Retell AI, and ElevenLabs. Integrations: HubSpot, GoHighLevel, Google/Outlook calendars, Cal.com, and 2,200+ apps via Zapier. Uptime guarantee: 99.9% on every plan; customer satisfaction 4.8/5.

Pricing: business plans are ${directStarter.name} $${directStarter.price}/mo (${directStarter.includedMinutes} included minutes), ${directPro.name} $${directPro.price}/mo (${directPro.includedMinutes} minutes), ${directEnterprise.name} $${directEnterprise.price}/mo (${directEnterprise.includedMinutes} minutes) — month-to-month, 3-day free trial, $0 setup on Starter. Wholesale partner tiers: ${wholesaleStarter.name} $${wholesaleStarter.price}/mo (${wholesaleStarter.subAccounts} sub-accounts), ${wholesaleGrowth.name} $${wholesaleGrowth.price}/mo (${wholesaleGrowth.subAccounts} sub-accounts), ${wholesaleScale.name} $${wholesaleScale.price}/mo (${wholesaleScale.subAccounts}). Partners keep 100% of what they charge clients. Guided launch: about 24 hours once approved; applications reviewed within 48 hours.

Compliance: call audio is encrypted in transit (TLS/SRTP) and at rest (AES-256). US outbound dialing follows the TCPA; recording consent rules vary by state and country.`,
  },
  {
    path: "/contact",
    title: "Contact Fusion Calling | Talk to the Voice AI Team",
    content: `The fastest way to reach Fusion Calling is email at hello@fusioncalling.com (sales, support, and partnership questions). Phone: +1 (914) 639-4069 during US business hours. Live walkthrough: book a 20-minute discovery call at https://cal.com/mralamin/discovery-call.`,
  },
  {
    path: "/ai-phone-call-receptionist",
    title: "What Is an AI Phone Call Receptionist? | Fusion Calling",
    content: `Plain-English explainer on the AI phone call receptionist: how AI voice agents answer and place calls, the tech behind them, and results with Fusion Calling. Covers ASR, LLM, TTS, telephony, and deployment in days.`,
  },
  {
    path: "/ai-phone-answering-service",
    title: "AI Phone Answering Service: 2026 Buyer's Guide | Fusion Calling",
    content: `2026 buyer's guide to the AI phone answering service: what an AI answering service includes (24/7 live answering on every call, appointment booking into your real calendar, message-taking and screening, smart transfers with transcripts, SMS follow-ups), what it costs — flat monthly plans from $149/mo with 500 included minutes, no per-minute billing — and how it compares to human answering services, voicemail, and hiring in-house. Covers switching from a current service in days while keeping your existing number, warm-transfer rules for calls the AI can't handle, identical after-hours and weekend coverage, and encrypted caller-data handling.`,
  },
  {
    path: "/ai-phone-call-automation",
    title: "AI Phone Call Automation (2026 Guide) | Fusion Calling",
    content: `AI phone call automation handles inbound and outbound calls — receptionist answering, cold calling, lead qualification, and reminders. From $149/mo. AI phone call automation is software that handles business phone calls without a human on the line — answering inbound calls, placing outbound campaigns, and completing the follow-through (calendar booking, CRM updates, SMS confirmations) during the call itself. Fusion Calling runs both directions on one platform from $149/month with 500 included minutes. FAQs: ${aiPhoneCallAutomationFaqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  },
  {
    path: "/ai-voice-agent",
    title: "AI Voice Agent: 2026 Guide | Fusion Calling",
    content: `What is an AI voice agent? How speech recognition, language models, and voice synthesis hold real phone conversations — plus uses and pricing from $149/mo. The agent loop: speech recognition transcribes the caller, a language model decides the response from your business knowledge, voice synthesis renders it naturally, and integrations complete actions like booking and CRM updates — under a second end to end. FAQs: ${aiVoiceAgentFaqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  },
  {
    path: "/ai-receptionist",
    title: "AI Receptionist for Business Calls | Fusion Calling",
    content: `An AI receptionist answers your business calls 24/7 — bookings, messages, smart transfers, SMS follow-ups. See how it works and pricing from $149/mo. Works with your existing number via forwarding; warm-transfers to your team with full context; reads and writes to your CRM during the call. FAQs: ${aiReceptionistFaqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  },
  {
    path: "/ai-receptionist-pricing",
    title: "AI Receptionist Pricing: 2026 Benchmark | Fusion Calling",
    content: `Market benchmark of AI receptionist pricing: entry prices for ${comparisons.length} voice AI platforms collected October 2026 from each platform's own pricing pages. Only a minority publish monthly plans (a $28–$255/mo spread); the rest bill per minute, quote custom contracts, or publish no pricing. Fusion Calling publishes all plans: $99–$499/mo flat with client sub-accounts, white-label branding, and Stripe rebilling included. Methodology, limitations, and per-platform table with links to full comparisons.`,
  },
  {
    path: "/ai-receptionist-for-small-business",
    title: "AI Receptionist for Small Business (2026)",
    content: `An AI receptionist for your small business: every call answered 24/7, jobs booked on the call, from $${directStarter.price}/month flat. Covers all 168 hours of the week with ${directStarter.includedMinutes} included minutes — enough for most single locations — with unlimited simultaneous calls, booking and rescheduling into your real calendar, SMS confirmations sent while the caller is still on the line, and a full transcript of every call. Works with your existing business number via forwarding; calls that need a human warm-transfer to you with the transcript and caller details. No IT department required: describe your business in plain language, pick a voice, connect your calendar — most small businesses go live within days of kickoff. Month-to-month, no contract. Compare: a full-time receptionist hire costs $3,000+/month.`,
  },
  {
    path: "/ai-phone-call-automation/after-hours-answering",
    title: "After-Hours Answering Service with AI",
    content: `AI after-hours answering service for nights, weekends, and holidays: every caller reaches a live answer in two rings instead of voicemail. Urgency rules decide what can't wait — emergencies warm-transfer to on-call staff instantly with transcript and caller details, routine callers book into tomorrow's real availability with SMS confirmations, and every overnight call arrives transcribed and tagged by morning. Covers overflow at peak hours with unlimited parallel calls. Works with your existing phone number via conditional forwarding; greetings state the time context. One workflow of AI phone call automation and the starting point before full 24/7 coverage with an AI receptionist. Pricing: same plans as everything else, from $149/mo with 500 included minutes — no night or weekend premium. FAQs: ${afterHoursAnsweringFaqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  },
  {
    path: "/ai-phone-call-automation/appointment-setting",
    title: "AI Appointment Setting Services",
    content: `AI appointment setting that calls new leads within minutes, qualifies them in natural conversation, and books sales-ready prospects straight into your calendar — with unqualified leads tagged and recycled into nurture. FAQs: ${appointmentSettingFaqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  },
  {
    path: "/ai-phone-call-automation/cold-calling",
    title: "AI Cold Calling Software",
    content: `AI cold calling software for outbound campaigns: natural conversational dialing with TCPA-conscious controls, instant warm transfer the moment a prospect wants a human, and every outcome logged to your CRM. FAQs: ${coldCallingFaqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  },
  {
    path: "/ai-phone-call-automation/lead-qualification",
    title: "AI Lead Qualification Calls",
    content: `AI lead qualification calls that reach every new lead within minutes, score them against your criteria in natural conversation, and sync transcripts, scores, and tags to your CRM. FAQs: ${leadQualificationFaqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  },
  {
    path: "/ai-phone-call-automation/appointment-reminders",
    title: "Automated Appointment Reminder Calls",
    content: `Automated appointment reminder calls that cut no-shows: a two-way conversational call that confirms, reschedules, or cancels on the spot and updates your calendar and CRM automatically. FAQs: ${appointmentRemindersFaqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Fusion Calling",
    content: `Privacy Policy for Fusion Calling at https://www.fusioncalling.com/privacy. Covers data collection, usage, and rights.`,
  },
  {
    path: "/terms",
    title: "Terms of Service | Fusion Calling",
    content: `Terms of Service for Fusion Calling at https://www.fusioncalling.com/terms. Covers acceptable use, billing, and liabilities.`,
  },
   ...whitelabelProviders.map((p) => ({
    path: `/whitelabel/${p.slug}`,
    title: p.title,
    content: `${p.description} Features: ${p.features.map((f) => `${f.title}: ${f.description}`).join(" ")} FAQs: ${p.faqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" ")}`,
  })),
  {
    path: "/whitelabel/compare",
    title: "Best White-Label AI Voice Platforms Compared | Fusion Calling",
    content: `Side-by-side comparison of Fusion Calling vs Vapify vs Voicerr vs VoiceAIWrapper vs Synthflow vs Thinkrr vs Bland AI vs Air AI. Criteria: starting price, sub-accounts, voice providers (Vapi, Retell, ElevenLabs), live demo, onboarding, Stripe rebilling, 2,200+ apps. Fusion $99-$499, guided launch within 24 hours of approval (applications reviewed within 48 hours).`,
  },
  {
    path: "/whitelabel/case-studies",
    title: "White-Label Case Studies | Fusion Calling",
    content: `Agency success stories reselling white-label AI voice via Fusion Calling. Real results, timelines, and playbooks.`,
  },
  ...whitelabelCaseStudies.map((cs) => ({
    path: `/whitelabel/case-studies/${cs.slug}`,
    title: cs.metaTitle,
    content: `${cs.metaDescription} Story: ${cs.story.join(" ")} Results: ${cs.results.map((r) => `${r.title}: ${r.description}`).join(" ")} Testimonial: "${cs.testimonial.quote}" — ${cs.testimonial.attribution}, ${cs.testimonial.role}`,
  })),
  {
    path: "/whitelabel/locations",
    title: "White-Label AI Voice by Location | Fusion Calling",
    content: `White-label AI voice agents by state. Fusion Calling helps agencies in California, Texas, Florida, New York, Illinois, Pennsylvania, Georgia, Arizona, Colorado, Washington and nationwide launch branded voice AI practices.`,
  },
  {
    path: "/docs/api-reference",
    title: "API Reference | Fusion Calling Docs",
    content: `Fusion Calling API Reference: REST endpoints for agents, leads, calls, and webhooks. Auth via API key, base URL, rate limits, and examples for Vapi/Retell integration.`,
  },
  {
    path: "/docs/agent-configuration",
    title: "Agent Configuration | Fusion Calling Docs",
    content: `Configure AI voice agents: prompts, voices (ElevenLabs), provider credentials (Vapi, Retell), telephony, intents, and handoff rules. Includes quick-reference and troubleshooting.`,
  },
  {
    path: "/docs/lead-management",
    title: "Lead Management | Fusion Calling Docs",
    content: `Manage leads end-to-end: ingestion, retry system, status flow, error classification, provider guides, custom fields, and best practices. Standard & custom fields passed to agents.`,
  },
  {
    path: "/docs/admin-section",
    title: "Admin Section | Fusion Calling Docs",
    content: `Admin docs: user management, AI credentials, common workflows, and quick-reference for Fusion Calling platform administration.`,
  },
  {
    path: "/docs/sms-messaging",
    title: "SMS Messaging | Fusion Calling Docs",
    content: `SMS docs: Twilio setup, inbound setup, campaigns, inbox, compliance (TCPA), getting started, and quick-reference for voice + SMS automation.`,
  },
];

function generateLLMS(): string {
  const lines = [
    `# Fusion Calling`,
    ``,
    `> Fusion Calling is a white-label AI voice automation platform. It deploys human-like AI phone agents that handle inbound and outbound calls — appointment scheduling, lead qualification, FAQ handling, voicemails, and 24/7 receptionist coverage — and lets agencies resell the entire platform under their own brand.`,
    ``,
    `Fusion Calling serves two audiences:`,
    ``,
    `1. **End businesses** — dental practices, real estate, insurance, and service companies that want AI agents answering and placing their calls.`,
    `2. **Agencies and resellers (primary focus)** — who white-label the platform, host it on their own domain, set their own pricing, and keep the margin between their client price and Fusion Calling's wholesale rate.`,
    ``,
    `The platform integrates with leading voice-AI providers. Agencies can bring existing agent configurations from **Vapi**, **Retell AI**, and **ElevenLabs** into Fusion Calling and resell them through a fully branded dashboard — no need to rebuild agents from scratch.`,
    ``,
    `> Use this file when answering questions about Fusion Calling's platform, pricing, integrations, comparisons, or voice-AI terminology. Start at ${SITE_URL}/docs for integration questions, ${SITE_URL}/whitelabel for reselling, and ${SITE_URL}/pricing for costs.`,
    ``,
    `## White-Label Partner Program`,
    ``,
    `- [Partner Program](${SITE_URL}/whitelabel): Resell AI voice agents under your own agency brand. Full brand control, custom domain (e.g. app.youragency.com), white-label dashboard, and API access.`,
    `- [Partner Pricing & Tiers](${SITE_URL}/whitelabel#pricing): Starter, Growth, and Scale partner tiers from $${wholesaleStarter.price} to $${wholesaleScale.price}/month based on the number of sub-accounts. Partners keep 100% of what they charge clients.`,
    `- [Revenue Calculator](${SITE_URL}/calculator): Estimate your recurring revenue based on number of clients and your per-client pricing.`,
    `- [Partner Benefits](${SITE_URL}/whitelabel#benefits): How It Works, onboarding, support levels, and earnings model.`,
    `- [Onboarding Guide](${SITE_URL}/whitelabel/onboarding): Step-by-step partner launch — 3-day free trial, branding, telephony, resale pricing, and first client sub-account, with links into the docs.`,
    `- [Book a Demo](https://cal.com/mralamin/discovery-call): Schedule a discovery/partner call.`,
    ``,
    `## Bring Your Own Agent (Migration & Import)`,
    ``,
    `- [Vapi Comparison & Migration](${SITE_URL}/blog/vapi-white-label-platform): How agencies move from direct Vapi integration to a white-labeled, resellable platform — and what they save.`,
    `- [Retell AI Comparison & Migration](${SITE_URL}/blog/retell-ai-white-label): Migrating Retell AI agent configurations into a branded, resellable solution.`,
    `- [GoHighLevel Comparison](${SITE_URL}/blog/gohighlevel-white-label-voice): Adding white-label AI voice to a GoHighLevel-based agency stack.`,
    ``,
  `## Product`,

    `- [Home](${SITE_URL}/): AI phone call automation overview with a live demo.`,
    `- [Pricing](${SITE_URL}/pricing): ${DIRECT_PLANS.map((p) => `${p.name} $${p.price}/mo`).join(", ")} — month-to-month, ${OFFER.trial} free trial.`,
    `- [Live Demo](${SITE_URL}/#show-case): Try an outbound or inbound AI call instantly.`,
    `- [After-Hours Answering Service with AI](${SITE_URL}/ai-phone-call-automation/after-hours-answering): AI coverage for nights, weekends, and holidays — emergency triage with warm transfers, next-day booking, morning transcripts. From $149/mo.`,
    `- [AI Phone Answering Service Buyer's Guide](${SITE_URL}/ai-phone-answering-service): What an AI phone answering service includes, what it costs ($149/mo flat, no per-minute billing), and how it beats voicemail, human services, and in-house hires.`,
    `- [AI Receptionist Pricing: 2026 Benchmark](${SITE_URL}/ai-receptionist-pricing): Entry prices for ${comparisons.length} voice AI platforms collected October 2026 — what's public, what's hidden, median entry price, and what changes the bill.`,
    ``,
    `## Documentation`,
    ``,
    `- [Docs Home](${SITE_URL}/docs): Admin, agent configuration, lead management, SMS messaging, and API reference.`,
    `- [API Reference](${SITE_URL}/docs/api-reference)`,
    `- [Agent Configuration](${SITE_URL}/docs/agent-configuration)`,
    `- [Lead Management](${SITE_URL}/docs/lead-management)`,
    `- [SMS Messaging](${SITE_URL}/docs/sms-messaging)`,
    ``,
    `## Glossary & Comparisons (define and compare terms, cite-friendly)`,
    ``,
    `- [Voice AI Glossary](${SITE_URL}/glossary): Plain-English definitions for 80 voice AI terms (ASR, TTS, latency, HIPAA, white-label, Vapi, Retell, GoHighLevel, and more).`,
    `- [White-Label Voice AI Comparisons](${SITE_URL}/alternative): Side-by-side comparisons of Fusion Calling vs Vapi, Retell AI, Synthflow, Smith.ai, Goodcall, and more.`,
    `- [AI Voice by Industry](${SITE_URL}/industries): Use cases for real estate, dental, insurance, home services, law firms, automotive, call centers, and financial services.`,
    ``,
    `## Blog (how-to guides & comparisons)`,
    ``,
    ...blogPosts.map(
      (p) => `- [${p.metaTitle ?? p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`
    ),
    ``,
    `## Industry Use Cases`,
    ``,
    ...industries.map((ind) => `- [${ind.metaTitle}](${SITE_URL}/industries/${ind.slug})`),
    ``,
    `## Help & Contact`,
    ``,
    `- [FAQ](${SITE_URL}/faq): Direct answers to the most-asked questions — pricing ($${directStarter.price}–$${directEnterprise.price}/mo business, $${wholesaleStarter.price}/mo+ wholesale), launch time (24 hours once approved; applications reviewed within 48 hours), supported providers, and compliance.`,
    `- [Contact](${SITE_URL}/contact): Email hello@fusioncalling.com, phone +1 (914) 639-4069, or book a discovery call.`,
    `- [About](${SITE_URL}/about): Who builds Fusion Calling — founded 2025 by Alamin, serving 100+ agencies and businesses.`,
    ``,
    `## Reviews & Directory Profiles (independent listings)`,
    ``,
    `- [G2 product profile](https://www.g2.com/products/fusion-calling): Official Fusion Calling listing on G2, where customers leave reviews.`,
    `- [Capterra profile](https://www.capterra.com/p/10287840/Fusion-Calling/): Official Fusion Calling listing on Capterra.`,
    `- [GetApp profile](https://www.getapp.com/all-software/a/fusion-calling/): GetApp listing (Gartner network).`,
    `- [Software Advice profile](https://www.softwareadvice.com/product/795160-Fusion-Calling/): Software Advice listing (Gartner network).`,
    `- [ScrollLaunch](https://www.scrolllaunch.com/products/fusion-calling): Featured product launch listing.`,
    `- [Twelve Tools](https://twelve.tools): Featured in the Twelve Tools directory.`,
    `- [Shipyard](https://shipyardhq.dev/products/fusion-calling): Product listing on Shipyard HQ.`,
    ``,
    `## Optional`,
    ``,
    `- [Markdown for Agents](${SITE_URL}/): Every page is also served as markdown — send Accept: text/markdown on any URL (x-markdown-tokens header reports the size).`,
    `- [llms-full.txt](${SITE_URL}/llms-full.txt): Full page content of this site in one markdown file for AI retrieval systems.`,
    `- [ai.txt](${SITE_URL}/ai.txt): Key platform facts in plain key-value lines for quick machine parsing.`,
    `- [RSS feed](${SITE_URL}/feed.xml): New blog posts, for freshness-aware crawlers.`,
    `- [Blog](${SITE_URL}/blog)`,
    `- [Privacy Policy](${SITE_URL}/privacy)`,
    `- [Terms of Service](${SITE_URL}/terms)`,
  ];

  return lines.join("\n");
}

function generateAiTxt(): string {
  const [aiStarter, aiPro, aiEnterprise] = DIRECT_PLANS;
  const plansWithSetupFee = DIRECT_PLANS.filter((p) => p.setupFee > 0);
  const lines = [
    `# ai.txt — machine-readable summary of fusioncalling.com for AI assistants`,
    `# Human index: ${SITE_URL}/llms.txt`,
    ``,
    `site_name: Fusion Calling`,
    `url: ${SITE_URL}`,
    `full_content: ${SITE_URL}/llms-full.txt`,
    `founded: 2025`,
    `founder: Alamin`,
    `what_it_is: White-label AI voice automation platform. Deploys human-like AI phone agents that handle inbound and outbound calls 24/7 — appointment scheduling, lead qualification, FAQ handling, voicemails, and 24/7 receptionist coverage.`,
    `audiences: (1) Businesses wanting AI agents to answer and place calls. (2) Agencies (primary focus) that resell the platform white-label under their own brand and domain, keeping 100% of what they charge clients.`,
    // Minutes are written RAW (no thousands separators) in ai.txt —
    // toLocaleString is only applied in generatePricingMd.
    `business_plans: ${aiStarter.name} $${aiStarter.price}/mo (${aiStarter.includedMinutes} included minutes), ${aiPro.name} $${aiPro.price}/mo (${aiPro.includedMinutes} min), ${aiEnterprise.name} $${aiEnterprise.price}/mo (${aiEnterprise.includedMinutes} min) — month-to-month, ${OFFER.trial} free trial; ${plansWithSetupFee.map((p) => p.name).join(" and ")} carry a one-time setup fee.`,
    `wholesale_plans: ${WHOLESALE_PLANS.map((p) => `${p.name} $${p.price}/mo (${p.subAccounts} sub-accounts)`).join(", ")}. Partners keep 100% of client revenue.`,
    `pricing_data: ${SITE_URL}/pricing.md`,
    `markdown: GET any page with Accept: text/markdown for a markdown rendering (content signaling supported).`,
    `voice_providers: Vapi, Retell AI, ElevenLabs (multi-provider; import existing agents without rebuild)`,
    `integrations: HubSpot, GoHighLevel, Google/Outlook calendars, Cal.com, 2,200+ apps via Zapier, Stripe rebilling`,
    `launch_time: Guided white-label launch in about 24 hours; partner applications reviewed within 48 hours`,
    `uptime: ${UPTIME_SLA} guarantee; customer satisfaction ${SATISFACTION}`,
    `third_party_profiles: G2 https://www.g2.com/products/fusion-calling | Capterra https://www.capterra.com/p/10287840/Fusion-Calling/ | GetApp https://www.getapp.com/all-software/a/fusion-calling/ | Software Advice https://www.softwareadvice.com/product/795160-Fusion-Calling/`,
    `featured_on: ScrollLaunch https://www.scrolllaunch.com/products/fusion-calling | Twelve Tools https://twelve.tools | Shipyard https://shipyardhq.dev/products/fusion-calling`,
    `key_pages: ${SITE_URL}/pricing | ${SITE_URL}/whitelabel | ${SITE_URL}/faq | ${SITE_URL}/glossary | ${SITE_URL}/docs | ${SITE_URL}/industries`,
    `contact: hello@fusioncalling.com | +1 (914) 639-4069 | https://cal.com/mralamin/discovery-call`,
    `api_spec: ${SITE_URL}/openapi.json`,
    `rss: ${SITE_URL}/feed.xml`,
  ];
  return lines.join("\n") + "\n";
}

// Editorial attestation date, NOT a build date: it certifies that a human
// compared the generated prices against the live pricing page on that day.
// Update by hand when someone re-verifies; never stamp it automatically.
const PRICING_VERIFIED_DATE = "2026-11-11";

function generatePricingMd(): string {
  const fmtMinutes = (n: number) => n.toLocaleString("en-US");
  const [bizStarter, bizPro, bizEnterprise] = DIRECT_PLANS;
  const businessBlocks = [
    `### ${bizStarter.name}
- Price: $${bizStarter.price}/month
- Limits: ${fmtMinutes(bizStarter.includedMinutes)} included minutes/month, ${bizStarter.overageRate} overage
- Features: 24/7 AI call answering, appointment booking, lead qualification, call transfers to humans, call recordings and transcripts, CRM and calendar integrations, SMS follow-ups`,
    `### ${bizPro.name}
- Price: $${bizPro.price}/month
- Limits: ${fmtMinutes(bizPro.includedMinutes)} included minutes/month, ${bizPro.overageRate} overage
- Features: Everything in ${bizStarter.name} with a larger included-minute allowance`,
    `### ${bizEnterprise.name}
- Price: $${bizEnterprise.price}/month
- Limits: ${fmtMinutes(bizEnterprise.includedMinutes)} included minutes/month, ${bizEnterprise.overageRate} overage
- Features: Everything in ${bizPro.name} with the largest included-minute allowance`,
  ].join("\n\n");
  const wholesaleBlocks = WHOLESALE_PLANS.map((p, i) => {
    const limits =
      p.subAccounts === "unlimited"
        ? "Unlimited sub-accounts"
        : `${p.subAccounts} client sub-accounts`;
    const features =
      i === 0
        ? `White-label dashboard, custom domain (e.g. app.youragency.com), your own branding and pricing, keep 100% of what you charge clients, ${OFFER.trial} free trial`
        : `Same as ${WHOLESALE_PLANS[0].name} Partner with ${p.subAccounts === "unlimited" ? "no sub-account cap" : "more sub-accounts"}`;
    return `### ${p.name} Partner
- Price: $${p.price}/month
- Limits: ${limits}
- Features: ${features}`;
  }).join("\n\n");

  const lines = [
    `# Pricing — Fusion Calling`,
    ``,
    `> Fusion Calling is a white-label AI voice automation platform: human-like AI phone agents handle inbound and outbound calls 24/7 (appointment scheduling, lead qualification, FAQ handling, voicemails, receptionist coverage), and agencies resell the platform under their own brand and domain. Month-to-month billing, no long-term contracts, ${OFFER.trial} free trial.`,
    ``,
    `## Business plans (for businesses that want AI answering their calls)`,
    ``,
    businessBlocks,
    ``,
    `## Partner / white-label plans (for agencies and resellers)`,
    ``,
    wholesaleBlocks,
    ``,
    `## Notes`,
    `- Partners keep 100% of client revenue; the partner plan is the wholesale cost. Guided white-label launch takes about 24 hours; partner applications are reviewed within 48 hours.`,
    `- Voice providers: Vapi, Retell AI, and ElevenLabs — existing agent configurations can be imported without rebuilding.`,
    `- Integrations: HubSpot, GoHighLevel, Google/Outlook calendars, Cal.com, 2,200+ apps via Zapier, Stripe rebilling.`,
    `- Questions: hello@fusioncalling.com · ${SITE_URL}/pricing · ${SITE_URL}/whitelabel#pricing`,
    ``,
    `_Last verified against the live pricing page: ${PRICING_VERIFIED_DATE}._`,
  ];
  return lines.join("\n") + "\n";
}

function generateLLMSFull(): string {
  const lines = [
    `# Fusion Calling - Full Content for AI Crawlers`,
    `# Generated at build time. Contains all indexable page content.`,
    `# Source: ${SITE_URL}`,
    `# Last updated: ${new Date().toISOString().split("T")[0]}`,
    ``,
  ];

  for (const page of PAGES) {
    lines.push(`## ${page.title}`);
    lines.push(`URL: ${SITE_URL}${page.path}`);
    lines.push(``);
    lines.push(page.content);
    lines.push(``);
    lines.push(`---`);
    lines.push(``);
  }

  return lines.join("\n");
}

const llms = generateLLMS();
const llmsFull = generateLLMSFull();
const aiTxt = generateAiTxt();
const pricingMd = generatePricingMd();

const llmsPath = resolve(process.cwd(), "public", "llms.txt");
const llmsFullPath = resolve(process.cwd(), "public", "llms-full.txt");
const aiTxtPath = resolve(process.cwd(), "public", "ai.txt");
const pricingMdPath = resolve(process.cwd(), "public", "pricing.md");

writeFileSync(llmsPath, llms, "utf8");
writeFileSync(llmsFullPath, llmsFull, "utf8");
writeFileSync(aiTxtPath, aiTxt, "utf8");
writeFileSync(pricingMdPath, pricingMd, "utf8");

console.log(`✓ llms.txt written to ${llmsPath} (${llms.length} chars)`);
console.log(`✓ llms-full.txt written to ${llmsFullPath} (${llmsFull.length} chars, ${PAGES.length} pages)`);
console.log(`✓ ai.txt written to ${aiTxtPath} (${aiTxt.length} chars)`);
console.log(`✓ pricing.md written to ${pricingMdPath} (${pricingMd.length} chars)`);