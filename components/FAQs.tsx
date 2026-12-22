import { homepageFaqs as faqItems } from "@/lib/page-faqs";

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
