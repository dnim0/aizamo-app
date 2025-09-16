// File: frontend/src/pages/HelpCenter.jsx
import React, { useState } from "react";
import { 
  Search, BookOpen, MessageCircle, Phone, Mail, 
  Clock, CheckCircle, ArrowRight, Lightbulb, Settings,
  Users, Target, Zap, HelpCircle, FileText, Video
} from "lucide-react";
import { Link } from "react-router-dom";
import CTAButton from "@/components/CTAButton";

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState("");

  const helpCategories = [
    {
      title: "Getting Started",
      description: "Everything you need to begin your automation journey",
      icon: Target,
      articles: [
        "How to book your initial consultation",
        "What to prepare before implementation",
        "Understanding your automation needs",
        "Timeline and expectations"
      ],
      href: "/resources/help-center/getting-started"
    },
    {
      title: "Implementation Guide",
      description: "Step-by-step process for setting up your automations",
      icon: Settings,
      articles: [
        "Phase 1: Discovery and planning",
        "Phase 2: System setup and integration",
        "Phase 3: Testing and optimization",
        "Phase 4: Training and handover"
      ],
      href: "/resources/help-center/implementation"
    },
    {
      title: "Troubleshooting",
      description: "Common issues and how to resolve them quickly",
      icon: Lightbulb,
      articles: [
        "Automation not triggering properly",
        "Integration connection issues",
        "Data sync problems",
        "Performance optimization tips"
      ],
      href: "/resources/help-center/troubleshooting"
    },
    {
      title: "Best Practices",
      description: "Tips to maximize your automation efficiency",
      icon: CheckCircle,
      articles: [
        "Maintaining automation hygiene",
        "When to review and update workflows",
        "Scaling automations as you grow",
        "Training your team effectively"
      ],
      href: "/resources/help-center/best-practices"
    },
    {
      title: "Tool Integrations",
      description: "Guides for connecting your favorite business tools",
      icon: Zap,
      articles: [
        "CRM integration setup",
        "Email platform connections",
        "Calendar and scheduling tools",
        "Custom API integrations"
      ],
      href: "/resources/help-center/integrations"
    },
    {
      title: "Account & Billing",
      description: "Managing your account and understanding costs",
      icon: Users,
      articles: [
        "Understanding your monthly costs",
        "Adding or removing team members",
        "Upgrading or downgrading plans",
        "Invoice and payment questions"
      ],
      href: "/resources/help-center/billing"
    }
  ];

  const popularArticles = [
    {
      title: "How to Set Up Your First Automation",
      category: "Getting Started",
      readTime: "5 min",
      views: "2.3k"
    },
    {
      title: "Connecting HubSpot to Your Workflows",
      category: "Integrations", 
      readTime: "8 min",
      views: "1.9k"
    },
    {
      title: "Troubleshooting Email Automation Issues",
      category: "Troubleshooting",
      readTime: "6 min", 
      views: "1.7k"
    },
    {
      title: "Best Practices for Lead Scoring",
      category: "Best Practices",
      readTime: "10 min",
      views: "1.5k"
    }
  ];

  const contactOptions = [
    {
      title: "Live Chat",
      description: "Get instant help from our support team",
      icon: MessageCircle,
      availability: "Mon-Fri, 9AM-6PM EST",
      responseTime: "< 2 minutes",
      action: "Start Chat"
    },
    {
      title: "Phone Support", 
      description: "Speak directly with an automation expert",
      icon: Phone,
      availability: "Mon-Fri, 9AM-6PM EST",
      responseTime: "Immediate",
      action: "Call +1-403-800-3135"
    },
    {
      title: "Email Support",
      description: "Send detailed questions for comprehensive answers",
      icon: Mail,
      availability: "24/7",
      responseTime: "< 4 hours",
      action: "Email Us"
    }
  ];

  const stats = [
    { icon: BookOpen, label: "Help Articles", value: "150+" },
    { icon: Users, label: "Happy Customers", value: "500+" },
    { icon: Clock, label: "Avg. Response Time", value: "< 2 hours" },
    { icon: CheckCircle, label: "Resolution Rate", value: "98%" }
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
            Help Center
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            Find answers, get support, and learn how to make the most of your automation systems. We're here to help you succeed.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2" size={20} style={{ color: 'var(--text-light)' }} />
            <input
              type="text"
              placeholder="Search for help..."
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

        {/* Help Categories */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: 'var(--text-primary)' }}>
            Browse Help Topics
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {helpCategories.map((category, idx) => (
              <Link
                key={idx}
                to={category.href}
                className="group rounded-2xl border-2 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl group-hover:scale-110 transition-transform duration-300" 
                       style={{ backgroundColor: 'var(--medium-brown)' }}>
                    <category.icon size={24} color="white" />
                  </div>
                  <h3 className="text-lg font-bold group-hover:opacity-90" style={{ color: 'var(--text-primary)' }}>
                    {category.title}
                  </h3>
                </div>
                
                <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-light)' }}>
                  {category.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  {category.articles.slice(0, 3).map((article, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                      <span className="text-sm" style={{ color: 'var(--text-light)' }}>{article}</span>
                    </div>
                  ))}
                  {category.articles.length > 3 && (
                    <div className="text-sm" style={{ color: 'var(--medium-brown)' }}>
                      +{category.articles.length - 3} more articles
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium" style={{ color: 'var(--medium-brown)' }}>
                    View Articles
                  </span>
                  <ArrowRight 
                    size={16} 
                    className="group-hover:translate-x-1 transition-transform" 
                    style={{ color: 'var(--medium-brown)' }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Popular Articles */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: 'var(--text-primary)' }}>
            Popular Articles
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {popularArticles.map((article, idx) => (
              <div key={idx} className="rounded-2xl border-2 p-6 hover:shadow-lg transition-all group" 
                   style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FileText size={16} style={{ color: 'var(--medium-brown)' }} />
                    <span className="text-xs px-2 py-1 rounded-full border" 
                          style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                      {article.category}
                    </span>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--text-light)' }}>
                    {article.views} views
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold mb-2 group-hover:opacity-90" style={{ color: 'var(--text-primary)' }}>
                  {article.title}
                </h3>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--text-light)' }}>
                    {article.readTime} read
                  </span>
                  <ArrowRight size={16} style={{ color: 'var(--medium-brown)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: 'var(--text-primary)' }}>
            Contact Support
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {contactOptions.map((option, idx) => (
              <div key={idx} className="text-center rounded-2xl border-2 p-8 hover:shadow-lg transition-all" 
                   style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center" 
                     style={{ backgroundColor: 'var(--medium-brown)' }}>
                  <option.icon size={32} color="white" />
                </div>
                
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {option.title}
                </h3>
                
                <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-light)' }}>
                  {option.description}
                </p>
                
                <div className="space-y-2 mb-6 text-sm">
                  <div>
                    <span style={{ color: 'var(--text-light)' }}>Available: </span>
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {option.availability}
                    </span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-light)' }}>Response: </span>
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {option.responseTime}
                    </span>
                  </div>
                </div>
                
                <CTAButton
                  label={option.action}
                  to="/contact"
                  variant={idx === 0 ? "dark" : "light"}
                  size="md"
                  fullWidth
                  useNavLink
                />
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Link */}
        <section className="text-center py-16 px-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: 'var(--medium-brown)' }}>
              <HelpCircle size={32} color="white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Still Have Questions?
            </h2>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Check out our comprehensive FAQ section for quick answers to the most common questions about our automation services.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <CTAButton
                label="Browse FAQ"
                to="/resources/faq"
                variant="dark"
                size="lg"
                useNavLink
              />
              <CTAButton
                label="Schedule a Call"
                to="/get-started"
                variant="light"
                size="lg"
                useNavLink
              />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}