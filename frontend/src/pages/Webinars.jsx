// File: frontend/src/pages/Webinars.jsx
import React, { useState } from "react";
import { 
  Video, Calendar, Clock, Users, Play, ArrowRight,
  Target, Zap, MessageCircle, Settings, Filter, 
  CheckCircle, Download
} from "lucide-react";
import CTAButton from "@/components/CTAButton";

export default function Webinars() {
  const [selectedType, setSelectedType] = useState("all");

  const types = [
    { id: "all", label: "All Webinars", count: 18 },
    { id: "live", label: "Upcoming Live", count: 3 },
    { id: "recorded", label: "On-Demand", count: 15 }
  ];

  const upcomingWebinars = [
    {
      title: "AI Automation for Real Estate Agents",
      description: "Learn how to automate lead capture, follow-up, and client communication to close more deals with less manual work.",
      date: "March 22, 2024",
      time: "2:00 PM EST",
      duration: "60 min",
      presenter: "Sarah Chen, Automation Specialist",
      attendees: 142,
      isLive: true,
      topics: ["Lead automation", "CRM setup", "Follow-up sequences", "ROI tracking"]
    },
    {
      title: "Small Business Operations Automation",
      description: "Streamline your entire business operations from invoicing to customer service using smart automation workflows.",
      date: "March 29, 2024", 
      time: "1:00 PM EST",
      duration: "45 min",
      presenter: "Michael Rodriguez, Operations Expert",
      attendees: 98,
      isLive: true,
      topics: ["Invoice automation", "Customer onboarding", "Task management", "Performance tracking"]
    }
  ];

  const recordedWebinars = [
    {
      title: "Email Marketing Automation Masterclass",
      description: "Complete guide to building email sequences that convert prospects into customers automatically.",
      duration: "75 min",
      presenter: "Jennifer Liu, Marketing Director",
      views: "3.2k",
      rating: 4.9,
      topics: ["Email sequences", "Segmentation", "A/B testing", "Analytics"]
    },
    {
      title: "CRM Integration Best Practices",
      description: "How to connect all your business tools to create a seamless automated workflow.",
      duration: "50 min",
      presenter: "David Kim, Integration Specialist", 
      views: "2.8k",
      rating: 4.8,
      topics: ["API integration", "Data sync", "Workflow automation", "Error handling"]
    },
    {
      title: "Advanced Lead Scoring Techniques",
      description: "Implement intelligent lead scoring to prioritize your best prospects automatically.",
      duration: "60 min",
      presenter: "Sarah Chen, Automation Specialist",
      views: "2.1k", 
      rating: 4.9,
      topics: ["Scoring models", "Behavioral tracking", "Sales alignment", "ROI optimization"]
    }
  ];

  const stats = [
    { icon: Video, label: "Total Webinars", value: "18+" },
    { icon: Users, label: "Total Attendees", value: "5,000+" },
    { icon: Clock, label: "Content Hours", value: "20+" },
    { icon: Target, label: "Satisfaction Rate", value: "98%" }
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
            Automation Webinars
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            Join our live sessions or catch up on recorded webinars covering the latest automation strategies, tool demonstrations, and Q&A with industry experts.
          </p>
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

        {/* Type Filter */}
        <div className="mb-12">
          <h3 className="font-semibold mb-6 text-center" style={{ color: 'var(--text-primary)' }}>Browse Webinars</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {types.map(type => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl border-2 font-semibold transition-all ${
                  selectedType === type.id ? 'text-white' : 'hover:shadow-md'
                }`}
                style={selectedType === type.id 
                  ? { backgroundColor: 'var(--medium-brown)', borderColor: 'var(--medium-brown)' }
                  : { backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)', color: 'var(--text-primary)' }
                }
              >
                <span>{type.label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  selectedType === type.id 
                    ? 'bg-white/20 text-white' 
                    : 'border'
                }`}
                style={selectedType !== type.id 
                  ? { borderColor: 'var(--light-brown)', color: 'var(--text-light)' }
                  : {}
                }>
                  {type.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Upcoming Live Webinars */}
        {(selectedType === "all" || selectedType === "live") && (
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Upcoming Live Webinars</h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {upcomingWebinars.map((webinar, idx) => (
                <div key={idx} className="rounded-2xl border-2 p-8 hover:shadow-lg transition-all" 
                     style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-xs font-semibold px-2 py-1 bg-red-100 text-red-700 rounded-full">
                        LIVE
                      </span>
                    </div>
                    <div className="text-sm" style={{ color: 'var(--text-light)' }}>
                      {webinar.attendees} registered
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                    {webinar.title}
                  </h3>

                  <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-light)' }}>
                    {webinar.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} style={{ color: 'var(--text-light)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-light)' }}>{webinar.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} style={{ color: 'var(--text-light)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-light)' }}>{webinar.time}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>What You'll Learn:</h4>
                    <div className="flex flex-wrap gap-2">
                      {webinar.topics.map((topic, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-full border-2" 
                              style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                      Presented by: {webinar.presenter}
                    </div>
                    <div className="text-sm" style={{ color: 'var(--text-light)' }}>
                      Duration: {webinar.duration}
                    </div>
                  </div>

                  <CTAButton
                    label="Register Free"
                    to="/get-started"
                    variant="dark"
                    size="md"
                    fullWidth
                    useNavLink
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recorded Webinars */}
        {(selectedType === "all" || selectedType === "recorded") && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8" style={{ color: 'var(--text-primary)' }}>On-Demand Webinars</h2>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {recordedWebinars.map((webinar, idx) => (
                <div key={idx} className="rounded-2xl border-2 overflow-hidden hover:shadow-lg transition-all group" 
                     style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                  <div className="relative p-6 pb-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--medium-brown)' }}>
                        <Play size={20} color="white" />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                          {webinar.rating}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold mb-3 group-hover:opacity-90" style={{ color: 'var(--text-primary)' }}>
                      {webinar.title}
                    </h3>

                    <p className="mb-4 leading-relaxed text-sm" style={{ color: 'var(--text-light)' }}>
                      {webinar.description}
                    </p>

                    <div className="mb-4">
                      <h4 className="text-xs font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Topics Covered:</h4>
                      <div className="flex flex-wrap gap-1">
                        {webinar.topics.slice(0, 2).map((topic, i) => (
                          <span key={i} className="text-xs px-2 py-1 rounded-full border" 
                                style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                            {topic}
                          </span>
                        ))}
                        {webinar.topics.length > 2 && (
                          <span className="text-xs px-2 py-1 rounded-full border" 
                                style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                            +{webinar.topics.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <span style={{ color: 'var(--text-light)' }}>Duration:</span>
                        <div className="font-medium" style={{ color: 'var(--text-primary)' }}>{webinar.duration}</div>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-light)' }}>Views:</span>
                        <div className="font-medium" style={{ color: 'var(--text-primary)' }}>{webinar.views}</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                        {webinar.presenter}
                      </div>
                    </div>

                    <CTAButton
                      label="Watch Now"
                      to="/get-started"
                      variant="light"
                      size="sm"
                      fullWidth
                      useNavLink
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Newsletter Signup */}
        <section className="text-center py-16 px-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: 'var(--medium-brown)' }}>
              <MessageCircle size={32} color="white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Never Miss a Webinar
            </h2>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Subscribe to get notified about upcoming live sessions and new recorded content. Plus, get exclusive access to webinar resources and bonus materials.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-8">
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

            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Calendar size={16} />
                <span>Early access</span>
              </div>
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Download size={16} />
                <span>Bonus materials</span>
              </div>
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <CheckCircle size={16} />
                <span>No spam, unsubscribe anytime</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}