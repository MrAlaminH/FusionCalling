"use client";

import { usePathname } from "next/navigation";
import WhatsAppBubble from "@/components/WhatsAppBubble";

/** Global WhatsApp handoff bubble; hidden on the fullscreen /deck presentation. */
export default function WhatsAppLauncher() {
  const pathname = usePathname();
  if (pathname?.startsWith("/deck")) return null;
  return (
    <WhatsAppBubble className="bottom-[max(1.5rem,env(safe-area-inset-bottom))]" />
  );
}
