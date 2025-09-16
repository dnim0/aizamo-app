// frontend/src/pages/AboutPage.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Users, Zap, Target, TrendingUp, Clock, Shield, 
  CheckCircle, ArrowRight, Play, MapPin, Calendar, Building
} from 'lucide-react';
import CTAButton from '@/components/CTAButton';

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('story');

  const achievements = [
    { number: '340%', label: 'Average ROI for clients', subtext: 'Within first 6 months' },
    { number: '3 weeks', label: 'Average implementation', subtext: 'From strategy to go-live' },
    { number: '60+ hrs', label: 'Monthly time savings', subtext: 'Per business automated' },
    { number: '100%', label: 'Client retention', subtext: 'Systems that actually work' }
  ];

  const principles = [
    {
      icon: Target,
      title: 'Industry-First Approach',
      description: 'We don\'t build generic tools. Every automation is designed specifically for your industry\'s unique workflows, compliance needs, and customer expectations.'
    },
    {
      icon: Clock,
      title: 'Speed to Value',
      description: 'While competitors take months, we deploy proven systems in 2-4 weeks. You see results immediately, not eventually.'
    },
    {
      icon: Shield,
      title: 'Complete Ownership',
      description: 'You own everything we build. No vendor lock-in, no monthly SaaS fees for basic functionality. Your business, your systems.'
    },
    {
      icon: TrendingUp,
      title: 'Measurable Impact',
      description: 'Every system we deploy comes with clear KPIs and ROI tracking. If we can\'t measure it, we don\'t build it.'
    }
  ];

  const timeline = [
    {
      year: '2023',
      title: 'The Problem Became Clear',
      description: 'After years in small business operations, I saw the same issues everywhere: manual processes killing productivity, leads falling through cracks, and owners drowning in admin work instead of growing their business.'
    },
    {
      year: '2024',
      title: 'AIzamo Founded',
      description: 'Launched with a simple mission: build AI automation systems that actually work for real businesses. Started with real estate, expanded to home services and childcare based on client demand.'
    },
    {
      year: 'Today',
      title: 'Proven Results Across Industries',
      description: 'Working with businesses across Western Canada and beyond, with a track record of 340% average ROI and 100% client retention. Every system we build is battle-tested and proven to work.'
    }
  ];

  const expertise = [
    { area: 'Lead Response Automation', experience: 'Sub-60 second response systems' },
    { area: 'CRM & Pipeline Management', experience: 'GoHighLevel, HubSpot, Pipedrive' },
    { area: 'Multi-Channel Communication', experience: 'SMS, Email, Voice, Chat integration' },
    { area: 'Appointment & Scheduling', experience: 'Smart booking with no-show reduction' },
    { area: 'Review & Reputation Systems', experience: 'Automated reputation management' },
    { area: 'Analytics & Reporting', experience: 'ROI tracking and performance dashboards' }
  ];

  return (
    <section
      id="about-page"
      className="section"
      style={{ backgroundColor: 'var(--cream)' }}
    >
      <div className="container page-pad space-y-16">
        {/* Header */}
        <header className="text-center mb-16">
          <h1
            className="text-4xl md:text-5xl font-bold mb-6 section-header-underline animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            About AIzamo
          </h1>
          <p
            className="text-xl max-w-4xl mx-auto leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            We're not another AI consulting firm promising the future. We're automation specialists 
            who build systems that work today, for businesses that need results now.
          </p>
        </header>

        {/* Achievement Metrics */}
        <section className="grid md:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center p-6 rounded-2xl border-2 hover:shadow-lg transition-all" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <div className="text-3xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                {achievement.number}
              </div>
              <div className="text-sm font-medium mb-1" style={{ color: 'var(--darkest-brown)' }}>
                {achievement.label}
              </div>
              <div className="text-xs" style={{ color: 'var(--text-light)' }}>
                {achievement.subtext}
              </div>
            </div>
          ))}
        </section>

        {/* Interactive Tabs */}
        <section className="space-y-8">
          <div className="flex justify-center">
            <div className="inline-flex rounded-2xl p-1 border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              {[
                { key: 'story', label: 'Our Story' },
                { key: 'approach', label: 'Our Approach' },
                { key: 'expertise', label: 'Expertise' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                    activeTab === tab.key ? 'text-white' : 'hover:bg-gray-50'
                  }`}
                  style={activeTab === tab.key 
                    ? { backgroundColor: 'var(--medium-brown)' } 
                    : { color: 'var(--text-secondary)' }
                  }
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="min-h-[500px]">
            {/* Our Story Tab */}
            {activeTab === 'story' && (
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Founder Photo */}
                <div className="order-2 lg:order-1">
                  <figure
                    className="relative w-full mx-auto aspect-[4/5] lg:aspect-square rounded-3xl border-4 overflow-hidden shadow-2xl max-w-sm sm:max-w-md lg:max-w-none"
                    style={{
                      borderColor: 'var(--medium-brown)',
                      backgroundColor: 'var(--light-brown)'
                    }}
                  >
                    <img
                      src="/images/daneel-headshot.jpg"
                      alt="Daneel Nizamov headshot"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      width={1000}
                      height={1250}
                      loading="lazy"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6">
                      <div className="text-white">
                        <div className="font-bold text-lg">Daneel Nizamov</div>
                        <div className="text-sm opacity-90">Founder & Lead Automation Architect</div>
                      </div>
                    </div>
                  </figure>
                </div>

                {/* Story Content */}
                <div className="order-1 lg:order-2 space-y-8">
                  <div>
                    <h2
                      className="text-3xl font-bold mb-6"
                      style={{ color: 'var(--darkest-brown)' }}
                    >
                      From Chaos to Clarity
                    </h2>
                    <div
                      className="p-8 rounded-2xl border-2"
                      style={{
                        backgroundColor: 'var(--white)',
                        borderColor: 'var(--light-brown)'
                      }}
                    >
                      <p
                        className="text-lg mb-6 leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        I've been inside small businesses where everything feels like chaos—manual tasks eating up entire days, leads disappearing into spreadsheets, and owners working 60+ hour weeks just to stay afloat.
                      </p>
                      <p
                        className="text-lg mb-6 leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        That's exactly where I started. After years of seeing the same problems destroy otherwise great businesses, I realized something: <strong>the technology exists to fix this</strong>. The problem isn't capability—it's implementation.
                      </p>
                      <blockquote
                        className="text-xl italic font-medium p-6 rounded-xl border-l-4"
                        style={{ 
                          color: 'var(--darkest-brown)', 
                          backgroundColor: 'var(--cream)',
                          borderColor: 'var(--medium-brown)'
                        }}
                      >
                        "I launched AIzamo with one goal: replace business chaos with systems that actually work. Not in 6 months, not eventually—but in weeks."
                      </blockquote>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="space-y-6">
                    {timeline.map((item, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm" 
                             style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}>
                          {item.year}
                        </div>
                        <div className="flex-grow">
                          <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--darkest-brown)' }}>
                            {item.title}
                          </h3>
                          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Our Approach Tab */}
            {activeTab === 'approach' && (
              <div className="space-y-12">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
                    How We're Different
                  </h2>
                  <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                    While others sell you software, we build you solutions. Here's why our approach gets results.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {principles.map((principle, index) => {
                    const IconComponent = principle.icon;
                    return (
                      <div key={index} className="p-8 rounded-2xl border-2 hover:shadow-lg transition-all" 
                           style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full flex items-center justify-center" 
                               style={{ backgroundColor: 'var(--medium-brown)' }}>
                            <IconComponent size={24} color="white" />
                          </div>
                          <h3 className="text-xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                            {principle.title}
                          </h3>
                        </div>
                        <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {principle.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Process */}
                <div className="p-8 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                  <h3 className="text-2xl font-bold mb-6 text-center" style={{ color: 'var(--darkest-brown)' }}>
                    Our 4-Week Implementation Process
                  </h3>
                  <div className="grid md:grid-cols-4 gap-6">
                    {[
                      { week: 1, title: 'Discover', desc: 'Audit current systems and identify automation opportunities' },
                      { week: 2, title: 'Design', desc: 'Create custom workflows and get your approval' },
                      { week: 3, title: 'Build', desc: 'Implement and test all automations' },
                      { week: 4, title: 'Launch', desc: 'Go live with training and 30-day optimization' }
                    ].map((step, i) => (
                      <div key={i} className="text-center">
                        <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center font-bold" 
                             style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}>
                          {step.week}
                        </div>
                        <h4 className="font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                          Week {step.week}: {step.title}
                        </h4>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {step.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Expertise Tab */}
            {activeTab === 'expertise' && (
              <div className="space-y-12">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
                    Technical Expertise
                  </h2>
                  <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                    We don't just know the tools—we know how to make them work together for your specific industry.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {expertise.map((skill, index) => (
                    <div key={index} className="flex items-center gap-4 p-6 rounded-2xl border-2" 
                         style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                      <CheckCircle size={24} style={{ color: 'var(--medium-brown)' }} />
                      <div>
                        <h3 className="font-bold text-base mb-1" style={{ color: 'var(--darkest-brown)' }}>
                          {skill.area}
                        </h3>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {skill.experience}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Certifications/Tools */}
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center p-6 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                    <Building size={32} className="mx-auto mb-4" style={{ color: 'var(--medium-brown)' }} />
                    <h3 className="font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>Industries Served</h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Real Estate, Home Services, Childcare & Education</p>
                  </div>
                  <div className="text-center p-6 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                    <MapPin size={32} className="mx-auto mb-4" style={{ color: 'var(--medium-brown)' }} />
                    <h3 className="font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>Service Area</h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Western Canada + Remote Services Globally</p>
                  </div>
                  <div className="text-center p-6 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                    <Calendar size={32} className="mx-auto mb-4" style={{ color: 'var(--medium-brown)' }} />
                    <h3 className="font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>Founded</h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>2024 - Built for the modern business owner</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Values Section */}
        <section className="py-12 px-8 rounded-3xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              What We Stand For
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: 'var(--medium-brown)' }}
              >
                <Award size={28} color="white" />
              </div>
              <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                Proven Results Over Promises
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Every system we build has measurable ROI. We track speed-to-lead, conversion rates, and time savings because results matter more than features.
              </p>
            </div>

            <div className="text-center">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: 'var(--medium-brown)' }}
              >
                <Users size={28} color="white" />
              </div>
              <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                Business Owner First
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                We build for business owners who need systems that work, not IT departments who want complexity. Simple, powerful, effective.
              </p>
            </div>

            <div className="text-center">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: 'var(--medium-brown)' }}
              >
                <Zap size={28} color="white" />
              </div>
              <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                Speed of Implementation
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                While others take months to plan, we deploy in weeks. Your business can't wait for perfect—it needs working systems now.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center py-12 px-8 rounded-3xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
            Ready to Replace Chaos with Clarity?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Get a free automation audit and see exactly how we can transform your business operations in the next 30 days.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <CTAButton
              label="Get Your Free Audit"
              to="/get-started"
              variant="dark"
              size="lg"
              useNavLink
            />
            <Link 
              to="/case-studies" 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 font-semibold hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)' }}
            >
              See Client Results
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}