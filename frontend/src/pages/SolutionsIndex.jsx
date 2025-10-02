import React from 'react';
import { Link } from 'react-router-dom';
import { solutions } from '@/data/solutions';
import CTAButton from '@/components/CTAButton';
import { ArrowRight, Zap, Building2, Cog } from 'lucide-react';

export default function SolutionsIndex() {
  const core = solutions.filter(s => s.group === 'core');
  const plug = solutions.filter(s => s.group === 'plug');

  return (
    <main
      id="solutions-index"
      className="section overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 20% 80%, rgba(219, 193, 172, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(150, 114, 89, 0.10) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(236, 224, 209, 0.18) 0%, transparent 50%),
          linear-gradient(135deg, var(--cream) 0%, var(--light-brown) 100%)
        `
      }}
    >
      <div className="container page-pad space-y-16 relative z-10">
        {/* Header */}
        <header className="text-center">
          <h1
            className="text-5xl md:text-6xl font-bold mb-6 section-header-underline animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            Automation Solutions
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Modular building blocks and complete systems designed to accelerate lead response, 
            reduce no-shows, and systematically grow your business reputation—all tailored to your industry.
          </p>
        </header>

        {/* Value Proposition Cards */}
        <section className="grid md:grid-cols-3 gap-8">
          <div
            className="text-center p-8 rounded-3xl border-2 hover:shadow-xl transition-all"
            style={{ backgroundColor: 'rgba(255,255,255,0.95)', borderColor: 'var(--light-brown)' }}
          >
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center shadow"
                 style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}>
              <Zap size={28} color="white" />
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
              Lightning-Fast Setup
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Deploy proven automations in 2-4 weeks, not months. Start seeing results immediately.
            </p>
          </div>

          <div
            className="text-center p-8 rounded-3xl border-2 hover:shadow-xl transition-all"
            style={{ backgroundColor: 'rgba(255,255,255,0.95)', borderColor: 'var(--light-brown)' }}
          >
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center shadow"
                 style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}>
              <Building2 size={28} color="white" />
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
              Industry-Specific
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Pre-built workflows tailored for real estate, home services, and childcare businesses.
            </p>
          </div>

          <div
            className="text-center p-8 rounded-3xl border-2 hover:shadow-xl transition-all"
            style={{ backgroundColor: 'rgba(255,255,255,0.95)', borderColor: 'var(--light-brown)' }}
          >
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center shadow"
                 style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}>
              <Cog size={28} color="white" />
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
              Full Ownership
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              You own all systems, data, and accounts. Complete documentation and training included.
            </p>
          </div>
        </section>

        {/* Core Solutions */}
        {core.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow"
                   style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}>
                <Building2 size={22} color="white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                  Core Systems
                </h2>
                <p className="text-lg" style={{ color: 'var(--text-light)' }}>
                  Complete automation foundations that transform how you capture, nurture, and convert leads
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {core.map((s) => (
                <Link
                  key={s.slug}
                  to={`/solutions/${s.slug}`}
                  className="group block rounded-3xl border-2 p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                  style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--medium-brown)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--light-brown)'; }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full border"
                          style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)', backgroundColor: 'rgba(148, 124, 112, 0.1)' }}>
                      Core System
                    </span>
                    <ArrowRight size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                    {s.title}
                  </h3>

                  <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {s.outcomes || s.summary}
                  </p>

                  {s.deliverables && s.deliverables.length > 0 && (
                    <div className="space-y-2 mb-5">
                      {s.deliverables.slice(0, 3).map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-light)' }}>
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }} />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all"
                       style={{ color: 'var(--medium-brown)' }}>
                    Learn more
                    <ArrowRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Plug-and-Play Solutions */}
        {plug.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow"
                   style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}>
                <Zap size={22} color="white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                  Plug-and-Play Modules
                </h2>
                <p className="text-lg" style={{ color: 'var(--text-light)' }}>
                  Targeted solutions that solve specific business challenges in days, not weeks
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {plug.map((s) => (
                <Link
                  key={s.slug}
                  to={`/solutions/${s.slug}`}
                  className="group block rounded-3xl border-2 p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                  style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--medium-brown)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--light-brown)'; }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full border"
                          style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)', backgroundColor: 'rgba(148, 124, 112, 0.1)' }}>
                      Quick Deploy
                    </span>
                    <ArrowRight size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                    {s.title}
                  </h3>

                  <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {s.summary || s.outcomes}
                  </p>

                  {s.integrations && s.integrations.length > 0 && (
                    <div className="mb-5">
                      <p className="text-xs font-semibold mb-1" style={{ color: 'var(--text-light)' }}>
                        Integrates with:
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {s.integrations.slice(0, 3).join(', ')}
                        {s.integrations.length > 3 && '...'}
                      </p>
                    </div>
                  )}

                  <div className="inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all"
                       style={{ color: 'var(--medium-brown)' }}>
                    Learn more
                    <ArrowRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA Section - use CTAButton + centered */}
        <section
          className="text-center py-14 px-10 rounded-3xl border-2"
          style={{ backgroundColor: 'rgba(255,255,255,0.95)', borderColor: 'var(--light-brown)' }}
        >
          <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
            Ready to Transform Your Business Operations?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Get a custom automation strategy designed specifically for your industry and business model.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <CTAButton
              label="Get Started Today"
              to="/get-started"
              variant="dark"
              size="lg"
              useNavLink
            />
            <CTAButton
              label="View Industry Solutions"
              to="/industries"
              variant="light"
              size="lg"
              useNavLink
            />
          </div>
        </section>

        {/* Trust indicators */}
        <section className="text-center pt-10 border-t" style={{ borderColor: 'var(--light-brown)' }}>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-2xl font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>2-4 Weeks</div>
              <div className="text-sm" style={{ color: 'var(--text-light)' }}>Average implementation time</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>100%</div>
              <div className="text-sm" style={{ color: 'var(--text-light)' }}>Data ownership & control</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>30 Days</div>
              <div className="text-sm" style={{ color: 'var(--text-light)' }}>Optimization & training included</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
