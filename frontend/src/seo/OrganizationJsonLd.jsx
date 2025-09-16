// File: frontend/src/seo/OrganizationJsonLd.jsx

import React from "react";

const toPlain = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

export default function OrganizationJsonLd({
  name = "AIzamo",
  alternateName = "AIzamo AI Solutions",
  url,
  logoUrl = "/images/aizamo-logo.png",
  sameAs = ["https://www.facebook.com/aizamosolutions/"],
  contactPoint = [
    { contactType: "sales", telephone: "+1-403-800-3135", email: "automate@aizamo.com", availableLanguage: ["en"], areaServed: ["US","CA"] },
  ],
}) {
  // De-dup: if server (or another client injector) already added it, skip.
  if (typeof document !== "undefined") {
    if (document.getElementById("aizamo-org-jsonld")) return null;
    if (document.querySelector('script[type="application/ld+json"][data-aizamo="org"]')) return null;
  }

  const origin = typeof window !== "undefined" ? window.location.origin : "https://www.aizamo.com";
  const siteUrl = url || origin;
  const absoluteLogo = /^https?:\/\//i.test(logoUrl) ? logoUrl : `${siteUrl}${logoUrl}`;

  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: toPlain(name),
    alternateName: toPlain(alternateName),
    url: siteUrl,
    logo: { "@type": "ImageObject", url: absoluteLogo },
    sameAs,
    contactPoint: contactPoint.map((cp) => ({ "@type": "ContactPoint", ...cp })),
  };

  return (
    <script
      id="aizamo-org-jsonld"
      type="application/ld+json"
      data-aizamo="org"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
