"use client";

import { useEffect, useRef, useState } from "react";
import type CalEmbedded from "@calcom/embed-react";
import { THEME_EVENT, findScope, isLightOn } from "@/lib/theme";

interface CalendarProps {
  calUsername: string;
  eventSlug: string;
  showHeader?: boolean;
  /** Embed palette; defaults to the site-wide dark. The /light preview
      passes "light" so the booking widget matches the page. */
  theme?: "dark" | "light";
}

const Calendar = ({
  calUsername,
  eventSlug,
  showHeader = true,
  theme = "dark",
}: CalendarProps) => {
  // Lazy-load machine: idle (below viewport) → loading (near viewport) →
  // ready (embed mounted) | failed (import rejected — booking must stay
  // reachable, so the fallback links straight to cal.com).
  type LoadStatus = "idle" | "loading" | "ready" | "failed";
  const [status, setStatus] = useState<LoadStatus>("idle");
  const [Cal, setCal] = useState<typeof CalEmbedded | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Embed palette. The `theme` prop is the default for unscoped pages; when
  // the calendar renders inside a landing page's [data-theme-scope], the
  // live theme wins so the widget follows the light/dark toggle (the iframe
  // remounts on flip via the `key` below — cal.com embeds don't live-swap
  // their config palette).
  const [embedTheme, setEmbedTheme] = useState(theme);
  useEffect(() => {
    const scope = findScope();
    if (!scope) return;
    const sync = () => setEmbedTheme(isLightOn(scope) ? "light" : "dark");
    sync();
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, [theme]);

  // Defer the cal.com embed (script + iframe) until the calendar scrolls near
  // the viewport so it never competes with initial page load. The module
  // import itself is gated too — ~48 KB of embed JS stays out of hydration.
  useEffect(() => {
    if (status !== "loading") return;
    let cancelled = false;
    import("@calcom/embed-react")
      .then((m) => {
        if (!cancelled) {
          setCal(() => m.default);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("failed");
      });
    return () => {
      cancelled = true;
    };
  }, [status]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setStatus("loading");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStatus("loading");
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="calendar-wrapper">
      {showHeader && (
        <div className="calendar-header">
          <h2>Schedule a Discovery Call</h2>
          <p>
            Book a convenient time slot for us to discuss your needs and how we
            can help you succeed.
          </p>
        </div>
      )}
      <div className="calendar-container calendar-embed" ref={containerRef}>
        {status === "ready" && Cal ? (
          <Cal
            key={embedTheme}
            calLink={`${calUsername}/${eventSlug}`}
            style={{
              width: "100%",
              height: "100%",
              minHeight: "500px",
              borderRadius: "16px",
              overflow: "auto",
              WebkitOverflowScrolling: "touch",
            }}
            config={{
              theme: embedTheme,
              layout: "month_view",
              hideEventTypeDetails: "true",
              layout_mobile: "month_view",
              hideRangeSelection: "true",
              hideTimeZoneSwitcher: "true",
            }}
          />
        ) : status === "failed" ? (
          <div role="status" className="calendar-fallback">
            <p>The booking calendar couldn&apos;t load just now.</p>
            <a
              href={`https://cal.com/${calUsername}/${eventSlug}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book your slot directly on Cal.com →
            </a>
          </div>
        ) : (
          <div
            aria-busy="true"
            className="calendar-placeholder"
          />
        )}
      </div>
      <style jsx>{`
        .calendar-wrapper {
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
          padding: 0;
          background: #000000;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .calendar-header {
          text-align: center;
          margin-bottom: 2.5rem;
          padding: 0 1rem;
        }
        .calendar-header h2 {
          font-size: 2.5rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 1rem;
          letter-spacing: -0.025em;
        }
        .calendar-header p {
          font-size: 1.25rem;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }
        .calendar-container {
          background: #1a1a1a;
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
          width: 100%;
          height: auto;
          position: relative;
          overflow: visible;
          border: 1px solid rgba(255, 255, 255, 0.1);
          margin-bottom: 1rem;
          -webkit-overflow-scrolling: touch;
        }

        /* Reserve the embed's settled height up front, per breakpoint
           (measured: desktop month view ≈ 534px iframe, mobile ≈ 957px), so
           the lazy mount can't shift the page — the footer used to slip out
           of reach while a user was already scrolled to the bottom. */
        .calendar-placeholder {
          min-height: 534px;
        }
        @media (max-width: 767px) {
          .calendar-placeholder {
            min-height: 957px;
          }
        }

        .calendar-fallback {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          min-height: 500px;
          text-align: center;
          color: #9ca3af;
          font-size: 1rem;
        }
        .calendar-fallback a {
          color: #ffffff;
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 4px;
        }

        /* Extra large desktop screens (4K, ultrawide) */
        @media (min-width: 1536px) {
          .calendar-wrapper {
            max-width: 1100px;
          }
          .calendar-container {
            min-height: 520px;
          }
          .calendar-header h2 {
            font-size: 3rem;
          }
        }

        /* Large desktop screens (1440px - MacBooks, larger monitors) */
        @media (min-width: 1280px) and (max-width: 1535px) {
          .calendar-wrapper {
            padding: 2rem 0;
          }
          .calendar-container {
            min-height: 500px;
          }
          .calendar-header h2 {
            font-size: 2.75rem;
          }
        }

        /* Standard desktops (1024px - 1279px) */
        @media (min-width: 1024px) and (max-width: 1279px) {
          .calendar-wrapper {
            padding: 1.5rem 0;
          }
          .calendar-container {
            min-height: 500px;
          }
          .calendar-header h2 {
            font-size: 2.5rem;
          }
        }

        /* Large tablets / small laptops (768px - 1023px) */
        @media (min-width: 768px) and (max-width: 1023px) {
          .calendar-wrapper {
            max-width: 900px;
            padding: 1.5rem 0;
          }
          .calendar-container {
            min-height: 480px;
            padding: 1.25rem;
          }
          .calendar-header h2 {
            font-size: 2.25rem;
          }
          .calendar-header p {
            font-size: 1.125rem;
          }
        }

        /* Tablets (480px - 767px) */
        @media (min-width: 480px) and (max-width: 767px) {
          .calendar-wrapper {
            max-width: 700px;
            padding: 1rem 0;
          }
          .calendar-container {
            min-height: 450px;
            padding: 1rem;
          }
          .calendar-header h2 {
            font-size: 2rem;
          }
          .calendar-header p {
            font-size: 1rem;
          }
        }

        /* Mobile phones (max 479px) */
        @media (max-width: 479px) {
          .calendar-wrapper {
            max-width: 100%;
            padding: 0.5rem 0;
            overflow-x: hidden;
            overflow-y: visible;
          }
          .calendar-container {
            padding: 0.75rem;
            min-height: 420px;
            margin-bottom: 0;
            overflow: visible;
            height: auto;
          }
          .calendar-header {
            margin-bottom: 1.5rem;
            padding: 0 0.75rem;
          }
          .calendar-header h2 {
            font-size: 1.75rem;
            line-height: 1.2;
          }
          .calendar-header p {
            font-size: 0.9375rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Calendar;
