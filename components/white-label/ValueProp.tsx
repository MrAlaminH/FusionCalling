import Link from "next/link";
import { DollarSign, Zap, Users, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export default function ValueProp() {

  const benefits = [
    {
      icon: DollarSign,
      title: "New Revenue Stream",
      description:
        "Set your own client prices and keep every dollar above the flat wholesale rate.",
      stat: "100%",
      statLabel: "Revenue You Keep",
    },
    {
      icon: Zap,
      title: "Launch in Hours",
      description:
        "Your branded dashboard, domain, and client portals go live during onboarding — no engineering project.",
      stat: "24 Hours",
      statLabel: "Typical Launch Time",
    },
    {
      icon: Users,
      title: "Scale Without Limits",
      description:
        "Telephony and the Vapi, Retell AI, and ElevenLabs engines are run and updated for you.",
      stat: "Unlimited",
      statLabel: "Sub-Accounts on Scale",
    },
    {
      icon: Shield,
      title: "Full Control",
      description:
        "Your logo, colors, and domain on every client portal — nothing exposes Fusion Calling.",
      stat: "100%",
      statLabel: "Brand Ownership",
    },
  ];

  const stats = [
    { value: "$0", label: "Setup Fee" },
    { value: "3-Day", label: "Free Trial" },
    { value: "$99/mo", label: "Starting Price" },
  ];

  return (
    <section className="w-full bg-black relative section-rhythm">
      {/* Atmospheric background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="particle [animation-duration:12s]"
          style={{
            width: "350px",
            height: "350px",
            top: "10%",
            right: "5%",
          }}
        />
        <div
          className="particle [animation-duration:14s] [animation-delay:3s]"
          style={{
            width: "280px",
            height: "280px",
            bottom: "20%",
            left: "8%",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Header */}
        <SectionHeader
          title="Why Agencies Choose Fusion Calling"
          highlight="Fusion Calling"
          subtitle="Partner with us to offer enterprise-grade AI phone automation under your brand. No technical expertise required, just pure business growth."
        />

        {/* Asymmetric Benefits Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 md:mb-16 lg:mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <Reveal
                key={index}
                animation="animate-fade-in-up"
                duration={0.6}
                delay={index * 0.1}
                className="relative group transition-transform duration-300 hover:-translate-y-1"
              >
                <Card className="glass-light h-full transition-premium hover:border-brand/40 group-hover:bg-gradient-to-br group-hover:from-brand/5 group-hover:to-transparent">
                  <CardContent className="p-5 md:p-6 space-y-5 flex flex-col h-full relative overflow-hidden">
                    {/* Icon */}
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-brand/20 to-brand-strong/10 border border-brand/30 flex items-center justify-center flex-shrink-0 group-hover:border-brand/60 transition-premium-fast shadow-premium">
                      <Icon className="w-7 h-7 md:w-8 md:h-8 text-brand" />
                    </div>

                    {/* Content */}
                    <div className="flex-grow space-y-3">
                      <h3 className="font-display text-base md:text-lg font-bold text-white group-hover:text-brand-light transition-colors duration-300">
                        {benefit.title}
                      </h3>
                      <p className="font-body text-gray-400 text-sm md:text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                        {benefit.description}
                      </p>
                    </div>

                    {/* Stat highlight */}
                    <div className="pt-4 border-t border-gray-800/50 group-hover:border-brand/30 transition-colors duration-300">
                      {/* Geist Pixel (single 500 weight — no synthetic bold),
                          matching the homepage stats treatment. */}
                      <div className="font-pixel text-2xl md:text-3xl text-brand mb-1">
                        {benefit.stat}
                      </div>
                      <div className="font-mono text-[11px] md:text-xs font-medium text-gray-500 tracking-wide uppercase">
                        {benefit.statLabel}
                      </div>
                      {index === 0 && (
                        <Link
                          href="/whitelabel/case-studies"
                          className="font-body text-xs md:text-sm text-brand hover:text-brand-strong transition-colors underline-offset-4 hover:underline mt-2 inline-block"
                        >
                          See partner results
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* Stats Section with Enhanced Design */}
        <Reveal animation="animate-fade-in-up" delay={0.2} className="relative">
          <div className="glass rounded-3xl px-6 py-6 md:px-10 md:py-8 border border-brand/20 shadow-premium-lg">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-brand/5 rounded-3xl -z-10" />

            <p className="font-body text-gray-400 text-sm md:text-base text-center mb-5 md:mb-6">
              Simple plans that grow with your agency: Starter, Growth, and
              Scale
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="text-center"
                >
                  <div className="font-pixel text-2xl md:text-3xl bg-gradient-to-br from-brand to-brand-strong text-transparent bg-clip-text mb-1">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[11px] md:text-xs font-medium text-gray-500 tracking-wide uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-5 md:mt-6">
              <Link
                href="/whitelabel/case-studies"
                className="font-body text-xs md:text-sm text-brand hover:text-brand-strong transition-colors underline-offset-4 hover:underline"
              >
                See partner results
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
