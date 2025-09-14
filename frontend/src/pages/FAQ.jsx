// File: frontend/src/pages/FAQ.jsx
import React from "react";
import FAQAccordion from "@/components/faq/FAQAccordion";
import { faqItems } from "@/components/faq/faqItems";
import FAQJsonLd from "@/seo/FAQJsonLd";

export default function FAQ() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>
      <p className="text-gray-700 mb-8">Quick answers about AIzamo’s automation services, pricing, timeline, and integrations.</p>
      <FAQAccordion items={faqItems} />
      <FAQJsonLd items={faqItems} />
    </div>
  );
}
