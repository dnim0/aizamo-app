// frontend/src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { solutions } from '../data/solutions';
import CTAButton from '../components/CTAButton';
import { useCalendly } from '../components/useCalendly';
import Hero from '../components/Hero';
import About from '../components/About';
import Testimonials from '../components/Testimonials';
import Roadmap from '../components/Roadmap';
import { 
  Clock, Users, ArrowRight, 
  Zap, Shield, Building2, Rocket, Sparkles, Brain,
  Activity, Award, Target, Layers, Bot, 
  Globe, BarChart3, ArrowUpRight, Check,
  MessageSquare, Calendar
} from 'lucide-react';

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

  const { openCalendly } = useCalendly({
    url: 'https://calendly.com/dnizamov/aizamo-website-appointment-booking'
  });

  return (
    <main 
      id="main" 
      role="main" 
      className="home-page overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 20% 80%, rgba(219, 193, 172, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(150, 114, 89, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(236, 224, 209, 0.2) 0%, transparent 50%),
          linear-gradient(135deg, var(--cream) 0%, var(--light-brown) 100%)
        `
      }}
    >
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 left-20 w-96 h-96 rounded-full opacity-20 animate-pulse"
          style={{ background: 'radial-gradient(circle, var(--medium-brown), transparent)' }}
        />
      </div>

      {/* HERO */}
      <Hero
        kicker="AI-Powered Business Automation"
        titleTop="Automate the Ordinary"
        titleBottom="Scale the Extraordinary"
        typewriter="The future of business is automated. Transform your organization with intelligent systems that work for you—plus high-performance websites and landing pages that convert. From automated workflows to lead conversion optimization, we build the pipelines that let you focus on growth, not busywork."
        primaryCta={{ 
          label: 'Start My Automation', 
          to: '/get-started',
          style: { 
            padding: '18px 36px', 
            fontSize: '18px', 
            fontWeight: '700',
            background: 'linear-gradient(135deg, var(--darkest-brown), var(--dark-brown))',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            border: 'none'
          }
        }}
        secondaryCta={{ 
          label: 'Explore Your Industry', 
          to: '/industries',
          style: {
            background: 'rgba(255,255,255,0.6)',
            border: '2px solid rgba(148, 124, 112, 0.3)'
          }
        }}
      />

      {/* TRUST BADGE */}
      <section className="section py-24 relative">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border"
                 style={{ 
                   borderColor: 'rgba(148, 124, 112, 0.2)', 
                   background: 'rgba(255,255,255,0.8)'
                 }}>
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                500+ successful automations delivered across top industries
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { value: '500+', label: 'Businesses Automated', icon: Building2 },
              { value: '98%', label: 'Client Satisfaction', icon: Award },
              { value: '2–4 Weeks', label: 'Average Setup', icon: Clock },
              { value: '24/7', label: 'AI Support', icon: Bot }
            ].map((stat, i) => (
              <div key={i} 
                   className="relative text-center p-8 rounded-3xl border transition-all duration-300"
                   style={{ 
                     borderColor: 'rgba(148, 124, 112, 0.2)',
                     background: 'linear-gradient(135deg, rgba(255,255,255,0.7), rgba(236,224,209,0.35))'
                   }}>
                <stat.icon size={24} className="mx-auto mb-4" style={{ color: 'var(--medium-brown)' }} />
                <div className="text-4xl font-bold mb-2 bg-clip-text text-transparent"
                     style={{ 
                       backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))'
                     }}>{stat.value}</div>
                <div className="text-sm font-medium" style={{ color: 'var(--text-light)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE - ENHANCED COMPLETE ECOSYSTEM */}
      <section className="section py-24 relative">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 section-header-underline text-center"
                style={{ color: 'var(--darkest-brown)' }}>
              The Complete Digital Ecosystem
            </h2>
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                    style={{ 
                      background: 'rgba(148, 124, 112, 0.1)',
                      color: 'var(--medium-brown)',
                      border: '1px solid var(--light-brown)'
                    }}>
                <Sparkles size={16} />
                Why Choose AIzamo
              </span>
            </div>
            <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <strong>A modern revenue backbone for busy teams:</strong> turn interest into action faster, get the right work to the right people, keep calendars full, and prevent drop-offs—backed by clear visibility and consistent playbooks that scale with you.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 mb-16">
            <div className="lg:col-span-8 relative overflow-hidden rounded-3xl p-12 transition-all duration-700"
                 style={{ 
                   background: 'var(--cream)',
                   border: '2px solid var(--light-brown)'
                 }}>
              <div className="relative">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
                     style={{ 
                       background: 'var(--medium-brown)',
                       color: 'white'
                     }}>
                  <Brain size={18} />
                  <span className="text-sm font-semibold">Complete Digital Transformation</span>
                </div>

                <h3 className="text-3xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>
                  Every System Your Business Needs to Dominate
                </h3>
                <div className="space-y-4 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <p>
                    <strong style={{ color: 'var(--darkest-brown)' }}>AI-Powered Lead Engagement:</strong> Deploy intelligent agents across chat, phone, and SMS that qualify, book, and nurture leads 24/7—never miss another opportunity.
                  </p>
                  <p>
                    <strong style={{ color: 'var(--darkest-brown)' }}>Revenue-Focused Websites:</strong> High-converting sites and funnels with built-in lead capture, A/B testing, and deep CRM integration—all SEO-optimized for maximum visibility.
                  </p>
                  <p>
                    <strong style={{ color: 'var(--darkest-brown)' }}>Orchestrated Customer Journey:</strong> From missed-call text-back to appointment reminders, review generation to referral campaigns—every touchpoint optimized.
                  </p>
                  <p>
                    <strong style={{ color: 'var(--darkest-brown)' }}>Data-Driven Growth Engine:</strong> Real-time dashboards, attribution tracking, and predictive analytics that turn insights into revenue.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 mt-8">
                  {[
                    'AI Sales Agents', 
                    'Smart CRM Pipelines', 
                    'Multi-Channel Campaigns', 
                    'Review Systems', 
                    'Lead Scoring & Routing',
                    'Custom Websites',
                    'Payment Processing',
                    'Client Portals'
                  ].map((feature, i) => (
                    <span key={i} 
                          className="px-4 py-2 rounded-full text-sm font-medium"
                          style={{ 
                            background: 'rgba(236, 224, 209, 0.8)',
                            color: 'var(--dark-brown)',
                            border: '1px solid var(--light-brown)'
                          }}>
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
              <div className="relative overflow-hidden rounded-3xl p-8 transition-all duration-300"
                   style={{ 
                     background: 'var(--light-cream)',
                     border: '2px solid var(--light-brown)'
                   }}>
                <Activity size={28} className="mb-4" style={{ color: 'var(--medium-brown)' }} />
                <h4 className="text-xl font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                  Industry-Specific Excellence
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Pre-configured for real estate, home services, childcare, and professional services with compliance, workflows, and best practices built-in.
                </p>
                <ArrowUpRight className="absolute top-6 right-6" 
                              size={20} style={{ color: 'var(--medium-brown)' }} />
              </div>

              <div className="relative overflow-hidden rounded-3xl p-8 transition-all duration-300"
                   style={{ 
                     background: 'white',
                     border: '2px solid var(--light-brown)'
                   }}>
                <Globe size={28} className="mb-4" style={{ color: 'var(--medium-brown)' }} />
                <h4 className="text-xl font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                  Rapid Deployment Framework
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Go live in 2-4 weeks with proven templates, instant integrations, and white-glove onboarding—no technical expertise required.
                </p>
                <ArrowUpRight className="absolute top-6 right-6" 
                              size={20} style={{ color: 'var(--medium-brown)' }} />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: MessageSquare,
                title: 'Omnichannel Intelligence',
                description: 'AI that engages across every channel—web chat, phone, SMS, email, social—with context-aware conversations.',
                proof: '3x conversion rate'
              },
              {
                icon: Calendar,
                title: 'Orchestrated Operations',
                description: 'From scheduling and dispatch to invoicing and follow-ups—your entire business runs on autopilot.',
                proof: '70% time savings'
              },
              {
                icon: BarChart3,
                title: 'Predictive Growth',
                description: 'Machine learning that identifies patterns, predicts outcomes, and optimizes campaigns automatically.',
                proof: '45% revenue increase'
              }
            ].map((item, i) => (
              <div key={i} 
                   className="relative overflow-hidden rounded-3xl p-8 transition-all duration-300"
                   style={{ 
                     background: 'white',
                     border: '2px solid var(--light-brown)'
                   }}>
                <div className="w-14 h-14 mb-6 rounded-2xl flex items-center justify-center"
                     style={{ background: 'var(--medium-brown)' }}>
                  <item.icon size={24} color="white" />
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
                  {item.title}
                </h3>
                <p className="leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>
                <div className="text-sm font-semibold px-3 py-1 rounded-full inline-block"
                     style={{ 
                       background: 'var(--light-cream)',
                       color: 'var(--dark-brown)',
                       border: '1px solid var(--light-brown)'
                     }}>
                  ✓ {item.proof}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 p-10 rounded-3xl" 
               style={{ 
                 background: 'var(--light-cream)',
                 border: '2px solid var(--light-brown)'
               }}>
            <h3 className="text-2xl font-bold text-center mb-10" style={{ color: 'var(--darkest-brown)' }}>
              28+ Systems Ready to Deploy
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <div className="font-bold text-lg mb-4" style={{ color: 'var(--darkest-brown)' }}>Lead Capture & Response</div>
                <div className="text-sm space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  <div>• Missed-call text-back</div>
                  <div>• Web chat & AI assistants</div>
                  <div>• Social media capture</div>
                  <div>• QR code campaigns</div>
                  <div>• Voice AI phone agents</div>
                  <div>• Lead scoring & routing</div>
                </div>
              </div>
              <div>
                <div className="font-bold text-lg mb-4" style={{ color: 'var(--darkest-brown)' }}>Sales & Conversion</div>
                <div className="text-sm space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  <div>• CRM pipeline management</div>
                  <div>• Smart appointment booking</div>
                  <div>• No-show reduction flows</div>
                  <div>• Document collection & eSign</div>
                  <div>• Payment processing</div>
                  <div>• Multi-language support</div>
                </div>
              </div>
              <div>
                <div className="font-bold text-lg mb-4" style={{ color: 'var(--darkest-brown)' }}>Customer Success</div>
                <div className="text-sm space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  <div>• Client/parent portals</div>
                  <div>• Onboarding journeys</div>
                  <div>• Service dispatch alerts</div>
                  <div>• Feedback & NPS surveys</div>
                  <div>• Knowledge base systems</div>
                  <div>• QA & coaching tools</div>
                </div>
              </div>
              <div>
                <div className="font-bold text-lg mb-4" style={{ color: 'var(--darkest-brown)' }}>Growth & Retention</div>
                <div className="text-sm space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  <div>• Review generation engine</div>
                  <div>• Referral programs</div>
                  <div>• Win-back campaigns</div>
                  <div>• Loyalty programs</div>
                  <div>• Attribution tracking</div>
                  <div>• Campaign optimization</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-8 mt-10 pt-8 border-t" style={{ borderColor: 'var(--light-brown)' }}>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--dark-brown)' }}>60 Seconds</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Average lead response</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--dark-brown)' }}>47%</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>More appointments booked</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--dark-brown)' }}>35%</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Reduction in no-shows</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--dark-brown)' }}>4.8★</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Average client rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="section py-24 relative">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 section-header-underline text-center"
                style={{ color: 'var(--darkest-brown)' }}>
              Solutions That Scale
            </h2>
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                    style={{ 
                      background: 'rgba(148, 124, 112, 0.1)',
                      color: 'var(--medium-brown)',
                      border: '1px solid var(--light-brown)'
                    }}>
                <Layers size={16} />
                Our Solutions
              </span>
            </div>
            <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Enterprise-grade solutions and conversion-focused web builds designed to drive results
            </p>
          </div>

          <div className="space-y-20">
            <div>
              <div className="flex items-center gap-6 mb-12">
                <div className="w-1 h-16 rounded-full"
                     style={{ background: 'linear-gradient(180deg, var(--medium-brown), var(--dark-brown))' }}></div>
                <div>
                  <h3 className="text-3xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                    Core Systems
                  </h3>
                  <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                    Enterprise-grade solutions and conversion-focused web builds
                  </p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {coreFeatures.map((solution, index) => (
                  <Link
                    key={solution.slug}
                    to={`/solutions/${solution.slug}`}
                    className="group relative block overflow-hidden rounded-3xl transition-all duration-300"
                    onClick={() =>
                      track('home_solution_click', {
                        solution: solution.title,
                        type: 'core',
                        position: index,
                      })
                    }
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.35))',
                      border: '1px solid rgba(148, 124, 112, 0.2)'
                    }}
                  >
                    <div className="relative p-8">
                      <div className="flex items-center justify-between mb-6">
                        <span className="px-3 py-1 rounded-full text-xs font-bold"
                              style={{ 
                                background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))',
                                color: 'white'
                              }}>
                          CORE
                        </span>
                        <ArrowRight size={20} style={{ color: 'var(--medium-brown)' }} />
                      </div>
                      
                      <h4 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
                        {solution.title}
                      </h4>
                      <p className="mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {solution.outcomes || solution.summary}
                      </p>

                      <div className="flex gap-2">
                        {solution.deliverables?.slice(0, 3).map((_, i) => (
                          <div key={i} className="w-2 h-2 rounded-full"
                               style={{ background: 'var(--medium-brown)' }}></div>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="text-center">
              <CTAButton
                label="Explore All Solutions"
                to="/solutions"
                variant="dark"
                size="lg"
                useNavLink
                onClick={() => track('home_solutions_cta_click', { location: 'solutions_section' })}
              />
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="section py-24 relative">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 section-header-underline text-center"
                style={{ 
                  color: 'var(--darkest-brown)'
                }}>
              Choose Your Growth Path
            </h2>
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                    style={{ 
                      background: 'rgba(148, 124, 112, 0.1)',
                      color: 'var(--medium-brown)',
                      border: '1px solid var(--light-brown)'
                    }}>
                <Target size={16} />
                Flexible Plans
              </span>
            </div>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Choose the perfect package for your growth stage—from pilot programs to enterprise solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Pilot */}
            <div className="relative overflow-hidden rounded-3xl transition-all duration-300 pt-12"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.35))',
                   border: '2px dashed rgba(148, 124, 112, 0.3)'
                 }}>
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"
                      style={{ 
                        background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))',
                        color: 'white'
                      }}>
                  <Rocket size={12} />
                  TRY FIRST
                </span>
              </div>

              <div className="p-8 pt-0">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>Pilot</h3>
                  <div className="text-5xl font-bold mb-2 bg-clip-text text-transparent"
                       style={{ backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))' }}>
                    $497
                  </div>
                  <div className="text-sm" style={{ color: 'var(--text-light)' }}>One-time • 1 week</div>
                </div>

                <div className="space-y-3 mb-8">
                  {['Missed-call text-back', 'Lead capture forms', 'Basic scheduling'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center"
                           style={{ background: 'rgba(148, 124, 112, 0.2)' }}>
                        <Check size={12} style={{ color: 'var(--medium-brown)' }} />
                      </div>
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                    </div>
                  ))}
                </div>

                <CTAButton
                  label="View Details"
                  to="/pricing"
                  variant="light"
                  size="md"
                  fullWidth
                  useNavLink
                  onClick={() => track('home_pricing_preview_click', { package: 'Pilot' })}
                />
              </div>
            </div>

            {/* Starter */}
            <div className="relative overflow-hidden rounded-3xl transition-all duration-300"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.35))',
                   border: '1px solid rgba(148, 124, 112, 0.2)'
                 }}>
              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>Starter</h3>
                  <div className="text-5xl font-bold mb-2 bg-clip-text text-transparent"
                       style={{ backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))' }}>
                    $1K
                  </div>
                  <div className="text-sm" style={{ color: 'var(--text-light)' }}>Setup + $300/mo</div>
                </div>

                <div className="space-y-3 mb-8">
                  {['Professional website', 'CRM workflows', 'Instant responses'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center"
                           style={{ background: 'rgba(148, 124, 112, 0.2)' }}>
                        <Check size={12} style={{ color: 'var(--medium-brown)' }} />
                      </div>
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                    </div>
                  ))}
                </div>

                <CTAButton
                  label="View Details"
                  to="/pricing"
                  variant="light"
                  size="md"
                  fullWidth
                  useNavLink
                  onClick={() => track('home_pricing_preview_click', { package: 'Starter' })}
                />
              </div>
            </div>

            {/* Growth - Most Popular */}
            <div className="relative overflow-hidden rounded-3xl transition-all duration-300 pt-12"
                 style={{ 
                   background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))',
                   boxShadow: '0 0 40px rgba(148, 124, 112, 0.3)'
                 }}>
              <div className="absolute top-4 left-1/2 -translate-x-1/2">
                <span className="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap"
                      style={{ background: 'white', color: 'var(--darkest-brown)' }}>
                  MOST POPULAR
                </span>
              </div>

              <div className="p-8 pt-0">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2 text-white">Growth</h3>
                  <div className="text-5xl font-bold mb-2 text-white">$1.4K</div>
                  <div className="text-sm text-white opacity-90">Setup + $600/mo</div>
                </div>

                <div className="space-y-3 mb-8">
                  {['Everything in Starter', 'AI agents', 'Multi-channel campaigns'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center bg-white bg-opacity-20">
                        <Check size={12} className="text-white" />
                      </div>
                      <span className="text-sm text-white opacity-90">{item}</span>
                    </div>
                  ))}
                </div>

                <CTAButton
                  label="View Details"
                  to="/pricing"
                  variant="dark"
                  size="md"
                  fullWidth
                  useNavLink
                  style={{ background: 'white', color: 'var(--darkest-brown)' }}
                  onClick={() => track('home_pricing_preview_click', { package: 'Growth' })}
                />
              </div>
            </div>

            {/* Scale */}
            <div className="relative overflow-hidden rounded-3xl transition-all duration-300"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.35))',
                   border: '1px solid rgba(148, 124, 112, 0.2)'
                 }}>
              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>Scale</h3>
                  <div className="text-5xl font-bold mb-2 bg-clip-text text-transparent"
                       style={{ backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))' }}>
                    $2K
                  </div>
                  <div className="text-sm" style={{ color: 'var(--text-light)' }}>Setup + $1K/mo</div>
                </div>

                <div className="space-y-3 mb-8">
                  {['Everything in Growth', 'Team management', 'Multi-location'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center"
                           style={{ background: 'rgba(148, 124, 112, 0.2)' }}>
                        <Check size={12} style={{ color: 'var(--medium-brown)' }} />
                      </div>
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                    </div>
                  ))}
                </div>

                <CTAButton
                  label="View Details"
                  to="/pricing"
                  variant="light"
                  size="md"
                  fullWidth
                  useNavLink
                  onClick={() => track('home_pricing_preview_click', { package: 'Scale' })}
                />
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <CTAButton
              label="View All Pricing Options"
              to="/pricing"
              variant="dark"
              size="lg"
              useNavLink
              onClick={() => track('home_pricing_full_page_click')}
            />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* ABOUT */}
      <About />

      {/* ROADMAP */}
      <Roadmap />

      {/* FINAL CTA */}
      <section className="section py-24 relative">
        <div className="container text-center relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(148, 124, 112, 0.1), rgba(148, 124, 112, 0.05))',
                   border: '1px solid rgba(148, 124, 112, 0.2)'
                 }}>
              <Sparkles size={20} style={{ color: 'var(--medium-brown)' }} />
              <span className="font-semibold" style={{ color: 'var(--medium-brown)' }}>
                Limited Time: 30% Off First Month
              </span>
              <Sparkles size={20} style={{ color: 'var(--medium-brown)' }} />
            </div>

            <h2 className="text-5xl md:text-7xl font-bold mb-8 bg-clip-text text-transparent"
                style={{ 
                  backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))'
                }}>
              Ready to Transform Your Business?
            </h2>
            
            <p className="text-xl mb-16 max-w-3xl mx-auto leading-relaxed" 
               style={{ color: 'var(--text-secondary)' }}>
              Join 500+ businesses using our systems to achieve exponential growth—backed by high-performance websites and landing pages that convert.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-24">
              <CTAButton
                label="Start My Journey"
                to="/get-started"
                variant="dark"
                size="lg"
                useNavLink
                onClick={() => track('home_bottom_cta_click', { cta_type: 'get_started' })}
              />

              <CTAButton
                label="Book a Free Strategy Call"
                variant="light"
                size="lg"
                onClick={() =>
                  openCalendly({
                    utm: { source: 'home', medium: 'cta', campaign: 'bottom_cta' }
                  })
                }
                aria-label="Book Free Consultation"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { icon: Shield, label: '30-Day Guarantee', desc: 'Risk-free trial' },
                { icon: Clock, label: '24/7 Support', desc: 'Always available' },
                { icon: Award, label: '98% Satisfaction', desc: 'Client success rate' }
              ].map((item, i) => (
                <div key={i} 
                     className="group flex items-center gap-4 p-6 rounded-2xl"
                     style={{ 
                       background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                       border: '1px solid rgba(148, 124, 112, 0.2)'
                     }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                       style={{ 
                         background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))'
                       }}>
                    <item.icon size={20} color="white" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold" style={{ color: 'var(--darkest-brown)' }}>{item.label}</div>
                    <div className="text-sm" style={{ color: 'var(--text-light)' }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}