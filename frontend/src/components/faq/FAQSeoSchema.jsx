// frontend/src/components/faq/FAQSeoSchema.jsx
// WHY: Avoid duplicate FAQPage — skip if server already injected (id="aizamo-faq-jsonld").

import { useEffect, useRef } from "react";
import FAQ_SCHEMA from "./FAQSchemaData";

export default function FAQSeoSchema({ data }) {
  const createdRef = useRef(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const id = "aizamo-faq-jsonld";

    // If server-side injection exists, do nothing.
    if (document.getElementById(id)) return;

    // Inject one JSON-LD script.
    const script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    script.text = JSON.stringify(data || FAQ_SCHEMA);
    document.head.appendChild(script);
    createdRef.current = true;

    // Clean up only if this component created the tag.
    return () => {
      if (createdRef.current && script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [data]);

  return null;
}
