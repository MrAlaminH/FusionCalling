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
    <div className={cn("flex items-center justify-center py-1.5", className)}>
      <div
        role="tablist"
        aria-label="Billing cycle"
        className="relative flex w-full max-w-[320px] items-center rounded-full border border-white/10 bg-zinc-900/80 p-1.5 shadow-premium backdrop-blur"
      >
        {/* Sliding pill — compositor-only transform slide (rigid body, no
            overlap/squeeze). Ease-out, not the drawer curve: a tap response
            must start fast. */}
        <div
          aria-hidden="true"
          className="absolute top-1.5 bottom-1.5 left-1.5 rounded-full bg-brand transition-transform duration-200 motion-reduce:transition-none ease-[var(--ease-out)]"
          style={{
            width: "calc(50% - 0.375rem)",
            transform:
              value === "monthly" ? "translateX(0)" : "translateX(100%)",
          }}
        />

        {/* Savings tag straddles the pill's top-right border instead of
            living inside the Yearly button — it can never crowd or clip the
            labels (the old inline badge bled past the rounded end), and it
            stays visible whichever side is selected. */}
        <span className="absolute -top-3 right-6 z-20 inline-flex items-center rounded-full bg-gradient-to-r from-brand to-brand-strong px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-black shadow-premium">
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
                "relative z-10 flex flex-1 items-center justify-center rounded-full py-2.5 px-2 text-sm font-semibold capitalize transition-colors duration-200",
                active
                  ? "text-white"
                  : "text-gray-400 hover:text-gray-200"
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
