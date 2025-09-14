// File: frontend/src/seo/routesMeta.js
const ORIGIN = typeof window !== "undefined" ? window.location.origin : "https://www.aizamo.com";
const DEFAULT_OG = `${ORIGIN}/images/daneel-headshot.jpg`;

const routesMeta = {
  "/": {
    title: "AI Automation for SMBs",
    description: "AIzamo builds automations for lead intake, CRM, and operations. Ship faster, scale smoother. Free 30-min consult.",
    image: DEFAULT_OG,
  },
  "/get-started": {
    title: "Book Your Free 30-Minute Consultation",
    description: "Bring your workflow pains; leave with an automation plan.",
    image: DEFAULT_OG,
  },
  "/pricing": {
    title: "Pricing & Plans",
    description: "Transparent pricing for strategy, build, and ongoing support.",
    image: DEFAULT_OG,
  },
  "/solutions": {
    title: "Solutions",
    description: "Workflow automation, CRM integration, and AI assistants tailored to your stack.",
    image: DEFAULT_OG,
  },
  "/industries": {
    title: "Industries",
    description: "Playbooks for real estate, services, e-commerce, and more.",
    image: DEFAULT_OG,
  },
  "/case-studies": {
    title: "Case Studies",
    description: "Before/after metrics from automation in the wild.",
    image: DEFAULT_OG,
  },
  "/about": {
    title: "About AIzamo",
    description: "We automate the ordinary so you can scale the extraordinary.",
    image: DEFAULT_OG,
  },
  "/contact": {
    title: "Contact",
    description: "Have a project in mind? Let’s talk.",
    image: DEFAULT_OG,
  },
  "/resources/faq": {
    title: "Frequently Asked Questions",
    description: "Answers to common questions about AIzamo’s AI automation services, pricing, timeline, and integrations.",
    image: DEFAULT_OG,
  },
};

export default routesMeta;
