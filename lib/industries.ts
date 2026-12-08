import type { Faq } from "./comparisons";

export type IndustryUseCase = {
  emoji: string;
  title: string;
  description: string;
};

export type IndustryStat = {
  value: string;
  label: string;
};

export type IndustryAdvantage = {
  emoji: string;
  title: string;
  description: string;
};

/** Illustrative missed-call math for one vertical. The checker
 * (scripts/check-data.ts) asserts result === product of the line values. */
export type IndustryPricingMath = {
  intro: string;
  lines: { label: string; value: string }[];
  result: string;
  footnote: string;
};

export type Industry = {
  slug: string;
  name: string;
  emoji: string;
  category: "Industry Use Case";
  readTime: string;
  datePublished: string;
  productSupported: boolean;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  h1Highlight: string;
  subtitle: string;
  intro: string[];
  receptionistSection?: { heading: string; body: string; bullets: string[] };
  useCases: IndustryUseCase[];
  stats: IndustryStat[];
  pricingMath?: IndustryPricingMath;
  agencyAngle: string;
  agencyPoints: string[];
  whyFusion: IndustryAdvantage[];
  faqs: Faq[];
};

const sharedWhyFusion: IndustryAdvantage[] = [
  {
    emoji: "⚡",
    title: "Launch in Hours, Not Months",
    description:
      "Pre-built agent templates and a guided setup get your first client live in 24 hours with a fully branded portal.",
  },
  {
    emoji: "🎚️",
    title: "Multi-Provider by Default",
    description:
      "Vapi, Retell, and ElevenLabs are supported out of the box, so you pick the best engine for each client's needs.",
  },
  {
    emoji: "💎",
    title: "Full Brand Ownership",
    description:
      "White-label everything under your own domain, logo, and pricing. Your clients only ever see your brand, and you keep 100% of what you charge.",
  },
  {
    emoji: "🤝",
    title: "Done-With-You Support",
    description:
      "Our team helps configure flows, integrations, and client onboarding so you can focus on selling, not engineering.",
  },
];

export const industries: Industry[] = [
  {
    slug: "ai-voice-for-real-estate",
    name: "Real Estate",
    emoji: "🏠",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-01T00:00:00Z",
    productSupported: true,
    metaTitle: "Real Estate AI Receptionist: 24/7 Leads",
    metaDescription:
      "AI voice agents help real estate teams capture leads, book showings, and follow up 24/7. Launch a white-label AI calling agent for your agency.",
    keywords: [
      "ai voice real estate",
      "ai calling agent real estate",
      "real estate lead qualification",
      "ai receptionist real estate",
      "voice ai for realtors",
      "white label voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Real Estate",
    subtitle:
      "Never miss a buyer or seller lead again. AI voice agents answer instantly, qualify prospects, and book showings around the clock.",
    intro: [
      "Real estate is a speed business. The agent who responds first usually wins the listing or the buyer, yet most inquiries arrive outside business hours when teams are showing homes or asleep. AI voice agents close that gap by answering every call instantly, qualifying the lead, and booking a showing directly into the calendar.",
      "With Fusion Calling, brokerages and the agencies that serve them can deploy a branded AI voice agent in 24 hours, one that handles inbound inquiries, outbound follow-up, and after-hours coverage without adding headcount.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for real estate",
      body:
        "Buyers call the number on the sign at all hours. An AI receptionist answers every inquiry, qualifies the caller, books showings into your calendar, and follows up on sign-call leads before they cool — so no opportunity dies in voicemail.",
      bullets: [
        "Answers sign calls and listing inquiries instantly",
        "Qualifies buyer vs seller vs renter on the call",
        "Books showings and agent callbacks directly",
        "Follows up on stale leads automatically",
      ],
    },
    useCases: [
      {
        emoji: "📞",
        title: "Instant Lead Capture",
        description:
          "Answer every buyer and seller inquiry in two rings, 24/7, and capture name, budget, timeline, and property interest.",
      },
      {
        emoji: "🗓️",
        title: "Automated Showing Scheduling",
        description:
          "Book property showings straight into the agent's calendar with real-time availability, no back-and-forth.",
      },
      {
        emoji: "🔄",
        title: "Lead Nurture & Follow-Up",
        description:
          "Automatically re-engage cold, expired, and past-client leads with outbound calls to revive pipeline.",
      },
      {
        emoji: "🏷️",
        title: "Listing Inquiries",
        description:
          "Answer questions about active listings, open houses, and pricing, then route warm leads to the right agent.",
      },
    ],
    stats: [
      { value: "Speed wins", label: "leads contacted first typically win the conversation" },
      { value: "24/7", label: "after-hours coverage without extra staff" },
      { value: "<5s", label: "average time to first response" },
    ],
    pricingMath: {
      intro:
        "Agents can usually name the deal that slipped away because nobody picked up. Here is what one month of missed sign calls costs a small team.",
      lines: [
        { label: "Missed calls per month", value: "40" },
        { label: "Callers ready to buy or sell now", value: "50%" },
        { label: "Close when the first response is fast", value: "15%" },
        { label: "Average commission per side", value: "$8,000" },
      ],
      result: "$24,000/month in lost commissions",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and close rates to size it for your business.",
    },
    agencyAngle:
      "Real estate is one of the most receptive markets for white-label voice AI, and one of the most profitable for agencies to serve.",
    agencyPoints: [
      "Brokerages and solo agents feel the pain of missed calls daily",
      "Monthly retainer pricing fits naturally alongside marketing services",
      "Each listing or buyer represents high lifetime value, so ROI is easy to prove",
      "Pre-built real estate agent templates let you launch a client in 24 hours",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "Can an AI voice agent really handle real estate leads?",
        answer:
          "Yes. A Fusion Calling AI agent answers instantly, asks the right qualifying questions (budget, timeline, property interest), and books a showing directly into a connected calendar. Warm or complex calls can be transferred live to a human agent.",
      },
      {
        question: "Does Fusion Calling integrate with real estate calendars and CRMs?",
        answer:
          "Fusion Calling supports calendar booking and integrates with 2,200+ apps including Google Calendar, HubSpot, and GoHighLevel, so showings and leads flow into the tools your client already uses.",
      },
      {
        question: "Can my agency white-label this for real estate clients?",
        answer:
          "Yes. With a Fusion Calling white-label plan you deploy the AI agent under your own brand and domain, bill clients your own pricing, and keep 100% of the revenue.",
      },
    ],
  },
  {
    slug: "ai-voice-for-dental",
    name: "Dental & Healthcare",
    emoji: "🦷",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-02T00:00:00Z",
    productSupported: true,
    metaTitle: "Dental AI Receptionist: Booking & Recall",
    metaDescription:
      "AI voice agents for dental & healthcare book appointments, run recalls, and cut no-shows 24/7. White-label the AI receptionist for your agency.",
    keywords: [
      "ai voice dental",
      "ai receptionist dental office",
      "dental appointment reminder ai",
      "ai voice healthcare",
      "patient recall ai",
      "hipaa voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Dental & Healthcare",
    subtitle:
      "Fill cancellations, cut no-shows, and book new patients around the clock with an AI receptionist that never takes a break.",
    intro: [
      "Dental and healthcare practices lose revenue every time a call goes to voicemail during treatment, and every time a patient no-shows. An AI voice agent answers every call instantly, books appointments into the practice management system, and runs automated recall and reminder campaigns to keep the schedule full.",
      "Fusion Calling lets practices, and the agencies serving them, deploy a branded AI receptionist in 24 hours that handles scheduling, recalls, and patient questions while keeping conversations professional and compliant.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for dental offices",
      body:
        "An AI receptionist answers every patient call in two rings, books and reschedules in your practice management calendar, runs recall and reminder calls, and passes clinical questions to your team. Front-desk staff stop drowning in the phone and patients get an instant, polite answer at 8am or 11pm.",
      bullets: [
        "Books, reschedules, and confirms appointments on the call",
        "Recall and reminder calls that cut no-shows",
        "Handles hours, directions, insurance questions, and new-patient intake",
        "Warm-transfers emergencies to your on-call team with context",
      ],
    },
    useCases: [
      {
        emoji: "🗓️",
        title: "24/7 Appointment Booking",
        description:
          "Schedule, reschedule, and cancel appointments directly into the practice calendar, even after hours.",
      },
      {
        emoji: "🔔",
        title: "Reminders & Recall",
        description:
          "Automated outbound calls reduce no-shows and reactivate overdue patients for cleanings and follow-ups.",
      },
      {
        emoji: "🆕",
        title: "New Patient Intake",
        description:
          "Collect new patient details, insurance information, and reason for visit before they arrive.",
      },
      {
        emoji: "❓",
        title: "Common Questions",
        description:
          "Answer hours, location, services, and pricing questions instantly, freeing up front-desk staff.",
      },
    ],
    stats: [
      { value: "Fewer", label: "no-shows commonly reported with automated reminder calls" },
      { value: "100%", label: "of after-hours calls answered" },
      { value: "0", label: "additional front-desk headcount required" },
    ],
    pricingMath: {
      intro:
        "Voicemail during treatment is unfilled chair time. Here is the month a small practice loses to missed calls alone.",
      lines: [
        { label: "Missed calls per month", value: "80" },
        { label: "Callers requesting an appointment", value: "60%" },
        { label: "Would book when answered instantly", value: "70%" },
        { label: "Average treatment value per visit", value: "$350" },
      ],
      result: "$11,760/month in unfilled appointments",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and close rates to size it for your business.",
    },
    agencyAngle:
      "Healthcare and dental practices are ideal clients: predictable pain, clear ROI, and recurring needs that justify a monthly retainer.",
    agencyPoints: [
      "Front desks are overwhelmed and miss calls during treatment",
      "No-shows and unfilled cancellations are measurable, dollarized pain",
      "Recall campaigns deliver instant, visible schedule improvements",
      "Compliance-aware deployments fit HIPAA-conscious buyers",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "Is AI voice suitable for dental and healthcare practices?",
        answer:
          "Yes. Practices use Fusion Calling to answer calls, book and confirm appointments, run patient recall, and handle routine questions, freeing front-desk staff for in-person patients. Sensitive data handling should follow your practice's compliance requirements.",
      },
      {
        question: "How does the AI book appointments?",
        answer:
          "The agent checks real-time calendar availability and books, reschedules, or cancels appointments directly, then confirms details with the patient. It can also transfer complex or urgent calls to a human.",
      },
      {
        question: "Can I sell this to dental and medical clients under my brand?",
        answer:
          "Yes. White-label partners deploy a fully branded AI receptionist for each practice, set their own pricing, and keep 100% of client revenue.",
      },
    ],
  },
  {
    slug: "ai-voice-for-insurance",
    name: "Insurance",
    emoji: "🛡️",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-03T00:00:00Z",
    productSupported: true,
    metaTitle: "Insurance AI Receptionist: Quote Intake",
    metaDescription:
      "AI voice agents for insurance agencies capture quotes, retain renewals, and qualify leads 24/7. White-label voice AI for your agency clients.",
    keywords: [
      "ai voice insurance",
      "ai calling agent insurance",
      "insurance lead qualification",
      "insurance renewal retention",
      "ai insurance receptionist",
      "white label voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Insurance",
    subtitle:
      "Respond to quote requests in seconds, follow up on claims, and retain renewals with an AI agent that works every lead.",
    intro: [
      "Insurance is competitive and speed-sensitive. Shoppers requesting a quote usually contact several agencies, and the fastest response wins the policy. An AI voice agent answers instantly, captures the details needed for a quote, and keeps renewals from slipping to a competitor.",
      "Fusion Calling helps agencies and the partners serving them deploy a branded AI agent that handles inbound quote intake, outbound renewal reminders, and claims follow-up without expanding the call center.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for insurance agencies",
      body:
        "Quote shoppers call several agencies and buy from whoever answers first. An AI receptionist answers every inquiry in seconds, captures the details a quote needs, reminds clients ahead of renewals, and hands licensed conversations to your producers with the transcript attached.",
      bullets: [
        "Captures quote requests instantly, after hours included",
        "Renewal reminder calls that keep policies from lapsing",
        "Pre-qualifies leads on coverage needs and budget",
        "Warm-transfers policy questions to a licensed agent",
      ],
    },
    useCases: [
      {
        emoji: "💰",
        title: "Instant Quote Intake",
        description:
          "Capture caller details for auto, home, and life quotes instantly, then route warm leads to a licensed agent.",
      },
      {
        emoji: "🔁",
        title: "Renewal Retention",
        description:
          "Automated outbound calls remind clients of upcoming renewals and reduce policy churn to competitors.",
      },
      {
        emoji: "📋",
        title: "Claims Follow-Up",
        description:
          "Proactively update claimants on status and collect missing information to keep claims moving.",
      },
      {
        emoji: "🎯",
        title: "Lead Qualification",
        description:
          "Pre-qualify prospects on coverage needs and budget before an agent spends time on the file.",
      },
    ],
    stats: [
      { value: "Faster", label: "outreach is strongly associated with higher contact rates" },
      { value: "24/7", label: "quote capture, even after hours" },
      { value: "100%", label: "of renewals proactively touched" },
    ],
    pricingMath: {
      intro:
        "Quote shoppers contact several agencies and buy from whoever answers first. Here is what a quiet phone line costs an independent agency.",
      lines: [
        { label: "Missed calls per month", value: "50" },
        { label: "Callers requesting a quote", value: "40%" },
        { label: "Bind rate with a fast response", value: "15%" },
        { label: "Average annual premium written", value: "$1,800" },
      ],
      result: "$5,400/month in premium that goes to a competitor",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and close rates to size it for your business.",
    },
    agencyAngle:
      "Insurance agencies value retention and lead speed, both of which an AI voice agent improves measurably, making it an easy sell and a sticky retainer.",
    agencyPoints: [
      "Quote speed directly drives policy wins",
      "Renewal retention is a clear, dollarized metric",
      "Agencies are accustomed to monthly software and service fees",
      "Inbound and outbound use cases justify a broader engagement",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "How does an AI voice agent help an insurance agency?",
        answer:
          "It answers every call instantly to capture quote details, follows up on claims and renewals automatically, and pre-qualifies leads so agents spend time only on ready-to-buy prospects. Complex or licensed conversations can be transferred to a human.",
      },
      {
        question: "Can the AI transfer calls to a licensed agent?",
        answer:
          "Yes. The agent gathers information and can transfer warm or compliant-sensitive calls live to the right team member, with context carried over.",
      },
      {
        question: "Can my agency offer this to insurance clients?",
        answer:
          "Yes. White-label partners deploy a branded AI agent for each insurance client, control pricing, keep 100% of revenue.",
      },
    ],
  },
  {
    slug: "ai-voice-for-home-services",
    name: "Home Services",
    emoji: "🔧",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-04T00:00:00Z",
    productSupported: false,
    metaTitle: "Home Services AI Receptionist: HVAC",
    metaDescription:
      "AI voice agents for home services answer every call 24/7 — dispatch, book HVAC/plumbing/roofing jobs, and follow up. White-label for contractors.",
    keywords: [
      "ai voice home services",
      "ai receptionist hvac",
      "plumbing ai answering service",
      "home services dispatch ai",
      "contractor ai voice agent",
      "ai voice agent for home services",
      "white label voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Home Services",
    subtitle:
      "For HVAC, plumbing, roofing, and electrical teams, a missed call is a lost job. An AI agent answers every one, even at 2 a.m.",
    intro: [
      "Home services businesses live and die by the phone. A burst pipe or dead furnace is an emergency, and the contractor who answers first gets the job. But owners and technicians can't always pick up while on a roof or under a sink, and after-hours calls go to voicemail, then to a competitor.",
      "Fusion Calling gives home services companies, and the agencies that serve them, a branded AI agent that answers instantly, triages emergencies, books service appointments, and schedules estimates without adding staff.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for home services",
      body:
        "A homeowner with a burst pipe calls whoever picks up first. An AI receptionist answers every call at 2 p.m. or 2 a.m., separates true emergencies from routine requests, books service and estimate appointments into the dispatch calendar, and alerts the on-call tech when it matters.",
      bullets: [
        "Answers emergency and routine calls instantly, 24/7",
        "Triages urgent calls to the on-call technician with context",
        "Books service appointments and estimates into the calendar",
        "Captures address, issue, and contact details on every call",
      ],
    },
    useCases: [
      {
        emoji: "🚨",
        title: "Emergency Call Triage",
        description:
          "Answer emergency calls instantly, assess urgency, and route true emergencies to on-call technicians.",
      },
      {
        emoji: "📅",
        title: "Service Scheduling",
        description:
          "Book routine service and maintenance appointments directly into the dispatch calendar.",
      },
      {
        emoji: "📐",
        title: "Estimate Scheduling",
        description:
          "Qualify project leads and schedule on-site estimates for roofing, remodels, and installations.",
      },
      {
        emoji: "⭐",
        title: "Review & Follow-Up",
        description:
          "Automatically follow up after jobs to request reviews and book recurring maintenance.",
      },
      {
        emoji: "🌙",
        title: "After-Hours Emergency Answering",
        description:
          "Pick up every late-night and weekend call. Capture the address and issue, then alert the on-call tech for real emergencies.",
      },
      {
        emoji: "🚚",
        title: "Estimate Dispatch and Job Updates",
        description:
          "Send new estimate requests to the right tech calendar. Call customers with arrival windows and completion follow-up.",
      },
    ],
    stats: [
      { value: "1st", label: "contractor to answer wins most jobs" },
      { value: "24/7", label: "emergency coverage, no overtime pay" },
      { value: "100%", label: "of inbound calls captured" },
    ],
    pricingMath: {
      intro:
        "The first contractor to answer wins the job. Here is the revenue a single-truck operation loses to missed calls in a month.",
      lines: [
        { label: "Missed calls per month", value: "70" },
        { label: "Genuine job requests", value: "45%" },
        { label: "Book when a competitor is slow to answer", value: "50%" },
        { label: "Average job value", value: "$400" },
      ],
      result: "$6,300/month in jobs lost to faster competitors",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and close rates to size it for your business.",
    },
    agencyAngle:
      "Home services is one of the easiest markets to sell voice AI into, because missed-call pain is felt every single day.",
    agencyPoints: [
      "Owners personally feel every missed job",
      "Emergency routing delivers immediate, tangible value",
      "These businesses already pay for answering services and CRMs",
      "High average job value makes the ROI obvious",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "Can the AI handle emergency vs. routine calls differently?",
        answer:
          "Yes. The agent triages each call, escalates genuine emergencies to on-call technicians, and books routine service and estimates into the calendar. This keeps true emergencies from getting lost in voicemail.",
      },
      {
        question: "Does it work for HVAC, plumbing, roofing, and electrical?",
        answer:
          "Yes. Fusion Calling agents are configured per trade and use case, so each home services client gets flows tailored to their services, service area, and dispatch process.",
      },
      {
        question: "Can I sell this to contractors under my own brand?",
        answer:
          "Yes. White-label partners deploy a branded AI agent for each contractor, set their own pricing, keep 100% of revenue.",
      },
      {
        question: "What happens on after-hours emergency calls?",
        answer:
          "The agent answers at once and collects the address, contact, and issue details. Real emergencies route to the on-call tech, and the rest get booked for the morning. Nothing goes to voicemail.",
      },
    ],
  },
  {
    slug: "ai-voice-for-law-firms",
    name: "Legal",
    emoji: "⚖️",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-05T00:00:00Z",
    productSupported: false,
    metaTitle: "Law Firm AI Receptionist: 24/7 Intake",
    metaDescription:
      "AI voice agents for law firms capture every case, qualify leads, and book consultations 24/7. White-label legal intake for your agency.",
    keywords: [
      "ai voice law firm",
      "ai legal intake",
      "law firm ai receptionist",
      "attorney intake ai",
      "legal lead qualification",
      "white label voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Law Firms & Legal",
    subtitle:
      "Potential clients often call after hours and move on fast. An AI intake agent captures every case, qualifies it, and books the consultation.",
    intro: [
      "For law firms, every inbound call can be a high-value case, and potential clients frequently reach out outside business hours or while the firm is in court. A missed or delayed call often means the case goes elsewhere. An AI voice agent ensures every caller is captured, pre-qualified, and booked for a consultation.",
      "Fusion Calling lets firms, and the agencies serving them, deploy a branded intake agent that gathers case details, screens for conflicts and fit, and schedules consultations without expanding reception staff.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for law firms",
      body:
        "Prospective clients call at night, on weekends, and while your team is in court — and they usually hire the firm that answers first. An AI receptionist captures every inquiry, asks practice-area intake questions, screens for fit, and books consultations straight into attorney calendars.",
      bullets: [
        "Captures case type, timeline, and contact details consistently",
        "Screens for practice-area fit before attorney time is spent",
        "Books consultations directly into attorney calendars",
        "Routes sensitive or complex matters to staff with a transcript",
      ],
    },
    useCases: [
      {
        emoji: "📥",
        title: "Case Intake",
        description:
          "Capture case type, parties, timeline, and contact details consistently, every time, day or night.",
      },
      {
        emoji: "✅",
        title: "Lead Qualification",
        description:
          "Screen for practice-area fit and basic conflict checks before an attorney spends time on the file.",
      },
      {
        emoji: "📆",
        title: "Consultation Scheduling",
        description:
          "Book consultations directly into attorney calendars and send confirmations automatically.",
      },
      {
        emoji: "🔁",
        title: "Follow-Up",
        description:
          "Nurture signed-document pending leads and re-engage inquiries that haven't converted yet.",
      },
    ],
    stats: [
      { value: "100%", label: "of after-hours calls captured" },
      { value: "24/7", label: "intake coverage for time-sensitive cases" },
      { value: "0", label: "intake detail missed or forgotten" },
    ],
    pricingMath: {
      intro:
        "Retainer shoppers call three firms and hire the one that answers. Here is a small firm's month without after-hours intake.",
      lines: [
        { label: "Missed calls per month", value: "40" },
        { label: "Potential client inquiries", value: "35%" },
        { label: "Sign when intake is immediate", value: "20%" },
        { label: "Average fee per matter", value: "$6,500" },
      ],
      result: "$18,200/month in retainers lost to other firms",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and close rates to size it for your business.",
    },
    agencyAngle:
      "Legal clients have high case values, making voice AI a high-ROI, easy-to-justify retainer for agencies serving the profession.",
    agencyPoints: [
      "Every missed call can equal a lost high-value case",
      "Intake consistency directly improves conversion",
      "Firms are accustomed to paying for intake and answering services",
      "Consultation booking ties neatly into calendar and CRM tools",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "Is AI voice appropriate for law firm intake?",
        answer:
          "Yes. Firms use Fusion Calling to capture case details consistently, pre-qualify leads for fit, and schedule consultations, then transfer complex or sensitive matters to an attorney. Confidentiality handling should follow the firm's professional responsibility rules.",
      },
      {
        question: "Can the AI screen for the right practice area?",
        answer:
          "Yes. The agent is configured to ask practice-area-specific questions and route or qualify leads accordingly, so attorneys only spend time on relevant cases.",
      },
      {
        question: "Can my agency offer this to law firms?",
        answer:
          "Yes. White-label partners deploy a branded intake agent for each firm, control pricing, keep 100% of revenue.",
      },
    ],
  },
  {
    slug: "ai-voice-for-automotive",
    name: "Automotive",
    emoji: "🚗",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-06T00:00:00Z",
    productSupported: false,
    metaTitle: "Auto Dealer AI Receptionist: Booking",
    metaDescription:
      "AI voice agents for auto dealers & service centers book appointments, run recalls, and qualify sales leads 24/7. White-label for agencies.",
    keywords: [
      "ai voice automotive",
      "ai dealer receptionist",
      "auto service booking ai",
      "vehicle recall ai",
      "dealership ai calling",
      "white label voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Automotive",
    subtitle:
      "Keep service bays full and sales leads warm. An AI agent books service, handles recalls, and qualifies buyers without adding staff.",
    intro: [
      "Dealerships and service centers juggle two phone-heavy workflows: a service bay that needs to stay full, and a sales floor chasing leads. Missed calls mean empty bays and lost sales, while recall campaigns require reaching thousands of owners quickly.",
      "Fusion Calling helps automotive businesses, and the agencies serving them, deploy a branded AI agent that books service appointments, runs recall outreach, and qualifies sales leads at scale.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for dealerships and service centers",
      body:
        "Service advisors can't answer mid-repair and salespeople can't pick up mid-demo, so bays sit empty and leads go cold. An AI receptionist books and confirms service appointments, answers recall and status questions, and qualifies sales inquiries for test drives — around the clock.",
      bullets: [
        "Books, reschedules, and confirms service appointments on the call",
        "Reaches owners at scale for open-recall campaigns",
        "Qualifies sales leads and schedules test drives",
        "Answers hours, service status, and pricing questions instantly",
      ],
    },
    useCases: [
      {
        emoji: "🛠️",
        title: "Service Appointment Booking",
        description:
          "Book, confirm, and reschedule service appointments directly into the service lane calendar.",
      },
      {
        emoji: "📣",
        title: "Recall Campaigns",
        description:
          "Reach large numbers of owners quickly about open recalls and schedule corrective service.",
      },
      {
        emoji: "🚙",
        title: "Test Drive Scheduling",
        description:
          "Qualify sales leads and book test drives with the right vehicle and salesperson.",
      },
      {
        emoji: "⭐",
        title: "Post-Service Follow-Up",
        description:
          "Automatically follow up after service to collect reviews and rebook maintenance.",
      },
    ],
    stats: [
      { value: "100%", label: "of service calls answered" },
      { value: "24/7", label: "lead capture for online shoppers" },
      { value: "1000s", label: "of recall contacts per campaign" },
    ],
    pricingMath: {
      intro:
        "An empty service bay earns nothing. Here is what missed phones cost a dealership service department each month.",
      lines: [
        { label: "Missed calls per month", value: "60" },
        { label: "Callers booking service", value: "50%" },
        { label: "Book on the spot when answered", value: "60%" },
        { label: "Average service ticket", value: "$300" },
      ],
      result: "$5,400/month in unbilled service work",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and close rates to size it for your business.",
    },
    agencyAngle:
      "Automotive combines high call volume with clear revenue per interaction, making it a strong, scalable vertical for agencies.",
    agencyPoints: [
      "Service utilization is a direct revenue lever",
      "Recall and reactivation campaigns are high-volume and measurable",
      "Dealerships already invest in CRM and marketing tech",
      "Both sales and service flows create multiple upsell paths",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "How does AI voice help an automotive business?",
        answer:
          "It keeps the service lane full by booking appointments, reaches owners at scale during recalls, and qualifies and books sales leads. Post-service follow-up also drives reviews and repeat business.",
      },
      {
        question: "Can it run large recall campaigns?",
        answer:
          "Yes. Outbound campaigns can contact large lists of owners, confirm recall status, and schedule service, with outcomes and transcripts tracked for compliance.",
      },
      {
        question: "Can my agency offer this to dealers and service centers?",
        answer:
          "Yes. White-label partners deploy a branded AI agent for each automotive client, set their own pricing, keep 100% of revenue.",
      },
    ],
  },
  {
    slug: "ai-voice-for-call-centers",
    name: "Call Centers & BPO",
    emoji: "☎️",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-07T00:00:00Z",
    productSupported: false,
    metaTitle: "Call Center AI Voice: Scale & Cut Costs",
    metaDescription:
      "AI voice agents for call centers & BPOs handle high-volume inbound/outbound calls, triage tier-1, and scale. White-label AI capacity for agencies.",
    keywords: [
      "ai voice call center",
      "ai bpo",
      "call center automation ai",
      "ai voice agent at scale",
      "outbound campaign ai",
      "white label voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Call Centers & BPO",
    subtitle:
      "Handle spikes in volume, automate tier-1 queries, and run high-volume outbound campaigns without scaling headcount linearly.",
    intro: [
      "Call centers and BPOs operate on thin margins and variable volume. Spikes overwhelm agents, while quiet periods waste capacity. AI voice agents absorb the predictable, repetitive work, handling tier-1 inquiries and large outbound campaigns so human agents focus on complex, high-value conversations.",
      "Fusion Calling gives contact centers and the agencies serving them a platform to deploy AI agents that handle high-volume inbound and outbound calls with recordings, transcripts, and analytics built in.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist layer for call centers and BPOs",
      body:
        "AI agents absorb the tier-1 load — balances, hours, status checks, FAQs — so spikes stop overwhelming human agents and quiet periods stop wasting capacity. Every call is answered instantly, resolved where possible, and escalated with a transcript when a person is genuinely needed.",
      bullets: [
        "Handles routine tier-1 inquiries without queueing callers",
        "Absorbs call spikes without adding headcount",
        "Escalates complex conversations to human agents with context",
        "Records, transcribes, and tags every call for QA and SLA reporting",
      ],
    },
    useCases: [
      {
        emoji: "📲",
        title: "High-Volume Inbound",
        description:
          "Absorb call spikes and handle routine inquiries instantly, with seamless handoff to human agents when needed.",
      },
      {
        emoji: "📤",
        title: "Outbound Campaigns",
        description:
          "Run large-scale lead generation, surveys, confirmations, and collections campaigns automatically.",
      },
      {
        emoji: "🔀",
        title: "Tier-1 Triage",
        description:
          "Resolve common requests (balances, hours, status) and escalate only what needs a human.",
      },
      {
        emoji: "📊",
        title: "Analytics & QA",
        description:
          "Every call is recorded, transcribed, and tagged for quality assurance and continuous improvement.",
      },
    ],
    stats: [
      { value: "24/7", label: "coverage across time zones" },
      { value: "1000s", label: "of concurrent calls handled" },
      { value: "100%", label: "of calls recorded and transcribed" },
    ],
    pricingMath: {
      intro:
        "For BPOs the loss is contracts, not calls. Clients audit SLA performance, and unanswered calls show up in the report.",
      lines: [
        { label: "Missed SLA calls per month", value: "600" },
        { label: "Callers who move their business elsewhere", value: "5%" },
        { label: "Average monthly value per lost account", value: "$1,500" },
      ],
      result: "$45,000/month in churned contract revenue",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and churn data to size it for your business.",
    },
    agencyAngle:
      "BPOs and contact centers are sophisticated buyers with high volume, making them ideal for agencies offering white-labeled AI capacity.",
    agencyPoints: [
      "Volume and margin pressure make automation compelling",
      "Inbound and outbound create multiple engagement models",
      "Built-in analytics support SLA and QA reporting clients expect",
      "Scalable capacity fits BPO growth models",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "Can AI voice agents handle high call-center volumes?",
        answer:
          "Yes. Fusion Calling supports high-volume inbound and outbound calling, with recordings, transcripts, and analytics on every call. Routine tier-1 queries are handled automatically and complex calls transfer to human agents.",
      },
      {
        question: "Does it integrate with existing contact-center tools?",
        answer:
          "Fusion Calling integrates via API and webhooks with CRMs and automation tools, so call data, transcripts, and outcomes flow into the systems your contact center already uses.",
      },
      {
        question: "Can my agency white-label this for BPO clients?",
        answer:
          "Yes. White-label partners deploy branded AI capacity for each client, control pricing, keep 100% of revenue, with unlimited sub-accounts on the Scale tier.",
      },
      {
        question:
          "How accurate is speech recognition on noisy call-center recordings?",
        answer:
          "Modern ASR handles noise far better than legacy systems: independent 2025 ASR benchmarks (Artificial Analysis; Deepgram's own ASR buyer's guide) put leading engines around 8% word error rate on noisy real-world audio, and Deepgram's guidance warns that benchmark accuracy overstates production results. Accuracy depends on audio quality and your vertical's vocabulary, so test on your own recorded calls before committing — our automatic speech recognition glossary guide explains what to measure.",
      },
    ],
  },
  {
    slug: "ai-voice-for-financial-services",
    name: "Financial Services",
    emoji: "🏦",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-08T00:00:00Z",
    productSupported: false,
    metaTitle: "Financial AI Receptionist: 24/7 Booking",
    metaDescription:
      "AI voice agents for financial advisors, lenders & fintechs qualify leads, book meetings, and follow up 24/7. White-label for your agency.",
    keywords: [
      "ai voice financial services",
      "ai advisor scheduling",
      "fintech ai voice",
      "financial lead qualification",
      "loan application ai",
      "ai voice agent for financial services",
      "white label voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Financial Services",
    subtitle:
      "Qualify prospects, schedule advisor appointments, and follow up on applications with an AI agent that's available whenever clients call.",
    intro: [
      "Financial services firms, from advisors to lenders to fintechs, win business by responding fast and following up consistently. A delayed callback can lose a loan application or a new advisory client. An AI voice agent ensures every inquiry is captured, qualified, and scheduled.",
      "Fusion Calling lets financial services firms, and the agencies serving them, deploy a branded AI agent that qualifies leads, books appointments, and runs compliant follow-up on applications and renewals.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for financial services",
      body:
        "Clients call when markets move, not when your office is open. An AI receptionist answers instantly, qualifies the caller, schedules advisor meetings, and routes sensitive requests to your team with the full transcript attached — professional, compliant-conscious, and available 24/7.",
      bullets: [
        "Schedules and confirms advisor appointments",
        "Qualifies prospects before they reach your calendar",
        "Answers FAQ-tier questions about services and processes",
        "Warm-transfers sensitive matters to licensed staff",
      ],
    },
    useCases: [
      {
        emoji: "🧑‍💼",
        title: "Advisor Appointment Setting",
        description:
          "Qualify prospects and schedule consultations with the right advisor based on needs and availability.",
      },
      {
        emoji: "📝",
        title: "Application Follow-Up",
        description:
          "Proactively follow up on incomplete loan and account applications to reduce abandonment.",
      },
      {
        emoji: "🎯",
        title: "Lead Qualification",
        description:
          "Pre-screen prospects on needs, assets, and timeline before an advisor engages.",
      },
      {
        emoji: "🔔",
        title: "Review & Renewal Reminders",
        description:
          "Remind clients of annual reviews, renewals, and important deadlines automatically.",
      },
      {
        emoji: "📞",
        title: "Inbound Qualification Calls",
        description:
          "Screen new inquiries by needs and timeline, then book qualified prospects with the right advisor.",
      },
      {
        emoji: "📄",
        title: "Document Chasing With Handoff",
        description:
          "Call clients about missing forms and deadlines. Staff get a full transcript for compliant follow-up.",
      },
    ],
    stats: [
      { value: "100%", label: "of inquiries captured, day or night" },
      { value: "24/7", label: "availability for time-sensitive leads" },
      { value: "<5s", label: "average response time" },
    ],
    pricingMath: {
      intro:
        "Prospects call whoever responds first, and they call at night. Here is a month of missed inquiries for a small advisory or lending team.",
      lines: [
        { label: "Missed calls per month", value: "50" },
        { label: "New-account inquiries", value: "40%" },
        { label: "Open with consistent follow-up", value: "20%" },
        { label: "First-year revenue per account", value: "$2,400" },
      ],
      result: "$9,600/month in accounts that never opened",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and close rates to size it for your business.",
    },
    agencyAngle:
      "Financial services clients have high lifetime value, making consistent follow-up and qualification a compelling, high-ROI use case.",
    agencyPoints: [
      "Speed to respond directly affects conversion",
      "Application abandonment is measurable, dollarized loss",
      "Firms already budget for compliance and CRM tooling",
      "High client lifetime value justifies a monthly retainer",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "Is AI voice suitable for financial services?",
        answer:
          "Yes. Firms use Fusion Calling to qualify prospects, schedule advisor appointments, and follow up on applications consistently. Sensitive transactions transfer to a human, and data handling should follow the firm's regulatory requirements.",
      },
      {
        question: "Can the AI follow up on incomplete applications?",
        answer:
          "Yes. Outbound follow-up campaigns re-engage applicants who started but didn't finish, recovering revenue that would otherwise be lost to abandonment.",
      },
      {
        question: "Can my agency offer this to financial clients?",
        answer:
          "Yes. White-label partners deploy a branded AI agent for each financial client, control pricing, keep 100% of revenue.",
      },
      {
        question: "How do transcripts and compliance handoffs work?",
        answer:
          "Every call is logged with a recording and transcript your team can review. When a call needs a licensed person, the agent transfers it live with context. Your firm keeps records per its own rules.",
      },
      {
        question:
          "Can AI voice agents run collections and payment reminder calls?",
        answer:
          "Yes. Reminder and collections campaigns are high-volume, repetitive outbound work — a good fit for AI agents. Fusion Calling runs consent-aware outbound campaigns with call logging and CRM write-back, and escalates disputed or sensitive accounts to your team with full transcripts. Confirm your jurisdiction's debt-collection and disclosure rules with counsel before dialing.",
      },
    ],
  },
  {
    slug: "ai-voice-for-ecommerce-retail",
    name: "E-commerce & Retail",
    emoji: "🛒",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-09T00:00:00Z",
    productSupported: true,
    metaTitle: "Ecommerce AI Receptionist: 24/7 Support",
    metaDescription:
      "AI voice agent for ecommerce & retail: order status via Shopify/WooCommerce, returns, cart-recovery & back-in-stock calls 24/7. From $149/mo.",
    keywords: [
      "ai voice agent for ecommerce",
      "ai voice agents for e-commerce",
      "ai receptionist for ecommerce",
      "ai voice ecommerce",
      "ai voice retail",
      "ecommerce order status ai",
      "retail customer support ai",
      "ai receptionist retail",
      "white label voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "E-commerce & Retail",
    subtitle:
      "Every abandoned-cart follow-up and 'where is my order' call is revenue at risk. An AI agent recovers sales and deflects support volume around the clock.",
    intro: [
      "Online stores generate a constant stream of routine phone calls: order status, returns, exchanges, and delivery questions. These calls arrive after hours and during peaks, when support teams are overwhelmed or offline, and each one is a chance to lose a customer or a sale.",
      "Fusion Calling lets retailers, and the agencies serving them, deploy a branded AI voice agent that answers order questions from live Shopify, WooCommerce, or fulfillment data, processes returns and exchanges, and triggers abandoned-cart and back-in-stock follow-up calls automatically—logging every outcome to the CRM.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for ecommerce and retail",
      body:
        "An AI receptionist answers order-status and returns questions with live store data, takes phone orders, and follows up on abandoned carts by voice — giving solo shoppers a human-feeling phone channel without hiring a support team for it.",
      bullets: [
        "Answers where-is-my-order, returns, and exchange questions",
        "Takes phone orders and checks stock answers",
        "Cart-recovery and back-in-stock calls on autopilot",
        "Escalates VIP and complex cases to your team with a transcript",
      ],
    },
    useCases: [
      {
        emoji: "📦",
        title: "Order Status & Tracking (Shopify, WooCommerce)",
        description:
          "Answer 'where is my order' instantly by pulling live status from your store or fulfillment system, with SMS tracking links.",
      },
      {
        emoji: "↩️",
        title: "Returns & Exchanges",
        description:
          "Walk customers through return eligibility, start the label, and book exchanges without a human agent.",
      },
      {
        emoji: "🛒",
        title: "Cart Recovery Calls",
        description:
          "Automatically re-engage shoppers who abandoned carts with a friendly call plus SMS checkout link—attributable revenue per call.",
      },
      {
        emoji: "🚚",
        title: "Restock & Back-in-Stock",
        description:
          "Call customers when wished-for items return to stock and guide them straight to checkout.",
      },
      {
        emoji: "💬",
        title: "24/7 Receptionist & FAQ Deflection",
        description:
          "Deflect delivery, pricing, and policy FAQs around the clock and escalate VIP or fraud-risk calls with full context.",
      },
      {
        emoji: "📞",
        title: "Abandoned-Cart Call-Back (Shopify, WooCommerce)",
        description:
          "Call shoppers back shortly after they leave items in their cart on Shopify or WooCommerce and answer simple questions about shipping or returns. Include an SMS checkout link so they can finish the order in one tap.",
      },
      {
        emoji: "🔍",
        title: "Proactive Order Tracking Updates (Shopify, WooCommerce)",
        description:
          "Give instant order status from your Shopify or WooCommerce store data and send tracking links by SMS. Flag delays early so shoppers do not need to call twice.",
      },
    ],
    stats: [
      { value: "24/7", label: "support coverage without adding headcount" },
      { value: "<5s", label: "average response to order questions" },
      { value: "100%", label: "of routine support calls deflected" },
      { value: "Instant", label: "answers on order status from your store data" },
    ],
    pricingMath: {
      intro:
        "Carts are abandoned around the clock, and a call is the follow-up no email sequence matches. Here is one month of recoverable revenue for a mid-size store.",
      lines: [
        { label: "Abandoned carts per month", value: "300" },
        { label: "Recovered by a timely call", value: "12%" },
        { label: "Average order value", value: "$85" },
      ],
      result: "$3,060/month in recovered orders",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own cart volume and order values to size it for your business.",
    },
    agencyAngle:
      "E-commerce is a massive, recurring-pain market where every recovered call is directly measurable revenue, making it an easy retainer to sell.",
    agencyPoints: [
      "Store owners feel support volume spikes around every sale event",
      "Order-status and returns calls are highly repetitive and automatable",
      "Cart-recovery calls produce immediate, attributable revenue",
      "Integrations with Shopify and WooCommerce make launch fast",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "What is the best AI voice agent for ecommerce?",
        answer:
          "The best AI voice agent for ecommerce answers where-is-my-order from live Shopify or WooCommerce data with SMS tracking, starts returns and exchanges, and places abandoned-cart and back-in-stock calls within minutes with one-tap checkout links. Every recovered order logs call recording plus revenue attribution. Fusion Calling connects via API and webhooks to Shopify, WooCommerce, Klaviyo, and HubSpot, starting at $149/month.",
      },
      {
        question: "Can an AI voice agent handle e-commerce support?",
        answer:
          "Yes. A Fusion Calling agent answers order-status, returns, and exchange questions by connecting to Shopify, WooCommerce, or your fulfillment system, and can trigger follow-up calls for abandoned carts and restocks. Complex issues transfer to a human agent with transcript and order context.",
      },
      {
        question: "Does it integrate with Shopify or WooCommerce?",
        answer:
          "Fusion Calling connects via API and webhooks to 2,200+ apps including Shopify and WooCommerce, so order data, tracking links, and follow-up actions flow into the tools your store already uses. Klaviyo and HubSpot sync is supported for SMS and CRM attribution.",
      },
      {
        question: "Can it recover abandoned carts by phone?",
        answer:
          "Yes. The agent calls cart abandoners within minutes, answers objections, and texts a one-tap checkout link. Every recovered order is logged with call recording and revenue attribution for the agency to report.",
      },
      {
        question: "Does the AI voice agent work with my store's orders?",
        answer:
          "Yes. It reads live order status and tracking info from your store system such as Shopify or WooCommerce through API connections. It answers where-is-my-order questions, starts returns, and logs each call to your CRM.",
      },
      {
        question: "Can my agency white-label this for retail clients?",
        answer:
          "Yes. White-label partners deploy a branded AI agent for each retail client, set their own pricing, and keep 100% of the revenue.",
      },
      {
        question: "Is there an AI receptionist for ecommerce?",
        answer:
          "Yes. Fusion Calling's AI receptionist for ecommerce answers order-status, returns, and product questions from your store data, books appointments, and runs cart-recovery calls that text a one-tap checkout link. Plans start at $149/month with 500 included minutes, and agencies can white-label it for retail clients from $99/month.",
      },
    ],
  },
  {
    slug: "ai-voice-for-education-tutoring",
    name: "Education & Tutoring",
    emoji: "🎓",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-10T00:00:00Z",
    productSupported: false,
    metaTitle: "Education AI Receptionist: Enroll",
    metaDescription:
      "AI voice agents for tutoring, schools & edtech enroll students, book trials, and cut no-shows 24/7. White-label education voice AI for agencies.",
    keywords: [
      "ai voice education",
      "ai voice tutoring",
      "tutoring enrollment ai",
      "education intake ai",
      "parent communication ai",
      "ai voice agent for education",
      "white label voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Education & Tutoring",
    subtitle:
      "Capture every prospective student and parent, schedule trials, and reduce no-shows with an AI agent that works around the academic calendar.",
    intro: [
      "Tutoring centers, bootcamps, and edtech programs live on enrollment calls and trial-booking, but inquiries spike after school hours and during campaigns when staff are teaching. Missed calls mean missed cohorts and lost tuition.",
      "Fusion Calling helps education providers, and the agencies serving them, deploy a branded AI voice agent that qualifies prospective students, books trial sessions, sends reminders, and follows up with parents, automatically.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for education and tutoring",
      body:
        "Parents research programs in the evening and on weekends, exactly when instructors are teaching. An AI receptionist answers every inquiry, captures the student's subject and goals, books trial lessons into the calendar, and runs reminder calls that keep scheduled sessions from becoming no-shows.",
      bullets: [
        "Answers parent and student inquiries instantly, after hours included",
        "Books trial lessons and classes into the calendar",
        "Reminder calls that reduce missed sessions",
        "Answers curriculum, schedule, and pricing questions consistently",
      ],
    },
    useCases: [
      {
        emoji: "📝",
        title: "Enrollment Qualification",
        description:
          "Capture subject, grade level, goals, and availability for each inquiry and route warm leads to admissions.",
      },
      {
        emoji: "📅",
        title: "Trial & Class Scheduling",
        description:
          "Book trial lessons and classes directly into the calendar, even after hours and on weekends.",
      },
      {
        emoji: "🔔",
        title: "Reminders & No-Show Reduction",
        description:
          "Automated reminder calls reduce no-shows and keep cohorts full.",
      },
      {
        emoji: "👪",
        title: "Parent Communication",
        description:
          "Answer common parent questions about curriculum, schedules, and pricing consistently.",
      },
      {
        emoji: "📣",
        title: "Admissions Follow-Up Calls",
        description:
          "Re-engage inquiries that went quiet and answer common admissions questions. Ready families go straight to staff.",
      },
      {
        emoji: "🔄",
        title: "Tutor Matching and Rescheduling",
        description:
          "Match students to open tutor slots and handle reschedules by phone. Confirmations go out automatically.",
      },
    ],
    stats: [
      { value: "100%", label: "of after-hours inquiries captured" },
      { value: "24/7", label: "enrollment coverage during campaigns" },
      { value: "<5s", label: "average time to first response" },
    ],
    pricingMath: {
      intro:
        "Enrollment calls spike at night and on weekends, exactly when instructors are teaching. Here is the tuition a program misses in a month.",
      lines: [
        { label: "Missed calls per month", value: "60" },
        { label: "Enrollment inquiries", value: "50%" },
        { label: "Enroll with a booked trial", value: "30%" },
        { label: "Average program value", value: "$1,200" },
      ],
      result: "$10,800/month in enrollments that went elsewhere",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and close rates to size it for your business.",
    },
    agencyAngle:
      "Education and tutoring providers have predictable enrollment cycles and clear ROI from filled cohorts, making them ideal, recurring agency clients.",
    agencyPoints: [
      "Inquiries peak outside teaching hours when staff are busy",
      "Filled cohorts and fewer no-shows are directly dollarized",
      "Recurring terms and cohorts justify a monthly retainer",
      "Pre-built education flows let you launch a client in 24 hours",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "How can AI voice help a tutoring or education business?",
        answer:
          "It captures every inquiry, qualifies prospective students, books trial sessions, and runs reminder and follow-up calls, so admissions teams focus on converting warm leads instead of answering routine questions.",
      },
      {
        question: "Does it integrate with scheduling and CRM tools?",
        answer:
          "Fusion Calling integrates with calendars and 2,200+ apps, so trial bookings and lead details flow into the systems your education client already uses.",
      },
      {
        question: "Can my agency offer this to education clients?",
        answer:
          "Yes. White-label partners deploy a branded AI agent for each education client, control pricing, and keep 100% of revenue.",
      },
      {
        question: "Can the AI answer detailed enrollment questions?",
        answer:
          "Yes. It answers common questions on courses, schedules, and pricing from your approved answers. Complex cases pass to admissions staff with full call context.",
      },
    ],
  },
  {
    slug: "ai-voice-for-restaurants-hospitality",
    name: "Restaurants & Hospitality",
    emoji: "🍽️",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2025-02-11T00:00:00Z",
    productSupported: false,
    metaTitle: "Restaurant AI Receptionist: Bookings",
    metaDescription:
      "AI voice agent for restaurants & hotels: reservations via OpenTable/Resy, phone orders via Toast/Square, catering & after-hours answering 24/7. From $149/mo.",
    keywords: [
      "ai voice agent for restaurants",
      "ai voice agents for restaurants",
      "ai voice agent for restaurant",
      "voice ai for restaurants",
      "restaurant voice ai",
      "ai receptionist for restaurants",
      "restaurant call automation",
      "ai voice restaurant",
      "ai reservation agent",
      "restaurant phone order ai",
      "hotel concierge ai",
      "hospitality voice ai",
      "white label voice ai",
      "ai answering service for restaurants",
      "best ai receptionist for restaurants",
      "restaurant phone answering ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Restaurants & Hospitality",
    subtitle:
      "A ringing phone during a rush means a lost reservation or a dropped order. An AI agent answers every call, even at the peak of service.",
    intro: [
      "Restaurants and hotels lose business every time the phone rings unanswered during a rush, late night, or off-hours. Reservations go to competitors, takeout orders are abandoned, and catering leads go cold.",
      "Fusion Calling gives hospitality businesses, and the agencies serving them, a branded AI voice agent that takes reservations, processes phone orders, handles catering inquiries, and answers guest questions, automatically and around the clock. It books directly into OpenTable, Resy, and Tock, sends orders into Toast, Square, and Clover, and texts confirmations so the host stand never touches the phone.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for restaurants",
      body:
        "From the Friday-night rush to a quiet Tuesday at 10pm, an AI receptionist picks up in two rings, takes phone orders, books reservations, and answers hours, menu, and directions questions — so the host stand never has to choose between a guest in front of them and a caller on hold.",
      bullets: [
        "Takes phone orders and routes them to the kitchen or POS",
        "Books reservations and confirms or reschedules on the call",
        "Answers menu, hours, parking, and directions questions",
        "Handles waitlists and sends SMS confirmations",
      ],
    },
    useCases: [
      {
        emoji: "📅",
        title: "Reservations (OpenTable, Resy, Tock)",
        description:
          "Book, modify, and cancel reservations directly into the reservation system with party size, dietary notes, and SMS confirmation—even at peak times.",
      },
      {
        emoji: "🥡",
        title: "Takeout & Phone Orders (Toast, Square)",
        description:
          "Capture takeout and delivery orders with modifiers and combos accurately and send clean tickets to the kitchen or POS without a staffed line.",
      },
      {
        emoji: "🍰",
        title: "Catering Inquiries",
        description:
          "Qualify catering leads, collect headcount, date, and service style, and route them to the events manager with POS-ready notes.",
      },
      {
        emoji: "🏨",
        title: "Hotel Guest Services",
        description:
          "Answer guest questions about amenities, check-in, and local recommendations, and route requests to the front desk.",
      },
      {
        emoji: "📋",
        title: "Menu, Allergen & Hours FAQs",
        description:
          "Answer the same 12 questions—hours, parking, allergens, dress code—from your live menu matrix without pulling staff off the floor.",
      },
      {
        emoji: "🔔",
        title: "No-Show Reminders & After-Hours",
        description:
          "Send 24h and 2h reminders, run waitlist SMS, and answer every after-hours call instead of voicemail.",
      },
      {
        emoji: "⏱️",
        title: "Waitlist & Quote-Time Management (OpenTable, Resy)",
        description:
          "Add walk-ins to the waitlist, quote honest wait times, and text guests when their table is ready. Update OpenTable or Resy in real time so the host stand stays clear.",
      },
      {
        emoji: "📱",
        title: "Online Ordering Help & Menu Questions (Toast, Square)",
        description:
          "Walk callers through online ordering and send orders to Toast or Square as clean tickets. Answer simple questions about hours, location, and menu items without staff help.",
      },
    ],
    stats: [
      { value: "100%", label: "of incoming reservation calls answered" },
      { value: "24/7", label: "coverage through late-night and off-peak" },
      { value: "0", label: "missed orders during the dinner rush" },
    ],
    pricingMath: {
      intro:
        "One unanswered ring during the rush is a lost table or a lost takeout order. Here is a month for a mid-size restaurant.",
      lines: [
        { label: "Missed calls per month", value: "140" },
        { label: "Reservation or order requests", value: "50%" },
        { label: "Book when answered in two rings", value: "70%" },
        { label: "Average cover or order", value: "$65" },
      ],
      result: "$3,185/month in unbooked tables and orders",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and cover values to size it for your business.",
    },
    agencyAngle:
      "Hospitality is a high-call-volume, thin-margin industry where every answered call protects revenue, making voice AI an easy, sticky sell.",
    agencyPoints: [
      "Phones ring constantly during service when staff can't answer",
      "Lost reservations and orders are immediate, visible revenue loss",
      "Takeout and catering are high-margin, repeatable use cases",
      "Pre-built hospitality flows launch a client in 24 hours",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "What is the best AI voice agent for restaurants?",
        answer:
          "The best AI voice agent for restaurants answers every call in two rings, books directly into OpenTable, Resy, or Tock with party size and SMS confirmation, sends takeout tickets into Toast, Square, or Clover with modifiers, and runs 24-hour and 2-hour no-show reminders plus waitlist callbacks. For a 40-seat venue at $60 average cover, cutting no-shows from 10% to 3% on 100 weekly covers recovers about $420/week. Fusion Calling starts at $149/month for restaurants, and agencies white-labeling hospitality start at $99/month.",
      },
      {
        question:
          "How does Fusion Calling compare to restaurant phone AI tools like Slang.ai, Goodcall, or Kea?",
        answer:
          "Restaurant-specific tools such as Slang.ai and Kea focus only on restaurant phone answering, and Goodcall serves general small businesses. All three connect to reservation and POS systems. Fusion Calling covers the same ground — OpenTable, Resy, and Tock for reservations, Toast, Square, and Clover for orders — and adds two things those tools don't ship: flat direct pricing at $149/month with 500 included minutes (no per-location metering), and a white-label layer from $99/month so an agency can resell the same setup under its own brand to multiple venues. Restaurant owners can hear the live demo before deciding, and agencies can launch a branded hospitality offering in 24 hours.",
      },
      {
        question: "Can an AI voice agent take restaurant reservations and orders?",
        answer:
          "Yes. The agent books and modifies reservations in OpenTable, Resy, or Tock, captures takeout and catering orders with modifiers into Toast, Square, or Clover, and answers menu, allergen, and hours questions, freeing staff during the rush. Complex or special requests transfer to a person with full transcript.",
      },
      {
        question: "Does it integrate with my POS and reservation system?",
        answer:
          "Yes. Orders flow into Toast, Square, or Clover as clean tickets and tables book directly in OpenTable, Resy, or Tock during the call—no staff re-keying. Availability, 86'd items, and hours stay in sync automatically.",
      },
      {
        question: "Does it work after hours and during the dinner rush?",
        answer:
          "Yes. The agent picks up in two rings 24/7, handles nights, weekends, and peak overflow, sends SMS confirmations and no-show reminders, and never sends a caller to voicemail.",
      },
      {
        question: "Does it work for hotels as well as restaurants?",
        answer:
          "Yes. Fusion Calling agents are configured per venue, so a hotel can use the same platform for guest services, concierge questions, and reservation handling while a restaurant uses it for orders and bookings.",
      },
      {
        question: "Can it take reservations and handle menu questions?",
        answer:
          "Yes. It books, changes, and cancels reservations and answers common questions about hours, menu items, and allergens. Special requests go to your staff with a full call summary.",
      },
      {
        question: "Can I sell this to hospitality clients under my brand?",
        answer:
          "Yes. White-label partners deploy a branded AI agent for each venue, set their own pricing, and keep 100% of the revenue.",
      },
      {
        question: "Is there an AI receptionist for restaurants?",
        answer:
          "Yes. Fusion Calling's AI receptionist for restaurants answers every call in two rings, books tables into OpenTable, Resy, or Tock, takes takeout and catering orders into Toast, Square, or Clover, and answers hours, menu, and allergen questions around the clock. Plans start at $149/month with 500 included minutes, and agencies can white-label it for hospitality clients from $99/month.",
      },
    ],
  },
  {
    slug: "ai-voice-for-medical-practices",
    name: "Medical Practices",
    emoji: "🩺",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2026-09-19T00:00:00Z",
    productSupported: true,
    metaTitle: "Medical AI Receptionist: Scheduling",
    metaDescription:
      "AI voice agents for medical practices answer every call, schedule visits, run recalls, and route urgent cases 24/7. White-label the AI receptionist for your agency.",
    keywords: [
      "ai voice medical practice",
      "ai receptionist medical office",
      "medical scheduling ai",
      "patient recall ai",
      "ai voice healthcare",
      "hipaa voice ai",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Medical Practices",
    subtitle:
      "Every patient call answered, every visit scheduled, every urgent case routed — with an AI receptionist that never puts care on hold.",
    intro: [
      "Medical practices run on the phone: appointment requests, prescription refills, lab-result questions, and the urgent calls that can't wait. When the front desk is rooming patients, the phone goes to voicemail — and patients who can't get through book elsewhere.",
      "Fusion Calling gives practices, and the agencies serving them, a branded AI receptionist that answers every call instantly, schedules into the practice calendar, runs recall and reminder campaigns, and escalates clinical or urgent calls to staff with full context.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for medical practices",
      body:
        "An AI receptionist answers every patient call in two rings, books and reschedules visits, handles refills routing and routine questions, and passes clinical concerns to your team immediately. The front desk stops choosing between the patient in front of them and the one on the phone.",
      bullets: [
        "Books, reschedules, and confirms visits on the call",
        "Recall and reminder campaigns that fill the schedule",
        "Routes refills, billing, and routine questions correctly",
        "Escalates urgent or clinical calls to staff with context",
      ],
    },
    useCases: [
      {
        emoji: "🗓️",
        title: "Visit Scheduling",
        description:
          "Book, reschedule, and cancel visits directly into the practice calendar, including new-patient intake details.",
      },
      {
        emoji: "🔔",
        title: "Recalls & Reminders",
        description:
          "Outbound campaigns bring overdue patients back and cut no-shows with confirmations and rebooking offers.",
      },
      {
        emoji: "🚨",
        title: "Urgent Call Triage",
        description:
          "Symptom-urgency routing rules escalate concerning calls to on-call staff instantly instead of queueing them.",
      },
      {
        emoji: "💊",
        title: "Refills & Routine Requests",
        description:
          "Prescription refill requests, lab-result status, and billing questions route to the right queue with notes attached.",
      },
    ],
    stats: [
      { value: "Fewer", label: "no-shows commonly reported with automated reminder calls" },
      { value: "100%", label: "of after-hours patient calls answered" },
      { value: "0", label: "extra hires needed to answer the phone" },
    ],
    pricingMath: {
      intro:
        "Patients who reach voicemail book with the practice that answers. Here is the schedule value a practice loses in a month.",
      lines: [
        { label: "Missed calls per month", value: "80" },
        { label: "Appointment requests", value: "50%" },
        { label: "Book when answered instantly", value: "65%" },
        { label: "Average visit revenue", value: "$250" },
      ],
      result: "$6,500/month in visits booked elsewhere",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and visit values to size it for your business.",
    },
    agencyAngle:
      "Medical practices are premium retainer clients: high call volumes, measurable scheduling pain, and compliance needs that justify expert setup.",
    agencyPoints: [
      "Phones ring off the hook while staff room patients",
      "Unfilled slots and no-shows are dollarized, visible pain",
      "Recall campaigns show results in the first month",
      "Compliance-aware deployments fit HIPAA-conscious buyers",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "Is AI voice suitable for medical practices?",
        answer:
          "Yes. Practices use Fusion Calling to answer calls, schedule and confirm visits, run patient recall, and route refills and routine questions — freeing staff for in-person care. Urgent or clinical calls escalate to your team immediately with full context.",
      },
      {
        question: "How does urgent call handling work?",
        answer:
          "You define urgency routing rules up front: concerning symptoms, post-op issues, and anything you flag transfers to on-call staff instantly with the transcript and patient details, so nothing urgent waits in a queue.",
      },
      {
        question: "Can I sell this to medical clients under my brand?",
        answer:
          "Yes. White-label partners deploy a fully branded AI receptionist per practice, set their own pricing, and keep 100% of client revenue.",
      },
    ],
  },
  {
    slug: "ai-voice-for-beauty-wellness",
    name: "Beauty & Wellness",
    emoji: "💅",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2026-09-19T00:00:00Z",
    productSupported: true,
    metaTitle: "Salon AI Receptionist: Bookings 24/7",
    metaDescription:
      "AI voice agents for salons, med spas, and clinics book appointments, fill cancellations, and answer questions 24/7. White-label the AI receptionist for your agency.",
    keywords: [
      "ai voice salon",
      "ai receptionist spa",
      "salon booking ai",
      "spa appointment ai",
      "ai voice beauty business",
      "wellness clinic ai receptionist",
      "ai receptionist for med spa",
      "med spa ai receptionist",
    ],
    h1: "AI Receptionist for",
    h1Highlight: "Beauty & Wellness",
    subtitle:
      "Chairs stay full while hands stay busy — an AI receptionist that books, confirms, and backfills appointments around the clock.",
    intro: [
      "Salons, spas, med spas, and wellness clinics take bookings exactly when staff can't pick up: mid-treatment, mid-class, mid-rush. Every call that hits voicemail is a client booking with the competitor down the street.",
      "Fusion Calling gives venues, and the agencies serving them, a branded AI receptionist that answers every call instantly, books into the real schedule, confirms and reminds automatically, and offers waitlisted clients newly opened slots the moment cancellations land.",
    ],
    receptionistSection: {
      heading: "Your AI receptionist for salons, spas, and med spas",
      body:
        "An AI receptionist answers every client call in two rings, books and reschedules services, sends confirmations and reminders, and fills cancellations from the waitlist — while your team keeps their hands on clients, not phones.",
      bullets: [
        "Books, reschedules, and confirms appointments on the call",
        "Reminder calls that cut no-shows and late cancels",
        "Waitlist backfill the moment a slot opens",
        "Answers services, pricing, hours, and location questions",
      ],
    },
    useCases: [
      {
        emoji: "🗓️",
        title: "24/7 Service Booking",
        description:
          "Book cuts, treatments, and classes directly into the schedule — including evenings and weekends when clients actually plan.",
      },
      {
        emoji: "🔔",
        title: "Reminders That Protect Revenue",
        description:
          "Confirmation and reminder calls cut no-shows; rescheduling happens on the call instead of becoming an empty chair.",
      },
      {
        emoji: "📋",
        title: "Waitlist Backfill",
        description:
          "When a cancellation lands, waitlisted clients get offered the slot automatically — prime time stays sold.",
      },
      {
        emoji: "🆕",
        title: "New Client Intake",
        description:
          "Capture first-timer details, preferences, and how they found you, so the visit starts personal.",
      },
    ],
    stats: [
      { value: "Fewer", label: "no-shows commonly reported with automated reminder calls" },
      { value: "100%", label: "of after-hours booking calls answered" },
      { value: "0", label: "missed bookings during treatments" },
    ],
    pricingMath: {
      intro:
        "Clients book while you are mid-treatment, or they book somewhere else. Here is one venue's month of missed calls.",
      lines: [
        { label: "Missed calls per month", value: "80" },
        { label: "Booking attempts", value: "50%" },
        { label: "Book on the spot when answered", value: "60%" },
        { label: "Average ticket per visit", value: "$90" },
      ],
      result: "$2,160/month in empty chairs",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and ticket values to size it for your business.",
    },
    agencyAngle:
      "Beauty and wellness venues are fast-closing retainer clients: obvious pain, simple deployments, and owners who feel every empty chair.",
    agencyPoints: [
      "Staff can't answer mid-treatment — the core pain is self-evident",
      "Empty chairs and no-shows are counted daily by owners",
      "Deployments are simple: booking plus reminders plus waitlist",
      "High venue density means referrals travel fast",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "Is AI voice suitable for salons and spas?",
        answer:
          "Yes. Venues use Fusion Calling to answer every call, book into the live schedule, confirm and remind automatically, and backfill cancellations from the waitlist — all while staff stay with clients.",
      },
      {
        question: "Can it handle complex service menus?",
        answer:
          "Yes. You provide services, durations, prices, and staff specialties in plain language, and the agent books correctly — including add-ons and the right provider for the requested treatment.",
      },
      {
        question: "Do you support med spas and aesthetic clinics?",
        answer:
          "Yes. Med spas use the same AI receptionist to book consultations and treatments, take deposit payments on high-ticket services like injectables and laser packages, and route clinical questions — candidacy, safety, aftercare — to licensed staff with a full transcript. Reminder calls cut no-shows on long appointments, where one missed slot can mean hundreds of dollars of unused chair time. Pricing starts at $149/month per location, and agencies white-labeling med-spa clients keep 100% of client revenue.",
      },
      {
        question: "Can I sell this to salon and spa clients under my brand?",
        answer:
          "Yes. White-label partners deploy a fully branded AI receptionist per venue, set their own pricing, and keep 100% of client revenue.",
      },
      {
        question: "Is there an AI receptionist for salons?",
        answer:
          "Yes. Fusion Calling's AI receptionist for salons and beauty businesses books, reschedules, and confirms appointments, handles service-menu and pricing questions, takes deposits, and backfills cancellations from the waitlist for hair salons, nail studios, and med spas alike. Plans start at $149/month per location, and agencies can white-label it from $99/month.",
      },
    ],
  },
  {
    slug: "ai-voice-for-veterinary",
    name: "Veterinary",
    emoji: "🐾",
    category: "Industry Use Case",
    readTime: "7 min read",
    datePublished: "2026-09-19T00:00:00Z",
    productSupported: true,
    metaTitle: "Veterinary AI Answering Service & Emergency Triage",
    metaDescription:
      "AI answering service for veterinary clinics: every call answered 24/7, visits booked on the call, emergencies triaged to staff instantly. From $149/mo.",
    keywords: [
      "ai veterinary answering service",
      "veterinary answering service",
      "ai voice veterinary",
      "ai receptionist vet clinic",
      "vet appointment ai",
      "veterinary reminder calls ai",
      "ai voice animal hospital",
      "vet triage ai",
      "ai phone system for veterinary clinics",
    ],
    h1: "AI Answering Service for",
    h1Highlight: "Veterinary Clinics",
    subtitle:
      "Every worried pet owner answered, every visit booked, every emergency escalated to the right person — even mid-surgery.",
    intro: [
      "Vet clinics live on an emotional phone line: appointment requests, vaccine schedules, post-op questions, and the urgent calls that can't wait. When the team is in surgery or with patients, the phone rings out — and anxious owners call the next clinic.",
      "Fusion Calling gives clinics, and the agencies serving them, a branded AI answering service that picks up every call instantly, books visits into the practice calendar, runs vaccine and checkup reminders, and triages emergencies straight to staff with full context.",
    ],
    receptionistSection: {
      heading: "Your AI answering service for vet clinics",
      body:
        "An AI answering service answers every owner call in two rings, books and reschedules visits, handles vaccine reminders and routine questions, and triages emergencies using rules your team defines. The front desk stops triaging from memory while the phone rings.",
      bullets: [
        "Books, reschedules, and confirms visits on the call",
        "Vaccine and wellness reminder campaigns",
        "Answers hours, services, pricing, and prep questions",
        "Escalates emergencies to staff instantly with context",
      ],
    },
    useCases: [
      {
        emoji: "🗓️",
        title: "Visit Scheduling",
        description:
          "Book wellness exams, vaccinations, surgeries, and follow-ups directly into the clinic calendar with prep instructions.",
      },
      {
        emoji: "💉",
        title: "Vaccine & Wellness Reminders",
        description:
          "Outbound campaigns bring overdue patients back for shots and annuals — recurring revenue on autopilot.",
      },
      {
        emoji: "🚨",
        title: "Emergency Triage & Escalation",
        description:
          "You define what counts as urgent — breathing trouble, bleeding, hit-by-car, toxin ingestion, post-op complications — and those callers transfer to your on-call staff immediately with the transcript and owner details. Routine callers never block the urgent ones; non-urgent calls get booked for the next opening instead.",
      },
      {
        emoji: "❓",
        title: "Routine Questions",
        description:
          "Hours, services, pricing, boarding, and post-op care FAQs answered instantly, day or night.",
      },
    ],
    stats: [
      { value: "Fewer", label: "no-shows commonly reported with automated reminder calls" },
      { value: "100%", label: "of after-hours owner calls answered" },
      { value: "0", label: "additional front-desk headcount required" },
    ],
    pricingMath: {
      intro:
        "Owners call anxious, and they call the next clinic when nobody answers. Here is what one clinic's month of missed calls costs.",
      lines: [
        { label: "Missed calls per month", value: "60" },
        { label: "Appointment and service requests", value: "50%" },
        { label: "Book when answered in two rings", value: "50%" },
        { label: "Average visit revenue", value: "$200" },
      ],
      result: "$3,000/month in visits booked at the next clinic",
      footnote:
        "Illustrative example using typical figures for this vertical. Plug in your own call volume and visit values to size it for your business.",
    },
    agencyAngle:
      "Vet clinics are loyal, high-retention clients: emotional buyer motivation, recurring reminder revenue, and underserved competition.",
    agencyPoints: [
      "Owners call anxious — instant answers win loyalty fast",
      "Vaccine and wellness recalls create recurring campaign value",
      "Few competitors serve vet specifically, so positioning is open",
      "Multi-doctor practices scale minutes quickly",
    ],
    whyFusion: sharedWhyFusion,
    faqs: [
      {
        question: "Is AI voice suitable for veterinary clinics?",
        answer:
          "Yes. Clinics use Fusion Calling to answer every call, book and confirm visits, run vaccine and wellness reminders, and route routine questions — while emergencies escalate to staff instantly with full context.",
      },
      {
        question: "Can an AI answering service triage emergencies at a vet clinic?",
        answer:
          "Yes, using urgency rules your team defines. The AI answering service asks screening questions, recognizes the red-flag symptoms you've flagged, and transfers those callers to your on-call staff immediately with the transcript and owner details. Everything non-urgent is booked or queued for the morning instead of occupying your team mid-surgery.",
      },
      {
        question: "Can I sell this to vet clients under my brand?",
        answer:
          "Yes. White-label partners deploy a fully branded AI receptionist per clinic, set their own pricing, and keep 100% of client revenue.",
      },
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getRelatedIndustries(slug: string, limit = 3): Industry[] {
  return industries.filter((i) => i.slug !== slug).slice(0, limit);
}
