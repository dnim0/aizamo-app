// frontend/src/pages/IndustriesDetail.jsx
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { industries } from '@/data/industries';
import CTAButton from '@/components/CTAButton';
import NotFound from '@/pages/NotFound';
import {
  Check, Play, Pause, RotateCcw, Clock, TrendingUp, ArrowRight,
  Monitor, Smartphone, Mail, MessageCircle, Phone, Calendar, Sparkles
} from 'lucide-react';

// ✅ Default export only
import CONTENT from '@/data/industryContent';

/* -------------------------------------------------------------------------- */
/* Enhanced Interactive Automation Demo                                        */
/* -------------------------------------------------------------------------- */
function InteractiveAutomationDemo({ automationFlow, headline = 'Live Automation Demo' }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [logs, setLogs] = useState([]);
  const [showDetails, setShowDetails] = useState(false);

  const steps = automationFlow?.steps || [];

  const reset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setCompletedSteps([]);
    setLogs([]);
    setShowDetails(false);
  };

  // Ensure the final step completes (checkmark) when playback reaches the end
  const play = () => {
    setIsPlaying(true);
    if (currentStep >= steps.length) {
      reset();
      return;
    }

    const step = steps[currentStep];

    setLogs(prev => [
      ...prev,
      {
        timestamp: new Date().toLocaleTimeString(),
        step: currentStep + 1,
        action: step.action,
        details: step.log || step.description,
      },
    ]);

    setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCompletedSteps(prev => [...prev, currentStep]);
        setCurrentStep(prev => prev + 1);
      } else {
        // Complete the last step and stop
        setCompletedSteps(Array.from({ length: steps.length }, (_, i) => i));
        setIsPlaying(false);
      }
    }, step.duration || 2000);
  };

  useEffect(() => {
    let t;
    if (isPlaying && currentStep < steps.length) {
      t = setTimeout(() => play(), 100);
    }
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, currentStep]);

  const getStepIcon = (type) => {
    const iconMap = {
      trigger: '🎯', email: '📧', sms: '💬', call: '📞',
      calendar: '📅', crm: '💼', data: '📊', ai: '🤖',
      notification: '🔔', review: '⭐', payment: '💳',
      kpi: '📈', remind: '⏰', drip: '🧩'
    };
    return iconMap[type] || '⚡';
  };

  return (
    <div
      className="rounded-3xl border-2 overflow-hidden shadow-xl"
      style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}
    >
      <div
        className="px-8 py-5 border-b-2 flex items-center justify-between"
        style={{ borderColor: 'var(--light-brown)', background: 'linear-gradient(135deg, var(--cream), var(--light-cream))' }}
      >
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold" style={{ color: 'var(--darkest-brown)' }}>{headline}</h3>
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${isPlaying ? 'animate-pulse' : ''}`}
              style={{ backgroundColor: isPlaying ? '#22c55e' : '#6b7280' }}
            />
            <span className="text-sm font-medium" style={{ color: 'var(--text-light)' }}>
              {isPlaying ? 'Running' : completedSteps.length === steps.length && steps.length > 0 ? 'Complete' : 'Ready'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-sm px-4 py-2 rounded-xl border-2 transition-all font-medium hover:shadow-md"
            style={{ borderColor: 'var(--light-brown)', color: 'var(--text-secondary)' }}
          >
            {showDetails ? 'Hide' : 'Show'} Details
          </button>
          <button
            onClick={reset}
            className="p-3 rounded-xl hover:bg-gray-100 transition-all"
            disabled={isPlaying}
            aria-label="Reset"
          >
            <RotateCcw size={18} style={{ color: 'var(--text-light)' }} />
          </button>
          <button
            onClick={() => (isPlaying ? setIsPlaying(false) : play())}
            className="p-3 rounded-xl transition-all hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))', color: 'white' }}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 p-8">
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-bold text-lg mb-6" style={{ color: 'var(--darkest-brown)' }}>Automation Flow</h4>
          <div className="space-y-4">
            {steps.map((step, index) => {
              const isActive = index === currentStep && isPlaying;
              const isCompleted = completedSteps.includes(index);
              const isPending = index > currentStep && !isCompleted;
              return (
                <div
                  key={index}
                  className={`flex items-start gap-5 p-6 rounded-2xl border-2 transition-all duration-500 ${isActive ? 'shadow-xl scale-102' : 'hover:shadow-md'}`}
                  style={{
                    borderColor: isCompleted ? 'var(--medium-brown)' : isActive ? 'var(--medium-brown)' : 'var(--light-brown)',
                    backgroundColor: isCompleted ? 'rgba(148,124,112,0.08)' : isActive ? 'rgba(148,124,112,0.05)' : 'var(--white)',
                    opacity: isPending ? 0.6 : 1
                  }}
                >
                  <div className="flex-shrink-0">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all ${isActive ? 'animate-pulse' : ''} shadow-md`}
                      style={{
                        background: isCompleted || isActive
                          ? 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))'
                          : 'var(--light-brown)',
                        color: isCompleted || isActive ? 'white' : 'var(--darkest-brown)'
                      }}
                    >
                      {isCompleted ? <Check size={20} /> : getStepIcon(step.type)}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <h5 className="font-bold text-lg" style={{ color: 'var(--darkest-brown)' }}>{step.title}</h5>
                      <span
                        className="text-xs px-3 py-1 rounded-full border-2 font-semibold"
                        style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}
                      >
                        {step.duration ? `~${Math.round(step.duration / 1000)}s` : '< 1s'}
                      </span>
                    </div>
                    <p className="text-base mb-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {step.description}
                    </p>
                    {showDetails && step.details && (
                      <div className="space-y-2 pt-3 border-t" style={{ borderColor: 'var(--light-brown)' }}>
                        {step.details.map((d, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
                            <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: 'var(--medium-brown)' }} />
                            {d}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {step.channels && (
                    <div className="flex gap-2">
                      {step.channels.map((channel, i) => {
                        const channelIcons = { email: Mail, sms: MessageCircle, call: Phone, app: Smartphone, web: Monitor, calendar: Calendar };
                        const IconComp = channelIcons[channel] || Monitor;
                        return (
                          <div
                            key={i}
                            className="w-8 h-8 rounded-lg flex items-center justify-center border-2 shadow-sm"
                            style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}
                          >
                            <IconComp size={14} style={{ color: 'var(--medium-brown)' }} />
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold text-lg" style={{ color: 'var(--darkest-brown)' }}>System Logs</h4>
          <div
            className="rounded-2xl border-2 p-5 h-96 overflow-y-auto font-mono text-xs space-y-3 shadow-inner"
            style={{ backgroundColor: '#0a0a0a', borderColor: 'var(--light-brown)' }}
          >
            {logs.length === 0 ? (
              <div className="text-gray-500 italic text-sm">Click play to start automation...</div>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center gap-2 text-green-400">
                    <span className="text-gray-500">[{log.timestamp}]</span>
                    <span className="font-semibold">STEP {log.step}:</span>
                    <span className="text-blue-400">{log.action}</span>
                  </div>
                  <div className="text-gray-300 pl-4 text-xs leading-relaxed">{log.details}</div>
                </div>
              ))
            )}
            {isPlaying && <div className="text-yellow-400 animate-pulse">▸ Processing step {currentStep + 1}...</div>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div
              className="p-5 rounded-2xl border-2 text-center shadow-sm"
              style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}
            >
              <div className="text-2xl font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>
                {completedSteps.length}/{steps.length}
              </div>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-light)' }}>Steps Complete</div>
            </div>
            <div
              className="p-5 rounded-2xl border-2 text-center shadow-sm"
              style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}
            >
              <div className="text-2xl font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>
                ~{Math.round(steps.reduce((acc, s) => acc + (s.duration || 1000), 0) / 1000)}s
              </div>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-light)' }}>Total Runtime</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Modern Sections                                                            */
/* -------------------------------------------------------------------------- */
function ModernPackages({ packages, industry }) {
  return (
    <div className="grid lg:grid-cols-4 gap-8 items-stretch">
      {packages.map((pkg) => (
        <div
          key={pkg.key}
          className={`relative rounded-3xl border-2 p-10 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${pkg.popular ? 'scale-105 pt-16' : pkg.pilot ? 'border-dashed pt-16' : ''} h-full flex flex-col`}
          style={{
            background: pkg.popular ? 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' : 'var(--white)',
            borderColor: pkg.popular ? 'var(--medium-brown)' : pkg.pilot ? 'var(--medium-brown)' : 'var(--light-brown)',
            ...(pkg.popular && { boxShadow: '0 0 40px rgba(148, 124, 112, 0.3)' })
          }}
        >
          {pkg.popular && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2">
              <span className="px-5 py-2 rounded-full text-xs font-bold text-white shadow-lg"
                    style={{ backgroundColor: 'var(--white)', color: 'var(--darkest-brown)' }}>
                Most Popular
              </span>
            </div>
          )}

          {pkg.pilot && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2">
              <span className="px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg"
                    style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))', color: 'white' }}>
                Start Trial
              </span>
            </div>
          )}

          <div className="text-center mb-8">
            <h3 className={`text-2xl font-bold mb-3 ${pkg.popular ? 'text-white' : ''}`}
                style={{ color: pkg.popular ? undefined : 'var(--darkest-brown)' }}>
              {pkg.name}
            </h3>
            <div className={`text-xs px-4 py-2 rounded-full border-2 inline-block mb-6 ${pkg.popular ? 'border-white border-opacity-30 text-white' : ''}`}
                 style={{ borderColor: pkg.popular ? undefined : 'var(--light-brown)', color: pkg.popular ? undefined : 'var(--text-light)' }}>
              {pkg.who}
            </div>
            <div className="space-y-2">
              <div className={`text-4xl font-bold ${pkg.popular ? 'text-white' : ''}`}
                   style={{ color: pkg.popular ? undefined : 'var(--darkest-brown)' }}>
                {pkg.setup}
              </div>
              <div className={`text-lg font-medium ${pkg.popular ? 'text-white opacity-90' : ''}`}
                   style={{ color: pkg.popular ? undefined : 'var(--text-light)' }}>
                {pkg.monthly === 'one-time' ? 'one-time' : `setup + ${pkg.monthly}/month`}
              </div>
              <div className={`text-sm ${pkg.popular ? 'text-white opacity-80' : ''}`}
                   style={{ color: pkg.popular ? undefined : 'var(--text-light)' }}>
                ~{pkg.weeks} weeks implementation
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className={`text-sm font-bold mb-4 ${pkg.popular ? 'text-white' : ''}`}
                style={{ color: pkg.popular ? undefined : 'var(--darkest-brown)' }}>
              Key Outcomes:
            </h4>
            <div className="flex flex-wrap gap-2">
              {pkg.outcomes.map((outcome, i) => (
                <span key={i} className={`text-xs px-3 py-2 rounded-full border-2 font-medium ${pkg.popular ? 'bg-white bg-opacity-20 text-white border-white border-opacity-30' : ''}`}
                      style={{
                        borderColor: pkg.popular ? undefined : 'var(--medium-brown)',
                        color: pkg.popular ? undefined : 'var(--medium-brown)',
                        backgroundColor: pkg.popular ? undefined : 'rgba(148,124,112,0.1)'
                      }}>
                  {outcome}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-10 space-y-4 flex-grow">
            {pkg.includes.map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${pkg.popular ? 'bg-white bg-opacity-20' : ''}`}
                     style={{ backgroundColor: pkg.popular ? undefined : 'rgba(148, 124, 112, 0.15)' }}>
                  <Check size={14} className={pkg.popular ? 'text-white' : ''} style={{ color: pkg.popular ? undefined : 'var(--medium-brown)' }} />
                </div>
                <span className={`text-sm leading-relaxed ${pkg.popular ? 'text-white opacity-90' : ''}`}
                      style={{ color: pkg.popular ? undefined : 'var(--text-secondary)' }}>
                  {feature}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-4">
            <CTAButton
              label={pkg.pilot ? "Start Trial" : "Get Started"}
              to={`/get-started?source=pricing&package=${encodeURIComponent(pkg.name)}&industry=${encodeURIComponent(industry)}`}
              variant={pkg.popular ? 'dark' : 'light'}
              size="md"
              fullWidth
              useNavLink
              style={pkg.popular ? { background: 'white', color: 'var(--darkest-brown)' } : undefined}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ModernImpactCard({ impact }) {
  return (
    <div className="rounded-3xl border-2 p-10 h-full shadow-xl"
         style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
             style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))' }}>
          <TrendingUp size={28} color="white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold" style={{ color: 'var(--darkest-brown)' }}>Impact Snapshot</h3>
          <p className="text-base font-medium" style={{ color: 'var(--text-light)' }}>{impact.client}</p>
        </div>
      </div>

      <div className="space-y-5 mb-8">
        <div className="p-6 rounded-2xl border-2"
             style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
          <h4 className="text-xs font-bold mb-3 uppercase tracking-wide"
              style={{ color: 'var(--text-light)' }}>Challenge</h4>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{impact.problem}</p>
        </div>
        <div className="p-6 rounded-2xl border-2"
             style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
          <h4 className="text-xs font-bold mb-3 uppercase tracking-wide"
              style={{ color: 'var(--text-light)' }}>Solution</h4>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{impact.solution}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {impact.metrics.map((metric, i) => (
          <div key={i} className="text-center p-6 rounded-2xl border-2 shadow-sm"
               style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
            <div className="text-3xl font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>{metric.v}</div>
            <div className="text-xs font-semibold" style={{ color: 'var(--text-light)' }}>{metric.k}</div>
          </div>
        ))}
      </div>

      <blockquote className="text-base italic p-6 rounded-2xl border-2 mb-5"
                  style={{ color: 'var(--text-secondary)', borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
        "{impact.quote}"
      </blockquote>
      <p className="text-sm" style={{ color: 'var(--text-light)' }}>{impact.note}</p>
    </div>
  );
}

function ModernTimeline({ timeline }) {
  return (
    <div className="space-y-8">
      {timeline.map((phase, index) => (
        <div key={index} className="flex gap-8">
          <div className="flex-shrink-0 flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg shadow-lg"
                 style={{ background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))', color: 'white' }}>
              {index + 1}
            </div>
            {index < timeline.length - 1 && (
              <div className="w-1 h-20 mt-4 rounded-full" style={{ backgroundColor: 'var(--light-brown)' }} />
            )}
          </div>
          <div className="flex-grow pb-8">
            <h4 className="font-bold text-xl mb-5" style={{ color: 'var(--darkest-brown)' }}>{phase.w}</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border-2 hover:shadow-lg transition-all"
                   style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
                <div className="text-xs font-bold mb-3 uppercase tracking-wide"
                     style={{ color: 'var(--text-light)' }}>Before</div>
                <div className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{phase.before}</div>
              </div>
              <div className="p-6 rounded-2xl border-2 hover:shadow-lg transition-all"
                   style={{ borderColor: 'var(--medium-brown)', backgroundColor: 'var(--white)' }}>
                <div className="text-xs font-bold mb-3 uppercase tracking-wide"
                     style={{ color: 'var(--medium-brown)' }}>After</div>
                <div className="text-base leading-relaxed font-medium" style={{ color: 'var(--text-secondary)' }}>{phase.after}</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ModernTechStack({ items }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {items.map((tech, i) => (
        <div key={i} className="group relative">
          <div className="p-6 rounded-2xl border-2 text-center transition-all hover:shadow-xl hover:-translate-y-1"
               style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
            <div className="font-bold text-base" style={{ color: 'var(--darkest-brown)' }}>{tech.name}</div>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-72 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
            <div className="p-4 rounded-2xl border-2 shadow-2xl"
                 style={{ background: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <div className="text-sm font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>{tech.name}</div>
              <div className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{tech.desc}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ModernFAQ({ faq }) {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {faq.map((item, i) => (
        <div key={i} className="p-8 rounded-2xl border-2 hover:shadow-xl transition-all duration-300"
             style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
          <h4 className="font-bold text-lg mb-4" style={{ color: 'var(--darkest-brown)' }}>{item.q}</h4>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{item.a}</p>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Component                                                             */
/* -------------------------------------------------------------------------- */
export default function IndustriesDetail() {
  const { slug } = useParams();
  const meta = industries.find((i) => i.slug === slug);

  if (!meta) {
    return (
      <NotFound
        title="Industry not found"
        message="That industry doesn't exist. Choose another vertical or request a proposal."
        backHref="/industries"
        backText="Browse Industries"
        actions={[{ href: '/get-started', label: 'Get Started', primary: true }]}
      />
    );
  }

  const content = CONTENT[slug];

  if (!content) {
    return (
      <article className="container mx-auto px-4 py-10 space-y-8">
        <nav className="text-base" style={{ color: 'var(--darkest-brown)' }}>
          <Link to="/industries" className="hover:underline" style={{ color: 'var(--darkest-brown)' }}>Industries</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span>{meta.title}</span>
        </nav>
        <header className="space-y-2">
          <h1 className="text-3xl font-bold" style={{ color: 'var(--darkest-brown)' }}>{meta.title}</h1>
          {meta.subtitle && <p className="text-gray-600 max-w-2xl">{meta.subtitle}</p>}
        </header>
        <p style={{ color: 'var(--text-secondary)' }}>
          We're preparing a tailored package for this industry. In the meantime, explore our <Link to="/solutions" className="underline">solutions</Link> or <Link to="/get-started" className="underline">get started</Link>.
        </p>
      </article>
    );
  }

  return (
    <main
      id={`industry-${slug}`}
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
      {/* (No big floating dot/orb — per your request) */}

      <div className="container page-pad space-y-20 relative z-10">
        <nav className="pt-2 -mb-8">
          <div className="inline-flex items-center gap-2 text-base" style={{ color: 'var(--darkest-brown)' }}>
            <Link to="/industries" className="hover:underline" style={{ color: 'var(--darkest-brown)' }}>Industries</Link>
            <span className="text-gray-400">/</span>
            <span className="font-semibold">{meta.title}</span>
          </div>
        </nav>

        <header className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 section-header-underline animate-in"
              style={{ color: 'var(--darkest-brown)' }}>
            {content.heroTitle}
          </h1>
          <p className="text-2xl max-w-4xl mx-auto leading-relaxed"
             style={{ color: 'var(--text-secondary)' }}>
            {content.heroSub}
          </p>
        </header>

        <section className="grid sm:grid-cols-3 gap-8">
          {content.outcomes.map((o, i) => (
            <div key={i}
                 className="p-8 rounded-2xl border-2 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                 style={{ borderColor: 'var(--light-brown)', backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)' }}>
              <div className="font-bold text-xl leading-relaxed" style={{ color: 'var(--darkest-brown)' }}>{o}</div>
            </div>
          ))}
        </section>

        <section className="space-y-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                 style={{
                   background: 'rgba(148, 124, 112, 0.1)',
                   color: 'var(--medium-brown)',
                   border: '1px solid var(--light-brown)'
                 }}>
              <Sparkles size={16} />
              Industry Packages
            </div>
            <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>Industry Packages</h2>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Choose the package that fits your current business size and growth goals.
            </p>
          </div>
          <ModernPackages packages={content.packages} industry={meta.title} />
        </section>

        <section className="grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
                See Your Automation in Action
              </h2>
              <p className="text-xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Watch exactly what happens when a new lead comes in—from capture to first booking.
              </p>
            </div>
            <InteractiveAutomationDemo automationFlow={content.automationFlow} />
          </div>
          <div className="lg:col-span-2">
            <ModernImpactCard impact={content.impact} />
          </div>
        </section>

        <section className="space-y-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                 style={{
                   background: 'rgba(148, 124, 112, 0.1)',
                   color: 'var(--medium-brown)',
                   border: '1px solid var(--light-brown)'
                 }}>
              <Clock size={16} />
              Implementation Timeline
            </div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>
              From Audit to Outcomes
            </h2>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              See what changes week by week during implementation.
            </p>
          </div>
          <ModernTimeline timeline={content.timeline} />
        </section>

        <section className="space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>Technology Stack</h2>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Best-in-class tools integrated for your needs.
            </p>
          </div>
          <ModernTechStack items={content.tech} />
        </section>

        <section className="space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>Frequently Asked Questions</h2>
          </div>
          <ModernFAQ faq={content.faq} />
        </section>

        <section className="text-center py-12 px-8 rounded-3xl border-2"
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
            Ready to Transform Your {meta.title} Business?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Get a detailed proposal with exact pricing, timeline, and expected ROI for your specific business.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <CTAButton
              label="Get Custom Proposal"
              to={`/get-started?source=industry&industry=${encodeURIComponent(meta.title)}`}
              variant="dark"
              size="lg"
              useNavLink
            />
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 font-semibold hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)' }}
            >
              Browse All Solutions
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
