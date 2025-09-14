// File: frontend/src/seo/FAQJsonLd.jsx
import { useEffect } from "react";

function upsertJsonLd(id, data) {
  const head = document.head;
  let script = document.getElementById(id);
  const json = JSON.stringify(data);
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    head.appendChild(script);
  }
  if (script.textContent !== json) script.textContent = json;
}

const toPlain = (s) => String(s).replace(/\s+/g, " ").trim();

export default function FAQJsonLd({ items }) {
  useEffect(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://www.aizamo.com";
    const url = typeof window !== "undefined" ? window.location.href : `${origin}/resources/faq`;

    const data = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: toPlain(q), acceptedAnswer: { "@type": "Answer", text: toPlain(a) } })),
      url
    };

    upsertJsonLd("aizamo-faq-jsonld", data);
  }, [items]);

  return null;
}
