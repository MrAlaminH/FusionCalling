// Single source for the FAQ arrays that live in lib (not inside page files)
// so BOTH the rendered pages and the AI feed (scripts/generate-llms.ts) can
// consume the same verbatim text — page JSON-LD and llms-full.txt can never
// drift apart. Pages import these aliased as `faqs`; `homepageFaqs` powers
// the homepage accordion and its FAQPage JSON-LD (not part of the AI feed).
export type PageFaq = { question: string; answer: string };

export const aiPhoneCallAutomationFaqs: PageFaq[] = [
  {
    question: "What is AI phone call automation?",
    answer:
      "AI phone call automation is software that handles business phone calls without a human on the line: it answers inbound calls, places outbound calls, holds natural conversations, and completes follow-through work like booking, CRM updates, and SMS confirmations. Fusion Calling runs both directions on one platform from $149/month.",
  },
  {
    question:
      "What is the difference between AI phone call automation and an AI receptionist?",
    answer:
      "Automation is the whole capability — every inbound and outbound workflow running on software. The AI receptionist is one application of it: the inbound voice agent that answers your lines like a front-desk employee. If you only need inbound coverage, start with the AI phone call receptionist guide; if you also want outbound campaigns, reminders, or qualification, you need the full automation platform described on this page.",
  },
  {
    question: "Does it handle outbound calls or only inbound?",
    answer:
      "Both. Inbound agents answer, book, and route; outbound agents dial lists in parallel for follow-ups, re-engagement, qualification, and reminders. You can run one direction or both on the same account, under the same calling rules and minute pool.",
  },
  {
    question: "How much does AI phone call automation cost?",
    answer:
      "Plans start at $149/month with 500 included minutes — agencies resell from $99/month; full tiers on /pricing.",
  },
  {
    question: "How long does it take to set up?",
    answer:
      "Most deployments go live within days of kickoff: connect your number, provide your business knowledge, set greetings and handoff rules, then test with the team before switching it on. Complex multi-workflow setups take longer, but a single inbound or outbound workflow is typically live in under a week.",
  },
  {
    question: "What tools does it connect to?",
    answer:
      "Calendars for booking, CRMs for lead and outcome logging, SMS for confirmations and follow-ups, and Zapier for 2,200+ additional apps. The agent reads and writes during the call, so records stay current without staff typing anything in by hand.",
  },
  {
    question: "Is automated outbound calling legal?",
    answer:
      "Outbound rules depend on your jurisdiction — in the US, the TCPA governs consent, calling hours, and do-not-call obligations, and automation does not exempt you. Fusion Calling supports consent-aware workflows, time-of-day windows, and opt-out handling, but list consent and compliance decisions remain your responsibility. Consult counsel for your program.",
  },
  {
    question: "Can agencies white-label it?",
    answer:
      "Yes. Agencies resell the platform under their own brand with client sub-accounts, branded portals, and Stripe rebilling from $99/month. Each client gets their own agents, numbers, and rules while you manage everything from one dashboard.",
  },
  {
    question: "Which AI outbound calling platform integrates with our CRM?",
    answer:
      "Fusion Calling logs calls, outcomes, and transcripts to your CRM, connects to GoHighLevel and HubSpot, and reaches 2,200+ additional apps via Zapier, with API and webhook access for custom stacks. Outbound results write back during the call, so lead records stay current without manual entry.",
  },
];

export const aiVoiceAgentFaqs: PageFaq[] = [
  {
    question: "What is an AI voice agent?",
    answer:
      "An AI voice agent is software that holds spoken phone conversations on behalf of a business: it listens, understands intent, replies in a natural voice, and completes tasks like booking appointments or updating a CRM. It combines speech recognition, a language model, and voice synthesis with telephony and business integrations — no human on the line.",
  },
  {
    question: "Is an AI voice agent the same as an AI receptionist?",
    answer:
      "A receptionist is one type of voice agent — the inbound one that answers your lines. 'AI voice agent' is the broader category: it also covers outbound sales agents, qualification agents, and reminder agents. Our AI phone call receptionist guide covers the inbound type; AI phone call automation covers the full platform.",
  },
  {
    question: "How do AI voice agents work technically?",
    answer:
      "Four stages run in a loop: automatic speech recognition transcribes the caller, a large language model decides the response using your business knowledge, text-to-speech renders it in a natural voice, and integrations execute actions like booking or CRM updates. The full loop typically completes in under a second, which is why conversations feel fluid.",
  },
  {
    question: "Can AI voice agents handle outbound calls?",
    answer:
      "Yes. The same agent technology dials lists in parallel for cold calling, lead qualification, reminders, and follow-ups — inside calling-hour windows and consent rules you configure. Inbound and outbound can run on the same account and minute pool.",
  },
  {
    question: "How much does an AI voice agent cost?",
    answer:
      "Plans start at $149/month with 500 included minutes — compare every tier on /pricing.",
  },
  {
    question: "Do callers know they're talking to an AI?",
    answer:
      "Best practice is transparency when asked — most businesses introduce the agent by name in the greeting, which callers accept readily. The conversation itself feels natural: fast replies, realistic pacing, interruption handling, and multiple languages.",
  },
  {
    question: "What can't AI voice agents do?",
    answer:
      "They don't replace human judgment: complex disputes, emotional conversations, and unusual requests should transfer to your team — which is why warm transfers with full transcripts are a core feature, not an afterthought. They also don't exempt outbound programs from telemarketing rules like the TCPA.",
  },
  {
    question: "How do I choose an AI voice agent platform?",
    answer:
      "Test interruption handling with messy calls, verify tasks complete during the call (booking, CRM, SMS), prefer minute-pooled over per-seat pricing, confirm compliance controls, and measure time-to-live in days not months. Hear live demo calls on our homepage before comparing plans.",
  },
  {
    question: "Can an AI receptionist qualify leads from phone calls?",
    answer:
      "Yes. The agent asks your qualifying questions on live inbound calls — budget, timeline, location, service need — scores the caller against your rules, writes everything to your CRM, and books appointments for qualified leads. Unqualified callers still get answered, so you capture the long tail that voicemail loses.",
  },
];

export const aiReceptionistFaqs: PageFaq[] = [
  {
    question: "What is an AI receptionist?",
    answer:
      "An AI receptionist is software that answers your business phone calls like a front-desk employee: it greets callers, answers questions using your business knowledge, books appointments into your calendar, takes messages, sends SMS confirmations, and transfers urgent calls to your team. It works 24/7 and handles many calls at the same time.",
  },
  {
    question: "How much does an AI receptionist cost?",
    answer:
      "Plans start at $149/month with 500 included minutes. There is no permanent free tier, but every plan starts with a 3-day free trial, and a live demo call you can take before committing — see /pricing for the full breakdown across all tiers.",
  },
  {
    question: "Will AI replace receptionists?",
    answer:
      "No — it replaces the repetitive part of the job. The AI handles routine calls: bookings, hours, directions, reminders, and message-taking. Judgment calls, sensitive conversations, and loyal-customer relationships stay with your people. Most businesses use the AI as the first line so staff time goes to conversations that need a human.",
  },
  {
    question: "Are AI receptionists worth it for small businesses?",
    answer:
      "Usually, yes — the math is about missed calls. If your business misses 20 calls a month and closes 1 in 4 at $300 average value, that is $1,500 in lost revenue, more than the plan cost. An AI receptionist makes sense when a missed call means lost work: home services, clinics, restaurants, real estate, and law firms see the fastest payback.",
  },
  {
    question: "Can callers tell they are talking to an AI?",
    answer:
      "Owners usually settle this from transcripts, not theory: callers who get an instant correct booking rarely ask whether the voice was human. The voices come from natural-sounding speech engines like ElevenLabs with human-like conversation flow, natural pacing, and interruption handling. Best practice is a named greeting up front plus disclosure when asked, with a human-transfer rule for anything emotional — speed plus honesty beats both hold music and a surprise reveal.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Your AI receptionist goes live with a guided launch in days, not weeks: connect your existing number, provide your business knowledge, set greetings and transfer rules, then run test calls before customers hear it. Complex multi-system setups take longer, but a single inbound workflow is typically live in under a week.",
  },
  {
    question: "What tools does it integrate with?",
    answer:
      "Calendars for booking, CRMs for lead and outcome logging — GoHighLevel and HubSpot — SMS for confirmations and follow-ups, and Zapier for 2,200+ additional apps, with API and webhook access for custom stacks. The receptionist reads and writes during the call, so records stay current without staff typing anything in by hand.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes — every plan starts with a 3-day free trial. There is no permanent free tier, but you can hear a live demo call on the homepage before committing to anything.",
  },
  {
    question: "What happens when the AI cannot help a caller?",
    answer:
      "You set the rules for call transfer and escalation. Emergencies, angry callers, or requests you mark human-only trigger a warm transfer to you or your team, with the transcript, caller details, and reason for the handoff attached. Nothing gets stranded, and nobody has to start over.",
  },
  {
    question: "How is an AI receptionist different from an answering service?",
    answer:
      "An answering service takes messages on your behalf, per minute, from a script. An AI receptionist takes action on your behalf: it books into your actual calendar, answers from your real business knowledge, sends SMS confirmations, and updates your CRM — at a flat monthly rate instead of per-minute billing.",
  },
  {
    question: "Can I resell an AI receptionist to my clients?",
    answer:
      "Yes. Agencies, consultants, and MSPs resell Fusion Calling as a white-label AI receptionist under their own brand and pricing, with client sub-accounts and Stripe rebilling included. Partner plans start at $99/month — see the white-label program for details.",
  },
  {
    question: "Do I need a new phone number for an AI receptionist?",
    answer:
      "No. Your existing business number and carrier stay exactly as they are — calls route to the AI receptionist with forwarding you control, and porting is optional, never required.",
  },
];

export const homepageFaqs: PageFaq[] = [
  {
    question: "What is AI phone call automation?",
    answer:
      "AI phone call automation uses artificial intelligence to handle inbound and outbound voice calls without human intervention. It combines speech recognition, natural language processing, and text-to-speech technology to conduct natural conversations that can book appointments, answer questions, qualify leads, and provide customer service 24/7. In practice it works like a phone answering service staffed by AI: every inbound call gets picked up automatically, routine questions get answered end to end, and anything that needs human judgment gets transferred to your team.",
  },
  {
    question: "How much does Fusion Calling cost?",
    answer:
      "Fusion Calling offers three business plans: Starter at $149/month (500 minutes), Pro at $249/month (1,050 minutes), and Enterprise at $497/month (2,100 minutes). Every plan includes calendar integrations, SMS follow-ups, and full portal access; Pro adds inbound/outbound call handling and private Slack support; Enterprise adds a custom trained voice plus dedicated support and a developer. Every plan starts with a 3-day free trial, and you can hear a live demo call on this page before you commit.",
  },
  {
    question: "How realistic do AI voice agents sound?",
    answer:
      "The voices come from advanced text-to-speech engines like ElevenLabs, with natural pacing, interruption handling, and voice customization options — Enterprise plans can add a custom voice clone built in your own ElevenLabs account, or choose from our library of natural-sounding voices in multiple languages and accents. Judge the quality yourself: hear a live demo call on this page.",
  },
  {
    question: "How long does deployment take?",
    answer:
      "Launch is guided and fast: your agent goes live within 24 hours of kickoff, and most workflows are live within days. Setup covers connecting your number, loading your business knowledge, setting greetings and handoff rules, and running test calls before you switch it on. Complex multi-system workflows take longer, but a single inbound or outbound workflow is typically live in under a week.",
  },
  {
    question: "Can AI agents handle complex conversations?",
    answer:
      "Yes, our AI agents can handle multi-turn conversations, context switching, and complex scenarios. They're trained on your specific business knowledge, can access information in real-time (like checking calendars or databases), and know when to transfer to a human agent for situations requiring human judgment or empathy.",
  },
  {
    question: "What happens to missed calls?",
    answer:
      "Missed calls get answered, not lost. Your AI phone call agent picks up 24/7 — nights, weekends, and holidays — takes a message or books the caller straight into your calendar, then follows up by SMS. Every call-back, transcript, and recording lands in one dashboard so no lead slips through.",
  },
  {
    question: "Can AI phone call agents do outbound and cold calling?",
    answer:
      "Yes. Import your lead list and your AI call agent runs outbound campaigns automatically: it dials, qualifies prospects with natural conversation, books interested leads into your calendar, and logs every outcome to your CRM. Inbound answering and outbound calling run on the same platform, 24/7.",
  },
  {
    question:
      "Is there a tool that automatically calls leads and books appointments without human intervention?",
    answer:
      "Yes — that is exactly what Fusion Calling does. The AI calls your leads, holds a natural conversation, books appointments directly into your calendar, sends automated reminders, and logs everything to your CRM. Try it yourself with the live demo call on this page.",
  },
  {
    question: "How does Fusion Calling compare to other AI calling platforms?",
    answer:
      "Fusion Calling is provider-agnostic across Vapi, Retell, and ElevenLabs, so each call runs on the best engine instead of locking you into one. If you're shortlisting other platforms — AionCalls, Synthflow, Bland AI, Smith.ai, GoodCall — we've published side-by-side comparisons with each of them. Plans from $149/month include minutes, calendar and CRM integrations, SMS follow-ups, and a live demo before you commit — compare side by side in the table above.",
  },
  {
    question: "Do you work with businesses in my area?",
    answer:
      "Yes. Fusion Calling is fully remote and cloud-hosted, serving businesses across the US and internationally. Your existing business number and carrier stay exactly as they are — calls route to the AI agent with forwarding you control, and porting is never required. Setup, testing, and support all happen over calls and email, so there's nothing to install on-site.",
  },
];
export const appointmentSettingFaqs: PageFaq[] = [
  {
    question: "What is AI appointment setting?",
    answer:
      "AI appointment setting uses voice agents to call new leads within minutes of inquiry, qualify them in natural conversation, and book the sales-ready ones directly into your calendar. It combines speed-to-lead on inbound inquiries with proactive outbound campaigns over stalled or dormant leads.",
  },
  {
    question: "How is this different from AI cold calling?",
    answer:
      "Cold calling dials broad prospect lists to create interest from scratch; appointment setting works warm demand — fresh inquiries, quotes, and follow-ups — where speed decides who wins. Fusion Calling runs both on the same platform: read the AI cold calling software guide for the outbound side.",
  },
  {
    question: "How fast does it contact new leads?",
    answer:
      "Minutes. Web forms, ad leads, and missed calls route to the agent automatically, and outreach starts while intent is highest. Teams typically see contact rates far above next-day manual callbacks.",
  },
  {
    question: "What does AI appointment setting cost?",
    answer:
      "Plans start at $149/month with 500 included minutes — one extra booked job a month usually covers it; full tiers on /pricing.",
  },
  {
    question: "Does it integrate with my CRM and calendar?",
    answer:
      "Yes. Bookings land in your real calendar availability, and every call writes outcomes, transcripts, and contact records to your CRM — plus Zapier links to 2,200+ apps. Nothing lives in a rep's notebook.",
  },
  {
    question: "What happens to unqualified or uninterested leads?",
    answer:
      "They're tagged with the reason and recycled correctly: nurture sequences, future campaigns, or suppression. Your closers only spend time on prospects worth calling — and the data shows exactly why the rest didn't convert.",
  },
];

export const coldCallingFaqs: PageFaq[] = [
  {
    question: "Is AI cold calling legal?",
    answer:
      "Outbound calling rules depend on your jurisdiction — in the US, the TCPA governs consent, calling hours, and do-not-call obligations. AI cold calling software does not exempt you from those rules. Fusion Calling supports TCPA-conscious workflows like time-of-day windows and opt-out handling, but compliance decisions and list consent remain your responsibility. Consult counsel for your specific program.",
  },
  {
    question: "Does cold calling still work?",
    answer:
      "It works when speed and consistency are on your side — the two things AI improves most. The agent dials every lead, follows up on time, and never tires of the tenth objection. Most teams use it for re-engagement, follow-up, and appointment setting rather than top-of-funnel cold lists.",
  },
  {
    question: "Can prospects tell the caller is an AI?",
    answer:
      "The conversation sounds natural: sub-second replies, realistic pacing, and it handles interruptions. Many businesses introduce the agent by name. What matters to prospects is getting useful answers quickly — and a warm transfer to a human the moment they ask for one.",
  },
  {
    question: "How many calls can an AI agent make at once?",
    answer:
      "AI agents run many calls in parallel — capacity scales with your plan's included minutes rather than headcount; plans start at $149/month, details on /pricing.",
  },
  {
    question: "How much does AI cold calling software cost?",
    answer:
      "Plans start at $149/month with 500 included minutes — compare tiers on /pricing or model your numbers with the ROI calculator.",
  },
  {
    question: "What happens when a prospect wants a human?",
    answer:
      "The agent warm-transfers instantly to you or your team with the full transcript, the prospect's details, and the reason for the handoff. Hot prospects reach a closer while they are still interested — the AI handles the dialing; your people close.",
  },
];

export const leadQualificationFaqs: PageFaq[] = [
  {
    question: "How fast should leads be called after they come in?",
    answer:
      "Within minutes. Contacting a lead within minutes instead of hours is one of the biggest levers on contact and conversion rates — prospects called back hours later have often already gone cold or chosen a competitor. An AI qualifier calls every new lead in minutes, around the clock.",
  },
  {
    question: "Can AI qualification calls sync to my CRM?",
    answer:
      "Yes. Every call is logged to your CRM with the transcript, the qualification score, and the tags. Fusion Calling integrates with GoHighLevel via API and webhooks, with HubSpot, and with 2,200+ more apps through Zapier, so qualified leads land in the right pipeline without manual data entry.",
  },
  {
    question: "What questions should an AI lead qualifier ask?",
    answer:
      "Stick to a short, consistent set: budget and readiness to move forward, timeline and urgency, fit and location, and whether the person you are speaking with makes the buying decision. The AI asks your questions in natural conversation, scores the answers, and tags the lead before anyone picks up.",
  },
  {
    question: "How much do AI lead qualification calls cost?",
    answer:
      "Qualification calls run on the same business plans, starting at $149/month — most teams recover it from leads that used to go cold; full tiers on /pricing.",
  },
  {
    question: "What happens to qualified leads?",
    answer:
      "Qualified leads are booked straight into a connected calendar or routed in your CRM with the transcript, score, and tags attached, so a salesperson follows up with full context instead of a cold callback. Unqualified leads are politely declined or tagged for nurture, so your team only works real opportunities.",
  },
];

export const appointmentRemindersFaqs: PageFaq[] = [
  {
    question: "What are automated appointment reminder calls?",
    answer:
      "Automated appointment reminder calls are outbound phone calls an AI agent places before a scheduled visit to confirm it, answer questions, and reschedule or cancel on the spot. Unlike a one-way robocall, the agent holds a two-way conversation, updates your calendar and CRM, and texts a confirmation afterward.",
  },
  {
    question: "Do automated reminder calls reduce no-shows?",
    answer:
      "Yes. Businesses consistently report meaningfully fewer no-shows after automated reminder calls — the size of the reduction varies by industry — because a live, conversational call is harder to ignore than a text. The AI confirms the appointment, offers to reschedule on the spot, and updates your calendar, so empty slots get refilled instead of lost.",
  },
  {
    question: "Can the AI reschedule a missed appointment on the call?",
    answer:
      "Yes. When a caller wants to cancel, the AI offers the next available slots from your connected calendar, books the new time during the same call, and sends an SMS confirmation with the updated details. Your calendar and CRM are updated automatically, and the freed slot can be offered to your waitlist.",
  },
  {
    question: "Do reminder calls work better than SMS alone?",
    answer:
      "For most businesses, yes. Calls reach people who miss or ignore texts, allow two-way confirmation, and handle rescheduling without an app. The strongest results usually come from combining the two: an AI reminder call for the conversation, with an SMS backup carrying the address, link, or intake form in writing.",
  },
  {
    question: "How much do automated reminder calls cost?",
    answer:
      "Reminder calls draw from the same minute pool as inbound answering — plans start at $149/month; full tiers on /pricing.",
  },
  {
    question: "Will callers know it is an AI calling?",
    answer:
      "Most businesses introduce the assistant by name in the greeting, so callers understand they are talking to an AI. What they notice is that the call is instant, polite, and gets the task done. An accurate reminder that respects their time beats a missed text or a busy front desk.",
  },
];

export const afterHoursAnsweringFaqs: PageFaq[] = [
  {
    question: "What is an after-hours answering service?",
    answer:
      "An after-hours answering service picks up your business calls outside working hours — nights, weekends, and holidays. An AI version answers within two rings, triages emergencies to on-call staff, books routine callers into the next day, and delivers complete messages by morning.",
  },
  {
    question: "How is this different from a 24/7 AI receptionist?",
    answer:
      "Same technology, narrower job: after-hours coverage focuses on nights and weekends with urgency triage as the centerpiece. A full AI phone call receptionist also handles daytime volume, sales conversations, and deeper workflows. Many businesses start with after-hours, then expand to 24/7 once they see the transcripts.",
  },
  {
    question: "Will emergencies actually reach a human?",
    answer:
      "Yes — that's the core of the setup. You define what counts as urgent and who gets contacted; matching calls warm-transfer immediately with the transcript and caller details. Everything else becomes a booking or message, so on-call staff only get woken for real emergencies.",
  },
  {
    question: "What does an AI after-hours service cost?",
    answer:
      "Plans start at $149/month with 500 included minutes — full tiers on /pricing; human after-hours services typically bill per minute plus base fees.",
  },
  {
    question: "Can it book appointments overnight?",
    answer:
      "Yes. Non-urgent callers book into your next available slots on the call, with SMS confirmations in writing. Your morning starts with a fuller diary instead of a voicemail backlog.",
  },
  {
    question: "How quickly can after-hours coverage go live?",
    answer:
      "Most deployments go live within days: forward the number after hours, set urgency rules and greetings, run test calls, and switch on. Because every overnight call is transcribed, you verify quality from the first morning.",
  },
  {
    question: "Do I need a second phone number for after-hours coverage?",
    answer:
      "No. You keep your existing business number and set conditional forwarding so calls outside your hours route to the service. Callers dial the same number they always have, and daytime calls keep ringing your team exactly as before.",
  },
  {
    question: "What is a warm transfer?",
    answer:
      "A live handoff instead of a cold patch-through: the AI connects the caller to your on-call staff member and passes the transcript, caller details, and reason for the transfer along — so nobody repeats themselves at 2am.",
  },
  {
    question: "Will callers know they're talking to an AI?",
    answer:
      "The greeting can state the time context — 'you've reached our after-hours line' — and callers accept it readily; the alternative at 2am was voicemail. Conversations stay natural: callers can interrupt, change topics, and ask follow-up questions.",
  },
  {
    question: "Can it answer more than one call at a time overnight?",
    answer:
      "Yes. Calls are answered in parallel, so a Friday-night surge or a storm-day spike never produces a busy signal — and your on-call staff only see the calls that match your urgency rules.",
  },
  {
    question: "How do urgency rules decide what wakes a human?",
    answer:
      "You define them at setup: what counts as an emergency — an active leak, a pet in distress, post-op pain — who gets contacted for each, and how routine calls should end. Every call is classified against those rules, and you can tighten or relax them after reviewing the overnight transcripts.",
  },
  {
    question: "Is an after-hours answering service worth the cost?",
    answer:
      "Compare it to the alternative: emergency callers rarely wait until morning — they call the next provider on the list. Plans start at $149/month with no after-hours premium, so a single saved job or booked appointment typically covers the month. Run your own numbers in the ROI calculator.",
  },
];
