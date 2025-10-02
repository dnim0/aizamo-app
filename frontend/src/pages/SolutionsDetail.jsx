// frontend/src/pages/SolutionsDetail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { solutions } from '@/data/solutions';
import NotFound from '@/pages/NotFound';
import { Sparkles, Layers, PlugZap, Gauge, ArrowRight, Check } from 'lucide-react';
import CTAButton from '@/components/CTAButton';

export default function SolutionsDetail() {
  const { slug } = useParams();
  const s = solutions.find((x) => x.slug === slug);

  if (!s) {
    return (
      <NotFound
        title="Solution not found"
        message="That solution doesn’t exist. Browse solutions or request a proposal and we’ll guide you."
        backHref="/solutions"
        backText="Browse Solutions"
        actions={[{ href: '/get-started', label: 'Get Started', primary: true }]}
      />
    );
  }

  const subtitle = s.outcomes || s.summary || '';
  const deliverables = s.deliverables || [];
  const integrations = s.integrations || [];
  const kpis = s.kpis || [];
  const ctas = s.cta || [];

  const related = solutions
    .filter((x) => x.group === s.group && x.slug !== s.slug)
    .slice(0, 3);

  return (
    <main
      id="solutions-detail"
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
      <article className="container page-pad space-y-12 relative z-10">
        {/* Breadcrumb */}
        <nav className="pt-2 -mb-6">
          <div className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--darkest-brown)' }}>
            <Link to="/solutions" className="hover:underline" style={{ color: 'var(--darkest-brown)' }}>Solutions</Link>
            <span className="text-gray-400">/</span>
            <span className="opacity-80">{s.title}</span>
          </div>
        </nav>

        {/* Header */}
        <header className="text-center">
          <h1
            className="text-5xl md:text-6xl font-bold mb-4 section-header-underline animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            {s.title}
          </h1>

          {/* NOTE directly under headline, centered */}
          <div className="flex justify-center mb-5">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border"
              style={{ borderColor: 'var(--light-brown)', color: 'var(--medium-brown)', background: 'rgba(148,124,112,0.08)' }}
            >
              <Sparkles size={14} />
              Solution
            </span>
          </div>

          {subtitle && (
            <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {subtitle}
            </p>
          )}
        </header>

        {/* Who it’s for */}
        {s.who && (
          <section
            className="rounded-3xl border-2 p-8"
            style={{ backgroundColor: 'rgba(255,255,255,0.92)', borderColor: 'var(--light-brown)', backdropFilter: 'blur(8px)' }}
          >
            <div className="flex items-center gap-3 mb-3">
              <Layers size={18} style={{ color: 'var(--medium-brown)' }} />
              <h2 className="text-xl font-bold" style={{ color: 'var(--darkest-brown)' }}>Who it’s for</h2>
            </div>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{s.who}</p>
          </section>
        )}

        {/* Deliverables */}
        {deliverables.length > 0 && (
          <section
            className="rounded-3xl border-2 p-8"
            style={{ backgroundColor: 'rgba(255,255,255,0.98)', borderColor: 'var(--light-brown)' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <PlugZap size={18} style={{ color: 'var(--medium-brown)' }} />
              <h2 className="text-xl font-bold" style={{ color: 'var(--darkest-brown)' }}>Deliverables</h2>
            </div>
            <ul className="grid sm:grid-cols-2 gap-3 mt-2">
              {deliverables.map((d, i) => (
                <li key={i} className="flex items-start gap-2 p-3 rounded-xl border"
                    style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
                  <Check size={16} style={{ color: 'var(--medium-brown)' }} className="mt-0.5 flex-shrink-0" />
                  <span className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{d}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Integrations + KPIs */}
        {(integrations.length > 0 || kpis.length > 0) && (
          <aside className="grid md:grid-cols-2 gap-6">
            {integrations.length > 0 && (
              <div
                className="rounded-3xl border-2 p-8 hover:shadow-xl transition-all"
                style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <PlugZap size={18} style={{ color: 'var(--medium-brown)' }} />
                  <h3 className="text-lg font-bold" style={{ color: 'var(--darkest-brown)' }}>Integrations</h3>
                </div>
                <ul className="space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  {integrations.map((d, i) => <li key={i} className="text-sm">• {d}</li>)}
                </ul>
              </div>
            )}
            {kpis.length > 0 && (
              <div
                className="rounded-3xl border-2 p-8 hover:shadow-xl transition-all"
                style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Gauge size={18} style={{ color: 'var(--medium-brown)' }} />
                  <h3 className="text-lg font-bold" style={{ color: 'var(--darkest-brown)' }}>KPIs</h3>
                </div>
                <ul className="space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  {kpis.map((d, i) => <li key={i} className="text-sm">• {d}</li>)}
                </ul>
              </div>
            )}
          </aside>
        )}

        {/* CTAs – centered + CTAButton styles */}
        <div className="flex flex-wrap gap-3 justify-center">
          {ctas.map((label, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-xl border text-sm font-semibold"
              style={{ borderColor: 'var(--light-brown)', color: 'var(--medium-brown)', background: 'rgba(148,124,112,0.08)' }}
              title={label}
            >
              {label}
            </span>
          ))}

          <CTAButton
            label="Get Started"
            to="/get-started"
            variant="dark"
            size="md"
            useNavLink
          />
          <CTAButton
            label="View Pricing"
            to="/pricing"
            variant="light"
            size="md"
            useNavLink
          />
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="pt-2">
            <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Related {s.group === 'core' ? 'Core' : 'Plug-and-Play'} modules
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/solutions/${r.slug}`}
                  className="rounded-3xl border-2 p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                  style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--medium-brown)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--light-brown)'; }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full border"
                          style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)', background: 'rgba(148,124,112,0.1)' }}>
                      {s.group === 'core' ? 'Core' : 'Quick Deploy'}
                    </span>
                    <ArrowRight size={16} className="text-gray-400" />
                  </div>
                  <div className="font-bold text-lg" style={{ color: 'var(--darkest-brown)' }}>{r.title}</div>
                  <div className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {r.summary || r.outcomes}
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium"
                       style={{ color: 'var(--medium-brown)' }}>
                    Learn more
                    <ArrowRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
