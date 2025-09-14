// frontend/src/components/faq/FAQAccordion.jsx
import React, { useState } from "react";

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="faq-accordion">
      {items.map((it, idx) => {
        const open = openIndex === idx;
        return (
          <section key={idx} className="border-b">
            <h3>
              <button
                className="w-full text-left py-4 font-semibold"
                aria-expanded={open}
                aria-controls={`faq-panel-${idx}`}
                onClick={() => setOpenIndex(open ? null : idx)}
              >
                {it.q}
              </button>
            </h3>
            <div id={`faq-panel-${idx}`} role="region" hidden={!open} className="pb-4 text-gray-700 leading-relaxed">
              {it.a}
            </div>
          </section>
        );
      })}
    </div>
  );
}