// File: frontend/src/seo/RouteSEO.jsx
import React, { useMemo } from "react";
import { useLocation } from "react-router-dom";
import routesMeta from "./routesMeta";
import HeadManager from "./HeadManager";

function pickMeta(pathname) {
  let winner = null;
  let maxLen = -1;
  for (const key of Object.keys(routesMeta)) {
    if (pathname === key || pathname.startsWith(key + "/") || key === "/") {
      if (key.length > maxLen) {
        winner = routesMeta[key];
        maxLen = key.length;
      }
    }
  }
  return winner || {};
}

export default function RouteSEO() {
  const { pathname } = useLocation();
  const meta = useMemo(() => pickMeta(pathname), [pathname]);
  const origin = typeof window !== "undefined" ? window.location.origin : "https://www.aizamo.com";
  const canonical = `${origin}${pathname}`.replace(/\/+$/, "") || origin;

  return <HeadManager title={meta.title} description={meta.description} canonical={canonical} image={meta.image} imageWidth={meta.imageWidth} imageHeight={meta.imageHeight} />;
}
