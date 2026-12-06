import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for doesn't exist or has been moved. Head back to Fusion Calling for AI voice agents that automate your phone operations.",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 text-center">
      <div className="gradient-mesh absolute inset-0" aria-hidden />
      <div className="grain-overlay" aria-hidden />

      <div className="relative z-10 max-w-lg">
        <p className="font-display text-[8rem] sm:text-[12rem] font-bold leading-none bg-gradient-to-r from-brand-light via-brand to-brand-strong bg-clip-text text-transparent animate-fade-in-up">
          404
        </p>
        <h1 className="font-display mt-2 text-2xl sm:text-3xl font-bold text-white animate-fade-in-up [animation-delay:100ms]">
          Page not found
        </h1>
        <p className="mt-4 text-sm sm:text-base text-gray-400 animate-fade-in-up [animation-delay:200ms]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-in-up [animation-delay:300ms]">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center rounded-pill bg-gradient-to-r from-brand to-brand-strong px-6 py-3 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            Back to Home
          </Link>
          <a
            href="https://cal.com/mralamin/discovery-call"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-pill border-2 border-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/20 sm:w-auto"
          >
            Book a Call
          </a>
        </div>

        {/* Recovery links for visitors and crawlers landing on a dead URL. */}
        <nav
          aria-label="Site recovery"
          className="mt-6 flex items-center justify-center gap-4 text-xs text-gray-500"
        >
          <Link href="/sitemap.xml" className="transition-colors hover:text-gray-300">
            Sitemap
          </Link>
          <span aria-hidden>·</span>
          <Link href="/docs" className="transition-colors hover:text-gray-300">
            Docs
          </Link>
          <span aria-hidden>·</span>
          <Link href="/llms.txt" className="transition-colors hover:text-gray-300">
            llms.txt
          </Link>
        </nav>
      </div>
    </main>
  );
}
