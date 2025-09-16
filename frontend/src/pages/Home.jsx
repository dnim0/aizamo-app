// src/pages/Home.jsx - Fixed JSX syntax
import React from 'react';
import { Link } from 'react-router-dom';
import { solutions } from '@/data/solutions';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Roadmap from '@/components/Roadmap';
import Contact from '@/components/Contact';

const track = (name, props = {}) => {
  try {
    window.gtag?.('event', name, props);
    window.plausible?.(name, { props });
    window.posthog?.capture?.(name, props);
  } catch {}
};

export default function Home() {
  React.useEffect(() => {
    // Track page view
    track('page_view', { page: 'home' });
  }, []);

  // Get featured solutions
  const coreFeatures = solutions.filter(s => s.group === 'core').slice(0, 3);
  const plugFeatures = solutions.filter(s => s.group === 'plug').slice(0, 3);

  return (
    <main id="main" role="main" className="home-page">
      {/* Hero - Updated with stronger value proposition */}
      <Hero 
        kicker="AI-Powered Business Automation"
        titleTop="Automate the Ordinary"
        titleBottom="Scale the Extraordinary"
        typewriter="The future of business is automated. Transform your organization with intelligent systems that work for you. From automated workflows to lead conversion optimization, we build the pipelines that let you focus on growth, not busywork."
        primaryCta={{ label: 'Get Started', to: '/get-started' }}
        secondaryCta={{ label: 'View Solutions', to: '/solutions' }}
      />

      {/* Solutions Preview - Using actual solutions data */}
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
            {/* Core Solutions Preview */}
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
                      onClick={() => track('home_solution_click', { 
                        solution: solution.title, 
                        type: 'core',
                        position: index
                      })}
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

            {/* Plug-and-Play Solutions Preview */}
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
                      onClick={() => track('home_solution_click', { 
                        solution: solution.title, 
                        type: 'plug',
                        position: index
                      })}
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

            {/* View All Solutions CTA */}
            <div className="text-center pt-8">
              <Link
                to="/solutions"
                className="inline-flex items-center px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-lg hover:transform hover:-translate-y-1"
                style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}
                onClick={() => track('home_solutions_cta_click', { location: 'solutions_section' })}
              >
                View All Solutions
                <span className="ml-2">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof - Testimonials */}
      <Testimonials />

      {/* About - Build trust */}
      <About />

      {/* Process - How we work */}
      <Roadmap />

      {/* CTA - Final conversion opportunity */}
      <section 
        className="section" 
        style={{ backgroundColor: 'var(--medium-brown)' }}
      >
        <div className="container text-center py-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl mb-8 text-white opacity-90 max-w-2xl mx-auto">
            Join businesses that have automated their way to faster growth, 
            better customer experiences, and more time for what matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/get-started"
              className="px-8 py-4 bg-white text-lg font-semibold rounded-xl transition-all hover:transform hover:-translate-y-1 hover:shadow-lg"
              style={{ color: 'var(--medium-brown)' }}
              onClick={() => track('home_bottom_cta_click', { cta_type: 'get_started' })}
            >
              Start Your Automation Journey
            </Link>
            <a
              href="tel:+14038003135"
              className="px-8 py-4 border-2 border-white text-white text-lg font-semibold rounded-xl transition-all hover:bg-white hover:transform hover:-translate-y-1"
              onClick={() => track('home_bottom_cta_click', { cta_type: 'phone' })}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'white';
                e.target.style.color = 'var(--medium-brown)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = 'white';
              }}
            >
              Call Now: (403) 800-3135
            </a>
          </div>
          
          {/* Trust indicators */}
          <div className="mt-12 pt-8 border-t border-white border-opacity-20">
            <p className="text-white opacity-75 mb-4">Trusted by businesses in:</p>
            <div className="flex flex-wrap justify-center gap-6 text-white opacity-60">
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