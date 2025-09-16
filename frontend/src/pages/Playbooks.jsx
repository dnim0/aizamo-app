// File: frontend/src/pages/Playbooks.jsx
import React, { useState } from "react";
import { 
  BookOpen, Download, Clock, Users, CheckCircle, ArrowRight,
  Target, Zap, TrendingUp, Filter, Star, FileText, Play,
  MessageCircle, Settings
} from "lucide-react";
import { Link } from "react-router-dom";
import CTAButton from "@/components/CTAButton";

export default function Playbooks() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const categories = [
    { id: "all", label: "All Playbooks", count: 12 },
    { id: "sales", label: "Sales Automation", count: 4 },
    { id: "marketing", label: "Marketing", count: 3 },
    { id: "operations", label: "Operations", count: 3 },
    { id: "customer-service", label: "Customer Service", count: 2 }
  ];

  const difficulties = [
    { id: "all", label: "All Levels" },
    { id: "beginner", label: "Beginner" },
    { id: "intermediate", label: "Intermediate" },
    { id: "advanced", label: "Advanced" }
  ];

  const playbooks = [
    {
      title: "Complete CRM Automation Setup Guide",
      description: "Step-by-step instructions for automating your entire CRM workflow, from lead capture to customer retention.",
      category: "sales",
      difficulty: "intermediate",
      duration: "45 min",
      downloads: "2.3k",
      rating: 4.9,
      steps: 12,
      tools: ["HubSpot", "Salesforce", "Zapier"],
      outcomes: ["40% faster lead processing", "90% reduction in manual data entry", "25% increase in conversion rates"],
      featured: true,
      href: "/coming-soon"
    },
    {
      title: "Email Marketing Automation Mastery",
      description: "Build sophisticated email sequences that nurture leads and drive conversions on autopilot.",
      category: "marketing",
      difficulty: "beginner",
      duration: "30 min",
      downloads: "1.8k",
      rating: 4.8,
      steps: 8,
      tools: ["Mailchimp", "ActiveCampaign", "Make"],
      outcomes: ["60% higher open rates", "35% increase in click-through", "50% time savings"],
      href: "/coming-soon"
    },
    {
      title: "Customer Onboarding Automation",
      description: "Create a seamless onboarding experience that reduces churn and increases customer satisfaction.",
      category: "customer-service",
      difficulty: "intermediate",
      duration: "35 min",
      downloads: "1.5k",
      rating: 4.7,
      steps: 10,
      tools: ["Intercom", "Zapier", "Slack"],
      outcomes: ["50% faster onboarding", "30% reduction in support tickets", "Improved customer satisfaction"],
      href: "/coming-soon"
    },
    {
      title: "Lead Scoring & Qualification System",
      description: "Implement intelligent lead scoring to prioritize prospects and increase sales team efficiency.",
      category: "sales",
      difficulty: "advanced",
      duration: "60 min",
      downloads: "1.2k",
      rating: 4.9,
      steps: 15,
      tools: ["HubSpot", "Salesforce", "Custom APIs"],
      outcomes: ["300% improvement in lead quality", "45% faster sales cycles", "Better resource allocation"],
      href: "/coming-soon"
    },
    {
      title: "Social Media Automation Workflow",
      description: "Streamline your social media presence with automated posting, engagement tracking, and performance analytics.",
      category: "marketing",
      difficulty: "beginner",
      duration: "25 min",
      downloads: "1.1k",
      rating: 4.6,
      steps: 7,
      tools: ["Buffer", "Hootsuite", "Zapier"],
      outcomes: ["80% time savings", "Consistent posting schedule", "Better engagement rates"],
      href: "/coming-soon"
    },
    {
      title: "Invoice & Payment Automation",
      description: "Automate your entire billing process from invoice generation to payment reminders and reconciliation.",
      category: "operations",
      difficulty: "intermediate",
      duration: "40 min",
      downloads: "900",
      rating: 4.8,
      steps: 11,
      tools: ["QuickBooks", "Stripe", "Make"],
      outcomes: ["95% faster invoicing", "Improved cash flow", "Reduced payment delays"],
      href: "/coming-soon"
    }
  ];

  const filteredPlaybooks = playbooks.filter(playbook => {
    const matchesCategory = selectedCategory === "all" || playbook.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "all" || playbook.difficulty === selectedDifficulty;
    return matchesCategory && matchesDifficulty;
  });

  const stats = [
    { icon: BookOpen, label: "Total Playbooks", value: "12" },
    { icon: Download, label: "Downloads", value: "15k+" },
    { icon: Users, label: "Success Rate", value: "94%" },
    { icon: Clock, label: "Avg. Setup Time", value: "35 min" }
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
            Implementation Playbooks
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            Step-by-step guides to implement proven automation solutions. Each playbook includes detailed instructions, templates, and best practices from successful deployments.
          </p>
          
          {/* Value Props */}
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
              <Play size={16} />
              <span>Ready to implement</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
              <CheckCircle size={16} />
              <span>Proven success</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
              <Download size={16} />
              <span>Free downloads</span>
            </div>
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

        {/* Filters */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Category Filter */}
          <div>
            <h3 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Filter by Category</h3>
            <div className="flex flex-wrap gap-3">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 font-medium transition-all ${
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

          {/* Difficulty Filter */}
          <div>
            <h3 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Filter by Difficulty</h3>
            <div className="flex flex-wrap gap-3">
              {difficulties.map(difficulty => (
                <button
                  key={difficulty.id}
                  onClick={() => setSelectedDifficulty(difficulty.id)}
                  className={`px-4 py-2 rounded-xl border-2 font-medium transition-all ${
                    selectedDifficulty === difficulty.id ? 'text-white' : 'hover:shadow-md'
                  }`}
                  style={selectedDifficulty === difficulty.id 
                    ? { backgroundColor: 'var(--medium-brown)', borderColor: 'var(--medium-brown)' }
                    : { backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)', color: 'var(--text-primary)' }
                  }
                >
                  {difficulty.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Playbooks Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {filteredPlaybooks.map((playbook, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl border-2 p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                playbook.featured ? 'ring-2 ring-opacity-50' : ''
              }`}
              style={{ 
                backgroundColor: 'var(--white)', 
                borderColor: playbook.featured ? 'var(--medium-brown)' : 'var(--light-brown)',
                ...(playbook.featured && { ringColor: 'var(--medium-brown)' })
              }}
            >
              {playbook.featured && (
                <div className="absolute -top-4 left-8">
                  <span 
                    className="px-4 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--medium-brown)' }}
                  >
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl" style={{ backgroundColor: 'var(--medium-brown)' }}>
                    <Target size={24} color="white" />
                  </div>
                  <div>
                    <div className={`text-xs px-2 py-1 rounded-full border ${
                      playbook.difficulty === 'beginner' ? 'bg-green-50 border-green-200 text-green-700' :
                      playbook.difficulty === 'intermediate' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' :
                      'bg-red-50 border-red-200 text-red-700'
                    }`}>
                      {playbook.difficulty}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  <Star size={16} style={{ color: '#fbbf24' }} fill="#fbbf24" />
                  <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {playbook.rating}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                {playbook.title}
              </h3>

              <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-light)' }}>
                {playbook.description}
              </p>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{playbook.steps}</div>
                  <div className="text-xs" style={{ color: 'var(--text-light)' }}>Steps</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{playbook.duration}</div>
                  <div className="text-xs" style={{ color: 'var(--text-light)' }}>Duration</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{playbook.downloads}</div>
                  <div className="text-xs" style={{ color: 'var(--text-light)' }}>Downloads</div>
                </div>
              </div>

              {/* Tools */}
              <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Tools Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {playbook.tools.map((tool, i) => (
                    <span 
                      key={i}
                      className="text-xs px-2 py-1 rounded-full border"
                      style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Outcomes */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Expected Outcomes:</h4>
                <div className="space-y-1">
                  {playbook.outcomes.slice(0, 2).map((outcome, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle size={14} style={{ color: 'var(--medium-brown)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-light)' }}>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <CTAButton
                  label="Download Free"
                  to={playbook.href}
                  variant={playbook.featured ? "dark" : "light"}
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

        {/* Custom Solutions CTA */}
        <section className="text-center py-16 px-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: 'var(--medium-brown)' }}>
              <MessageCircle size={32} color="white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Need a Custom Playbook?
            </h2>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Don't see a playbook for your specific use case? We create custom implementation guides tailored to your exact business requirements and tech stack.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <CTAButton
                label="Request Custom Playbook"
                to="/get-started"
                variant="dark"
                size="lg"
                useNavLink
              />
              <Link 
                to="/solutions"
                className="inline-flex items-center gap-2 text-sm underline hover:no-underline transition-all"
                style={{ color: 'var(--medium-brown)' }}
              >
                Browse our solutions first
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
                <span>1-week delivery</span>
              </div>
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Settings size={16} />
                <span>Your exact tools</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}