// File: frontend/src/App.js
import React, { useState, useEffect } from "react";
import "./App.css";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import LogoLoadingScreen from "./components/LogoLoadingScreen";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import RouteSEO from "./seo/RouteSEO";
import StructuredData from "./seo/StructuredData";

// ⬇️ NEW: guarded client-side JSON-LD fallbacks for home
import OrganizationJsonLd from "@/seo/OrganizationJsonLd";
import WebsiteJsonLd from "@/seo/WebsiteJsonLd";

import Home from "@/pages/Home";
import Pricing from "@/pages/Pricing";
import CaseStudies from "@/pages/CaseStudies";
import AboutPage from "@/pages/AboutPage";

import SolutionsIndex from "@/pages/SolutionsIndex";
import SolutionsDetail from "@/pages/SolutionsDetail";

import IndustriesIndex from "@/pages/IndustriesIndex";
import IndustriesDetail from "@/pages/IndustriesDetail";

// Resource pages
import Resources from "./pages/Resources";
import FAQ from "./pages/FAQ";
import Blog from "./pages/Blog";
import Playbooks from "./pages/Playbooks";
import Templates from "./pages/Templates";
import ROICalculator from "./pages/ROICalculator";
import Webinars from "./pages/Webinars";
import HelpCenter from "./pages/HelpCenter";
import ComingSoon from "./pages/ComingSoon";

import GetStarted from "@/pages/GetStarted";
import NotFound from "@/pages/NotFound";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const isHome = location.pathname === "/";

  // Disable browser scroll restoration to prevent scroll position conflicts
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  return (
    <div className="App">
      {isLoading && <LogoLoadingScreen onComplete={() => setIsLoading(false)} />}

      {!isLoading && (
        <>
          <RouteSEO />
          <StructuredData />

          {/* Inject Organization/WebSite JSON-LD only on home; components are self-deduping */}
          {isHome && (
            <>
              <OrganizationJsonLd />
              <WebsiteJsonLd />
            </>
          )}

          <Navigation />
          <ScrollToTop />

          <main className={isHome ? "" : "pt-24"}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/get-started" element={<GetStarted />} />
              <Route path="/solutions" element={<SolutionsIndex />} />
              <Route path="/solutions/:slug" element={<SolutionsDetail />} />
              <Route path="/industries" element={<IndustriesIndex />} />
              <Route path="/industries/:slug" element={<IndustriesDetail />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/about" element={<AboutPage />} />
              
              {/* Resource routes */}
              <Route path="/resources" element={<Resources />} />
              <Route path="/resources/faq" element={<FAQ />} />
              <Route path="/resources/blog" element={<Blog />} />
              <Route path="/resources/playbooks" element={<Playbooks />} />
              <Route path="/resources/templates" element={<Templates />} />
              <Route path="/resources/roi-calculator" element={<ROICalculator />} />
              <Route path="/resources/webinars" element={<Webinars />} />
              <Route path="/resources/help-center" element={<HelpCenter />} />
              
              {/* Coming soon page */}
              <Route path="/coming-soon" element={<ComingSoon />} />
              
              {/* Redirects */}
              <Route path="/get-proposal" element={<Navigate to="/get-started" replace />} />
              <Route path="/contact" element={<Navigate to="/get-started" replace />} />
              
              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}