// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { solutions } from '../data/solutions';
import CTAButton from '../components/CTAButton';
import Hero from '../components/Hero';
import About from '../components/About';
import Testimonials from '../components/Testimonials';
import Roadmap from '../components/Roadmap';
import Contact from '../components/Contact';

const track = (name, props = {}) => {
  try {
    window.gtag?.('event', name, props);
    window.plausible?.(name, { props });
    window.posthog?.capture?.(name, props);
  } catch {}
};

export default function Home() {
  React.useEffect(() => {
    track('page_view', { page: 'home' });
  }, []);

  const coreFeatures = solutions.filter(s => s.group === 'core').slice(0, 3);
  const plugFeatures = solutions.filter(s => s.group === 'plug').slice(0, 3);

  return (
    <main id="main" role="main" className="home-page">
      {/* Hero */}
      <Hero
        kicker="AI-Powered Business Automation"
        titleTop="Automate the Ordinary"
        titleBottom="Scale the Extraordinary"
        typewriter="The future of business is automated. Transform your organization with intelligent systems that work for you. From automated workflows to lead conversion optimization, we build the pipelines that let you focus on growth, not busywork."
        primaryCta={{ 
          label: 'Get Started', 
          to: '/get-started',
          style: { padding: '16px 32px', fontSize: '18px', fontWeight: '700' }
        }}
        secondaryCta={{ label: 'View Solutions', to: '/solutions' }}
      />

      {/* Solutions Preview */}
      <section className="section" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <div className="text-center mb-10 md:mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold mb-6 section-header-underline animate-in"
              style={{ color: 'var(--darkest-brown)' }}
            >
              Our Solutions
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Modular automation systems designed to speed up lead response, reduce no-shows,
              and eliminate manual tasks that slow your business down.
            </p>
          </div>

          <div className="space-y-12">
            {/* Core Solutions */}
            {coreFeatures.length > 0 && (
              <div>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                    Core Automation Systems
                  </h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Complete workflow solutions that transform your business operations
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {coreFeatures.map((solution, index) => (
                    <Link
                      key={solution.slug}
                      to={`/solutions/${solution.slug}`}
                      className="group block p-6 rounded-2xl border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                      style={{
                        backgroundColor: 'var(--cream)',
                        borderColor: 'var(--light-brown)',
                        animationDelay: `${index * 0.1}s`,
                      }}
                      onClick={() =>
                        track('home_solution_click', {
                          solution: solution.title,
                          type: 'core',
                          position: index,
                        })
                      }
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="text-xs px-3 py-1 rounded-full font-semibold"
                          style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}
                        >
                          Core
                        </span>
                        <span className="text-sm group-hover:translate-x-1 transition-transform" style={{ color: 'var(--medium-brown)' }}>
                          →
                        </span>
                      </div>
                      <h4 className="text-xl font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                        {solution.title}
                      </h4>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {solution.outcomes || solution.summary || 'Comprehensive automation solution'}
                      </p>

                      {solution.deliverables && solution.deliverables.length > 0 && (
                        <div className="mt-4 space-y-1">
                          {solution.deliverables.slice(0, 2).map((item, i) => (
                            <div key={i} className="flex items-center text-xs">
                              <div className="w-1.5 h-1.5 rounded-full mr-2" style={{ backgroundColor: 'var(--medium-brown)' }} />
                              <span style={{ color: 'var(--text-light)' }}>{item}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Plug-and-Play Solutions */}
            {plugFeatures.length > 0 && (
              <div>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                    Plug-and-Play Add-Ons
                  </h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Quick-deploy solutions for specific automation needs
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {plugFeatures.map((solution, index) => (
                    <Link
                      key={solution.slug}
                      to={`/solutions/${solution.slug}`}
                      className="group block p-5 rounded-xl border-2 hover:shadow-lg transition-all duration-300"
                      style={{
                        backgroundColor: 'var(--white)',
                        borderColor: 'var(--light-brown)',
                        animationDelay: `${index * 0.05}s`,
                      }}
                      onClick={() =>
                        track('home_solution_click', {
                          solution: solution.title,
                          type: 'plug',
                          position: index,
                        })
                      }
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="text-xs px-2 py-1 rounded-full border"
                          style={{ borderColor: 'var(--light-brown)', color: 'var(--medium-brown)' }}
                        >
                          Add-On
                        </span>
                        <span className="text-xs group-hover:translate-x-1 transition-transform" style={{ color: 'var(--medium-brown)' }}>
                          →
                        </span>
                      </div>
                      <h4 className="font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                        {solution.title}
                      </h4>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {solution.summary || solution.outcomes || 'Targeted automation solution'}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* View All Solutions CTA (animated) */}
            <div className="text-center pt-8">
              <CTAButton
                label="View All Solutions"
                to="/solutions"
                variant="dark"
                size="lg"
                useNavLink
                className="rounded-xl hover:-translate-y-1 hover:shadow-lg"
                onClick={() => track('home_solutions_cta_click', { location: 'solutions_section' })}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <Testimonials />

      {/* About */}
      <About />

      {/* Process */}
      <Roadmap />

      {/* Bottom CTA Section - Updated with Hero background */}
      <section 
        className="section relative overflow-hidden" 
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(219, 193, 172, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(150, 114, 89, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(236, 224, 209, 0.4) 0%, transparent 50%),
            linear-gradient(135deg, var(--cream) 0%, var(--light-brown) 100%)
          `
        }}
      >
        {/* Decorative background elements matching Hero */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full interactive-bg-element" style={{ background: 'var(--medium-brown)' }}></div>
          <div className="absolute top-40 right-20 w-20 h-20 rotate-45 interactive-bg-element" style={{ background: 'var(--dark-brown)' }}></div>
          <div className="absolute bottom-32 left-1/4 w-16 h-16 rounded-full interactive-bg-element" style={{ background: 'var(--medium-brown)' }}></div>
          <div className="absolute bottom-20 right-1/3 w-24 h-24 rotate-12 interactive-bg-element" style={{ background: 'var(--dark-brown)' }}></div>
        </div>

        <div className="container text-center py-16 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Join businesses that have automated their way to faster growth,
            better customer experiences, and more time for what matters.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Primary CTA - Get Started (Dark variant for prominence) */}
            <CTAButton
              label="Start Your Automation Journey"
              to="/get-started"
              variant="dark"
              size="lg"
              useNavLink
              className="rounded-xl hover:-translate-y-1 hover:shadow-lg"
              onClick={() => track('home_bottom_cta_click', { cta_type: 'get_started' })}
            />

            {/* Secondary CTA - Browse Industries (Light variant for contrast) */}
            <CTAButton
              label="Browse Industry Solutions"
              to="/industries"
              variant="light"
              size="lg"
              useNavLink
              className="rounded-xl hover:-translate-y-1 hover:shadow-lg"
              onClick={() => track('home_bottom_cta_click', { cta_type: 'industries' })}
            />
          </div>

          {/* Trust indicators */}
          <div className="mt-12 pt-8 border-t border-opacity-20" style={{ borderColor: 'var(--medium-brown)' }}>
            <p className="opacity-75 mb-4" style={{ color: 'var(--text-secondary)' }}>Trusted by businesses in:</p>
            <div className="flex flex-wrap justify-center gap-6 opacity-60" style={{ color: 'var(--text-secondary)' }}>
              <span>Real Estate</span>
              <span>•</span>
              <span>Home Services</span>
              <span>•</span>
              <span>Childcare</span>
              <span>•</span>
              <span>Professional Services</span>
              <span>•</span>
              <span>E-commerce</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}