// File: frontend/src/pages/Templates.jsx
import React, { useState } from "react";
import { 
  Download, Clock, Users, CheckCircle, ArrowRight, Search,
  Target, Zap, TrendingUp, Filter, Star, FileText, Play,
  MessageCircle, Settings, Copy
} from "lucide-react";
import { Link } from "react-router-dom";
import CTAButton from "@/components/CTAButton";

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All Templates", count: 25 },
    { id: "lead-generation", label: "Lead Generation", count: 8 },
    { id: "email-marketing", label: "Email Marketing", count: 6 },
    { id: "customer-service", label: "Customer Service", count: 5 },
    { id: "sales-process", label: "Sales Process", count: 4 },
    { id: "operations", label: "Operations", count: 2 }
  ];

  const templates = [
    {
      title: "Lead Nurturing Email Sequence",
      description: "5-email automated sequence that converts 30% more leads into customers with personalized messaging.",
      category: "email-marketing",
      format: "Email Templates",
      downloads: "3.2k",
      rating: 4.9,
      includes: ["5 email templates", "Timing schedule", "A/B test variants", "Subject line options"],
      popular: true,
      href: "/resources/templates/lead-nurturing-sequence"
    },
    {
      title: "Website Contact Form to CRM Automation",
      description: "Instantly route website leads to your CRM with smart tagging and immediate follow-up.",
      category: "lead-generation",
      format: "Zapier Template",
      downloads: "2.8k",
      rating: 4.8,
      includes: ["Zapier workflow", "Form setup guide", "CRM integration", "Notification templates"],
      href: "/resources/templates/contact-form-automation"
    },
    {
      title: "Customer Onboarding Checklist Automation",
      description: "Automated task creation and tracking system to ensure consistent customer onboarding.",
      category: "customer-service",
      format: "Workflow Template",
      downloads: "2.1k",
      rating: 4.7,
      includes: ["Task templates", "Timeline automation", "Progress tracking", "Customer notifications"],
      href: "/resources/templates/onboarding-checklist"
    },
    {
      title: "Sales Pipeline Stage Automation",
      description: "Automatically move deals through your pipeline based on activities and trigger follow-ups.",
      category: "sales-process",
      format: "CRM Workflow",
      downloads: "1.9k",
      rating: 4.8,
      includes: ["Pipeline automation", "Trigger conditions", "Task automation", "Reporting setup"],
      featured: true,
      href: "/resources/templates/sales-pipeline-automation"
    },
    {
      title: "Social Media Lead Capture",
      description: "Convert social media interactions into qualified leads with automated follow-up sequences.",
      category: "lead-generation",
      format: "Multi-platform",
      downloads: "1.7k",
      rating: 4.6,
      includes: ["Platform integrations", "Lead scoring", "Auto-responses", "CRM sync"],
      href: "/resources/templates/social-media-leads"
    },
    {
      title: "Invoice Reminder Automation",
      description: "Automated invoice reminders that reduce payment delays by 65% with professional messaging.",
      category: "operations",
      format: "Email & SMS",
      downloads: "1.5k",
      rating: 4.9,
      includes: ["Reminder sequence", "Payment links", "Escalation rules", "Custom messaging"],
      href: "/resources/templates/invoice-reminders"
    }
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const stats = [
    { icon: FileText, label: "Total Templates", value: "25+" },
    { icon: Download, label: "Downloads", value: "45k+" },
    { icon: Users, label: "Success Rate", value: "96%" },
    { icon: Clock, label: "Setup Time", value: "< 15 min" }
  ];

  return (
    <section className="section" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="container page-pad space-y-12">
        {/* Header */}
        <header className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-6 section-header-underline animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            Automation Templates
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            Ready-to-use workflow templates and automation blueprints. Copy, customize, and deploy proven automation solutions in minutes.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2" size={20} style={{ color: 'var(--text-light)' }} />
            <input
              type="text"
              placeholder="Search templates..."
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

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map(stat => (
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
          <h3 className="font-semibold mb-6 text-center" style={{ color: 'var(--text-primary)' }}>Browse by Category</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl border-2 font-semibold transition-all ${
                  selectedCategory === category.id ? 'text-white' : 'hover:shadow-md'
                }`}
                style={selectedCategory === category.id 
                  ? { backgroundColor: 'var(--medium-brown)', borderColor: 'var(--medium-brown)' }
                  : { backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)', color: 'var(--text-primary)' }
                }
              >
                <span>{category.label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  selectedCategory === category.id 
                    ? 'bg-white/20 text-white' 
                    : 'border'
                }`}
                style={selectedCategory !== category.id 
                  ? { borderColor: 'var(--light-brown)', color: 'var(--text-light)' }
                  : {}
                }>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {filteredTemplates.map((template, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl border-2 p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                template.featured ? 'ring-2 ring-opacity-50' : ''
              }`}
              style={{ 
                backgroundColor: 'var(--white)', 
                borderColor: template.featured ? 'var(--medium-brown)' : 'var(--light-brown)',
                ...(template.featured && { ringColor: 'var(--medium-brown)' })
              }}
            >
              {(template.popular || template.featured) && (
                <div className="absolute -top-4 left-8">
                  <span 
                    className="px-4 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--medium-brown)' }}
                  >
                    {template.popular ? 'Most Popular' : 'Featured'}
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl" style={{ backgroundColor: 'var(--medium-brown)' }}>
                    <Copy size={24} color="white" />
                  </div>
                  <div className="text-xs px-2 py-1 rounded-full border-2" 
                       style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                    {template.format}
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  <Star size={16} style={{ color: '#fbbf24' }} fill="#fbbf24" />
                  <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {template.rating}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                {template.title}
              </h3>

              <p className="mb-6 leading-relaxed" style={{ color: 'var(--text-light)' }}>
                {template.description}
              </p>

              {/* What's Included */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>What's Included:</h4>
                <div className="space-y-2">
                  {template.includes.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle size={14} style={{ color: 'var(--medium-brown)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-light)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between mb-6">
                <div className="text-center">
                  <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{template.downloads}</div>
                  <div className="text-xs" style={{ color: 'var(--text-light)' }}>Downloads</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">FREE</div>
                  <div className="text-xs" style={{ color: 'var(--text-light)' }}>No signup required</div>
                </div>
              </div>

              <div className="flex gap-3">
                <CTAButton
                  label="Download Template"
                  to={template.href}
                  variant={template.featured ? "dark" : "light"}
                  size="sm"
                  fullWidth
                  useNavLink
                />
                <button 
                  className="flex items-center justify-center p-2 rounded-lg border-2 hover:shadow-md transition-all"
                  style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}
                >
                  <Download size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Template CTA */}
        <section className="text-center py-16 px-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: 'var(--medium-brown)' }}>
              <Settings size={32} color="white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Need a Custom Template?
            </h2>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Can't find the exact template you need? We create custom automation templates tailored to your specific workflow and business requirements.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <CTAButton
                label="Request Custom Template"
                to="/get-started"
                variant="dark"
                size="lg"
                useNavLink
              />
              <Link 
                to="/resources/playbooks"
                className="inline-flex items-center gap-2 text-sm underline hover:no-underline transition-all"
                style={{ color: 'var(--medium-brown)' }}
              >
                Check our playbooks first
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Zap size={16} />
                <span>Free consultation</span>
              </div>
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Clock size={16} />
                <span>3-day delivery</span>
              </div>
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Copy size={16} />
                <span>Ready to deploy</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}