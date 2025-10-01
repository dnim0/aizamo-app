// frontend/src/pages/Pricing.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Clock, Shield, Zap, Users, MessageCircle, Settings, Rocket, Sparkles } from 'lucide-react';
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
            '30-day money-back guarantee'
          ],
          outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'],
          description: '100% Money-Back Guarantee',
          guarantee:
            "Not happy? Get a full refund within 30 days. We're that confident in our results."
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
            '30-day money-back guarantee'
          ],
          outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'],
          description: '100% Money-Back Guarantee',
          guarantee:
            "Not happy? Get a full refund within 30 days. We're that confident in our results."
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
            '30-day money-back guarantee'
          ],
          outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'],
          description: '100% Money-Back Guarantee',
          guarantee:
            "Not happy? Get a full refund within 30 days. We're that confident in our results."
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
      description:
        'Test our core automation with minimal risk - perfect for validating ROI before committing',
      price: '$497',
      subtitle: 'Risk-free trial',
      timeline: '1 week setup',
      features: [
        'Basic lead capture forms',
        'SMS/email automation',
        'Simple scheduling',
        'Review collection system'
      ],
      pilot: true,
      popular: false,
      guarantee: '30-day money-back guarantee'
    },
    {
      name: 'AI Agents (Chat & Phone)',
      description:
        '24/7 automated responses via chat, SMS, and phone - never miss a lead again',
      price: '$997',
      subtitle: 'Chat+SMS package',
      timeline: '2-3 weeks',
      features: [
        '24/7 chat responses',
        'SMS automation',
        'Phone call handling',
        'Lead qualification'
      ],
      bundleNote: 'Premium feature - included in Growth and Scale packages',
      popular: true
    },
    {
      name: 'Lead Response System',
      description:
        'Respond to leads 10x faster than competitors - capture 40% more appointments',
      price: '$897',
      subtitle: 'Professional tier',
      timeline: '1-2 weeks',
      features: [
        'Instant SMS/Email responses',
        'Lead scoring & routing',
        'CRM integration',
        'Multi-step follow-up sequences'
      ],
      bundleNote: 'Save 30% when included in Growth or Scale packages'
    },
    {
      name: 'Professional Website + Lead Capture',
      description:
        'Industry-specific website that converts visitors into qualified leads automatically',
      price: '$997',
      subtitle: 'Advanced package',
      timeline: '1-2 weeks',
      features: [
        'Mobile-optimized design',
        'Lead capture forms',
        'Industry-specific features',
        'SEO optimization'
      ],
      bundleNote: 'Included free in Starter package and above'
    },
    {
      name: 'Appointment Automation',
      description:
        'Self-service booking with smart reminders - reduce no-shows by 60%',
      price: '$597',
      subtitle: 'Smart booking',
      timeline: '1 week',
      features: [
        'Calendar sync',
        'No-show reduction flows',
        'Confirmation sequences',
        'Reschedule automation'
      ],
      bundleNote: 'Save 25% when bundled with Lead Response System'
    },
    {
      name: 'Review Generation Engine',
      description:
        'Systematic reputation building - get 5x more positive reviews on autopilot',
      price: '$497',
      subtitle: 'Multi-platform',
      timeline: '3-5 days',
      features: [
        'Automated review requests',
        'Multi-platform posting',
        'Response management',
        'Review analytics'
      ],
      bundleNote: 'Most popular add-on for existing clients'
    },
    {
      name: 'Multi-Channel Nurture',
      description:
        'Keep prospects engaged across email, SMS, and voicemail - increase conversions by 35%',
      price: '$997',
      subtitle: 'Full channel automation',
      timeline: '1-2 weeks',
      features: [
        'Email sequences',
        'SMS campaigns',
        'Voice drops',
        'Social media automation'
      ],
      bundleNote: 'Requires Lead Response System foundation'
    },
    {
      name: 'Team Management & Routing',
      description:
        'Intelligent lead distribution and team performance tracking for growing businesses',
      price: '$1,097',
      subtitle: 'Smart routing',
      timeline: '1-2 weeks',
      features: [
        'Lead routing rules',
        'Team performance dashboards',
        'Call tracking',
        'QA scorecards'
      ],
      bundleNote: 'Perfect for teams of 3+ people'
    },
    {
      name: 'Marketing Attribution & Analytics',
      description:
        'Track ROI across all channels with detailed attribution and conversion analytics',
      price: '$697',
      subtitle: 'Full attribution',
      timeline: '1 week',
      features: [
        'UTM tracking',
        'Cross-channel attribution',
        'ROI dashboards',
        'Conversion analytics'
      ],
      bundleNote: 'Essential for multi-channel marketing'
    }
  ];

  return (
    <section
      id="pricing"
      className="section overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 20% 80%, rgba(219, 193, 172, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(150, 114, 89, 0.1) 0%, transparent 50%),
          linear-gradient(135deg, var(--cream) 0%, var(--light-brown) 100%)
        `
      }}
    >
      {/* header */}
      <div className="container page-pad space-y-16 relative">
        <header className="text-center mb-16">
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
            style={{
              background: 'rgba(148, 124, 112, 0.1)',
              color: 'var(--medium-brown)',
              border: '1px solid var(--light-brown)'
            }}
          >
            <Sparkles size={16} />
            Transparent Pricing
          </span>

          <h1
            className="text-5xl md:text-6xl font-bold mb-8"
            style={{ color: 'var(--darkest-brown)' }}
          >
            Select Your Automation Path
          </h1>

          <p
            className="text-xl max-w-4xl mx-auto leading-relaxed mb-12"
            style={{ color: 'var(--text-secondary)' }}
          >
            Choose from proven industry packages or get a custom solution built specifically for your
            business model. All pricing includes setup, training, documentation, and 30-day
            optimization.
          </p>

          {/* value props (no blur) */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Clock, label: '2-4 week delivery' },
              { icon: Settings, label: 'Documentation & handover' }, // updated
              { icon: Users, label: '30-day performance tuning' } // updated
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-center gap-3 p-4 rounded-2xl"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(236, 224, 209, 0.3))',
                  border: '1px solid rgba(148, 124, 112, 0.2)'
                }}
              >
                <item.icon size={20} style={{ color: 'var(--medium-brown)' }} />
                <span className="text-sm font-medium" style={{ color: 'var(--text-light)' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </header>

        {/* toggle */}
        <div className="flex justify-center mb-16">
          <div
            className="inline-flex rounded-2xl p-1"
            style={{
              background: 'rgba(255, 255, 255, 0.8)',
              border: '2px solid var(--light-brown)'
            }}
          >
            <button
              onClick={() => setActiveTab('industry')}
              className={`px-8 py-4 rounded-xl font-semibold transition-all ${
                activeTab === 'industry' ? 'text-white shadow-lg' : 'hover:bg-gray-50'
              }`}
              style={
                activeTab === 'industry'
                  ? { background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }
                  : { color: 'var(--text-secondary)' }
              }
            >
              Industry Packages
            </button>
            <button
              onClick={() => setActiveTab('modules')}
              className={`px-8 py-4 rounded-xl font-semibold transition-all ${
                activeTab === 'modules' ? 'text-white shadow-lg' : 'hover:bg-gray-50'
              }`}
              style={
                activeTab === 'modules'
                  ? { background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }
                  : { color: 'var(--text-secondary)' }
              }
            >
              Core Modules
            </button>
          </div>
        </div>

        {/* industry packages */}
        {activeTab === 'industry' && (
          <div className="space-y-20">
            {Object.entries(industryPackages).map(([slug, industry]) => (
              <div key={slug} className="space-y-12">
                <div className="text-center">
                  <Link
                    to={`/industries/${slug}`}
                    className="group inline-flex items-center gap-3 mb-4 cursor-pointer transition-all duration-300 hover:scale-105 rounded-3xl p-4"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.8)';
                      e.currentTarget.style.boxShadow = '0 20px 40px rgba(148, 124, 112, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <span className="text-5xl group-hover:rotate-12 transition-transform duration-300">
                      {industry.icon}
                    </span>
                    <h2 className="text-4xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                      {industry.name}
                    </h2>
                    <ArrowRight
                      size={24}
                      className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300"
                      style={{ color: 'var(--medium-brown)' }}
                    />
                  </Link>
                </div>

                <div className="grid lg:grid-cols-4 gap-8">
                  {industry.tiers.map((tier) => (
                    <div
                      key={tier.name}
                      className={`relative rounded-3xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col ${
                        tier.popular ? 'scale-105 pt-20' : tier.pilot ? 'pt-12' : 'pt-8'
                      }`} /* why: extra top padding prevents badge from overlapping the heading */
                      style={{
                        background: tier.popular
                          ? 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))'
                          : 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.3))',
                        border: tier.pilot
                          ? '2px dashed rgba(148, 124, 112, 0.3)'
                          : tier.popular
                          ? 'none'
                          : '1px solid rgba(148, 124, 112, 0.2)',
                        ...(tier.popular && { boxShadow: '0 0 40px rgba(148, 124, 112, 0.3)' })
                      }}
                    >
                      {tier.popular && (
                        <div className="absolute top-3 left-1/2 -translate-x-1/2">
                          <span
                            className="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap"
                            style={{ background: 'white', color: 'var(--darkest-brown)' }}
                          >
                            MOST POPULAR
                          </span>
                        </div>
                      )}

                      {tier.pilot && (
                        <div className="absolute top-4 right-4">
                          <span
                            className="px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"
                            style={{
                              background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))',
                              color: 'white'
                            }}
                          >
                            <Rocket size={12} />
                            TRY FIRST
                          </span>
                        </div>
                      )}

                      <div className="p-8 pt-2 flex flex-col flex-grow">
                        <div className="text-center mb-6">
                          <h3
                            className={`text-2xl font-bold mb-2 ${tier.popular ? 'text-white' : ''}`}
                            style={{ color: tier.popular ? undefined : 'var(--darkest-brown)' }}
                          >
                            {tier.name}
                          </h3>
                          <div
                            className={`text-xs px-3 py-1 rounded-full border inline-block mb-4 ${
                              tier.popular ? 'border-white border-opacity-30 text-white text-opacity-80' : ''
                            }`}
                            style={{
                              borderColor: tier.popular ? undefined : 'var(--light-brown)',
                              color: tier.popular ? undefined : 'var(--text-light)'
                            }}
                          >
                            {tier.ideal}
                          </div>

                          <div className="space-y-1">
                            <div
                              className={`text-4xl font-bold bg-clip-text ${
                                tier.popular ? 'text-white' : 'text-transparent'
                              }`}
                              style={{
                                backgroundImage: tier.popular
                                  ? undefined
                                  : 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))'
                              }}
                            >
                              {tier.monthly === 'one-time' ? tier.price : `${tier.price}`}
                            </div>
                            {tier.monthly !== 'one-time' && (
                              <div
                                className={`text-lg font-semibold ${tier.popular ? 'text-white opacity-90' : ''}`}
                                style={{ color: tier.popular ? undefined : 'var(--darkest-brown)' }}
                              >
                                + {tier.monthly}/month
                              </div>
                            )}
                            {tier.monthly === 'one-time' && (
                              <div
                                className={`text-sm ${tier.popular ? 'text-white opacity-80' : ''}`}
                                style={{ color: tier.popular ? undefined : 'var(--text-light)' }}
                              >
                                one-time payment
                              </div>
                            )}
                            <div
                              className={`text-sm ${tier.popular ? 'text-white opacity-80' : ''}`}
                              style={{ color: tier.popular ? undefined : 'var(--text-light)' }}
                            >
                              ~{tier.timeline} implementation
                            </div>
                          </div>
                        </div>

                        {tier.pilot && tier.guarantee && (
                          <div
                            className="mb-6 p-4 rounded-2xl"
                            style={{
                              background:
                                'linear-gradient(135deg, rgba(148, 124, 112, 0.1), rgba(148, 124, 112, 0.05))',
                              border: '1px solid var(--medium-brown)'
                            }}
                          >
                            <div className="flex items-center justify-center gap-2 mb-2">
                              <Shield size={18} style={{ color: 'var(--medium-brown)' }} />
                              <span className="font-bold text-sm" style={{ color: 'var(--darkest-brown)' }}>
                                {tier.description}
                              </span>
                            </div>
                            <p className="text-xs text-center" style={{ color: 'var(--text-secondary)' }}>
                              {tier.guarantee}
                            </p>
                          </div>
                        )}

                        <div className="mb-6">
                          <h4
                            className={`text-sm font-semibold mb-3 ${tier.popular ? 'text-white' : ''}`}
                            style={{ color: tier.popular ? undefined : 'var(--darkest-brown)' }}
                          >
                            Key Outcomes:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {tier.outcomes.map((outcome, i) => (
                              <span
                                key={i}
                                className={`text-xs px-3 py-1 rounded-full ${
                                  tier.popular ? 'bg-white bg-opacity-20 text-white' : ''
                                }`}
                                style={{
                                  background: tier.popular ? undefined : 'rgba(148, 124, 112, 0.1)',
                                  color: tier.popular ? undefined : 'var(--medium-brown)',
                                  border: tier.popular
                                    ? '1px solid rgba(255,255,255,0.3)'
                                    : '1px solid var(--light-brown)'
                                }}
                              >
                                {outcome}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3 flex-grow mb-8">
                          {tier.features.map((feature, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <div
                                className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                  tier.popular ? 'bg-white bg-opacity-20' : ''
                                }`}
                                style={{ background: tier.popular ? undefined : 'rgba(148, 124, 112, 0.2)' }}
                              >
                                <Check
                                  size={12}
                                  className={tier.popular ? 'text-white' : ''}
                                  style={{ color: tier.popular ? undefined : 'var(--medium-brown)' }}
                                />
                              </div>
                              <span
                                className={`text-sm ${tier.popular ? 'text-white opacity-90' : ''}`}
                                style={{ color: tier.popular ? undefined : 'var(--text-secondary)' }}
                              >
                                {feature}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-auto">
                          <CTAButton
                            label={tier.pilot ? 'Start Risk-Free Trial' : 'Get Started'}
                            to={`/get-started?source=pricing&package=${encodeURIComponent(
                              tier.name
                            )}&industry=${encodeURIComponent(industry.name)}`}
                            variant={tier.popular ? 'dark' : 'light'}
                            size="md"
                            fullWidth
                            useNavLink
                            style={tier.popular ? { background: 'white', color: 'var(--darkest-brown)' } : undefined}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* core modules */}
        {activeTab === 'modules' && (
          <div className="space-y-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>
                Individual Core Modules
              </h2>
              <p className="text-lg max-w-3xl mx-auto mb-8" style={{ color: 'var(--text-secondary)' }}>
                Build your automation stack piece by piece. Each module integrates seamlessly and can be
                deployed independently.
              </p>
              <div
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(148, 124, 112, 0.1), rgba(148, 124, 112, 0.05))',
                  border: '1px solid var(--light-brown)'
                }}
              >
                <Sparkles size={16} style={{ color: 'var(--medium-brown)' }} />
                <span className="text-sm font-medium" style={{ color: 'var(--medium-brown)' }}>
                  Most clients save 30-40% by choosing our Growth package instead
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreModules.map((module, index) => (
                <div
                  key={index}
                  className={`relative rounded-3xl hover:shadow-2xl transition-all hover:-translate-y-2 flex flex-col ${
                    module.popular ? 'scale-105' : ''
                  } ${module.pilot ? 'pt-12' : 'pt-8'}`}
                  style={{
                    background: module.popular
                      ? 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))'
                      : 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.3))',
                    border: module.pilot
                      ? '2px dashed rgba(148, 124, 112, 0.3)'
                      : module.popular
                      ? 'none'
                      : '1px solid rgba(148, 124, 112, 0.2)',
                    ...(module.popular && { boxShadow: '0 0 40px rgba(148, 124, 112, 0.3)' })
                  }}
                >
                  {module.popular && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap"
                        style={{ background: 'white', color: 'var(--darkest-brown)' }}
                      >
                        MOST POPULAR
                      </span>
                    </div>
                  )}

                  {module.pilot && (
                    <div className="absolute top-4 right-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"
                        style={{
                          background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))',
                          color: 'white'
                        }}
                      >
                        <Rocket size={10} />
                        TRY FIRST
                      </span>
                    </div>
                  )}

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-4">
                      <h3
                        className={`text-lg font-bold mb-2 ${module.popular ? 'text-white' : ''}`}
                        style={{ color: module.popular ? undefined : 'var(--darkest-brown)' }}
                      >
                        {module.name}
                      </h3>
                      <p
                        className={`text-sm mb-3 leading-relaxed ${
                          module.popular ? 'text-white opacity-90' : ''
                        }`}
                        style={{ color: module.popular ? undefined : 'var(--text-secondary)' }}
                      >
                        {module.description}
                      </p>

                      <div className="space-y-1">
                        <div
                          className={`text-2xl font-bold ${module.popular ? 'text-white' : ''}`}
                          style={{ color: module.popular ? undefined : 'var(--medium-brown)' }}
                        >
                          {module.price}
                        </div>
                        <div
                          className={`text-xs ${module.popular ? 'text-white opacity-80' : ''}`}
                          style={{ color: module.popular ? undefined : 'var(--text-light)' }}
                        >
                          {module.subtitle}
                        </div>
                        {module.timeline && (
                          <div
                            className={`text-xs ${module.popular ? 'text-white opacity-80' : ''}`}
                            style={{ color: module.popular ? undefined : 'var(--text-light)' }}
                          >
                            {module.timeline}
                          </div>
                        )}
                      </div>
                    </div>

                    {module.pilot && module.guarantee && (
                      <div
                        className="mb-4 p-3 rounded-xl"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(148, 124, 112, 0.1), rgba(148, 124, 112, 0.05))',
                          border: '1px solid var(--medium-brown)'
                        }}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <Shield size={14} style={{ color: 'var(--medium-brown)' }} />
                          <p className="text-xs font-semibold" style={{ color: 'var(--medium-brown)' }}>
                            {module.guarantee}
                          </p>
                        </div>
                      </div>
                    )}

                    {module.bundleNote && !module.pilot && (
                      <div
                        className={`mb-4 p-2 rounded-lg text-xs text-center ${
                          module.popular ? 'bg-white bg-opacity-10 text-white' : ''
                        }`}
                        style={{
                          backgroundColor: module.popular ? undefined : 'rgba(148, 124, 112, 0.05)',
                          border: module.popular ? '1px solid rgba(255,255,255,0.2)' : '1px solid var(--light-brown)',
                          color: module.popular ? undefined : 'var(--text-light)'
                        }}
                      >
                        💡 {module.bundleNote}
                      </div>
                    )}

                    <div className="space-y-2 mb-6 flex-grow">
                      {module.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              module.popular ? 'bg-white bg-opacity-20' : ''
                            }`}
                            style={{ background: module.popular ? undefined : 'rgba(148, 124, 112, 0.2)' }}
                          >
                            <Check
                              size={12}
                              className={module.popular ? 'text-white' : ''}
                              style={{ color: module.popular ? undefined : 'var(--medium-brown)' }}
                            />
                          </div>
                          <span
                            className={`text-xs ${module.popular ? 'text-white opacity-90' : ''}`}
                            style={{ color: module.popular ? undefined : 'var(--text-secondary)' }}
                          >
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto">
                      <CTAButton
                        label={module.pilot ? 'Start Risk-Free Trial' : 'Get Quote'}
                        to={`/get-started?source=core-modules&module=${encodeURIComponent(module.name)}`}
                        variant={module.popular ? 'dark' : 'light'}
                        size="sm"
                        fullWidth
                        useNavLink
                        style={module.popular ? { background: 'white', color: 'var(--darkest-brown)' } : undefined}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="text-center p-12 rounded-3xl"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.3))',
                border: '2px solid var(--light-brown)'
              }}
            >
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
                Save More with Complete Packages
              </h3>
              <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                Most successful clients combine 3-4 modules. Our Growth package includes the most popular
                modules at 30-40% savings compared to individual pricing.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <CTAButton
                  label="View Growth Package"
                  to="#industry"
                  variant="dark"
                  size="md"
                  onClick={() => setActiveTab('industry')}
                />
                <Link
                  to="/get-started"
                  className="px-6 py-3 rounded-xl border-2 font-semibold hover:shadow-lg transition-all inline-flex items-center gap-2"
                  style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)' }}
                >
                  Get Custom Quote
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* custom solutions cta (no blur) */}
        <section
          className="text-center py-20 px-12 rounded-3xl"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.3))',
            border: '2px solid var(--light-brown)'
          }}
        >
          <div className="max-w-3xl mx-auto">
            <div
              className="w-20 h-20 mx-auto mb-8 rounded-full flex items-center justify-center shadow-lg"
              style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}
            >
              <MessageCircle size={32} color="white" />
            </div>

            <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>
              Need Something Custom?
            </h2>
            <p className="text-lg mb-10 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Don't see your industry or specific automation needs listed? We specialize in creating
              tailored solutions for unique business models. Tell us about your challenges and we'll design
              the perfect automation strategy for your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
              <CTAButton label="Get Custom Solution" to="/get-started" variant="dark" size="lg" useNavLink />
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 text-sm font-medium hover:underline transition-all"
                style={{ color: 'var(--medium-brown)' }}
              >
                Browse all solutions first
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-sm">
              {[
                { icon: Zap, label: 'Free consultation' },
                { icon: Clock, label: 'Custom timeline' },
                { icon: Shield, label: 'Fixed-price projects' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                  <item.icon size={16} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* faq */}
        <section className="space-y-12">
          <h2 className="text-3xl font-bold text-center" style={{ color: 'var(--darkest-brown)' }}>
            Pricing Questions
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                q: "What's included in setup cost?",
                a: 'Complete automation build, integrations, testing, documentation, training, and 30-day optimization period.'
              },
              {
                q: 'Who manages the systems?',
                a: 'We build and maintain everything for you. Monthly retainer includes system upkeep, optimizations, and support.'
              },
              {
                q: 'What are monthly costs?',
                a: 'Tool subscriptions (CRM, automation platforms) plus optional management and optimization support.'
              },
              {
                q: 'Can I start small and expand?',
                a: 'Absolutely. Start with Starter tier, then add modules or upgrade as your business grows.'
              }
            ].map((faq, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl hover:shadow-xl transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.3))',
                  border: '1px solid rgba(148, 124, 112, 0.2)'
                }}
              >
                <h3 className="font-semibold text-lg mb-3" style={{ color: 'var(--darkest-brown)' }}>
                  {faq.q}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* bottom cta */}
        <section className="text-center py-16">
          <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg mb-10 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Get a detailed proposal with exact pricing, timeline, and expected ROI for your specific business.
          </p>

          <CTAButton label="Get Your Custom Proposal" to="/get-started" variant="dark" size="lg" useNavLink />
        </section>
      </div>

      <style jsx>{`
        @keyframes gentlePulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
      `}</style>
    </section>
  );
}
