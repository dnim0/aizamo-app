// File: frontend/src/components/faq/FAQSeoSchema.jsx
// WHY: Client fallback JSON-LD injection; skips if server already injected.
//      No import of ./FAQSchemaData (removed to fix build).

import { useEffect, useRef } from "react";
import { faqItems as defaultItems } from "@/components/faq/faqItems";

function sanitizeUrl(raw) {
  try {
    const u = new URL(raw);
    const strip = new Set(["v", "gclid", "fbclid", "_force_inject", "_no_prerender", "_force_org"]);
    const kept = [];
    u.searchParams.forEach((val, key) => {
      const kl = key.toLowerCase();
      if (strip.has(kl)) return;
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

function toFaqJsonLd(items, pageUrl) {
  const norm = (s) => (s == null ? "" : String(s)).replace(/\s+/g, " ").trim();
  const entities = (items || []).map((it) => {
    const q = it.q ?? it.question ?? it.title ?? "";
    const a = it.a ?? it.answer ?? it.content ?? it.body ?? "";
    return { "@type": "Question", name: norm(q), acceptedAnswer: { "@type": "Answer", text: norm(a) } };
  }).filter(e => e.name && e.acceptedAnswer.text);
  return { "@context": "https://schema.org", "@type": "FAQPage", url: sanitizeUrl(pageUrl), mainEntity: entities };
}

export default function FAQSeoSchema({ items }) {
  const createdRef = useRef(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const id = "aizamo-faq-jsonld";

    // Skip if server already injected JSON-LD or prior client tag exists
    if (document.getElementById(id)) return;
    if (document.querySelector('script[type="application/ld+json"][data-aizamo="faq"]')) return;

    const pageUrl = typeof window !== "undefined" ? window.location.href : "https://www.aizamo.com/resources/faq";
    const data = toFaqJsonLd(items && items.length ? items : defaultItems, pageUrl);

    const script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    script.text = JSON.stringify(data);
    document.head.appendChild(script);
    createdRef.current = true;

    return () => {
      if (createdRef.current && script.parentNode) script.parentNode.removeChild(script);
    };
  }, [items]);

  return null;
}
