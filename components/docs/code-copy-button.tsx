"use client";

import { useCopied } from "@/lib/use-copied";
import { Copy, Check } from "lucide-react";

export default function CodeCopyButton({ code }: { code: string }) {
  const { copied, copy } = useCopied();

  const copyToClipboard = async () => {
    if (!(await copy(code))) console.error("Failed to copy code");
  };

  return (
    <button
      onClick={copyToClipboard}
      className="absolute top-3 right-3 z-10 p-2 bg-zinc-800/90 hover:bg-zinc-700 rounded-lg transition opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
      aria-label="Copy code"
    >
      {copied ? (
        <Check className="w-4 h-4 text-green-400 animate-scale-in" />
      ) : (
        <Copy className="w-4 h-4 text-gray-400" />
      )}
    </button>
  );
}
