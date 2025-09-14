// File: frontend/src/seo/FAQJsonLd.jsx
// WHY: Avoid duplicate FAQPage. If server injected (id="aizamo-faq-jsonld"), client renders nothing.

import React from "react";

const toPlain = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

function sanitizeUrl(raw) {
  try {
    const u = new URL(raw);
    const stripExact = new Set(["v", "gclid", "fbclid", "_force_inject", "_no_prerender", "_force_org"]);
    const kept = [];
    u.searchParams.forEach((val, key) => {
      const kl = key.toLowerCase();
      if (stripExact.has(kl)) return;
      if (kl.startsWith("utm_")) return;
      kept.push([key, val]);
    });
    u.search = "";
    for (const [k, v] of kept) u.searchParams.append(k, v);
    return u.toString();
  } catch {
    return raw;
  }
}

export default function FAQJsonLd({ items }) {
  // Skip if server already injected JSON-LD
  if (typeof document !== "undefined") {
    if (document.getElementById("aizamo-faq-jsonld")) return null;
    // Back-compat: skip if older client tag exists
    if (document.querySelector('script[type="application/ld+json"][data-aizamo="faq"]')) return null;
  }

  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://www.aizamo.com";
  const href =
    typeof window !== "undefined" ? window.location.href : `${origin}/resources/faq`;
  const url = sanitizeUrl(href);

  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url,
    mainEntity: (items || [])
      .map(({ q, a, question, answer, title, content, body }) => ({
        "@type": "Question",
        name: toPlain(q ?? question ?? title ?? ""),
        acceptedAnswer: { "@type": "Answer", text: toPlain(a ?? answer ?? content ?? body ?? "") },
      }))
      .filter((x) => x.name && x.acceptedAnswer.text),
  };

  return (
    <script
      id="aizamo-faq-jsonld"
      type="application/ld+json"
      data-aizamo="faq"
      // immediate inline render to match prerender/snapshot timing
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
