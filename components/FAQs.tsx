export default function FAQSection() {
  return (
    <div className="w-full bg-black section-rhythm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Security Section */}
          <div className="w-full md:w-1/2 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-brand-strong">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <span className="font-bold text-2xl">Security</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Safety and compliance for your business
              </h2>
              <p className="text-gray-400">
                We are committed to providing solutions that meet the highest
                standards of security and compliance.
              </p>
            </div>

            <div className="space-y-6">
              {securityFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand/20 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-brand-strong"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-medium text-white">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="w-full md:w-1/2 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-brand-strong">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="font-bold text-2xl">FAQ</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                AI phone call{" "}
                <span className="bg-gradient-to-r from-brand-light via-brand to-brand-strong text-transparent bg-clip-text">
                  FAQs
                </span>
              </h2>
            </div>

            <div className="w-full space-y-4">
              {faqItems.map((item, index) => (
                <details
                  key={index}
                  className="group border border-white/10 rounded-lg overflow-hidden"
                >
                  <summary className="px-6 py-4 hover:bg-white/5 text-white cursor-pointer list-none flex items-center justify-between transition-colors">
                    <span className="text-left text-sm sm:text-base">{item.question}</span>
                    <svg
                      className="w-4 h-4 text-brand-strong flex-shrink-0 ml-4 transition-transform duration-200 group-open:rotate-45"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-4 text-gray-400 text-sm sm:text-base">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>

              <p className="mt-6 text-sm text-gray-400">
                Answers reflect Fusion Calling&apos;s platform capabilities and
                industry standards. See our{" "}
                <a
                  href="/ai-phone-call-receptionist#sources"
                  className="text-brand-strong hover:text-brand transition-colors underline underline-offset-4 hover:underline"
                >
                  Sources &amp; References
                </a>{" "}
                for the authoritative bodies and providers behind these claims.
              </p>
            </div>
        </div>
      </div>
    </div>
  );
}

const securityFeatures = [
  {
    title: "Advanced encryption",
    description:
      "We protect data with top encryption technologies for maximum security.",
  },
  {
    title: "Global compliance",
    description:
      "GDPR & EU AI Act aligned — data handling designed around EU requirements from day one.",
  },
  {
    title: "Security certifications",
    description:
      "A SOC 2 audit is underway — security controls are being evaluated by an independent auditor.",
  },
];

const faqItems = [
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
