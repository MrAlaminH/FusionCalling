"use client";

import { useEffect, useRef, useState } from "react";
import { SATISFACTION } from "@/lib/product-facts";

const AnimatedStatistics = () => {
  const targets = useRef({
    projects: 100,
    hours: 40,
    calls: 50,
  });

  // Initialize to the final values so search-engine crawlers and no-JS clients
  // see the real numbers in the server-rendered HTML (not "0+ / 0h / 0k").
  const [counters, setCounters] = useState({
    projects: targets.current.projects,
    hours: targets.current.hours,
    calls: targets.current.calls,
  });

  const sectionRef = useRef<HTMLElement>(null);
  const animationTriggered = useRef(false);
  const rafRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animationTriggered.current) {
          animationTriggered.current = true;
          startAnimation();
        }
      },
      { threshold: 0.2 } // Trigger when 20% of the section is visible
    );

    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startAnimation = () => {
    cancelAnimationFrame(rafRef.current);
    // Reset to zero so the count-up animation still plays on first view.
    setCounters({ projects: 0, hours: 0, calls: 0 });
    const duration = 1500;
    const start = performance.now();

    const animate = (timestamp: number) => {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out: numbers rush in fast, settle gently.
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounters({
        projects: Math.floor(targets.current.projects * eased),
        hours: Math.floor(targets.current.hours * eased),
        calls: Math.floor(targets.current.calls * eased),
      });

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
  };

  const statItems = [
    {
      title: "Projects Completed",
      value: `${counters.projects}+`,
      description:
        "Transforming businesses through flawless communication solutions.",
    },
    {
      title: "Client Satisfaction",
      value: SATISFACTION,
      description: "Delivering excellence that keeps our clients coming back.",
    },
    {
      title: "Time Saved Monthly",
      value: `${counters.hours}h`,
      description: "Empowering businesses to focus on what truly matters.",
    },
    {
      title: "Calls Managed",
      value: `${counters.calls}k`,
      description: "Every call is an opportunity we never miss to impress.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="w-full bg-black text-white flex flex-col items-center section-rhythm"
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center mb-10">
        Our{" "}
        <span className="bg-gradient-to-r from-brand-light via-brand to-brand-strong text-transparent bg-clip-text">
          Statistics
        </span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {statItems.map((item, index) => (
          <div
            key={index}
            className="bg-black/40 border border-brand/20 rounded-2xl p-8 min-h-[200px]"
          >
            <h3 className="text-lg md:text-xl font-medium mb-3">
              {item.title}
            </h3>
            {/* Geist Pixel (single 500 weight — no synthetic bold): the
                count-up animation + pixel grid reads as a live machine
                counter. Same slots Vercel reserves Pixel for: display
                numerals only. */}
            <p className="text-4xl md:text-5xl lg:text-6xl font-pixel text-brand-strong mb-4">
              {item.value}
            </p>
            <p className="text-sm text-gray-400">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Source disclaimer */}
      <p className="text-gray-400 text-xs mt-8 max-w-3xl text-center">
        Statistics based on internal data, 2025–2026. Individual results may vary.
      </p>
    </section>
  );
};

export default AnimatedStatistics;
