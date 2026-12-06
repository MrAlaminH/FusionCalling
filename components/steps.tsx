"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Bot, TestTube2, Rocket, BarChart3, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const steps = [
    {
      number: 1,
      title: "Build",
      description:
        "Utilize the voice AI API and our intuitive agent builder to create custom voice AI agents effortlessly.",
      icon: Bot,
    },
    {
      number: 2,
      title: "Test",
      description:
        "Perform comprehensive agent testing with built-in test LLM features to ensure seamless handling of edge cases.",
      icon: TestTube2,
    },
    {
      number: 3,
      title: "Deploy",
      description:
        "Easily deploy your agents to phone calls, web calls, SMS, and more.",
      icon: Rocket,
    },
    {
      number: 4,
      title: "Monitor",
      description:
        "Track success rates, latency, and user sentiment through call history dashboard. Quickly identify failed calls.",
      icon: BarChart3,
    },
  ];

  return (
    <div className="bg-black text-white section-rhythm px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-10">
          <Reveal
            animation="animate-fade-in-up"
            as="h2"
            className="text-white text-center font-bold text-3xl sm:text-4xl md:text-5xl mb-4"
          >
            How{" "}
            <span className="bg-gradient-to-r from-brand-light via-brand to-brand-strong text-transparent bg-clip-text">
              AI Phone Call Automation
            </span>{" "}
            Works
          </Reveal>
          <Reveal
            animation="animate-fade-in-up"
            as="p"
            delay={0.15}
            className="text-gray-400 text-center text-base sm:text-lg md:text-xl"
          >
            Learn how to build, test, deploy, and monitor your voice AI agents
            with Fusion Calling.
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative"
              onMouseEnter={() => setHoveredStep(index)}
              onMouseLeave={() => setHoveredStep(null)}
            >
              <Reveal animation="animate-fade-in-up" delay={index * 0.15}>
                <div className="bg-black border border-brand/20 rounded-lg p-6 h-full transition duration-300 hover:shadow-lg hover:shadow-brand-strong hover:-translate-y-1 min-h-[200px]">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-brand-strong flex items-center justify-center mr-4">
                    <step.icon className="w-6 h-6 text-black" />
                  </div>
                  {/* Pixel numeral only — the word "Step" stays Geist.
                      font-normal on the span: Pixel ships a single 500
                      weight, synthetic bold would distort the grid. */}
                  <div className="text-2xl font-bold text-brand-strong">
                    Step{" "}
                    <span className="font-pixel font-normal">{step.number}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white">
                  {step.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {step.description}
                </p>

                {/* Arrow connections for desktop */}
                {index < steps.length - 1 && (
                  <>
                    {/* Horizontal arrow for desktop */}
                    <div className="hidden lg:block absolute top-1/2 left-full w-6 -translate-y-1/2 text-brand-strong">
                      <div
                        className={`flex items-center transition duration-300 ${
                          hoveredStep === index
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-1 opacity-50"
                        }`}
                      >
                        <div className="h-0.5 w-full bg-brand-strong"></div>
                        <ArrowRight className="w-6 h-6 absolute -right-3" />
                      </div>
                    </div>

                    {/* Vertical arrow for mobile/tablet */}
                    <div className="lg:hidden absolute -bottom-6 left-1/2 -translate-x-1/2 text-brand-strong">
                      <div
                        className={`flex flex-col items-center transition duration-300 ${
                          hoveredStep === index
                            ? "translate-y-0 opacity-100"
                            : "-translate-y-1 opacity-50"
                        }`}
                      >
                        <div className="w-0.5 h-6 bg-brand-strong"></div>
                        <ArrowRight className="w-6 h-6 rotate-90 absolute -bottom-3" />
                      </div>
                    </div>
                  </>
                )}
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
