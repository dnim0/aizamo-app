// frontend/src/components/faq/FAQAccordion.jsx
import React, { useState } from "react";
import { ChevronDown, Plus, Minus } from "lucide-react";

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  
  return (
    <div className="faq-accordion divide-y divide-[var(--light-brown)]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="group">
            <button
              className="w-full text-left p-6 hover:bg-[var(--light-brown)]/30 transition-all duration-300 focus:outline-none focus:bg-[var(--light-brown)]/30"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${idx}`}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--medium-brown)] transition-colors pr-4">
                  {item.q}
                </h3>
                <div className={`flex-shrink-0 p-1 rounded-full transition-all duration-300 ${
                  isOpen 
                    ? 'bg-[var(--medium-brown)] text-white rotate-180' 
                    : 'bg-[var(--light-brown)] text-[var(--text-light)] group-hover:bg-[var(--medium-brown)] group-hover:text-white'
                }`}>
                  {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </div>
            </button>
            
            <div 
              id={`faq-panel-${idx}`} 
              role="region"
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-6 pb-6">
                <div className="prose prose-gray max-w-none">
                  <div className="text-[var(--text-light)] leading-relaxed border-l-4 border-[var(--medium-brown)]/20 pl-4 bg-[var(--light-brown)]/20 p-4 rounded-r-lg">
                    {item.a}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}