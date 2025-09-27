// File: src/pages/GetStarted.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Send,
  Calendar,
  CheckCircle,
  Shield,
  BadgeCheck,
  BookOpen,
  Clock,
  Lock,
  Users,
  Target,
  Mail,
  Phone,
  MapPin,
  Zap,
  Award,
  TrendingUp,
  ArrowRight,
  Star,
} from "lucide-react";
import CalendlyButton from "../components/CalendlyButton";
import ThankYouModal from "../components/ThankYouModal";
import CTAButton from "../components/CTAButton";
import { mockData } from "../data/mock";

/* ----------------------------- helpers ----------------------------- */
const onlyDigits = (s) => (s || "").replace(/\D/g, "");
const formatUSPhone = (value) => {
  const s = String(value || "").trim();
  if (s.startsWith("+")) return s;
  const d = onlyDigits(s).slice(0, 10);
  const len = d.length;
  if (len === 0) return "";
  if (len < 4) return `(${d}`;
  if (len < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6, 10)}`;
};

// API base resolver
const getApiBase = () => {
  if (typeof window !== "undefined" && window.__API_BASE__)
    return String(window.__API_BASE__).trim();
  const vite =
    (typeof import.meta !== "undefined" &&
      import.meta.env &&
      import.meta.env.VITE_API_BASE) ||
    "";
  const cra =
    (typeof process !== "undefined" &&
      process.env &&
      process.env.REACT_APP_BACKEND_URL) ||
    "";
  return String(vite || cra || "").trim();
};

// build URL
const joinUrl = (base, path) => {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (!base) return p;
  const b = base.endsWith("/") ? base.slice(0, -1) : base;
  return `${b}${p}`;
};

// analytics
const track = (name, params = {}) => {
  try {
    const page = typeof window !== "undefined" ? window.location.pathname : "";
    const common = { page, ...params };
    if (typeof window !== "undefined") {
      window.gtag?.("event", name, {
        ...common,
        debug_mode: window.location.search.includes("debug=1"),
      });
      window.plausible?.(name, { props: common });
      window.posthog?.capture?.(name, common);
    }
  } catch {}
};

const STORAGE_KEY = "aizamo:get-started";

// Prefill data parser
const getPrefillData = () => {
  if (typeof window === "undefined") return {};
  
  const params = new URLSearchParams(window.location.search);
  const prefillData = {};
  
  // Handle different prefill sources
  const source = params.get('source');
  const module = params.get('module');
  const package_type = params.get('package');
  const industry = params.get('industry');
  
  if (source === 'core-modules' && module) {
    prefillData.service = `Individual Module: ${decodeURIComponent(module)}`;
    prefillData.message = `I'm interested in the ${decodeURIComponent(module)} module. Please provide more details about implementation and pricing.`;
    prefillData.source = 'core-modules';
  } else if (source === 'pricing' && package_type && industry) {
    // NOTE: This may not match an <option> exactly; a mapping effect below fixes it.
    prefillData.service = `${decodeURIComponent(package_type)} Package - ${decodeURIComponent(industry)}`;
    prefillData.message = `I'm interested in the ${decodeURIComponent(package_type)} package for my ${decodeURIComponent(industry)} business. Please send me a detailed proposal.`;
    prefillData.source = 'pricing-packages';
  } else if (source === 'pricing' && package_type) {
    prefillData.service = `${decodeURIComponent(package_type)} Package`;
    prefillData.message = `I'm interested in the ${decodeURIComponent(package_type)} package. Please provide more information about what's included and next steps.`;
    prefillData.source = 'pricing-packages';
  }
  
  // Add other URL parameters
  prefillData.utm_source = params.get('utm_source') || '';
  prefillData.utm_medium = params.get('utm_medium') || '';
  prefillData.utm_campaign = params.get('utm_campaign') || '';
  
  return prefillData;
};

/* ----------------------------- component ----------------------------- */
const GetStarted = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
    budget: "",
    timeline: "",
    website: "",
    hearAbout: "",
    source: "get-started",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    consent: true,
    hp: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [showThanks, setShowThanks] = useState(false);
  const [debugInfo, setDebugInfo] = useState(null);

  const debugMode =
    typeof window !== "undefined" && window.location.search.includes("debug=1");
  const firstInteractTsRef = useRef(null);

  // options
  const serviceField = mockData?.contactFields?.find((f) => f?.name === "service");
  const baseServiceOptions = Array.isArray(serviceField?.options)
    ? serviceField.options
    : [];
  
  // Add core module options to service dropdown
  const coreModuleOptions = [
    "Individual Module: Starter Automation Trial ($497)",
    "Individual Module: AI Agents (Chat & Phone) ($1,497)",
    "Individual Module: Lead Response System ($897)", 
    "Individual Module: Professional Website + Lead Capture ($1,297)",
    "Individual Module: Appointment Automation ($697)",
    "Individual Module: Review Generation Engine ($597)",
    "Individual Module: Multi-Channel Nurture ($997)",
    "Individual Module: Team Management & Routing ($1,097)",
    "Individual Module: Marketing Attribution & Analytics ($797)"
  ];
  
  // Add package options to service dropdown
  const packageOptions = [
    "Real Estate - Pilot Package ($497 one-time)",
    "Real Estate - Starter Package ($1,000 setup + $300/month)",
    "Real Estate - Growth Package ($1,400 setup + $600/month)",
    "Real Estate - Scale Package ($2,000 setup + $1,000/month)",
    "Home Services - Pilot Package ($497 one-time)",
    "Home Services - Starter Package ($1,000 setup + $300/month)",
    "Home Services - Growth Package ($1,400 setup + $600/month)", 
    "Home Services - Scale Package ($2,000 setup + $1,000/month)",
    "Childcare & Education - Pilot Package ($497 one-time)",
    "Childcare & Education - Starter Package ($1,000 setup + $300/month)",
    "Childcare & Education - Growth Package ($1,400 setup + $600/month)",
    "Childcare & Education - Scale Package ($2,000 setup + $1,000/month)"
  ];
  
  // General service options for those who don't fit the specific packages
  const generalOptions = [
    "Custom AI Automation Solution",
    "Website Design & Development",
    "CRM Integration & Setup",
    "Marketing Automation Strategy",
    "Business Process Optimization",
    "Other - Please specify in message"
  ];
  
  const serviceOptions = [...packageOptions, ...coreModuleOptions, ...generalOptions];
  
  const budgetOptions = [
    "Exploring / Not sure",
    "Under $2,500",
    "$2,500 — $5,000",
    "$5,000 — $15,000",
    "$15,000+",
  ];
  const timelineOptions = ["ASAP", "2—4 weeks", "1—3 months", "3+ months"];

  // validation
  const emailStr = (formData.email || "").trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isEmailValid = emailPattern.test(emailStr);
  const showEmailHint = emailStr.length > 0 && !isEmailValid;
  const isMessageValid = (formData.message || "").trim().length >= 2;
  const isFormValid =
    ["firstName", "lastName", "service"].every(
      (k) => (formData[k] || "").trim().length > 0
    ) &&
    isEmailValid &&
    isMessageValid &&
    !!formData.consent;

  // effects
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const storedData = raw ? JSON.parse(raw) : {};
      const prefillData = getPrefillData();
      
      setFormData((prev) => ({ 
        ...prev, 
        ...storedData,
        ...prefillData // Prefill data takes precedence
      }));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      const usp = new URLSearchParams(window.location.search);
      setFormData((prev) => ({
        ...prev,
        utm_source: usp.get("utm_source") || prev.utm_source,
        utm_medium: usp.get("utm_medium") || prev.utm_medium,
        utm_campaign: usp.get("utm_campaign") || prev.utm_campaign,
      }));
    } catch {}
  }, []);

  // ---- PREFILL MAPPING FIX ----
  // Ensures the "service" string from URL actually matches one of the <select> options.
  useEffect(() => {
    try {
      // Do not override if already set (e.g., from localStorage or previous prefill)
      if ((formData.service || "").trim()) return;

      const usp = new URLSearchParams(window.location.search);
      const source = (usp.get("source") || "").toLowerCase();
      const pkg = usp.get("package");      // "Starter", "Growth", "Pilot", "Scale", "Custom Proposal"
      const industry = usp.get("industry"); // "Real Estate", "Home Services", "Childcare & Education"

      // Handle bottom CTA: source=industry (custom proposal)
      if (source === "industry") {
        const mapped = "Custom AI Automation Solution";
        setFormData((prev) => ({
          ...prev,
          service: mapped,
          message:
            prev.message ||
            (industry
              ? `I'm interested in a custom proposal for our ${industry} business. Please send details.`
              : "I'm interested in a custom proposal. Please send details."),
          source: "industry",
        }));
        return;
      }

      // Handle package CTAs: source=pricing
      if (source === "pricing" && pkg) {
        // Special case: "Custom Proposal" passed via package
        if (pkg.toLowerCase() === "custom proposal") {
          const mapped = "Custom AI Automation Solution";
          setFormData((prev) => ({
            ...prev,
            service: mapped,
            message:
              prev.message ||
              (industry
                ? `I'm interested in a custom proposal for our ${industry} business. Please send details.`
                : "I'm interested in a custom proposal. Please send details."),
            source: "pricing-packages",
          }));
          return;
        }

        // Try to match real option like: "Real Estate - Starter Package (…)"
        const prefix = industry
          ? `${industry} - ${pkg} Package`
          : `${pkg} Package`;

        const match = serviceOptions.find((opt) => opt.startsWith(prefix));
        if (match) {
          setFormData((prev) => ({
            ...prev,
            service: match,
            message:
              prev.message ||
              (industry
                ? `I'm interested in the ${pkg} package for my ${industry} business. Please send me a detailed proposal.`
                : `I'm interested in the ${pkg} package. Please provide more information about what's included and next steps.`),
            source: "pricing-packages",
          }));
        }
      }
    } catch {}
    // Re-run if "service" becomes empty again; otherwise run once.
  }, [formData.service]); 
  // ---- /PREFILL MAPPING FIX ----

  useEffect(() => {
    try {
      const toSave = { ...formData };
      delete toSave.hp;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {}
  }, [formData]);

  // handlers
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (!firstInteractTsRef.current) firstInteractTsRef.current = Date.now();
    if (name === "phone") {
      setFormData((prev) => ({ ...prev, phone: formatUSPhone(value) }));
      return;
    }
    if (type === "checkbox") {
      setFormData((prev) => ({ ...prev, [name]: checked }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhonePaste = (e) => {
    const clip =
      (e.clipboardData || window.clipboardData)?.getData("text") || "";
    e.preventDefault();
    if (!firstInteractTsRef.current) firstInteractTsRef.current = Date.now();
    setFormData((prev) => ({ ...prev, phone: formatUSPhone(clip) }));
  };

  const handleCalendlyClick = () => {
    track("calendly_click", {
      utm_source: formData.utm_source,
      utm_medium: formData.utm_medium,
      utm_campaign: formData.utm_campaign,
      service: formData.service || "(none)",
      location: "get-started-sidebar",
    });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");
    setDebugInfo(null);

    const now = Date.now();
    const ttc_ms = firstInteractTsRef.current ? now - firstInteractTsRef.current : null;
    const page_path = typeof window !== "undefined" ? window.location.pathname : "";
    const referrer = typeof document !== "undefined" ? document.referrer : "";
    const user_agent = typeof navigator !== "undefined" ? navigator.userAgent : "";

    const endpoint = joinUrl(getApiBase(), "/api/contact");
    const isBot = !!formData.hp || (ttc_ms !== null && ttc_ms < 4000);

    let respStatus = null;
    let respBodyPreview = "";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...formData,
          ttc_ms,
          page_path,
          referrer,
          user_agent,
          is_bot_flag: isBot,
        }),
      });

      respStatus = response.status;
      const contentType = response.headers.get("content-type") || "";

      let data = null;
      if (contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        respBodyPreview = text.slice(0, 200);
        try {
          data = JSON.parse(text);
        } catch {
          throw new Error(
            `Non-JSON response (status ${response.status}). Body starts with: ${respBodyPreview}`
          );
        }
      }

      if (!response.ok)
        throw new Error((data && (data.detail || data.error)) || `HTTP ${response.status}`);
      if (!data?.success) throw new Error("Unexpected response from server (missing success=true).");

      setIsSubmitting(false);
      setSubmitMessage("Thanks! We received your message.");
      setShowThanks(true);

      track("contact_submit_success", {
        utm_source: formData.utm_source,
        utm_medium: formData.utm_medium,
        utm_campaign: formData.utm_campaign,
        service: formData.service || "(none)",
        budget: formData.budget || "(none)",
        timeline: formData.timeline || "(none)",
        ttc_ms,
        bot_flag: isBot ? 1 : 0,
      });

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        phone: "",
        service: "",
        message: "",
        budget: "",
        timeline: "",
        website: "",
        hearAbout: "",
        source: "get-started",
        utm_source: "",
        utm_medium: "",
        utm_campaign: "",
        consent: true,
        hp: "",
      });

      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
      firstInteractTsRef.current = null;

      setTimeout(() => setSubmitMessage(""), 6000);
    } catch (error) {
      console.error("Form submission error:", error);
      setIsSubmitting(false);
      setSubmitMessage(
        `Error: ${error.message}. Please try again or contact us directly at automate@aizamo.com`
      );
      if (debugMode) {
        setDebugInfo({ endpoint, status: respStatus, preview: respBodyPreview });
      }
      setTimeout(() => setSubmitMessage(""), 10000);
      track("contact_submit_error", {
        message: String(error?.message || error),
        endpoint,
        status: respStatus || "(none)",
      });
    }
  };

  const prefillName = useMemo(
    () => `${formData.firstName} ${formData.lastName}`.trim(),
    [formData.firstName, formData.lastName]
  );
  const calendlyUrl =
    "https://calendly.com/dnizamov/aizamo-website-appointment-booking";
  const pageUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "https://www.aizamo.com/get-started";

  // JSON-LD
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AIzamo",
    url: "https://www.aizamo.com/",
    logo: "https://www.aizamo.com/static/brand/logo.png",
    sameAs: ["https://www.linkedin.com/company/aizamo", "https://x.com/aizamo"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        areaServed: "US",
        availableLanguage: ["en"],
        email: "automate@aizamo.com",
      },
    ],
  };

  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: pageUrl,
    name: "Get Started - Contact AIzamo",
    breadcrumb: "Get Started",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How soon can we start?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Typically within 1—2 weeks after scoping. We'll confirm timeline on our first call.",
        },
      },
      {
        "@type": "Question",
        name: "Do you work with our stack?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most likely. We integrate with popular CRMs, ERPs, data tools, and custom systems.",
        },
      },
      {
        "@type": "Question",
        name: "Can you sign an NDA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes—our privacy-first approach includes NDA on request prior to deep scoping.",
        },
      },
    ],
  };

  return (
    <>
      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Debug banner */}
      {debugMode && debugInfo && (
        <div className="container mt-4">
          <pre
            className="p-3 rounded-lg overflow-auto text-xs"
            style={{ background: "#fff4f4", border: "1px solid #fca5a5", color: "#7f1d1d" }}
          >{`[DEBUG] contact POST failed
endpoint: ${debugInfo.endpoint}
status: ${debugInfo.status}
body preview: ${debugInfo.preview}`}</pre>
        </div>
      )}

      <ThankYouModal
        open={showThanks}
        onClose={() => setShowThanks(false)}
        name={prefillName}
        calendlyUrl={calendlyUrl}
        prefillName={prefillName}
        prefillEmail={formData.email}
      />

      {/* HERO SECTION */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(219, 193, 172, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(150, 114, 89, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(236, 224, 209, 0.4) 0%, transparent 50%),
            linear-gradient(135deg, var(--cream) 0%, var(--light-brown) 100%)
          `,
        }}
      >
        {/* Floating Elements */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute top-20 left-20 w-64 h-64 rounded-full"
            style={{ background: "linear-gradient(45deg, var(--medium-brown), transparent)" }}
          />
          <div
            className="absolute bottom-20 right-20 w-48 h-48 rounded-full"
            style={{ background: "linear-gradient(135deg, var(--dark-brown), transparent)" }}
          />
        </div>

        <div className="container mx-auto px-6 py-32 text-center relative z-10">
          <div className="max-w-5xl mx-auto">
            {/* Premium Badge */}
            <div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 mb-8 backdrop-blur-sm"
              style={{ borderColor: "var(--medium-brown)", backgroundColor: "rgba(255,255,255,0.8)" }}
            >
              <Award size={20} style={{ color: "var(--medium-brown)" }} />
              <span className="text-sm font-semibold" style={{ color: "var(--darkest-brown)" }}>
                Enterprise AI Automation
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-snug">
              <span className="block" style={{ color: "var(--darkest-brown)" }}>
                Transform Your
              </span>
              <span
                className="block"
                style={{
                  background: `linear-gradient(135deg, var(--medium-brown) 0%, var(--dark-brown) 100%)`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "var(--medium-brown)",
                  paddingBottom: "0.1em",
                }}
              >
                Business Intelligence
              </span>
            </h1>

            <p
              className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Partner with our elite AI automation team to scale operations, accelerate growth,
              and unlock competitive advantages through intelligent systems.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 mb-12 opacity-75">
              <div className="flex items-center gap-2">
                <TrendingUp size={18} style={{ color: "var(--medium-brown)" }} />
                <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                  340% Avg ROI
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} style={{ color: "var(--medium-brown)" }} />
                <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                  24hr Response
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={18} style={{ color: "var(--medium-brown)" }} />
                <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                  Enterprise Security
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Star size={18} style={{ color: "var(--medium-brown)" }} />
                <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                  100% Satisfaction
                </span>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="animate-bounce">
              <ArrowRight size={24} className="mx-auto transform rotate-90" style={{ color: "var(--medium-brown)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-20" style={{ backgroundColor: "var(--white)" }}>
        <div className="container mx-auto px-6">
          {/* Process Overview */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "var(--darkest-brown)" }}>
              Your Path to AI Excellence
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { icon: <Target size={32} />, title: "Strategic Discovery", desc: "Deep-dive analysis of your workflows and automation opportunities" },
                { icon: <Zap size={32} />, title: "Rapid Deployment", desc: "MVP implementation within 2-4 weeks with measurable outcomes" },
                { icon: <TrendingUp size={32} />, title: "Scale & Optimize", desc: "Continuous improvement and expansion across your organization" },
              ].map((step, i) => (
                <div key={i} className="relative">
                  <div
                    className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "var(--cream)", border: "2px solid var(--medium-brown)" }}
                  >
                    <div style={{ color: "var(--medium-brown)" }}>{step.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3" style={{ color: "var(--darkest-brown)" }}>
                    {step.title}
                  </h3>
                  <p style={{ color: "var(--text-secondary)" }}>{step.desc}</p>
                  {i < 2 && (
                    <ArrowRight className="hidden md:block absolute top-10 -right-4 transform translate-x-full" size={20} style={{ color: "var(--medium-brown)" }} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {/* Contact Form - 2/3 width */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl p-8 shadow-2xl border-2" style={{ backgroundColor: "var(--white)", borderColor: "var(--light-brown)" }}>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-4" style={{ color: "var(--darkest-brown)" }}>
                    Start Your AI Transformation
                  </h2>
                  <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
                    Share your vision and we'll craft a custom automation strategy that delivers results.
                  </p>
                </div>

                {submitMessage && (
                  <div className="p-4 rounded-xl mb-6 border-2" style={{ backgroundColor: "var(--cream)", borderColor: "var(--medium-brown)" }}>
                    <div className="flex items-center gap-2">
                      <CheckCircle size={20} style={{ color: "var(--medium-brown)" }} />
                      <span className="font-medium" style={{ color: "var(--darkest-brown)" }}>{submitMessage}</span>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {/* honeypot */}
                  <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: "1px", height: "1px", overflow: "hidden" }}>
                    <input type="text" name="hp" tabIndex={-1} autoComplete="off" value={formData.hp} onChange={handleChange} />
                  </div>

                  {/* Name Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg"
                        style={{ backgroundColor: "var(--cream)", borderColor: "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--medium-brown)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--light-brown)")}
                        placeholder="John"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg"
                        style={{ backgroundColor: "var(--cream)", borderColor: "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--medium-brown)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--light-brown)")}
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg"
                        style={{ backgroundColor: "var(--cream)", borderColor: showEmailHint ? "#ef4444" : "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                        onFocus={(e) => (e.target.style.borderColor = showEmailHint ? "#ef4444" : "var(--medium-brown)")}
                        onBlur={(e) => (e.target.style.borderColor = showEmailHint ? "#ef4444" : "var(--light-brown)")}
                        placeholder="john@company.com"
                      />
                      {showEmailHint && (
                        <p className="text-sm mt-1" style={{ color: "#ef4444" }}>
                          Please enter a valid email address
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onPaste={handlePhonePaste}
                        className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg"
                        style={{ backgroundColor: "var(--cream)", borderColor: "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--medium-brown)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--light-brown)")}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  {/* Company Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg"
                        style={{ backgroundColor: "var(--cream)", borderColor: "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--medium-brown)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--light-brown)")}
                        placeholder="Acme Corporation"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                        Website / LinkedIn
                      </label>
                      <input
                        type="url"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg"
                        style={{ backgroundColor: "var(--cream)", borderColor: "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--medium-brown)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--light-brown)")}
                        placeholder="https://yourcompany.com"
                      />
                    </div>
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                      Primary Interest *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg"
                      style={{ backgroundColor: "var(--cream)", borderColor: "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--medium-brown)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--light-brown)")}
                    >
                      <option value="">Select your primary need</option>
                      {serviceOptions.map((option, index) => (
                        <option key={index} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget & Timeline */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                        Investment Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg"
                        style={{ backgroundColor: "var(--cream)", borderColor: "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--medium-brown)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--light-brown)")}
                      >
                        <option value="">Select investment range</option>
                        {budgetOptions.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                        Timeline
                      </label>
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg"
                        style={{ backgroundColor: "var(--cream)", borderColor: "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--medium-brown)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--light-brown)")}
                      >
                        <option value="">Select timeline</option>
                        {timelineOptions.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                      Tell us about your goals *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg resize-vertical"
                      style={{ backgroundColor: "var(--cream)", borderColor: "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--medium-brown)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--light-brown)")}
                      placeholder="Describe your automation challenges, current workflows, and success metrics."
                    />
                  </div>

                  {/* How did you hear about us */}
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                      How did you discover us?
                    </label>
                    <input
                      type="text"
                      name="hearAbout"
                      value={formData.hearAbout}
                      onChange={handleChange}
                      className="w-full px-4 py-4 rounded-xl border-2 focus:outline-none transition-all duration-300 text-lg"
                      style={{ backgroundColor: "var(--cream)", borderColor: "var(--light-brown)", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--medium-brown)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--light-brown)")}
                      placeholder="Google search, LinkedIn, referral, industry event..."
                    />
                  </div>

                  {/* Consent */}
                  <label className="flex items-start gap-3 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={!!formData.consent}
                      onChange={handleChange}
                      className="mt-1 w-5 h-5 rounded border-2"
                      style={{ borderColor: "var(--medium-brown)" }}
                    />
                    <span style={{ color: "var(--text-secondary)" }}>
                      I agree to be contacted about my inquiry. AIzamo respects your privacy and follows enterprise-grade security practices.
                      View our{" "}
                      <a href="/#privacy" className="underline" style={{ color: "var(--medium-brown)" }}>
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>

                  {/* Submit Button */}
                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={isSubmitting || !isFormValid}
                      className="w-full btn btn-primary text-xl py-6 disabled:opacity-50 disabled:cursor-not-allowed transform transition-all duration-300 hover:scale-105 rounded-xl"
                      style={{ display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 25px rgba(148, 124, 112, 0.3)" }}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-3">
                          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white" />
                          <span>Sending Your Request...</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <span>Start Your AI Transformation</span>
                          <Send size={24} />
                        </div>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Sidebar - 1/3 width */}
            <div className="lg:col-span-1 space-y-8">
              {/* Instant Consultation */}
              <div className="rounded-2xl p-8 text-center border-2" style={{ backgroundColor: "var(--cream)", borderColor: "var(--medium-brown)" }}>
                <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--medium-brown)" }}>
                  <Calendar size={28} color="white" />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: "var(--darkest-brown)" }}>
                  Prefer to Talk?
                </h3>
                <p className="mb-6" style={{ color: "var(--text-secondary)" }}>
                  Schedule a strategic consultation with our AI automation experts.
                </p>
                <CalendlyButton
                  url={calendlyUrl}
                  name={prefillName}
                  email={formData.email}
                  utm={{ source: "website", campaign: "get-started-cta" }}
                  className="btn btn-secondary-light w-full py-3 rounded-xl"
                  onClick={handleCalendlyClick}
                >
                  Book Strategy Call
                </CalendlyButton>
              </div>

              {/* Direct Contact */}
              <div className="rounded-2xl p-8 border-2" style={{ backgroundColor: "var(--white)", borderColor: "var(--light-brown)" }}>
                <h3 className="text-xl font-bold mb-6" style={{ color: "var(--darkest-brown)" }}>
                  Direct Contact
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--cream)" }}>
                      <Mail size={18} style={{ color: "var(--medium-brown)" }} />
                    </div>
                    <div>
                      <div className="text-sm font-medium" style={{ color: "var(--text-light)" }}>Email</div>
                      <a href="mailto:automate@aizamo.com" className="hover:underline" style={{ color: "var(--darkest-brown)" }}>
                        automate@aizamo.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--cream)" }}>
                      <Phone size={18} style={{ color: "var(--medium-brown)" }} />
                    </div>
                    <div>
                      <div className="text-sm font-medium" style={{ color: "var(--text-light)" }}>Phone</div>
                      <a href="tel:+14038003135" className="hover:underline" style={{ color: "var(--darkest-brown)" }}>
                        +1 (403) 800-3135
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--cream)" }}>
                      <MapPin size={18} style={{ color: "var(--medium-brown)" }} />
                    </div>
                    <div>
                      <div className="text-sm font-medium" style={{ color: "var(--text-light)" }}>Service Area</div>
                      <span style={{ color: "var(--darkest-brown)" }}>Global Remote Services</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enterprise Features */}
              <div className="rounded-2xl p-8 border-2" style={{ backgroundColor: "var(--white)", borderColor: "var(--light-brown)" }}>
                <h3 className="text-xl font-bold mb-6" style={{ color: "var(--darkest-brown)" }}>
                  Enterprise Advantages
                </h3>
                <div className="space-y-4">
                  {[
                    { icon: <Shield size={16} />, text: "SOC 2 compliant infrastructure" },
                    { icon: <Lock size={16} />, text: "NDA available upon request" },
                    { icon: <BadgeCheck size={16} />, text: "Dedicated success manager" },
                    { icon: <Clock size={16} />, text: "24/7 monitoring & support" },
                    { icon: <BookOpen size={16} />, text: "Complete documentation handover" },
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--cream)" }}>
                        <div style={{ color: "var(--medium-brown)" }}>{feature.icon}</div>
                      </div>
                      <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="space-y-3">
                <CTAButton to="/solutions" label="View Solutions" variant="light" fullWidth />
                <CTAButton to="/case-studies" label="Success Stories" variant="light" fullWidth />
                <CTAButton to="/pricing" label="Pricing Guide" variant="light" fullWidth />
              </div>
            </div>
          </div>

          {/* What You Get Section */}
          <div className="mt-20 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12" style={{ color: "var(--darkest-brown)" }}>
              What You Can Expect
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: <TrendingUp size={24} />, title: "Measurable ROI", desc: "Track concrete improvements in efficiency, revenue, and cost savings" },
                { icon: <Zap size={24} />, title: "Rapid Implementation", desc: "See results within weeks, not months, with our proven methodologies" },
                { icon: <Shield size={24} />, title: "Enterprise Security", desc: "Bank-level security protocols and compliance standards" },
                { icon: <Users size={24} />, title: "Expert Team", desc: "Work directly with senior AI engineers and automation specialists" },
                { icon: <BookOpen size={24} />, title: "Knowledge Transfer", desc: "Complete documentation and team training for long-term success" },
                { icon: <Target size={24} />, title: "Strategic Alignment", desc: "Solutions designed specifically for your industry and business model" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="text-center p-6 rounded-xl border-2 hover:shadow-lg transition-all duration-300"
                  style={{ backgroundColor: "var(--white)", borderColor: "var(--light-brown)" }}
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--cream)" }}>
                    <div style={{ color: "var(--medium-brown)" }}>{item.icon}</div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--darkest-brown)" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default GetStarted;
