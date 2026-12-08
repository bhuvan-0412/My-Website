"use client";

import { useState } from "react";
import { site } from "@/data/site";

/** Copies the email address, for visitors whose browser has no mail app set up. */
export default function CopyEmail({ className = "pill pill--ghost-light" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
        } catch {
          // Older browsers: fall back to a hidden textarea.
          const t = document.createElement("textarea");
          t.value = site.email;
          t.style.position = "fixed";
          t.style.opacity = "0";
          document.body.appendChild(t);
          t.select();
          document.execCommand("copy");
          t.remove();
        }
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }}
    >
      <span aria-live="polite">{copied ? "Copied ✓" : "Copy email"}</span>
    </button>
  );
}
