// File: frontend/src/pages/FAQ.jsx
import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Search, MessageCircle, Clock, Users, Zap, Shield, BookOpen, Phone } from "lucide-react";
import FAQAccordion from "@/components/faq/FAQAccordion";
import { faqItems } from "@/components/faq/faqItems";
import FAQSeoSchema from "@/components/faq/FAQSeoSchema";
import BreadcrumbJsonLd from "@/seo/BreadcrumbJsonLd";
import CTAButton from "@/components/CTAButton";

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isContentReady, setIsContentReady] = useState(false);

  // Signal to prerender that content is ready
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsContentReady(true);
      
      // Add prerender ready signal
      if (typeof window !== 'undefined') {
        window.prerenderReady = true;
        
        // Add meta tag for prerender.io
        const meta = document.createElement('meta');
        meta.name = 'prerender-status-code';
        meta.content = '200';
        document.head.appendChild(meta);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { id: "all", label: "All Questions", icon: BookOpen },
    { id: "services", label: "Services", icon: Zap },
    { id: "pricing", label: "Pricing", icon: Clock },
    { id: "support", label: "Support", icon: Shield },
    { id: "getting-started", label: "Getting Started", icon: Users }
  ];

  // Categorize FAQ items
  const categorizedItems = faqItems.map(item => {
    const question = item.q.toLowerCase();
    if (question.includes("price") || question.includes("cost") || question.includes("roi")) {
      return { ...item, category: "pricing" };
    } else if (question.includes("contact") || question.includes("break") || question.includes("support")) {
      return { ...item, category: "support" };
    } else if (question.includes("do") || question.includes("integrate") || question.includes("build")) {
      return { ...item, category: "services" };
    } else if (question.includes("team") || question.includes("train") || question.includes("document")) {
      return { ...item, category: "getting-started" };
    }
    return { ...item, category: "services" };
  });

  // Filter items based on search and category
  const filteredItems = categorizedItems.filter(item => {
    const matchesSearch = searchQuery === "" || 
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const quickStats = [
    { icon: Clock, label: "Average Response Time", value: "< 2 hours" },
    { icon: Users, label: "Clients Served", value: "200+" },
    { icon: Zap, label: "Automations Built", value: "500+" },
    { icon: Shield, label: "Uptime Guarantee", value: "99.9%" }
  ];

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions - AIzamo AI Automation Solutions</title>
        <meta name="description" content="Get answers to common questions about AIzamo's AI automation solutions, pricing, implementation, integrations, and support. Learn how we help SMBs automate workflows, CRM, and business processes." />
        <meta name="keywords" content="AIzamo FAQ, AI automation questions, business automation help, CRM integration, workflow automation support, pricing questions" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="FAQ - AIzamo AI Automation Solutions" />
        <meta property="og:description" content="Common questions about AI automation solutions for SMBs. Learn about pricing, integrations, implementation, and support." />
        <meta property="og:url" content="https://aizamo.com/faq" />
        <meta property="og:type" content="website" />
        
        {/* Twitter tags */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="FAQ - AIzamo AI Automation Solutions" />
        <meta name="twitter:description" content="Common questions about AI automation solutions for SMBs" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://aizamo.com/faq" />
      </Helmet>

      <section className="section" style={{ backgroundColor: 'var(--cream)' }}>
        <BreadcrumbJsonLd />
        <FAQSeoSchema items={faqItems} />
        
        <div className="container page-pad space-y-12">
          {/* Header */}
          <header className="text-center mb-12">
            <h1
              className="text-4xl md:text-5xl font-bold mb-6 section-header-underline animate-in"
              style={{ color: 'var(--darkest-brown)' }}
            >
              Frequently Asked Questions
            </h1>
            <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
              Everything you need to know about AIzamo's automation services, pricing, and implementation process.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2" size={20} style={{ color: 'var(--text-light)' }} />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 text-lg focus:outline-none transition-all"
                style={{ 
                  backgroundColor: 'var(--white)', 
                  borderColor: 'var(--light-brown)',
                  color: 'var(--text-primary)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--medium-brown)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--light-brown)'}
              />
            </div>
          </header>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {quickStats.map(stat => (
              <div key={stat.label} className="text-center p-6 rounded-2xl border-2 hover:shadow-lg transition-all" 
                   style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center" 
                     style={{ backgroundColor: 'var(--medium-brown)' }}>
                  <stat.icon size={24} color="white" />
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{stat.value}</div>
                <div className="text-sm" style={{ color: 'var(--text-light)' }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Category Filter */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-center mb-8" style={{ color: 'var(--text-primary)' }}>Browse by Category</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-3 px-6 py-3 rounded-xl border-2 font-semibold transition-all ${
                    selectedCategory === category.id ? 'text-white' : 'hover:shadow-md'
                  }`}
                  style={selectedCategory === category.id 
                    ? { backgroundColor: 'var(--medium-brown)', borderColor: 'var(--medium-brown)' }
                    : { backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)', color: 'var(--text-primary)' }
                  }
                >
                  <category.icon size={18} />
                  <span>{category.label}</span>
                  {selectedCategory === category.id && (
                    <span className="bg-white/20 rounded-full px-2 py-0.5 text-xs">
                      {category.id === 'all' ? faqItems.length : filteredItems.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Content */}
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main FAQ */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {selectedCategory === 'all' ? 'All Questions' : 
                   categories.find(c => c.id === selectedCategory)?.label}
                </h3>
                <span className="px-3 py-1 rounded-full text-sm border-2" 
                      style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                  {filteredItems.length} questions
                </span>
              </div>

              {filteredItems.length > 0 ? (
                <div className="rounded-2xl border-2 overflow-hidden" 
                     style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                  <FAQAccordion items={filteredItems} />
                </div>
              ) : (
                <div className="text-center py-16 rounded-2xl border-2" 
                     style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                  <Search className="mx-auto mb-4" size={48} style={{ color: 'var(--text-light)' }} />
                  <h4 className="text-xl font-medium mb-2" style={{ color: 'var(--text-primary)' }}>No questions found</h4>
                  <p className="mb-6" style={{ color: 'var(--text-light)' }}>
                    Try adjusting your search or select a different category
                  </p>
                  <button
                    onClick={() => {setSearchQuery(""); setSelectedCategory("all");}}
                    className="font-medium hover:underline"
                    style={{ color: 'var(--medium-brown)' }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Contact Card */}
              <div className="rounded-2xl p-8 text-white" 
                   style={{ backgroundColor: 'var(--medium-brown)' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <MessageCircle size={24} />
                  </div>
                  <h4 className="text-lg font-semibold">Still have questions?</h4>
                </div>
                <p className="text-white/90 mb-6 leading-relaxed">
                  Can't find what you're looking for? Our team is here to help you understand how AIzamo can transform your business.
                </p>
                <CTAButton
                  label="Contact Us"
                  to="/contact"
                  variant="light"
                  size="md"
                  fullWidth
                />
              </div>

              {/* Quick Contact Info */}
              <div className="rounded-2xl p-6 border-2" 
                   style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                <h4 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Quick Contact</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--light-brown)' }}>
                      <Phone size={16} style={{ color: 'var(--text-light)' }} />
                    </div>
                    <div>
                      <div className="font-medium" style={{ color: 'var(--text-primary)' }}>+1-403-800-3135</div>
                      <div className="text-sm" style={{ color: 'var(--text-light)' }}>Call us directly</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--light-brown)' }}>
                      <MessageCircle size={16} style={{ color: 'var(--text-light)' }} />
                    </div>
                    <div>
                      <div className="font-medium" style={{ color: 'var(--text-primary)' }}>automate@aizamo.com</div>
                      <div className="text-sm" style={{ color: 'var(--text-light)' }}>Email support</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Popular Resources */}
              <div className="rounded-2xl p-6 border-2" 
                   style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                <h4 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Popular Resources</h4>
                <div className="space-y-3">
                  <a href="/resources/roi-calculator" className="flex items-center gap-3 p-3 rounded-lg transition-colors hover:bg-opacity-50" 
                     style={{ backgroundColor: 'transparent' }}
                     onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--light-brown)'}
                     onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                    <span style={{ color: 'var(--text-light)' }}>ROI Calculator</span>
                  </a>
                  <a href="/case-studies" className="flex items-center gap-3 p-3 rounded-lg transition-colors hover:bg-opacity-50" 
                     style={{ backgroundColor: 'transparent' }}
                     onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--light-brown)'}
                     onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                    <span style={{ color: 'var(--text-light)' }}>Case Studies</span>
                  </a>
                  <a href="/resources/playbooks" className="flex items-center gap-3 p-3 rounded-lg transition-colors hover:bg-opacity-50" 
                     style={{ backgroundColor: 'transparent' }}
                     onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--light-brown)'}
                     onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                    <span style={{ color: 'var(--text-light)' }}>Implementation Playbooks</span>
                  </a>
                  <a href="/pricing" className="flex items-center gap-3 p-3 rounded-lg transition-colors hover:bg-opacity-50" 
                     style={{ backgroundColor: 'transparent' }}
                     onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--light-brown)'}
                     onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                    <span style={{ color: 'var(--text-light)' }}>Pricing Guide</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Questions for SEO - Hidden but readable by crawlers */}
          <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }}>
            <h2>Common Questions About AIzamo AI Automation</h2>
            {faqItems.map((item, index) => (
              <div key={index}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>

          {/* Bottom CTA Section */}
          <section className="text-center py-16 px-8 rounded-2xl border-2" 
                   style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>Ready to Get Started?</h2>
              <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Book a free consultation to discuss your automation needs and see how AIzamo can help your business grow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <CTAButton
                  label="Book Free Consultation"
                  to="/get-started"
                  variant="dark"
                  size="lg"
                  useNavLink
                />
                <CTAButton
                  label="View Pricing"
                  to="/pricing"
                  variant="light"
                  size="lg"
                  useNavLink
                />
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}