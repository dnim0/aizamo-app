// File: frontend/src/seo/StructuredData.jsx
import { useEffect } from "react";

function upsertJsonLd(id, data) {
  const head = document.head || document.getElementsByTagName("head")[0];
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

export default function StructuredData() {
  useEffect(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://www.aizamo.com";
    const LOGO_PATH = "/images/aizamo-logo.png";
    const orgId = `${origin}/#organization`;
    const siteId = `${origin}/#website`;

    const organization = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": orgId,
      name: "AIzamo",
      alternateName: "AIzamo AI Solutions",
      url: origin,
      logo: { "@type": "ImageObject", url: `${origin}${LOGO_PATH}` },
      sameAs: ["https://www.facebook.com/aizamosolutions/"],
      contactPoint: [
        { "@type": "ContactPoint", contactType: "sales", telephone: "+1-403-800-3135", email: "automate@aizamo.com", availableLanguage: ["en"], areaServed: ["US", "CA"] }
      ]
    };

    const website = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": siteId,
      url: origin,
      name: "AIzamo",
      inLanguage: "en",
      publisher: { "@id": orgId }
    };

    upsertJsonLd("aizamo-org-jsonld", organization);
    upsertJsonLd("aizamo-website-jsonld", website);
  }, []);

  return null;
}
