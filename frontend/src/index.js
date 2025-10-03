// File: frontend/src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";

/* Prevent stale UI: unregister Service Workers, clear caches, reload once with cache-buster. */
async function cleanupStaleShell() {
  // Skip cleanup during react-snap pre-rendering
  if (navigator.userAgent === 'ReactSnap') return;
  
  try {
    if ("serviceWorker" in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
    }
    if (window.caches?.keys) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
    if (!sessionStorage.getItem("__sw_cleanup_done__")) {
      sessionStorage.setItem("__sw_cleanup_done__", "1");
      const u = new URL(window.location.href);
      u.searchParams.set("v", String(Date.now()));
      window.location.replace(u.toString());
      return;
    }
  } catch {}
}
void cleanupStaleShell();

const rootElement = document.getElementById("root");

// Use hydrate for react-snap compatibility
if (rootElement.hasChildNodes()) {
  ReactDOM.hydrateRoot(
    rootElement,
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
} else {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
}