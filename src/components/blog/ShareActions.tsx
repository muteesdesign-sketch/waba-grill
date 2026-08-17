"use client";

import { useState } from "react";

export function ShareActions({ slug, title }: { slug: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const url = `https://www.wabagrill.com/blog/${slug}`;

  const shareLinks = {
    email: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Read this article: ${url}`)}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title} ${url}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="rounded-full border border-black/10 bg-white px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink transition hover:border-brand hover:text-brand"
        aria-label={`Copy ${title} link`}
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <a
        href={shareLinks.email}
        target="_blank"
        rel="noreferrer"
        className="rounded-full border border-black/10 bg-white px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink transition hover:border-brand hover:text-brand"
        aria-label={`Share ${title} by email`}
      >
        Email
      </a>
      <a
        href={shareLinks.x}
        target="_blank"
        rel="noreferrer"
        className="rounded-full border border-black/10 bg-white px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink transition hover:border-brand hover:text-brand"
        aria-label={`Share ${title} on X`}
      >
        X
      </a>
      <a
        href={shareLinks.facebook}
        target="_blank"
        rel="noreferrer"
        className="rounded-full border border-black/10 bg-white px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink transition hover:border-brand hover:text-brand"
        aria-label={`Share ${title} on Facebook`}
      >
        FB
      </a>
    </div>
  );
}
