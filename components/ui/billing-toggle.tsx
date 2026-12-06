"use client";

import { cn } from "@/lib/utils";

export type BillingCycle = "monthly" | "yearly";

export function BillingToggle({
  value,
  onChange,
  className,
}: {
  value: BillingCycle;
  onChange: (value: BillingCycle) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full items-center justify-center pt-7 pb-2", className)}>
      <div
        role="tablist"
        aria-label="Billing cycle"
        className="relative flex w-full max-w-[380px] items-center rounded-full border border-white/10 bg-zinc-900/80 p-2 shadow-premium backdrop-blur"
      >
        {/* Sliding pill — compositor-only transform slide (rigid body, no
            overlap/squeeze). Ease-out, not the drawer curve: a tap response
            must start fast. */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2 rounded-full bg-brand transition-transform duration-200 motion-reduce:transition-none ease-[var(--ease-out)]"
          style={{
            width: "calc(50% - 0.5rem)",
            transform:
              value === "monthly" ? "translateX(0)" : "translateX(100%)",
          }}
        />

        {/* Savings tag rides ABOVE the Yearly half (left-3/4 = its center) so
            ownership is unambiguous: the deal belongs to yearly billing, not
            to whichever side happens to be selected. Gentle pulse keeps it
            from reading as static chrome; motion-reduce turns that off. */}
        <span className="absolute -top-3.5 left-3/4 z-20 -translate-x-1/2 inline-flex whitespace-nowrap items-center rounded-full bg-gradient-to-r from-brand to-brand-strong px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-black shadow-premium animate-pulse motion-reduce:animate-none">
          Save 10%
        </span>

        {(["monthly", "yearly"] as const).map((option) => {
          const active = value === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(option)}
              className={cn(
                "relative z-10 flex flex-1 items-center justify-center rounded-full py-3 px-3 text-base font-semibold capitalize transition-colors duration-200",
                active
                  ? "text-white"
                  : "text-gray-400 hover:text-brand"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
