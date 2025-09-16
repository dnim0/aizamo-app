// File: frontend/src/seo/BreadcrumbJsonLd.jsx
// WHY: Emits BreadcrumbList JSON-LD; de-dupes via scripted id.
import React from "react";

function absUrl(pathOrUrl, origin) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${origin}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

export default function BreadcrumbJsonLd({
  items = [
    { name: "Home", item: "/" },
    { name: "Resources", item: "/resources" },
    { name: "FAQ", item: "/resources/faq" },
  ],
  id = "aizamo-breadcrumb-jsonld",
}) {
  if (typeof document !== "undefined") {
    if (document.getElementById(id)) return null;
    if (document.querySelector('script[type="application/ld+json"][data-aizamo="breadcrumb"]')) return null;
  }

  const origin = typeof window !== "undefined" ? window.location.origin : "https://www.aizamo.com";
  const list = items.map((it, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: String(it.name ?? "").trim(),
    item: absUrl(String(it.item ?? "/"), origin),
  }));

  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list,
  };

  return (
    <script
      id={id}
      type="application/ld+json"
      data-aizamo="breadcrumb"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
