"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  CircleHelp,
  Newspaper,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/theme-toggle";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Showcase", href: "/#show-case" },
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/pricing" },
];

// Secondary destinations grouped under the "More" dropdown to keep the
// desktop navbar uncluttered. New sections can simply be appended here.
// Each item carries an icon so the row reads as a clickable card, not text.
const MORE_LINKS: {
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    label: "Blog",
    href: "/blog",
    description: "Guides & insights",
    icon: Newspaper,
  },
  {
    label: "Docs",
    href: "/docs",
    description: "Platform documentation",
    icon: BookOpen,
  },
  // The /faq hub, not the homepage section — the hub needs the internal links.
  {
    label: "FAQs",
    href: "/faq",
    description: "Common questions",
    icon: CircleHelp,
  },
  {
    label: "About",
    href: "/about",
    description: "Who we are",
    icon: Users,
  },
];

const CONTACT_URL = "https://cal.com/mralamin/discovery-call";

interface NavbarProps {
  /** Mount the light/dark theme toggle. Only landing pages with a
      [data-theme-scope] should enable it — other routes have no light
      palette yet, so the control stays off by default. */
  themeToggle?: boolean;
}

const Navbar = ({ themeToggle = false }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // AT-facing mirror of the More dropdown's CSS hover/focus state: the panel
  // opens via `group-hover`/`group-focus-within` classes, and without this
  // the trigger would announce `aria-expanded="false"` while it is open.
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstItemRef = useRef<HTMLAnchorElement>(null);

  const toggleMenu = () => setIsMenuOpen((v) => !v);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    if (isMenuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isMenuOpen]);

  // Close on Escape + click-outside + focus management.
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    const t = setTimeout(() => firstItemRef.current?.focus(), 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      clearTimeout(t);
    };
  }, [isMenuOpen]);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-zinc-950/70 px-4 py-2.5 shadow-premium backdrop-blur-xl sm:px-5">
        {/* Brand */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo.webp"
              alt="Fusion Calling logo"
              width={36}
              height={36}
              priority
              fetchPriority="high"
              className="cursor-pointer"
            />
            <span className="text-lg font-bold tracking-tight text-white sm:text-xl">
              Fusion{" "}
              <span className="text-brand-strong">Calling</span>
            </span>
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-1.5 lg:hidden">
          {themeToggle && (
            <ThemeToggle className="rounded-full border border-white/15 text-white transition-colors duration-200 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-brand focus:outline-none" />
          )}
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex items-center p-2.5 text-gray-200 transition-colors hover:bg-white/10 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            aria-controls="mobile-menu"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={toggleMenu}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Hamburger↔X morph: both paths crossfade + rotate in place */}
              <path
                className={cn(
                  "origin-center transition-[opacity,transform] duration-200 [transform-box:fill-box]",
                  isMenuOpen ? "rotate-45 opacity-0" : "rotate-0 opacity-100"
                )}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path
                className={cn(
                  "origin-center transition-[opacity,transform] duration-200 [transform-box:fill-box]",
                  isMenuOpen ? "rotate-0 opacity-100" : "-rotate-45 opacity-0"
                )}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Desktop nav */}
        <div className="hidden lg:flex lg:items-center lg:gap-1">
          <ul className="flex flex-row items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={cn(
                    "block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                    item.label === "Home"
                      ? "text-brand-strong"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {/* More dropdown — opens on hover and when focused via keyboard.
                Pointer/focus handlers only feed isMoreOpen for aria-expanded;
                the open mechanic itself stays the CSS group-hover machine. */}
            <li
              className="group relative"
              onPointerEnter={() => setIsMoreOpen(true)}
              onPointerLeave={() => setIsMoreOpen(false)}
              onFocus={() => setIsMoreOpen(true)}
              // Bubbling focusout: moving focus between the trigger and a
              // dropdown link fires blur first — only close when focus left
              // the whole list item, or aria-expanded flickers mid-traversal.
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setIsMoreOpen(false);
                }
              }}
            >
              <button
                type="button"
                aria-expanded={isMoreOpen}
                className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-gray-300 transition-colors duration-200 hover:bg-white/5 hover:text-white group-focus-within:bg-white/5 group-focus-within:text-white group-hover:text-white cursor-pointer"
              >
                More
                <ChevronDown
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                  aria-hidden="true"
                />
              </button>
              {/* Invisible hover bridge so the pointer can travel from the
                  trigger to the panel without the dropdown closing */}
              <div
                className="absolute left-0 top-full hidden h-2 w-full group-hover:block group-focus-within:block"
                aria-hidden="true"
              />
              <div className="invisible absolute left-0 top-[calc(100%+0.5rem)] z-50 w-60 translate-y-1 opacity-0 transition-[visibility,opacity,transform] duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <ul className="rounded-2xl border border-white/10 bg-zinc-950/95 p-2 shadow-premium-lg backdrop-blur-xl">
                  {MORE_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="group/item flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-200 hover:bg-white/5 focus:bg-white/5 focus:outline-none"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-brand-strong transition-colors duration-200 group-hover/item:border-brand/40 group-hover/item:bg-brand/10 group-hover/item:text-brand">
                          <item.icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-gray-200 transition-colors duration-200 group-hover/item:text-white">
                            {item.label}
                          </span>
                          <span className="block text-xs text-gray-500">
                            {item.description}
                          </span>
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-gray-500 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2">
          {themeToggle && (
            <ThemeToggle className="rounded-full border border-white/15 text-white transition-colors duration-200 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-brand focus:outline-none" />
          )}
          <Link
            href="/whitelabel"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-transparent px-4 py-2 text-sm font-medium text-white transition duration-200 hover:bg-white/5"
          >
            Partner Program
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand to-brand-strong px-5 py-2 text-sm font-medium text-black shadow-lg shadow-brand/25 transition duration-200 active:duration-150 hover:from-brand-light hover:to-brand active:scale-[0.98]"
          >
            Book a Demo
          </Link>
        </div>
      </div>

      {/* Mobile dropdown — kept mounted so closing plays the exit transition;
          `invisible` (flipped at transition end) drops it from the tab order. */}
      <div
        ref={menuRef}
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        className={cn(
          "absolute inset-x-3 top-full mt-2 origin-top rounded-3xl border border-white/10 bg-zinc-950/95 p-4 shadow-premium-lg backdrop-blur-xl lg:hidden",
          "transition-[opacity,transform,visibility] duration-200 ease-[var(--ease-out)]",
          isMenuOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-[0.98] opacity-0"
        )}
      >
          <ul className="flex flex-col space-y-1">
            {[...NAV_LINKS, ...MORE_LINKS].map((item, i) => (
              <li key={item.label}>
                <Link
                  ref={i === 0 ? firstItemRef : undefined}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "block rounded-xl px-4 py-3 font-medium transition duration-200 active:scale-[0.98]",
                    item.label === "Home"
                      ? "bg-brand/10 text-brand-strong"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-4 space-y-2 border-t border-white/10 pt-4">
              <Link
                href="/whitelabel"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-3 font-medium text-white transition duration-200 active:duration-150 hover:bg-white/5 active:scale-[0.98]"
              >
                Partner Program
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-xl bg-gradient-to-r from-brand to-brand-strong px-4 py-3 font-medium text-black shadow-lg shadow-brand/25 transition duration-200 active:duration-150 hover:from-brand-light hover:to-brand active:scale-[0.98]"
              >
                Book a Demo
              </a>
            </li>
          </ul>
        </div>
    </nav>
  );
};

export default Navbar;
