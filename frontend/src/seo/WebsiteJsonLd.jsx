// File: frontend/src/seo/WebsiteJsonLd.jsx
// WHY: Client fallback for WebSite JSON-LD; de-dupes with server tag.
// ------------------------------
import React from "react";

export default function WebsiteJsonLd({ url, name = "AIzamo", language = "en" }) {
  // De-dup: if server (or another client injector) already added it, skip.
  if (typeof document !== "undefined") {
    if (document.getElementById("aizamo-website-jsonld")) return null;
    if (document.querySelector('script[type="application/ld+json"][data-aizamo="website"]')) return null;
  }

  const origin = typeof window !== "undefined" ? window.location.origin : "https://www.aizamo.com";
  const siteUrl = url || origin;

  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name,
    inLanguage: language,
    publisher: { "@id": `${siteUrl}/#organization` },
  };

  return (
    <script
      id="aizamo-website-jsonld"
      type="application/ld+json"
      data-aizamo="website"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
