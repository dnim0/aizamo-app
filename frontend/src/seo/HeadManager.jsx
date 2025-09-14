// File: frontend/src/seo/HeadManager.jsx
import { useEffect, useRef } from "react";

function ensureMeta({ key, value, attr = "name" }) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    el.setAttribute("data-aizamo-seo", "1");
    document.head.appendChild(el);
  }
  el.setAttribute("content", String(value));
}

function ensureLink({ rel, href }) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    el.setAttribute("data-aizamo-seo", "1");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function HeadManager({ title, description, canonical, image, imageWidth, imageHeight, noindex = false, siteName = "AIzamo" }) {
  const prevTitle = useRef(document.title);

  useEffect(() => {
    const fullTitle = title ? `${title} · ${siteName}` : siteName;
    document.title = fullTitle;

    if (description) ensureMeta({ key: "description", value: description });
    if (canonical) ensureLink({ rel: "canonical", href: canonical });

    ensureMeta({ key: "og:site_name", value: siteName, attr: "property" });
    ensureMeta({ key: "og:type", value: "website", attr: "property" });
    ensureMeta({ key: "og:title", value: fullTitle, attr: "property" });
    if (description) ensureMeta({ key: "og:description", value: description, attr: "property" });
    if (canonical) ensureMeta({ key: "og:url", value: canonical, attr: "property" });
    if (image) {
      ensureMeta({ key: "og:image", value: image, attr: "property" });
      if (imageWidth) ensureMeta({ key: "og:image:width", value: imageWidth, attr: "property" });
      if (imageHeight) ensureMeta({ key: "og:image:height", value: imageHeight, attr: "property" });
    }

    ensureMeta({ key: "twitter:card", value: image ? "summary_large_image" : "summary" });
    ensureMeta({ key: "twitter:title", value: fullTitle });
    if (description) ensureMeta({ key: "twitter:description", value: description });
    if (image) ensureMeta({ key: "twitter:image", value: image });

    if (noindex) ensureMeta({ key: "robots", value: "noindex,nofollow" });

    return () => {
      document.querySelectorAll("meta[data-aizamo-seo='1'], link[data-aizamo-seo='1']").forEach((n) => n.remove());
      document.title = prevTitle.current;
    };
  }, [title, description, canonical, image, imageWidth, imageHeight, noindex, siteName]);

  return null;
}
