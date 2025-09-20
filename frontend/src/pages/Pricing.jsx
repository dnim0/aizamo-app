// frontend/src/pages/Pricing.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Clock, Shield, Zap, Users, MessageCircle, Settings } from 'lucide-react';
import CTAButton from '@/components/CTAButton';

export default function Pricing() {
  const [activeTab, setActiveTab] = useState('industry');

  const industryPackages = {
    'real-estate': {
      name: 'Real Estate',
      icon: '🏠',
      tiers: [
        {
          name: 'Starter',
          price: '$800-$1.5k',
          monthly: '$200-$400',
          timeline: '2 weeks',
          ideal: 'Solo agents / new teams',
          features: [
            'Lead capture pages + forms',
            'GHL pipeline with stages + alerts', 
            'Immediate SMS/email + 2-day follow-up',
            'Booking page + calendar sync',
            'Review booster + Google Business prompts'
          ],
          outcomes: ['Faster reply times', 'Cleaner pipeline', 'Fewer no-shows']
        },
        {
          name: 'Growth',
          price: '$1.5k-$3.5k', 
          monthly: '$400-$800',
          timeline: '3 weeks',
          ideal: 'Established agents / teams',
          popular: true,
          features: [
            'Everything in Starter',
            'Multi-channel nurture (SMS/email/VM)',
            'No-show reduction (smart reminders)', 
            'Listings/landing page templates',
            'Ads pipeline + lead routing rules',
            'Lightweight SEO + GMB optimization'
          ],
          outcomes: ['Lead-to-appointment up', 'Hands-off nurture', 'Stronger brand']
        },
        {
          name: 'Scale',
          price: '$3k-$7k',
          monthly: '$700-$1.5k', 
          timeline: '4 weeks',
          ideal: 'Teams / brokerages',
          features: [
            'Everything in Growth',
            'Round-robin + lead scoring',
            'AI agent for listing inquiries (beta)',
            'Call tracking + whisper + recordings',
            'Quarterly campaign sprints (ads + email)',
            'Dashboards (appointments, speed-to-lead, ROI)'
          ],
          outcomes: ['Team routing', 'Reporting & QA', 'Always-on growth']
        }
      ]
    },
    'home-services': {
      name: 'Home Services', 
      icon: '🔧',
      tiers: [
        {
          name: 'Starter',
          price: '$800-$1.5k',
          monthly: '$200-$400',
          timeline: '2 weeks', 
          ideal: 'Small crews',
          features: [
            'Estimate request forms',
            'Immediate SMS/email + 2-day follow-up',
            'Calendar booking + tech reminders',
            'Review booster'
          ],
          outcomes: ['Faster replies', 'On-my-way texts']
        },
        {
          name: 'Growth',
          price: '$1.5k-$3.5k',
          monthly: '$400-$800',
          timeline: '3 weeks',
          ideal: 'Growing teams',
          popular: true,
          features: [
            'Everything in Starter', 
            'Multi-channel nurture',
            'No-show reduction flow',
            'Ads pipeline + routing rules',
            'Local SEO tune-up'
          ],
          outcomes: ['More booked jobs', 'Reduced no-shows']
        },
        {
          name: 'Scale',
          price: '$3k-$7k',
          monthly: '$700-$1.5k',
          timeline: '4 weeks',
          ideal: 'Multi-crew ops',
          features: [
            'Everything in Growth',
            'Round-robin + lead scoring', 
            'Call tracking + recordings',
            'Quarterly campaign sprints',
            'Ops dashboards'
          ],
          outcomes: ['Routing + scoring', 'QA + reporting']
        }
      ]
    },
    'childcare-education': {
      name: 'Childcare & Education',
      icon: '🎓', 
      tiers: [
        {
          name: 'Starter',
          price: '$800-$1.5k',
          monthly: '$200-$400',
          timeline: '2 weeks',
          ideal: 'Single location',
          features: [
            'Program pages + forms',
            'Immediate SMS/email + 2-day follow-up',
            'Tour booking + reminders', 
            'Review prompts'
          ],
          outcomes: ['Faster replies', 'More tours']
        },
        {
          name: 'Growth', 
          price: '$1.5k-$3.5k',
          monthly: '$400-$800',
          timeline: '3 weeks',
          ideal: 'Multi-programs',
          popular: true,
          features: [
            'Everything in Starter',
            'Multi-channel nurture',
            'No-show reduction',
            'Landing templates',
            'Light SEO + GMB optimization'
          ],
          outcomes: ['No-show ↓', 'Hands-off nurture']
        },
        {
          name: 'Scale',
          price: '$3k-$7k',
          monthly: '$700-$1.5k',
          timeline: '4 weeks',
          ideal: 'Multi-site orgs',
          features: [
            'Everything in Growth',
            'Round-robin + scoring (by program/site)',
            'Quarterly enrollment sprints',
            'Dashboards'
          ],
          outcomes: ['Routing + reporting', 'Always-on growth']
        }
      ]
    }
  };

  const coreModules = [
    {
      name: 'Lead Response System',
      description: 'Sub-60 second automated replies with smart routing',
      price: 'From $1.2k setup',
      features: ['Instant SMS/Email', 'Lead scoring', 'CRM integration', 'Follow-up sequences']
    },
    {
      name: 'Appointment Automation',
      description: 'Self-service booking with intelligent reminders',
      price: 'From $900 setup', 
      features: ['Calendar sync', 'No-show reduction', 'Confirmation flows', 'Rescheduling']
    },
    {
      name: 'Review Generation Engine',
      description: 'Systematic reputation building on autopilot',
      price: 'From $600 setup',
      features: ['Trigger automation', 'Multi-platform posting', 'Response management', 'Analytics']
    },
    {
      name: 'Multi-Channel Nurture',
      description: 'Keep prospects engaged across all touchpoints',  
      price: 'From $1.5k setup',
      features: ['Email sequences', 'SMS campaigns', 'Voice drops', 'Social follow-up']
    }
  ];

  return (
    <section id="pricing" className="section" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="container page-pad space-y-12">
        {/* Header */}
        <header className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-6 section-header-underline animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            Transparent Pricing
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            Choose from proven industry packages or get a custom solution built specifically for your business model.
            All pricing includes setup, training, documentation, and 30-day optimization.
          </p>
          
          {/* Value Props */}
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
              <Clock size={16} />
              <span>2-4 week delivery</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
              <Settings size={16} />
              <span>Full documentation</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
              <Users size={16} />
              <span>30-day optimization</span>
            </div>
          </div>
        </header>

        {/* Pricing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-xl p-1 border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            <button
              onClick={() => setActiveTab('industry')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'industry' 
                  ? 'text-white' 
                  : 'hover:bg-gray-50'
              }`}
              style={activeTab === 'industry' ? { backgroundColor: 'var(--medium-brown)' } : { color: 'var(--text-secondary)' }}
            >
              Industry Packages
            </button>
            <button
              onClick={() => setActiveTab('modules')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'modules' 
                  ? 'text-white'
                  : 'hover:bg-gray-50'
              }`}
              style={activeTab === 'modules' ? { backgroundColor: 'var(--medium-brown)' } : { color: 'var(--text-secondary)' }}
            >
              Core Modules
            </button>
          </div>
        </div>

        {/* Industry Packages */}
        {activeTab === 'industry' && (
          <div className="space-y-16">
            {Object.entries(industryPackages).map(([slug, industry]) => (
              <div key={slug} className="space-y-8">
                <div className="text-center">
                  <Link 
                    to={`/industries/${slug}`}
                    className="group inline-flex items-center gap-3 mb-4 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg rounded-2xl p-4 hover:-translate-y-1"
                    style={{ backgroundColor: 'transparent' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--white)';
                      e.currentTarget.style.boxShadow = '0 20px 40px rgba(148, 124, 112, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{industry.icon}</span>
                    <h2 className="text-3xl font-bold group-hover:text-opacity-90 transition-all duration-300" style={{ color: 'var(--darkest-brown)' }}>
                      {industry.name}
                    </h2>
                    <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" style={{ color: 'var(--medium-brown)' }} />
                  </Link>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                  {industry.tiers.map((tier, index) => (
                    <div
                      key={tier.name}
                      className={`relative rounded-3xl border-2 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                        tier.popular ? 'ring-2 ring-opacity-50 scale-105' : 'hover:scale-102'
                      }`}
                      style={{ 
                        backgroundColor: 'var(--white)', 
                        borderColor: tier.popular ? 'var(--medium-brown)' : 'var(--light-brown)',
                        ...(tier.popular && { ringColor: 'var(--medium-brown)' })
                      }}
                    >
                      {tier.popular && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                          <span 
                            className="px-4 py-1 rounded-full text-xs font-semibold text-white"
                            style={{ backgroundColor: 'var(--medium-brown)' }}
                          >
                            Most Popular
                          </span>
                        </div>
                      )}

                      <div className="text-center mb-6">
                        <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                          {tier.name}
                        </h3>
                        <div className="text-xs px-3 py-1 rounded-full border inline-block mb-4" 
                             style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                          {tier.ideal}
                        </div>
                        
                        <div className="space-y-1">
                          <div className="text-3xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                            {tier.price}
                          </div>
                          <div className="text-base" style={{ color: 'var(--text-light)' }}>
                            setup + {tier.monthly}/month
                          </div>
                          <div className="text-sm" style={{ color: 'var(--text-light)' }}>
                            ~{tier.timeline} implementation
                          </div>
                        </div>
                      </div>

                      {/* Outcomes */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                          Key Outcomes:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {tier.outcomes.map((outcome, i) => (
                            <span 
                              key={i}
                              className="text-xs px-2 py-1 rounded-full border"
                              style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)', backgroundColor: 'rgba(148, 124, 112, 0.1)' }}
                            >
                              {outcome}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mb-8 space-y-3">
                        {tier.features.map((feature, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <Check size={16} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--medium-brown)' }} />
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      <CTAButton
                        label="Get Started"
                        to="/get-started"
                        variant={tier.popular ? "dark" : "light"}
                        size="md"
                        fullWidth
                        useNavLink
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Core Modules */}
        {activeTab === 'modules' && (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
                Individual Core Modules
              </h2>
              <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                Build your automation stack piece by piece. Each module integrates seamlessly and can be deployed independently.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {coreModules.map((module, index) => (
                <div
                  key={index}
                  className="rounded-2xl border-2 p-8 hover:shadow-xl transition-all hover:-translate-y-1"
                  style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}
                >
                  <div className="mb-6">
                    <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                      {module.name}
                    </h3>
                    <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                      {module.description}
                    </p>
                    <div className="text-lg font-semibold" style={{ color: 'var(--medium-brown)' }}>
                      {module.price}
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    {module.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <Check size={14} style={{ color: 'var(--medium-brown)' }} />
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <CTAButton
                    label="Learn More"
                    to="/get-started"
                    variant="light"
                    size="sm"
                    fullWidth
                    useNavLink
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Custom Solutions CTA */}
        <section className="text-center py-16 px-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: 'var(--medium-brown)' }}>
              <MessageCircle size={32} color="white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Need Something Custom?
            </h2>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Don't see your industry or specific automation needs listed? We specialize in creating 
              tailored solutions for unique business models. Tell us about your challenges and we'll 
              design the perfect automation strategy for your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <CTAButton
                label="Get Custom Solution"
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
                Browse all solutions first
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
                <span>Custom timeline</span>
              </div>
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Shield size={16} />
                <span>Fixed-price projects</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-8">
          <h2 className="text-2xl font-bold text-center" style={{ color: 'var(--darkest-brown)' }}>
            Pricing Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="p-6 rounded-xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                  What's included in setup cost?
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Complete automation build, integrations, testing, documentation, training, and 30-day optimization period.
                </p>
              </div>
              
              <div className="p-6 rounded-xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                  Who manages the systems?
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  We build and maintain everything for you. Monthly retainer includes system upkeep, optimizations, and support.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="p-6 rounded-xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                  What are monthly costs?
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Tool subscriptions (CRM, automation platforms) plus optional management and optimization support.
                </p>
              </div>
              
              <div className="p-6 rounded-xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                  Can I start small and expand?
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Absolutely. Start with Starter tier, then add modules or upgrade as your business grows.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="text-center pt-8">
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Get a detailed proposal with exact pricing, timeline, and expected ROI for your specific business.
          </p>
          
          <CTAButton
            label="Get Your Custom Proposal"
            to="/get-started"
            variant="dark"
            size="lg"
            useNavLink
          />
        </section>
      </div>
    </section>
  );
}