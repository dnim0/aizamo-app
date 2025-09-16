// File: frontend/src/pages/Resources.jsx
import React from "react";
import { 
  BookOpen, Calculator, Video, FileText, HelpCircle, 
  Download, Users, TrendingUp, Clock, Star, ArrowRight,
  Lightbulb, Target, Zap, MessageCircle, Settings
} from "lucide-react";
import { Link } from "react-router-dom";
import CTAButton from "@/components/CTAButton";

export default function Resources() {
  const resourceCategories = [
    {
      title: "FAQ",
      description: "Get instant answers to common questions about our services, pricing, and implementation process.",
      icon: HelpCircle,
      href: "/resources/faq",
      stats: "50+ Questions",
      popular: true
    },
    {
      title: "Blog",
      description: "Industry insights, automation trends, and success stories to help you stay ahead of the curve.",
      icon: BookOpen,
      href: "/resources/blog",
      stats: "Weekly Updates"
    },
    {
      title: "Playbooks",
      description: "Step-by-step guides for implementing automation solutions across different business processes.",
      icon: Target,
      href: "/resources/playbooks",
      stats: "12 Guides"
    },
    {
      title: "Templates",
      description: "Ready-to-use workflow templates and automation blueprints for common business scenarios.",
      icon: FileText,
      href: "/resources/templates",
      stats: "25+ Templates"
    },
    {
      title: "ROI Calculator",
      description: "Calculate potential time and cost savings from implementing AI automation in your business.",
      icon: Calculator,
      href: "/resources/roi-calculator",
      stats: "Instant Results",
      popular: true
    },
    {
      title: "Webinars",
      description: "Live and recorded sessions covering automation strategies, tool demonstrations, and Q&A.",
      icon: Video,
      href: "/resources/webinars",
      stats: "Monthly Events"
    },
    {
      title: "Help Center",
      description: "Comprehensive documentation, tutorials, and troubleshooting guides for all our services.",
      icon: Lightbulb,
      href: "/resources/help-center",
      stats: "24/7 Access"
    }
  ];

  const featuredContent = [
    {
      type: "Blog Post",
      title: "10 Ways AI Automation Can Transform Your Sales Process",
      description: "Discover how leading companies are using AI to increase sales efficiency by 40% and close deals faster.",
      readTime: "8 min read",
      category: "Sales Automation",
      href: "/resources/blog/ai-sales-transformation"
    },
    {
      type: "Playbook", 
      title: "Complete Guide to CRM Automation",
      description: "A comprehensive playbook covering everything from lead capture to customer retention automation.",
      readTime: "15 min read",
      category: "Implementation",
      href: "/resources/playbooks/crm-automation-guide"
    },
    {
      type: "Template",
      title: "Lead Nurturing Workflow Template",
      description: "Pre-built automation sequences that convert 30% more leads into paying customers.",
      readTime: "Ready to use",
      category: "Marketing",
      href: "/resources/templates/lead-nurturing-workflow"
    }
  ];

  const quickStats = [
    { icon: Users, label: "Active Users", value: "10,000+" },
    { icon: Download, label: "Downloads", value: "50,000+" },
    { icon: Star, label: "Avg. Rating", value: "4.9/5" },
    { icon: Clock, label: "Time Saved", value: "2M+ Hours" }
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
            Resource Center
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            Comprehensive guides, templates, and tools to help you implement and maximize the value of AI automation in your business.
          </p>
          
          {/* Value Props */}
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
              <Clock size={16} />
              <span>Always updated</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
              <Download size={16} />
              <span>Free downloads</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
              <Users size={16} />
              <span>Expert guidance</span>
            </div>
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

        {/* Featured Content */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Featured Content</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Hand-picked resources to help you get started with automation and maximize your results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredContent.map((content, idx) => (
              <div key={idx} className="rounded-2xl border-2 overflow-hidden hover:shadow-lg transition-all duration-300 group" 
                   style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full" 
                          style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}>
                      {content.type}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--text-light)' }}>{content.category}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:opacity-90 transition-colors" 
                      style={{ color: 'var(--text-primary)' }}>
                    {content.title}
                  </h3>
                  <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-light)' }}>
                    {content.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: 'var(--text-light)' }}>{content.readTime}</span>
                    <Link 
                      to={content.href}
                      className="inline-flex items-center gap-1 font-medium group/link hover:underline"
                      style={{ color: 'var(--medium-brown)' }}
                    >
                      Read more 
                      <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resource Categories */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Explore Our Resources</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Find exactly what you need to implement, optimize, and scale your automation initiatives
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resourceCategories.map((resource, idx) => (
              <Link
                key={idx}
                to={resource.href}
                className="group relative rounded-2xl border-2 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}
              >
                {resource.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="text-white text-xs font-bold px-2 py-1 rounded-full"
                          style={{ backgroundColor: 'var(--medium-brown)' }}>
                      Popular
                    </span>
                  </div>
                )}
                
                <div className="p-6">
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300" 
                       style={{ backgroundColor: 'var(--medium-brown)' }}>
                    <resource.icon size={32} color="white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 group-hover:opacity-90 transition-colors"
                      style={{ color: 'var(--text-primary)' }}>
                    {resource.title}
                  </h3>
                  
                  <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-light)' }}>
                    {resource.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium px-3 py-1 rounded-full border-2" 
                          style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                      {resource.stats}
                    </span>
                    <ArrowRight 
                      size={20} 
                      className="group-hover:translate-x-1 transition-transform duration-300" 
                      style={{ color: 'var(--medium-brown)' }}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Custom Solutions CTA */}
        <section className="text-center py-16 px-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: 'var(--medium-brown)' }}>
              <MessageCircle size={32} color="white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Don't let manual processes hold you back. Start your automation journey today with a free consultation and discover how much time and money you could be saving.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <CTAButton
                label="Get Started Free"
                to="/get-started"
                variant="dark"
                size="lg"
                useNavLink
              />
              <CTAButton
                label="Calculate ROI"
                to="/resources/roi-calculator"
                variant="light"
                size="lg"
                useNavLink
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Zap size={16} />
                <span>Free consultation</span>
              </div>
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Clock size={16} />
                <span>Quick implementation</span>
              </div>
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Settings size={16} />
                <span>Full support</span>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="text-center py-12 px-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Stay Updated</h3>
            <p className="mb-6" style={{ color: 'var(--text-light)' }}>
              Get the latest automation insights, case studies, and resources delivered to your inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border-2 focus:outline-none transition-all"
                style={{ 
                  borderColor: 'var(--light-brown)',
                  backgroundColor: 'var(--white)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--medium-brown)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--light-brown)'}
              />
              <button className="px-6 py-3 rounded-lg text-white font-medium hover:shadow-lg transition-all duration-300"
                      style={{ backgroundColor: 'var(--medium-brown)' }}>
                Subscribe
              </button>
            </div>
            <p className="text-xs mt-3" style={{ color: 'var(--text-light)' }}>
              No spam. Unsubscribe at any time.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}