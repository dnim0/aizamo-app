// ================================================
// frontend/src/pages/IndustriesIndex.jsx
// ================================================
import React from 'react';
import { industries } from '@/data/industries';
import CTAButton from '@/components/CTAButton';
import { Home, Wrench, GraduationCap, Clock, TrendingUp, Users, Sparkles } from 'lucide-react';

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
    <main
      id="industries-index"
      className="section overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 20% 80%, rgba(219, 193, 172, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(150, 114, 89, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(236, 224, 209, 0.2) 0%, transparent 50%),
          linear-gradient(135deg, var(--cream) 0%, var(--light-brown) 100%)
        `
      }}
    >
      {/* NOTE: Big dot removed permanently */}

      <div className="container page-pad relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h1
            className="text-5xl md:text-6xl font-bold mb-6 section-header-underline animate-in"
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
        <section
          className="mb-20 p-10 rounded-3xl border-2 relative overflow-hidden"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            borderColor: 'var(--light-brown)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
              style={{
                background: 'rgba(148, 124, 112, 0.1)',
                color: 'var(--medium-brown)',
                border: '1px solid var(--light-brown)'
              }}
            >
              <Sparkles size={16} />
              Why Industry-Specific
            </div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Why Industry-Specific Automation Matters
            </h2>
            <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Generic automation tools require months of customization. Our industry-specific solutions
              deploy in weeks because we understand your unique workflows, customer journey, and business challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div
              className="text-center p-8 rounded-2xl border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              style={{
                backgroundColor: 'var(--white)',
                borderColor: 'var(--light-brown)'
              }}
            >
              <div
                className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}
              >
                <Clock size={28} color="white" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                Faster Implementation
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Pre-built workflows mean 2-4 weeks to go live instead of 3-6 months of custom development.
              </p>
            </div>

            <div
              className="text-center p-8 rounded-2xl border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              style={{
                backgroundColor: 'var(--white)',
                borderColor: 'var(--light-brown)'
              }}
            >
              <div
                className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}
              >
                <TrendingUp size={28} color="white" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                Proven Results
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Built from real client successes in your industry, not theoretical best practices.
              </p>
            </div>

            <div
              className="text-center p-8 rounded-2xl border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              style={{
                backgroundColor: 'var(--white)',
                borderColor: 'var(--light-brown)'
              }}
            >
              <div
                className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}
              >
                <Users size={28} color="white" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                Industry Expertise
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                We speak your language and understand your specific compliance, workflow, and customer needs.
              </p>
            </div>
          </div>
        </section>

        {/* Industry Cards */}
        <section className="space-y-8 mb-20">
          {industries.map((industry) => {
            const IconComponent = industryIcons[industry.slug] || Home;
            const stats = industryStats[industry.slug] || {};

            return (
              <div
                key={industry.slug}
                className="group rounded-3xl border-2 overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  borderColor: 'var(--light-brown)',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--medium-brown)';
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(148, 124, 112, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--light-brown)';
                }}
              >
                <div className="grid md:grid-cols-3 gap-0">
                  {/* Main Content */}
                  <div className="md:col-span-2 p-10">
                    <div className="flex items-start gap-6 mb-8">
                      <div
                        className="flex-shrink-0 w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
                        style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}
                      >
                        <IconComponent size={32} color="white" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-3">
                          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                            {industry.title}
                          </h2>
                          <span
                            className="text-xs font-semibold px-3 py-1 rounded-full"
                            style={{
                              background: 'rgba(148, 124, 112, 0.1)',
                              color: 'var(--medium-brown)',
                              border: '1px solid var(--light-brown)'
                            }}
                          >
                            Specialized
                          </span>
                        </div>
                        <p className="text-xl mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {industry.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* quick bullets (scoped) */}
                    {(() => {
                      const bullets =
                        industry.slug === 'real-estate'
                          ? [
                              'Sub-60s speed-to-lead response',
                              'Automated listing alerts & follow-ups',
                              'Smart appointment scheduling',
                              'Review generation & management'
                            ]
                          : industry.slug === 'home-services'
                          ? [
                              'Instant quote request handling',
                              'Tech dispatch & routing',
                              'Service reminders & follow-ups',
                              'Customer satisfaction tracking'
                            ]
                          : industry.slug === 'childcare-education'
                          ? [
                              'Tour booking & reminders',
                              'Enrollment waitlist management',
                              'Parent communication automation',
                              'Billing & payment processing'
                            ]
                          : [];

                      return (
                        <div className="grid sm:grid-cols-2 gap-3 mb-8">
                          {bullets.map((text, i) => (
                            <div key={i} className="flex items-start gap-3 p-4 rounded-xl" style={{ backgroundColor: 'var(--cream)' }}>
                              <div className="w-2 h-2 rounded-full mt-2" style={{ backgroundColor: 'var(--medium-brown)' }} />
                              <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                                {text}
                              </span>
                            </div>
                          ))}
                        </div>
                      );
                    })()}

                    {/* Primary CTA */}
                    <CTAButton
                      label="View Industry Solutions"
                      to={`/industries/${industry.slug}`}
                      variant="dark"
                      size="lg"
                      useNavLink
                      className="rounded-xl transform hover:-translate-y-0.5"
                    />
                  </div>

                  {/* Stats Sidebar */}
                  <div className="md:col-span-1 p-10 border-l-2" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
                    <h3 className="text-lg font-bold mb-8" style={{ color: 'var(--darkest-brown)' }}>
                      Typical Results
                    </h3>

                    <div className="space-y-6">
                      <div className="text-center p-6 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                        <div className="text-3xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                          {stats.leadTime}
                        </div>
                        <div className="text-xs uppercase tracking-wide font-semibold" style={{ color: 'var(--text-light)' }}>
                          Response Time
                        </div>
                      </div>

                      <div className="text-center p-6 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                        <div className="text-3xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                          +{stats.conversion}
                        </div>
                        <div className="text-xs uppercase tracking-wide font-semibold" style={{ color: 'var(--text-light)' }}>
                          Conversion Lift
                        </div>
                      </div>

                      <div className="text-center p-6 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
                        <div className="text-3xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                          {stats.timeSaved}
                        </div>
                        <div className="text-xs uppercase tracking-wide font-semibold" style={{ color: 'var(--text-light)' }}>
                          Time Saved
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 p-6 rounded-2xl border-2" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
                      <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
                        Implementation Time
                      </p>
                      <p className="text-lg font-bold" style={{ color: 'var(--darkest-brown)' }}>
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
        <section
          className="text-center py-16 px-12 rounded-3xl border-2 relative overflow-hidden"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            borderColor: 'var(--light-brown)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <div className="relative z-10">
            <div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8"
              style={{
                background: 'linear-gradient(135deg, rgba(148, 124, 112, 0.1), rgba(148, 124, 112, 0.05))',
                border: '1px solid var(--light-brown)'
              }}
            >
              <Sparkles size={20} style={{ color: 'var(--medium-brown)' }} />
              <span className="font-semibold" style={{ color: 'var(--medium-brown)' }}>
                Custom Solutions Available
              </span>
            </div>

            <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>
              Don't See Your Industry?
            </h2>
            <p className="text-xl mb-12 max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              We work with businesses across many verticals. Get a custom strategy consultation
              to see how our automation approach can transform your specific business model.
            </p>

            <div className="flex flex-wrap gap-6 justify-center">
              <CTAButton
                label="Get Custom Strategy"
                to={`/get-started?source=industries-index&interest=${encodeURIComponent('Industry: Other / Custom Strategy')}`}
                variant="dark"
                size="lg"
                useNavLink
                className="rounded-xl transform hover:-translate-y-0.5"
              />
              <CTAButton
                label="Browse All Solutions"
                to="/solutions"
                variant="light"
                size="lg"
                useNavLink
                className="rounded-xl transform hover:-translate-y-0.5"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
