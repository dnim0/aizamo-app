// frontend/src/pages/IndustriesIndex.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { industries } from '@/data/industries';
import { Home, Wrench, GraduationCap, ArrowRight, Clock, TrendingUp, Users } from 'lucide-react';

const industryIcons = {
  'real-estate': Home,
  'home-services': Wrench,
  'childcare-education': GraduationCap
};

const industryStats = {
  'real-estate': {
    leadTime: '< 60 seconds',
    conversion: '25-60%',
    timeSaved: '40-120 hrs/mo'
  },
  'home-services': {
    leadTime: '< 2 minutes', 
    conversion: '20-50%',
    timeSaved: '25+ hrs/mo'
  },
  'childcare-education': {
    leadTime: '< 5 minutes',
    conversion: '30-60%', 
    timeSaved: '30+ hrs/week'
  }
};

export default function IndustriesIndex() {
  return (
    <section id="industries-index" className="section" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="container page-pad">
        {/* Header */}
        <div className="text-center mb-16">
          <h1
            className="text-4xl md:text-5xl font-bold mb-6 section-header-underline animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            Industries We Serve
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Deploy proven automation workflows specifically designed for your industry—without the guesswork, 
            trial and error, or months of development time.
          </p>
        </div>

        {/* Why Industry-Specific Section */}
        <section className="mb-16 p-8 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Why Industry-Specific Automation Matters
            </h2>
            <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Generic automation tools require months of customization. Our industry-specific solutions 
              deploy in weeks because we understand your unique workflows, customer journey, and business challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--medium-brown)' }}>
                <Clock size={28} color="white" />
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                Faster Implementation
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Pre-built workflows mean 2-4 weeks to go live instead of 3-6 months of custom development.
              </p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--medium-brown)' }}>
                <TrendingUp size={28} color="white" />
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                Proven Results
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Built from real client successes in your industry, not theoretical best practices.
              </p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--medium-brown)' }}>
                <Users size={28} color="white" />
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                Industry Expertise
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                We speak your language and understand your specific compliance, workflow, and customer needs.
              </p>
            </div>
          </div>
        </section>

        {/* Industry Cards */}
        <section className="space-y-8 mb-16">
          {industries.map((industry) => {
            const IconComponent = industryIcons[industry.slug] || Home;
            const stats = industryStats[industry.slug] || {};
            
            return (
              <div
                key={industry.slug}
                className="group rounded-2xl border-2 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--medium-brown)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--light-brown)';
                }}
              >
                <div className="grid md:grid-cols-3 gap-0">
                  {/* Main Content */}
                  <div className="md:col-span-2 p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center" 
                           style={{ backgroundColor: 'var(--medium-brown)' }}>
                        <IconComponent size={28} color="white" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                            {industry.title}
                          </h2>
                          <span className="text-xs font-medium px-3 py-1 rounded-full border" 
                                style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)', backgroundColor: 'rgba(148, 124, 112, 0.1)' }}>
                            Specialized
                          </span>
                        </div>
                        <p className="text-lg mb-4" style={{ color: 'var(--text-light)' }}>
                          {industry.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Key Benefits */}
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      {industry.slug === 'real-estate' && (
                        <>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Sub-60s speed-to-lead response
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Automated listing alerts & follow-ups
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Smart appointment scheduling
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Review generation & management
                            </span>
                          </div>
                        </>
                      )}
                      {industry.slug === 'home-services' && (
                        <>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Instant quote request handling
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Tech dispatch & routing
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Service reminders & follow-ups
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Customer satisfaction tracking
                            </span>
                          </div>
                        </>
                      )}
                      {industry.slug === 'childcare-education' && (
                        <>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Tour booking & reminders
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Enrollment waitlist management
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Parent communication automation
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                              Billing & payment processing
                            </span>
                          </div>
                        </>
                      )}
                    </div>

                    <Link
                      to={`/industries/${industry.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all hover:shadow-lg transform hover:-translate-y-0.5"
                      style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}
                    >
                      View Industry Solutions
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                  {/* Stats Sidebar */}
                  <div className="md:col-span-1 p-8 border-l" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
                    <h3 className="text-lg font-semibold mb-6" style={{ color: 'var(--darkest-brown)' }}>
                      Typical Results
                    </h3>
                    
                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>
                          {stats.leadTime}
                        </div>
                        <div className="text-xs text-uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
                          Response Time
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-2xl font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>
                          +{stats.conversion}
                        </div>
                        <div className="text-xs text-uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
                          Conversion Lift
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-2xl font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>
                          {stats.timeSaved}
                        </div>
                        <div className="text-xs text-uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
                          Time Saved
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
                      <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-light)' }}>
                        Implementation Time
                      </p>
                      <p className="text-sm font-semibold" style={{ color: 'var(--darkest-brown)' }}>
                        2-4 weeks typical
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* CTA Section */}
        <section className="text-center py-12 px-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
            Don't See Your Industry?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            We work with businesses across many verticals. Get a custom strategy consultation 
            to see how our automation approach can transform your specific business model.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/get-started"
              className="px-8 py-4 rounded-xl text-white font-semibold hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              style={{ background: 'var(--medium-brown)' }}
            >
              Get Custom Strategy
            </Link>
            <Link
              to="/solutions"
              className="px-8 py-4 rounded-xl border-2 font-semibold hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)' }}
            >
              Browse All Solutions
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}