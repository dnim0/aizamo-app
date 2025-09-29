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
import { 
  Clock, Users, TrendingUp, ArrowRight, Check, Play, 
  Zap, Shield, Building2, Rocket, Sparkles, Brain,
  Activity, Award, Target, Layers, Bot, ChevronRight,
  Globe, BarChart3, Cpu, Network, MessageSquare, 
  Code2, Gauge, ArrowUpRight, Star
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
  const plugFeatures = solutions.filter(s => s.group === 'plug').slice(0, 3);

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
      {/* Floating gradient orbs for modern aesthetic */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse"
             style={{ background: 'radial-gradient(circle, var(--medium-brown), transparent)' }}></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse"
             style={{ background: 'radial-gradient(circle, var(--dark-brown), transparent)', animationDelay: '2s' }}></div>
      </div>

      {/* 1. Enhanced Hero Section with modern glassmorphism */}
      <Hero
        kicker="AI-Powered Business Automation"
        titleTop="Automate the Ordinary"
        titleBottom="Scale the Extraordinary"
        typewriter="The future of business is automated. Transform your organization with intelligent systems that work for you—plus high-performance websites and landing pages that convert. From automated workflows to lead conversion optimization, we build the pipelines that let you focus on growth, not busywork."
        primaryCta={{ 
          label: 'Get Started Free', 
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
          label: 'View Demo', 
          to: '/solutions',
          style: {
            backdropFilter: 'blur(10px)',
            background: 'rgba(255,255,255,0.1)',
            border: '2px solid rgba(148, 124, 112, 0.3)'
          }
        }}
      />

      {/* 2. Modern Trust Indicators with animation */}
      <section className="section py-20 relative">
        <div className="container">
          {/* Animated trust badge - gentler animation */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full backdrop-blur-xl border"
                 style={{ 
                   borderColor: 'rgba(148, 124, 112, 0.2)', 
                   background: 'rgba(255,255,255,0.6)',
                   animation: 'gentlePulse 4s ease-in-out infinite'
                 }}>
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Trusted by 500+ Leading Businesses
              </span>
            </div>
          </div>

          {/* Modern logo/industry carousel effect */}
          <div className="relative mb-16 overflow-hidden">
            <div className="flex items-center justify-center gap-12 opacity-60 hover:opacity-100 transition-all duration-500">
              {['Real Estate', 'Home Services', 'Childcare', 'Professional Services', 'E-commerce'].map((industry, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="text-center transform hover:scale-110 transition-all duration-300">
                    <div className="w-20 h-20 mx-auto mb-3 rounded-2xl backdrop-blur-xl border flex items-center justify-center group-hover:rotate-6 transition-all duration-300"
                         style={{ 
                           borderColor: 'rgba(148, 124, 112, 0.2)',
                           background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))'
                         }}>
                      <Globe size={28} style={{ color: 'var(--medium-brown)' }} />
                    </div>
                    <div className="text-sm font-semibold" style={{ color: 'var(--darkest-brown)' }}>{industry}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Glassmorphic stats cards with hover effects */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { value: '500+', label: 'Businesses Automated', icon: Building2 },
              { value: '98%', label: 'Client Satisfaction', icon: Award },
              { value: '2-4 Weeks', label: 'Average Setup', icon: Clock },
              { value: '24/7', label: 'AI Support', icon: Bot }
            ].map((stat, i) => (
              <div key={i} 
                   className="group relative text-center p-8 rounded-3xl border backdrop-blur-xl hover:scale-105 hover:shadow-2xl transition-all duration-500 cursor-pointer"
                   style={{ 
                     backgroundColor: 'rgba(255, 255, 255, 0.1)',
                     borderColor: 'rgba(148, 124, 112, 0.2)',
                     background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))'
                   }}>
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                     style={{ 
                       background: 'linear-gradient(135deg, rgba(148, 124, 112, 0.1), transparent)'
                     }}></div>
                
                <div className="relative">
                  <stat.icon size={24} className="mx-auto mb-4 group-hover:rotate-12 transition-transform duration-500" 
                             style={{ color: 'var(--medium-brown)' }} />
                  <div className="text-4xl font-bold mb-2 bg-clip-text text-transparent"
                       style={{ 
                         backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))'
                       }}>{stat.value}</div>
                  <div className="text-sm font-medium" style={{ color: 'var(--text-light)' }}>{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Ultra-Modern Benefits Section - Why Choose AIzamo */}
      <section className="section py-24 relative">
        <div className="container">
          <div className="text-center mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ 
                    background: 'rgba(148, 124, 112, 0.1)',
                    color: 'var(--medium-brown)',
                    border: '1px solid var(--light-brown)'
                  }}>
              <Sparkles size={16} />
              Why Choose AIzamo
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mb-8"
                style={{ color: 'var(--darkest-brown)' }}>
              Next-Gen Business Automation
            </h2>
            <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              From missed-call text-back to AI-powered sales assistants, plus SEO-optimized websites and landing pages,
              we deliver complete systems that turn leads into revenue—implemented in weeks, not months.
            </p>
          </div>

          {/* Modern bento grid layout */}
          <div className="grid lg:grid-cols-12 gap-8 mb-16">
            {/* Large featured card */}
            <div className="lg:col-span-8 group relative overflow-hidden rounded-3xl p-12 hover:shadow-2xl transition-all duration-700"
                 style={{ 
                   background: 'var(--cream)',
                   border: '2px solid var(--light-brown)'
                 }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0"
                     style={{ 
                       background: 'linear-gradient(135deg, rgba(236, 224, 209, 0.5), transparent)'
                     }}></div>
              </div>

              <div className="relative">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
                     style={{ 
                       background: 'var(--medium-brown)',
                       color: 'white'
                     }}>
                  <Brain size={18} />
                  <span className="text-sm font-semibold">Complete Automation Systems</span>
                </div>

                <h3 className="text-3xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>
                  We Build Every System Your Business Needs
                </h3>
                <div className="space-y-4 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <p>
                    <strong style={{ color: 'var(--darkest-brown)' }}>Lead Capture That Never Misses:</strong> Our systems capture leads from 
                    every source—website forms, phone calls, social media, QR codes. Missed-call text-back ensures you never lose a lead again. 
                    Multi-channel capture working 24/7.
                  </p>
                  <p>
                    <strong style={{ color: 'var(--darkest-brown)' }}>AI That Sells While You Sleep:</strong> GPT-4 powered assistants that 
                    qualify leads, book appointments, handle objections, and nurture prospects. Like having your best salesperson working 
                    around the clock, handling unlimited conversations simultaneously.
                  </p>
                  <p>
                    <strong style={{ color: 'var(--darkest-brown)' }}>High-Performance Websites & Landing Pages:</strong> Conversion-focused, SEO-optimized,
                    blazing-fast pages that showcase your services and integrate directly with your automations, calendars, and CRM.
                  </p>
                  <p>
                    <strong style={{ color: 'var(--darkest-brown)' }}>Complete Marketing Automation:</strong> From email drip campaigns to 
                    SMS sequences, review generation to referral programs. Everything integrated, everything automated, everything trackable.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 mt-8">
                  {[
                    'Missed-Call Text-Back', 
                    'AI Sales Assistant', 
                    'Lead Nurturing', 
                    'Review Automation', 
                    'Pipeline Management',
                    'Website & Landing Pages'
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

            {/* Side cards stack */}
            <div className="lg:col-span-4 space-y-8">
              <div className="group relative overflow-hidden rounded-3xl p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                   style={{ 
                     background: 'var(--light-cream)',
                     border: '2px solid var(--light-brown)'
                   }}>
                <Activity size={28} className="mb-4" style={{ color: 'var(--medium-brown)' }} />
                <h4 className="text-xl font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                  Industry-Specific Solutions
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Pre-built for real estate, home services, childcare, and professional services. We know your workflows, 
                  speak your language, and deliver exactly what your industry needs.
                </p>
                <ArrowUpRight className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                             size={20} style={{ color: 'var(--medium-brown)' }} />
              </div>

              {/* REPLACED: "You Own Everything" -> "High-Performance Websites & Landing Pages" */}
              <div className="group relative overflow-hidden rounded-3xl p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                   style={{ 
                     background: 'white',
                     border: '2px solid var(--light-brown)'
                   }}>
                {/* why: emphasize site creation as a core offer */}
                <Globe size={28} className="mb-4" style={{ color: 'var(--medium-brown)' }} />
                <h4 className="text-xl font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
                  High-Performance Websites & Landing Pages
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  We craft conversion-focused sites: SEO-optimized, fast, mobile-first, and wired into your CRM and automations.
                  Launch new pages quickly for campaigns, offers, and locations.
                </p>
                <ArrowUpRight className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                             size={20} style={{ color: 'var(--medium-brown)' }} />
              </div>
            </div>
          </div>

          {/* Modern capability showcase grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Cpu,
                title: 'Instant Lead Response',
                description: 'Never lose another lead. Missed-call text-back, web chat, email auto-response—all working instantly. Average response time: 27 seconds. Because 78% of customers buy from whoever responds first.',
                proof: 'Live in 24 hours'
              },
              {
                icon: Gauge,
                title: 'AI That Converts',
                description: 'Our AI doesn\'t just chat—it sells. Qualifies leads, books appointments, follows up persistently, handles objections. Trained on your business, your services, your voice.',
                proof: '47% more appointments'
              },
              {
                icon: Shield,
                title: 'Growth on Autopilot',
                description: 'Automated review requests, referral programs, reputation management, retention campaigns. Turn happy customers into your marketing engine. Build 5-star reputation systematically.',
                proof: '4.8★ average rating'
              }
            ].map((item, i) => (
              <div key={i} 
                   className="group relative overflow-hidden rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 cursor-pointer hover:-translate-y-2"
                   style={{ 
                     background: 'white',
                     border: '2px solid var(--light-brown)'
                   }}>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                     style={{ background: 'var(--medium-brown)' }}></div>
                
                <div className="relative">
                  <div className="w-14 h-14 mb-6 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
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
              </div>
            ))}
          </div>

          {/* Bottom comprehensive capabilities */}
          <div className="mt-16 p-10 rounded-3xl" 
               style={{ 
                 background: 'var(--light-cream)',
                 border: '2px solid var(--light-brown)'
               }}>
            <h3 className="text-2xl font-bold text-center mb-10" style={{ color: 'var(--darkest-brown)' }}>
              Everything You Need, Nothing You Don't
            </h3>
            {/* expanded to 5 columns on large screens to include Websites */}
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
              <div className="text-center">
                <div className="font-bold text-lg mb-3" style={{ color: 'var(--darkest-brown)' }}>Capture Systems</div>
                <div className="text-sm space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  <div>• Web forms & chatbots</div>
                  <div>• Missed-call text-back</div>
                  <div>• Social media capture</div>
                  <div>• QR code campaigns</div>
                </div>
              </div>
              <div className="text-center">
                <div className="font-bold text-lg mb-3" style={{ color: 'var(--darkest-brown)' }}>Nurture & Convert</div>
                <div className="text-sm space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  <div>• Email drip campaigns</div>
                  <div>• SMS automation</div>
                  <div>• Appointment booking</div>
                  <div>• Pipeline management</div>
                </div>
              </div>
              <div className="text-center">
                <div className="font-bold text-lg mb-3" style={{ color: 'var(--darkest-brown)' }}>AI Assistants</div>
                <div className="text-sm space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  <div>• Lead qualification</div>
                  <div>• Customer support</div>
                  <div>• Sales conversations</div>
                  <div>• Booking assistant</div>
                </div>
              </div>
              <div className="text-center">
                <div className="font-bold text-lg mb-3" style={{ color: 'var(--darkest-brown)' }}>Growth Tools</div>
                <div className="text-sm space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  <div>• Review generation</div>
                  <div>• Referral automation</div>
                  <div>• Reputation management</div>
                  <div>• Retention campaigns</div>
                </div>
              </div>
              {/* NEW: Websites & Landing Pages */}
              <div className="text-center">
                <div className="font-bold text-lg mb-3" style={{ color: 'var(--darkest-brown)' }}>Websites & Pages</div>
                <div className="text-sm space-y-2" style={{ color: 'var(--text-secondary)' }}>
                  <div>• High-performance websites</div>
                  <div>• SEO best practices</div>
                  <div>• Campaign landing pages</div>
                  <div>• A/B testing & analytics</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-8 mt-10 pt-8 border-t" style={{ borderColor: 'var(--light-brown)' }}>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--dark-brown)' }}>2-4 Weeks</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Full implementation</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--dark-brown)' }}>27 Seconds</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Average response time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--dark-brown)' }}>500+</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Businesses automated</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--dark-brown)' }}>98%</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Client satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Process Timeline - FIXED */}
      <section className="section py-24 relative">
        <div className="container">
          <div className="text-center mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ 
                    background: 'linear-gradient(135deg, rgba(148, 124, 112, 0.1), rgba(148, 124, 112, 0.05))',
                    color: 'var(--medium-brown)'
                  }}>
              <Rocket size={16} />
              Simple Process
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent"
                style={{ 
                  backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))'
                }}>
              Launch in 3 Steps
            </h2>
          </div>

          {/* Modern timeline with connecting line */}
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 hidden md:block overflow-hidden rounded-full"
                 style={{ background: 'rgba(148, 124, 112, 0.2)' }}>
              <div className="h-full animate-pulse"
                   style={{ 
                     background: 'linear-gradient(90deg, transparent, var(--medium-brown), transparent)',
                     animation: 'slide 3s linear infinite'
                   }}></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-12 relative">
              {[
                {
                  step: '01',
                  title: 'Discovery',
                  description: 'We analyze your workflows and identify high-impact automation and website opportunities',
                  icon: MessageSquare,
                  time: '10-15 min call'
                },
                {
                  step: '02',
                  title: 'Build',
                  description: 'Custom AI systems and high-performance pages tailored to your exact business requirements',
                  icon: Code2,
                  time: '2-4 weeks'
                },
                {
                  step: '03',
                  title: 'Scale',
                  description: 'Launch, optimize, A/B test landing pages, and continuously improve based on real data',
                  icon: BarChart3,
                  time: 'Ongoing'
                }
              ].map((step, i) => (
                <div key={i} className="text-center relative group">
                  <div className="relative inline-block mb-12">
                    <div className="w-32 h-32 rounded-3xl flex flex-col items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-500 cursor-pointer"
                         style={{ 
                           background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))',
                           transform: 'rotate(3deg)'
                         }}>
                      <step.icon size={32} color="white" className="mb-2" />
                      <span className="text-2xl font-bold text-white">{step.step}</span>
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap"
                         style={{ 
                           background: 'rgba(255, 255, 255, 0.9)',
                           color: 'var(--medium-brown)',
                           border: '1px solid rgba(148, 124, 112, 0.2)'
                         }}>
                      {step.time}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
                    {step.title}
                  </h3>
                  <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Modern Solutions Showcase */}
      <section className="section py-24 relative">
        <div className="container">
          <div className="text-center mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ 
                    background: 'linear-gradient(135deg, rgba(148, 124, 112, 0.1), rgba(148, 124, 112, 0.05))',
                    color: 'var(--medium-brown)'
                  }}>
              <Layers size={16} />
              Our Solutions
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent"
                style={{ 
                  backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))'
                }}>
              Automation That Delivers
            </h2>
          </div>

          {/* Modern card grid with glass effect */}
          <div className="space-y-20">
            {coreFeatures.length > 0 && (
              <div>
                <div className="flex items-center gap-6 mb-12">
                  <div className="w-1 h-16 rounded-full"
                       style={{ background: 'linear-gradient(180deg, var(--medium-brown), var(--dark-brown))' }}></div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                      Core Systems
                    </h3>
                    <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                      Enterprise-grade automation solutions and conversion-focused web builds
                    </p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8">
                  {coreFeatures.map((solution, index) => (
                    <Link
                      key={solution.slug}
                      to={`/solutions/${solution.slug}`}
                      className="group relative block overflow-hidden rounded-3xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-2"
                      onClick={() =>
                        track('home_solution_click', {
                          solution: solution.title,
                          type: 'core',
                          position: index,
                        })
                      }
                    >
                      <div className="absolute inset-0 backdrop-blur-xl"
                           style={{ 
                             background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.3))',
                             border: '1px solid rgba(148, 124, 112, 0.2)'
                           }}></div>
                      
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                           style={{ 
                             background: 'linear-gradient(135deg, rgba(148, 124, 112, 0.1), transparent)'
                           }}></div>
                      
                      <div className="relative p-8">
                        <div className="flex items-center justify-between mb-6">
                          <span className="px-3 py-1 rounded-full text-xs font-bold"
                                style={{ 
                                  background: 'linear-gradient(135deg, var(--medium-brown), var(--dark-brown))',
                                  color: 'white'
                                }}>
                            CORE
                          </span>
                          <ArrowRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300" 
                                     size={20} style={{ color: 'var(--medium-brown)' }} />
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
            )}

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

      {/* 6. Modern Pricing with glassmorphism - FIXED */}
      <section className="section py-24 relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
               style={{ background: 'radial-gradient(circle, var(--medium-brown), transparent)' }}></div>
        </div>
        
        <div className="container relative">
          <div className="text-center mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ 
                    background: 'linear-gradient(135deg, rgba(148, 124, 112, 0.1), rgba(148, 124, 112, 0.05))',
                    color: 'var(--medium-brown)'
                  }}>
              <Target size={16} />
              Transparent Pricing
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent"
                style={{ 
                  backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))'
                }}>
              Investment That Pays Off
            </h2>
          </div>

          {/* Ultra-modern pricing cards - FIXED */}
          <div className="grid lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Pilot */}
            <div className="group relative overflow-hidden rounded-3xl backdrop-blur-xl hover:scale-105 transition-all duration-500 cursor-pointer pt-12"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.3))',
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
                  label="Start Trial"
                  to="/get-started?package=Pilot"
                  variant="light"
                  size="md"
                  fullWidth
                  useNavLink
                />
              </div>
            </div>

            {/* Starter */}
            <div className="group relative overflow-hidden rounded-3xl backdrop-blur-xl hover:scale-105 transition-all duration-500 cursor-pointer"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.3))',
                   border: '1px solid rgba(148, 124, 112, 0.2)'
                 }}>
              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>Starter</h3>
                {/* why: websites are explicitly visible in pricing already */}
                  <div className="text-5xl font-bold mb-2 bg-clip-text text-transparent"
                       style={{ backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))' }}>
                    $1K
                  </div>
                  <div className="text-sm" style={{ color: 'var(--text-light)' }}>Setup + $300/mo</div>
                </div>

                <div className="space-y-3 mb-8">
                  {['Professional website', 'CRM automation', 'Instant responses'].map((item, i) => (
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
                  label="Get Started"
                  to="/get-started?package=Starter"
                  variant="light"
                  size="md"
                  fullWidth
                  useNavLink
                />
              </div>
            </div>

            {/* Growth - Most Popular */}
            <div className="group relative overflow-hidden rounded-3xl backdrop-blur-xl hover:scale-110 transition-all duration-500 cursor-pointer scale-105 pt-12"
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
                  label="Get Started"
                  to="/get-started?package=Growth"
                  variant="dark"
                  size="md"
                  fullWidth
                  useNavLink
                  style={{
                    background: 'white',
                    color: 'var(--darkest-brown)'
                  }}
                />
              </div>
            </div>

            {/* Scale */}
            <div className="group relative overflow-hidden rounded-3xl backdrop-blur-xl hover:scale-105 transition-all duration-500 cursor-pointer"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.3))',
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
                  label="Get Started"
                  to="/get-started?package=Scale"
                  variant="light"
                  size="md"
                  fullWidth
                  useNavLink
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <Testimonials />

      {/* 8. Modern FAQ with accordion style */}
      <section className="section py-24 relative">
        <div className="container">
          <div className="text-center mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ 
                    background: 'linear-gradient(135deg, rgba(148, 124, 112, 0.1), rgba(148, 124, 112, 0.05))',
                    color: 'var(--medium-brown)'
                  }}>
              <MessageSquare size={16} />
              FAQs
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent"
                style={{ 
                  backgroundImage: 'linear-gradient(135deg, var(--darkest-brown), var(--medium-brown))'
                }}>
              Got Questions?
            </h2>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {[
              {
                q: 'How quickly can we see results?',
                a: 'Most clients see immediate improvements in response times within the first week. Full ROI typically achieved within 30-60 days.'
              },
              {
                q: 'Can this integrate with our existing tools?',
                a: 'Yes! We specialize in seamless integrations with CRMs, scheduling tools, and most business software you already use.'
              },
              {
                q: 'Do we need technical expertise?',
                a: 'Not at all! We handle all technical setup and provide simple dashboards. Our team provides ongoing support.'
              },
              {
                q: "What's included in support?",
                a: 'Performance monitoring, optimization recommendations, troubleshooting, and updates to keep your automation running smoothly.'
              }
            ].map((faq, i) => (
              <Link
                   key={i}
                   to="/resources/faq"
                   onClick={() => track('home_faq_card_click', { question: faq.q, index: i })}
                   className="group p-8 rounded-3xl backdrop-blur-xl hover:shadow-xl transition-all duration-500 cursor-pointer hover:-translate-y-1 block"
                   style={{ 
                     background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(236, 224, 209, 0.3))',
                     border: '1px solid rgba(148, 124, 112, 0.2)'
                   }}>
                <h3 className="font-bold text-xl mb-4 flex items-center justify-between" 
                    style={{ color: 'var(--darkest-brown)' }}>
                  {faq.q}
                  <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                               size={20} style={{ color: 'var(--medium-brown)' }} />
                </h3>
                <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {faq.a}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. About */}
      <About />

      {/* 10. Roadmap */}
      <Roadmap />

      {/* 11. Ultra-modern Final CTA - WITH STANDARD CTA BUTTONS */}
      <section className="section relative overflow-hidden py-32">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full blur-3xl opacity-20 animate-pulse"
               style={{ background: 'radial-gradient(circle, var(--medium-brown), transparent)' }}></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse"
               style={{ background: 'radial-gradient(circle, var(--dark-brown), transparent)', animationDelay: '1s' }}></div>
        </div>

        <div className="container text-center relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 animate-pulse"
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
              Join 500+ businesses automating their way to exponential growth—backed by high-performance websites and landing pages that convert.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-24">
              <CTAButton
                label="Start Free Consultation"
                to="/get-started"
                variant="dark"
                size="lg"
                useNavLink
                onClick={() => track('home_bottom_cta_click', { cta_type: 'get_started' })}
              />

              <CTAButton
                label="Watch Demo"
                to="/solutions"
                variant="light"
                size="lg"
                useNavLink
                onClick={() => track('home_bottom_cta_click', { cta_type: 'demo' })}
              />
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { icon: Shield, label: '30-Day Guarantee', desc: 'Risk-free trial' },
                { icon: Clock, label: '24/7 Support', desc: 'Always available' },
                { icon: Award, label: '98% Satisfaction', desc: 'Client success rate' }
              ].map((item, i) => (
                <div key={i} 
                     className="group flex items-center gap-4 p-6 rounded-2xl backdrop-blur-xl hover:scale-105 transition-all duration-300 cursor-pointer"
                     style={{ 
                       background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                       border: '1px solid rgba(148, 124, 112, 0.2)'
                     }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300"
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

      <style jsx>{`
        @keyframes slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </main>
  );
}
