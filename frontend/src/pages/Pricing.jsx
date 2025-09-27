// frontend/src/pages/Pricing.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Clock, Shield, Zap, Users, MessageCircle, Settings, Rocket } from 'lucide-react';
import CTAButton from '@/components/CTAButton';

export default function Pricing() {
  const [activeTab, setActiveTab] = useState('industry');

  const industryPackages = {
    'real-estate': {
      name: 'Real Estate',
      icon: '🏠',
      tiers: [
        {
          name: 'Pilot',
          price: '$497',
          monthly: 'one-time',
          timeline: '1 week',
          ideal: 'Test our results first',
          pilot: true,
          features: [
            'Missed-call text-back system',
            'Basic listing inquiry forms', 
            'Simple showing scheduler',
            'Review collection for agent profiles',
            '30-day trial period'
          ],
          outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'],
          description: '30-Day Risk-Free Trial'
        },
        {
          name: 'Starter',
          price: '$1,000',
          monthly: '$300',
          timeline: '2 weeks',
          ideal: 'Solo agents / new teams',
          features: [
            'Professional agent website with IDX integration',
            'Lead capture pages + property valuation tools',
            'CRM pipeline (Lead → Showing → Under Contract)', 
            'Immediate SMS/email + 2-day follow-up',
            'Showing scheduler with calendar sync',
            'Review booster + Google Business optimization'
          ],
          outcomes: ['Faster reply times', 'Professional presence', 'Fewer no-shows']
        },
        {
          name: 'Growth',
          price: '$1,400', 
          monthly: '$600',
          timeline: '3 weeks',
          ideal: 'Established agents / teams',
          popular: true,
          features: [
            'Everything in Starter',
            'Advanced website with neighborhood pages',
            'Open-house kiosk mode (QR sign-in)',
            'AI agents for listing inquiries (chat/SMS)', 
            'Multi-channel nurture (SMS/email/VM)',
            'Inventory/listing sync automation',
            'Ads pipeline + lead routing rules',
            'Reactivation campaigns for old leads'
          ],
          outcomes: ['Lead-to-appointment up', 'Hands-off nurture', 'Always-on growth']
        },
        {
          name: 'Scale',
          price: '$2,000',
          monthly: '$1,000', 
          timeline: '4 weeks',
          ideal: 'Teams / brokerages',
          features: [
            'Everything in Growth',
            'Team/brokerage website with agent profiles',
            'Real Estate Growth OS bundle',
            'Team lead routing by territory/specialty',
            'Attribution tracking (ad → closing)',
            'QA & call coaching for agent teams',
            'Multi-location management',
            'Quarterly campaign sprints'
          ],
          outcomes: ['Team coordination', 'Advanced reporting', 'Scalable systems']
        }
      ]
    },
    'home-services': {
      name: 'Home Services', 
      icon: '🔧',
      tiers: [
        {
          name: 'Pilot',
          price: '$497',
          monthly: 'one-time',
          timeline: '1 week',
          ideal: 'Test our results first',
          pilot: true,
          features: [
            'Missed-call text-back system',
            'Basic estimate request forms', 
            'Simple job scheduler',
            'Review collection system',
            '30-day trial period'
          ],
          outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'],
          description: '30-Day Risk-Free Trial'
        },
        {
          name: 'Starter',
          price: '$1,000',
          monthly: '$300',
          timeline: '2 weeks', 
          ideal: 'Small crews',
          features: [
            'Professional service website with galleries',
            'Estimate request forms + photo upload',
            'CRM pipeline (Lead → Estimate → Complete)',
            'Immediate SMS/email + 2-day follow-up',
            'Job booking + tech arrival notifications',
            'Review booster system'
          ],
          outcomes: ['Faster replies', 'Professional image', 'On-my-way texts']
        },
        {
          name: 'Growth',
          price: '$1,400',
          monthly: '$600',
          timeline: '3 weeks',
          ideal: 'Growing teams',
          popular: true,
          features: [
            'Everything in Starter',
            'Advanced website with service calculators', 
            'Service dispatch & "on my way" texts',
            'AI agents for service inquiries',
            'Multi-channel follow-up sequences',
            'Intake & eSign for service agreements',
            'Local SEO + Google My Business optimization',
            'Lead scoring by job value/urgency'
          ],
          outcomes: ['More booked jobs', 'Reduced no-shows', 'Higher conversion']
        },
        {
          name: 'Scale',
          price: '$2,000',
          monthly: '$1,000',
          timeline: '4 weeks',
          ideal: 'Multi-crew ops',
          features: [
            'Everything in Growth',
            'Multi-location website with territories',
            'Multi-crew routing and job assignment',
            'Call tracking + recordings for QC',
            'Payments & invoicing automation',
            'QA scorecards for technician performance',
            'Multi-location management for franchises',
            'Inventory sync for parts/materials'
          ],
          outcomes: ['Crew coordination', 'Quality control', 'Operational excellence']
        }
      ]
    },
    'childcare-education': {
      name: 'Childcare & Education',
      icon: '🎓', 
      tiers: [
        {
          name: 'Pilot',
          price: '$497',
          monthly: 'one-time',
          timeline: '1 week',
          ideal: 'Test our results first',
          pilot: true,
          features: [
            'Missed-call text-back system',
            'Basic program inquiry forms', 
            'Simple tour scheduler',
            'Parent review collection',
            '30-day trial period'
          ],
          outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'],
          description: '30-Day Risk-Free Trial'
        },
        {
          name: 'Starter',
          price: '$1,000',
          monthly: '$300',
          timeline: '2 weeks',
          ideal: 'Single location',
          features: [
            'Professional childcare website with programs',
            'Program pages + enrollment forms',
            'CRM pipeline (Inquiry → Tour → Enrolled)',
            'Immediate SMS/email + 2-day follow-up',
            'Tour booking + reminder system', 
            'Review prompts for parent testimonials'
          ],
          outcomes: ['Faster replies', 'Professional presence', 'More tours']
        },
        {
          name: 'Growth', 
          price: '$1,400',
          monthly: '$600',
          timeline: '3 weeks',
          ideal: 'Multi-programs',
          popular: true,
          features: [
            'Everything in Starter',
            'Enhanced website with virtual tours',
            'Waitlist & enrollment automation',
            'AI agents for enrollment inquiries',
            'Multi-language communications (Spanish+)',
            'Client/parent portals for updates',
            'No-show reduction for tours',
            'Email templates for seasonal campaigns'
          ],
          outcomes: ['Automated enrollment', 'Parent engagement', 'Hands-off nurture']
        },
        {
          name: 'Scale',
          price: '$2,000',
          monthly: '$1,000',
          timeline: '4 weeks',
          ideal: 'Multi-site orgs',
          features: [
            'Everything in Growth',
            'Multi-site website with locations',
            'Multi-site management for chains',
            'Lead routing by program/age/location',
            'Compliance & consent management',
            'Payment & billing automation (tuition)',
            'Customer feedback & NPS tracking',
            'Staff onboarding & training automation'
          ],
          outcomes: ['Multi-site coordination', 'Compliance management', 'Scalable operations']
        }
      ]
    }
  };

  const coreModules = [
    {
      name: 'Starter Automation Trial',
      description: 'Test our core automation with minimal risk - perfect for validating ROI before committing',
      price: '$497',
      subtitle: 'Risk-free trial',
      timeline: '1 week setup',
      features: ['Basic lead capture forms', 'SMS/email automation', 'Simple scheduling', 'Review collection system'],
      pilot: true,
      popular: false
    },
    {
      name: 'AI Agents (Chat & Phone)',
      description: '24/7 automated responses via chat, SMS, and phone - never miss a lead again',
      price: '$997',
      subtitle: 'Chat+SMS package',
      timeline: '2-3 weeks',
      features: ['24/7 chat responses', 'SMS automation', 'Phone call handling', 'Lead qualification'],
      bundleNote: 'Premium feature - included in Growth and Scale packages',
      popular: true
    },
    {
      name: 'Lead Response System',
      description: 'Respond to leads 10x faster than competitors - capture 40% more appointments',
      price: '$897',
      subtitle: 'Professional tier',
      timeline: '1-2 weeks',
      features: ['Instant SMS/Email responses', 'Lead scoring & routing', 'CRM integration', 'Multi-step follow-up sequences'],
      bundleNote: 'Save 30% when included in Growth or Scale packages'
    },
    {
      name: 'Professional Website + Lead Capture',
      description: 'Industry-specific website that converts visitors into qualified leads automatically',
      price: '$997',
      subtitle: 'Advanced package',
      timeline: '1-2 weeks',
      features: ['Mobile-optimized design', 'Lead capture forms', 'Industry-specific features', 'SEO optimization'],
      bundleNote: 'Included free in Starter package and above'
    },
    {
      name: 'Appointment Automation',
      description: 'Self-service booking with smart reminders - reduce no-shows by 60%',
      price: '$597',
      subtitle: 'Smart booking',
      timeline: '1 week',
      features: ['Calendar sync', 'No-show reduction flows', 'Confirmation sequences', 'Reschedule automation'],
      bundleNote: 'Save 25% when bundled with Lead Response System'
    },
    {
      name: 'Review Generation Engine',
      description: 'Systematic reputation building - get 5x more positive reviews on autopilot',
      price: '$497',
      subtitle: 'Multi-platform',
      timeline: '3-5 days',
      features: ['Automated review requests', 'Multi-platform posting', 'Response management', 'Review analytics'],
      bundleNote: 'Most popular add-on for existing clients'
    },
    {
      name: 'Multi-Channel Nurture',
      description: 'Keep prospects engaged across email, SMS, and voicemail - increase conversions by 35%',
      price: '$997',
      subtitle: 'Full channel automation',
      timeline: '1-2 weeks',
      features: ['Email sequences', 'SMS campaigns', 'Voice drops', 'Social media automation'],
      bundleNote: 'Requires Lead Response System foundation'
    },
    {
      name: 'Team Management & Routing',
      description: 'Intelligent lead distribution and team performance tracking for growing businesses',
      price: '$1,097',
      subtitle: 'Smart routing',
      timeline: '1-2 weeks',
      features: ['Lead routing rules', 'Team performance dashboards', 'Call tracking', 'QA scorecards'],
      bundleNote: 'Perfect for teams of 3+ people'
    },
    {
      name: 'Marketing Attribution & Analytics',
      description: 'Track ROI across all channels with detailed attribution and conversion analytics',
      price: '$697',
      subtitle: 'Full attribution',
      timeline: '1 week',
      features: ['UTM tracking', 'Cross-channel attribution', 'ROI dashboards', 'Conversion analytics'],
      bundleNote: 'Essential for multi-channel marketing'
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

                <div className="grid lg:grid-cols-4 gap-6">
                  {industry.tiers.map((tier, index) => (
                    <div
                      key={tier.name}
                      className={`relative rounded-3xl border-2 p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 flex flex-col ${
                        tier.popular ? 'ring-2 ring-opacity-50 scale-105' : tier.pilot ? 'border-dashed' : 'hover:scale-102'
                      }`}
                      style={{ 
                        backgroundColor: 'var(--white)', 
                        borderColor: tier.popular ? 'var(--medium-brown)' : tier.pilot ? 'var(--medium-brown)' : 'var(--light-brown)',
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

                      {tier.pilot && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                          <span 
                            className="px-4 py-1 rounded-full text-xs font-semibold text-white flex items-center gap-1"
                            style={{ backgroundColor: 'var(--medium-brown)' }}
                          >
                            <Rocket size={12} />
                            Try First
                          </span>
                        </div>
                      )}

                      <div className="text-center mb-6">
                        <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                          {tier.name}
                        </h3>
                        <div className="text-xs px-3 py-1 rounded-full border inline-block mb-4" 
                             style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                          {tier.ideal}
                        </div>
                        
                        <div className="space-y-1">
                          <div className="text-2xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                            {tier.monthly === 'one-time' ? tier.price : `${tier.price} setup`}
                          </div>
                          {tier.monthly !== 'one-time' && (
                            <div className="text-lg font-semibold" style={{ color: 'var(--darkest-brown)' }}>
                              {tier.monthly}/month
                            </div>
                          )}
                          {tier.monthly === 'one-time' && (
                            <div className="text-sm" style={{ color: 'var(--text-light)' }}>
                              one-time payment
                            </div>
                          )}
                          <div className="text-sm" style={{ color: 'var(--text-light)' }}>
                            ~{tier.timeline} implementation
                          </div>
                        </div>
                      </div>

                      {/* Special pilot description */}
                      {tier.pilot && (
                        <div className="mb-4 p-3 rounded-lg border" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--medium-brown)' }}>
                          <p className="text-xs text-center font-medium" style={{ color: 'var(--medium-brown)' }}>
                            💡 Full refund if not satisfied • Credit toward upgrade if you continue
                          </p>
                        </div>
                      )}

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
                      <div className="mb-8 space-y-2 flex-grow">
                        {tier.features.map((feature, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <Check size={14} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--medium-brown)' }} />
                            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto">
                        <CTAButton
                          label={tier.pilot ? "Start Trial" : "Get Started"}
                          to={`/get-started?source=pricing&package=${encodeURIComponent(tier.name)}&industry=${encodeURIComponent(industry.name)}`}
                          variant={tier.popular ? "dark" : "light"}
                          size="sm"
                          fullWidth
                          useNavLink
                        />
                      </div>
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
              <p className="text-lg max-w-3xl mx-auto mb-6" style={{ color: 'var(--text-secondary)' }}>
                Build your automation stack piece by piece. Each module integrates seamlessly and can be deployed independently.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm" 
                   style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)', backgroundColor: 'rgba(148, 124, 112, 0.1)' }}>
                💡 Most clients save 30-40% by choosing our Growth package instead
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreModules.map((module, index) => (
                <div
                  key={index}
                  className={`rounded-2xl border-2 p-6 hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col ${
                    module.popular ? 'ring-2 ring-opacity-50' : module.pilot ? 'border-dashed' : ''
                  }`}
                  style={{ 
                    backgroundColor: 'var(--white)', 
                    borderColor: module.popular ? 'var(--medium-brown)' : module.pilot ? 'var(--medium-brown)' : 'var(--light-brown)',
                    ...(module.popular && { ringColor: 'var(--medium-brown)' })
                  }}
                >
                  {module.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span 
                        className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                        style={{ backgroundColor: 'var(--medium-brown)' }}
                      >
                        Most Popular
                      </span>
                    </div>
                  )}

                  {module.pilot && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span 
                        className="px-3 py-1 rounded-full text-xs font-semibold text-white flex items-center gap-1"
                        style={{ backgroundColor: 'var(--medium-brown)' }}
                      >
                        <Rocket size={10} />
                        Try First
                      </span>
                    </div>
                  )}

                  <div className="mb-4">
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                      {module.name}
                    </h3>
                    <p className="text-sm mb-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {module.description}
                    </p>
                    
                    <div className="space-y-1">
                      <div className="text-lg font-bold" style={{ color: 'var(--medium-brown)' }}>
                        {module.price}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--text-light)' }}>
                        {module.subtitle}
                      </div>
                      {module.timeline && (
                        <div className="text-xs" style={{ color: 'var(--text-light)' }}>
                          {module.timeline}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bundle note for pilot */}
                  {module.pilot && (
                    <div className="mb-4 p-2 rounded-lg border" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--medium-brown)' }}>
                      <p className="text-xs text-center font-medium" style={{ color: 'var(--medium-brown)' }}>
                        💡 Full refund if not satisfied • Credit toward full package
                      </p>
                    </div>
                  )}

                  {/* Bundle note for others */}
                  {module.bundleNote && !module.pilot && (
                    <div className="mb-4 p-2 rounded border text-xs text-center" 
                         style={{ backgroundColor: 'rgba(148, 124, 112, 0.05)', borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                      💰 {module.bundleNote}
                    </div>
                  )}

                  <div className="space-y-2 mb-6 flex-grow">
                    {module.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check size={12} className="flex-shrink-0 mt-1" style={{ color: 'var(--medium-brown)' }} />
                        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <CTAButton
                      label={module.pilot ? "Start Trial" : "Get Quote"}
                      to={`/get-started?source=core-modules&module=${encodeURIComponent(module.name)}`}
                      variant={module.popular ? "dark" : "light"}
                      size="sm"
                      fullWidth
                      useNavLink
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Bundle recommendation */}
            <div className="text-center p-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                Save More with Complete Packages
              </h3>
              <p className="text-sm mb-6 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                Most successful clients combine 3-4 modules. Our Growth package includes the most popular modules 
                at 30-40% savings compared to individual pricing.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <CTAButton
                  label="View Growth Package"
                  to="#industry"
                  variant="dark"
                  size="md"
                  onClick={() => setActiveTab('industry')}
                />
                <Link 
                  to="/get-started"
                  className="px-6 py-3 rounded-xl border-2 font-semibold hover:shadow-lg transition-all"
                  style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)' }}
                >
                  Get Custom Quote
                </Link>
              </div>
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