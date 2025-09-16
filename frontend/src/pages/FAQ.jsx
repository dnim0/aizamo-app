// File: frontend/src/pages/FAQ.jsx
import React from "react";
import FAQAccordion from "@/components/faq/FAQAccordion";
import { faqItems } from "@/components/faq/faqItems";
import FAQSeoSchema from "@/components/faq/FAQSeoSchema";
import BreadcrumbJsonLd from "@/seo/BreadcrumbJsonLd";

export default function FAQ() {
  return (
    <div className="container mx-auto px-4 py-12">
      <BreadcrumbJsonLd />
      <FAQSeoSchema items={faqItems} />
      <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>
      <p className="text-gray-700 mb-8">
        Quick answers about AIzamo’s automation services, pricing, timeline, and integrations.
      </p>
      <FAQAccordion items={faqItems} />
    </div>
  );
}
