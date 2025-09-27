// frontend/src/pages/IndustriesDetail.jsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { industries } from '@/data/industries';
import CTAButton from '@/components/CTAButton';
import NotFound from '@/pages/NotFound';
import { Check, Play, Pause, RotateCcw, Clock, Users, TrendingUp, ArrowRight, Monitor, Smartphone, Mail, MessageCircle, Phone, Calendar } from 'lucide-react';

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
  const currentStepData = steps[currentStep] || {};

  const reset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setCompletedSteps([]);
    setLogs([]);
    setShowDetails(false);
  };

  const play = () => {
    setIsPlaying(true);
    if (currentStep >= steps.length) {
      reset();
      return;
    }
    const step = steps[currentStep];
    setLogs(prev => [...prev, {
      timestamp: new Date().toLocaleTimeString(),
      step: currentStep + 1,
      action: step.action,
      details: step.log || step.description
    }]);
    setTimeout(() => {
      setCompletedSteps(prev => [...prev, currentStep]);
      if (currentStep < steps.length - 1) setCurrentStep(prev => prev + 1);
      else setIsPlaying(false);
    }, step.duration || 2000);
  };

  useEffect(() => {
    let t;
    if (isPlaying && currentStep < steps.length) {
      t = setTimeout(() => play(), 100);
    }
    return () => clearTimeout(t);
  }, [isPlaying, currentStep]); // eslint-disable-line react-hooks/exhaustive-deps

  const getStepIcon = (type) => {
    const iconMap = {
      trigger: '🎯', email: '📧', sms: '💬', call: '📞',
      calendar: '📅', crm: '💼', data: '📊', ai: '🤖',
      notification: '🔔', review: '⭐', payment: '💳'
    };
    return iconMap[type] || '⚡';
  };

  return (
    <div className="rounded-3xl border-2 overflow-hidden" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
      <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-bold" style={{ color: 'var(--darkest-brown)' }}>{headline}</h3>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} style={{ backgroundColor: isPlaying ? '#22c55e' : '#6b7280' }} />
            <span className="text-xs" style={{ color: 'var(--text-light)' }}>
              {isPlaying ? 'Running' : completedSteps.length === steps.length && steps.length > 0 ? 'Complete' : 'Ready'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowDetails(!showDetails)} className="text-xs px-3 py-1 rounded-full border transition-all" style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
            {showDetails ? 'Hide' : 'Show'} Details
          </button>
          <button onClick={reset} className="p-2 rounded-full hover:bg-gray-100 transition-all" disabled={isPlaying}>
            <RotateCcw size={16} style={{ color: 'var(--text-light)' }} />
          </button>
          <button onClick={() => (isPlaying ? setIsPlaying(false) : play())} className="p-2 rounded-full transition-all hover:shadow-lg" style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}>
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 p-6">
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-semibold mb-4" style={{ color: 'var(--darkest-brown)' }}>Automation Flow</h4>
          <div className="space-y-3">
            {steps.map((step, index) => {
              const isActive = index === currentStep && isPlaying;
              const isCompleted = completedSteps.includes(index);
              const isPending = index > currentStep;
              return (
                <div
                  key={index}
                  className={`flex items-start gap-4 p-4 rounded-xl border-2 transition-all duration-500 ${isActive ? 'shadow-lg scale-102' : ''}`}
                  style={{
                    borderColor: isCompleted ? 'var(--medium-brown)' : isActive ? 'var(--medium-brown)' : 'var(--light-brown)',
                    backgroundColor: isCompleted ? 'rgba(148,124,112,0.1)' : isActive ? 'rgba(148,124,112,0.05)' : 'var(--white)',
                    opacity: isPending ? 0.6 : 1
                  }}
                >
                  <div className="flex-shrink-0">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all ${isActive ? 'animate-pulse' : ''}`}
                      style={{
                        backgroundColor: isCompleted ? 'var(--medium-brown)' : isActive ? 'var(--medium-brown)' : 'var(--light-brown)',
                        color: isCompleted || isActive ? 'white' : 'var(--darkest-brown)'
                      }}
                    >
                      {isCompleted ? <Check size={16} /> : getStepIcon(step.type)}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-semibold" style={{ color: 'var(--darkest-brown)' }}>{step.title}</h5>
                      <span className="text-xs px-2 py-0.5 rounded-full border" style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                        {step.duration ? `~${Math.round(step.duration / 1000)}s` : '< 1s'}
                      </span>
                    </div>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>{step.description}</p>
                    {showDetails && step.details && (
                      <div className="space-y-2">
                        {step.details.map((d, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-light)' }}>
                            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }} />
                            {d}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {step.channels && (
                    <div className="flex gap-1">
                      {step.channels.map((channel, i) => {
                        const channelIcons = { email: Mail, sms: MessageCircle, call: Phone, app: Smartphone, web: Monitor, calendar: Calendar };
                        const IconComp = channelIcons[channel] || Monitor;
                        return (
                          <div key={i} className="w-6 h-6 rounded-full flex items-center justify-center border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
                            <IconComp size={12} style={{ color: 'var(--text-light)' }} />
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

        <div className="space-y-4">
          <h4 className="font-semibold" style={{ color: 'var(--darkest-brown)' }}>System Logs</h4>
          <div className="rounded-xl border p-4 h-80 overflow-y-auto font-mono text-xs space-y-2" style={{ backgroundColor: '#0a0a0a', borderColor: 'var(--light-brown)' }}>
            {logs.length === 0 ? (
              <div className="text-gray-500 italic">Click play to start automation...</div>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center gap-2 text-green-400">
                    <span className="text-gray-500">[{log.timestamp}]</span>
                    <span>STEP {log.step}:</span>
                    <span className="text-blue-400">{log.action}</span>
                  </div>
                  <div className="text-gray-300 pl-4 text-xs leading-relaxed">{log.details}</div>
                </div>
              ))
            )}
            {isPlaying && <div className="text-yellow-400 animate-pulse">▸ Processing step {currentStep + 1}...</div>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl border text-center" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
              <div className="text-lg font-bold" style={{ color: 'var(--darkest-brown)' }}>{completedSteps.length}/{steps.length}</div>
              <div className="text-xs" style={{ color: 'var(--text-light)' }}>Steps Complete</div>
            </div>
            <div className="p-3 rounded-xl border text-center" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
              <div className="text-lg font-bold" style={{ color: 'var(--darkest-brown)' }}>
                ~{Math.round(steps.reduce((acc, s) => acc + (s.duration || 1000), 0) / 1000)}s
              </div>
              <div className="text-xs" style={{ color: 'var(--text-light)' }}>Total Runtime</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Enhanced Modern Sections                                                   */
/* -------------------------------------------------------------------------- */
function ModernPackages({ packages, industry }) {
  return (
    <div className="grid lg:grid-cols-4 gap-8 items-stretch">
      {packages.map((pkg) => (
        <div
          key={pkg.key}
          className={`relative rounded-3xl border-2 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${pkg.popular ? 'ring-2 ring-opacity-50 scale-105' : pkg.pilot ? 'border-dashed' : 'hover:scale-102'} h-full flex flex-col`}
          style={{
            backgroundColor: 'var(--white)',
            borderColor: pkg.popular ? 'var(--medium-brown)' : pkg.pilot ? 'var(--medium-brown)' : 'var(--light-brown)',
            ...(pkg.popular && { ringColor: 'var(--medium-brown)' })
          }}
        >
          {pkg.popular && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="px-4 py-1 rounded-full text-xs font-semibold text-white" style={{ backgroundColor: 'var(--medium-brown)' }}>
                Most Popular
              </span>
            </div>
          )}

          {pkg.pilot && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="px-4 py-1 rounded-full text-xs font-semibold text-white" style={{ backgroundColor: 'var(--medium-brown)' }}>
                Try First
              </span>
            </div>
          )}

          {/* TOP — Title & Price */}
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>{pkg.name}</h3>
            <div className="text-xs px-3 py-1 rounded-full border inline-block mb-4" style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
              {pkg.who}
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold" style={{ color: 'var(--darkest-brown)' }}>{pkg.setup}</div>
              <div className="text-base" style={{ color: 'var(--text-light)' }}>
                {pkg.monthly === 'one-time' ? 'one-time' : `setup + ${pkg.monthly}/month`}
              </div>
              <div className="text-sm" style={{ color: 'var(--text-light)' }}>~{pkg.weeks} weeks implementation</div>
            </div>
          </div>

          {/* MIDDLE — Outcomes */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--darkest-brown)' }}>Key Outcomes:</h4>
            <div className="flex flex-wrap gap-2">
              {pkg.outcomes.map((outcome, i) => (
                <span key={i} className="text-xs px-2 py-1 rounded-full border" style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)', backgroundColor: 'rgba(148,124,112,0.1)' }}>
                  {outcome}
                </span>
              ))}
            </div>
          </div>

          {/* MIDDLE — Features */}
          <div className="mb-8 space-y-3">
            {pkg.includes.map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <Check size={16} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--medium-brown)' }} />
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{feature}</span>
              </div>
            ))}
          </div>

          {/* BOTTOM — CTA anchored */}
          <div className="mt-auto pt-2">
            <CTAButton
              label={pkg.pilot ? "Start Trial" : "Get Started"}
              to={`/get-started?source=pricing&package=${encodeURIComponent(pkg.name)}&industry=${encodeURIComponent(industry)}`}
              variant={pkg.popular ? 'dark' : 'light'}
              size="md"
              fullWidth
              useNavLink
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ModernImpactCard({ impact }) {
  return (
    <div className="rounded-3xl border-2 p-8 h-full" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--medium-brown)' }}>
          <TrendingUp size={24} color="white" />
        </div>
        <div>
          <h3 className="text-xl font-bold" style={{ color: 'var(--darkest-brown)' }}>Impact Snapshot</h3>
          <p className="text-sm" style={{ color: 'var(--text-light)' }}>{impact.client}</p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
          <h4 className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>Challenge</h4>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{impact.problem}</p>
        </div>
        <div className="p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
          <h4 className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>Solution</h4>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{impact.solution}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {impact.metrics.map((metric, i) => (
          <div key={i} className="text-center p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
            <div className="text-xl font-bold" style={{ color: 'var(--darkest-brown)' }}>{metric.v}</div>
            <div className="text-xs" style={{ color: 'var(--text-light)' }}>{metric.k}</div>
          </div>
        ))}
      </div>

      <blockquote className="text-sm italic p-4 rounded-xl border" style={{ color: 'var(--text-secondary)', borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
        {impact.quote}
      </blockquote>
      <p className="text-xs mt-4" style={{ color: 'var(--text-light)' }}>{impact.note}</p>
    </div>
  );
}

function ModernTimeline({ timeline }) {
  return (
    <div className="space-y-6">
      {timeline.map((phase, index) => (
        <div key={index} className="flex gap-6">
          <div className="flex-shrink-0 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}>
              {index + 1}
            </div>
            {index < timeline.length - 1 && <div className="w-0.5 h-16 mt-2" style={{ backgroundColor: 'var(--light-brown)' }} />}
          </div>
          <div className="flex-grow">
            <h4 className="font-semibold mb-3" style={{ color: 'var(--darkest-brown)' }}>{phase.w}</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
                <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>Before</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{phase.before}</div>
              </div>
              <div className="p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
                <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>After</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{phase.after}</div>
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
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {items.map((tech, i) => (
        <div key={i} className="group relative">
          <div className="p-4 rounded-xl border text-center transition-all hover:shadow-lg hover:-translate-y-1" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
            <div className="font-semibold text-sm" style={{ color: 'var(--darkest-brown)' }}>{tech.name}</div>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
            <div className="p-3 rounded-lg border shadow-lg" style={{ background: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <div className="text-xs font-semibold mb-1" style={{ color: 'var(--darkest-brown)' }}>{tech.name}</div>
              <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{tech.desc}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ModernFAQ({ faq }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {faq.map((item, i) => (
        <div key={i} className="p-6 rounded-xl border-2 hover:shadow-lg transition-all" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
          <h4 className="font-semibold mb-3" style={{ color: 'var(--darkest-brown)' }}>{item.q}</h4>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{item.a}</p>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Automation Flows                                                           */
/* -------------------------------------------------------------------------- */
const REAL_ESTATE_AUTOMATION = {
  steps: [
    {
      type: 'trigger',
      title: 'Lead Captured',
      description: 'New lead submits form on website or Facebook ad',
      duration: 500,
      channels: ['web'],
      details: ['Form validation and data capture', 'Lead source tracking and attribution', 'Initial lead scoring based on criteria'],
      action: 'TRIGGER_RECEIVED',
      log: 'Lead form submitted from Facebook Ad campaign "Calgary Homes 2025" - Contact: John D.'
    },
    {
      type: 'crm',
      title: 'CRM Processing',
      description: 'Lead added to GoHighLevel, opportunity created',
      duration: 1500,
      channels: ['app'],
      details: ['Contact created/updated', 'Pipeline stage "New Lead"', 'Round-robin assignment', 'Internal alert'],
      action: 'CRM_PROCESSING',
      log: 'GHL: Opportunity created → Assigned to Agent Sarah M.'
    },
    {
      type: 'sms',
      title: 'Instant SMS Response',
      description: 'Welcome SMS sent within 60 seconds',
      duration: 800,
      channels: ['sms'],
      details: ['Personalized welcome', 'Next steps', 'Reply to engage'],
      action: 'SMS_SENT',
      log: 'SMS sent: intro + quick call prompt'
    },
    {
      type: 'email',
      title: 'Welcome Email',
      description: 'Email with listings and agent bio',
      duration: 1200,
      channels: ['email'],
      details: ['Template with bio', '3-5 listings', 'Market insights', 'Booking link'],
      action: 'EMAIL_SENT',
      log: 'Email: listings + booking link'
    },
    {
      type: 'calendar',
      title: 'Booking Integration',
      description: 'Calendly link for tours',
      duration: 600,
      channels: ['calendar', 'web'],
      details: ['Embedded link', 'Synced slots', 'Auto-confirm + reminders'],
      action: 'CALENDAR_READY',
      log: 'Calendly available slots shared'
    },
    {
      type: 'ai',
      title: 'Follow-up Sequence',
      description: 'Smart 2-week nurture',
      duration: 1000,
      channels: ['email', 'sms'],
      details: ['Day 1 email', 'Day 3 SMS', 'Day 7 listings alert', 'Day 14 video'],
      action: 'NURTURE_ACTIVATED',
      log: 'Nurture scheduled until booking'
    },
    {
      type: 'notification',
      title: 'Agent Dashboard',
      description: 'Realtime updates + scoring',
      duration: 400,
      channels: ['app', 'email'],
      details: ['Dashboard push', 'Mobile notification', 'Score updated'],
      action: 'DASHBOARD_UPDATE',
      log: 'Agent notified; score 85/100'
    }
  ]
};

const HOME_SERVICES_AUTOMATION = {
  steps: [
    {
      type: 'trigger',
      title: 'Quote Request Captured',
      description: 'Customer submits job request form or calls',
      duration: 500,
      channels: ['web', 'call'],
      details: ['Service type + ZIP captured', 'Photos/notes optional', 'Consent & attribution'],
      action: 'TRIGGER_RECEIVED',
      log: 'New quote request: AC tune-up, NW Calgary'
    },
    {
      type: 'sms',
      title: 'Instant Text Back',
      description: 'Auto-SMS with booking link & ETA',
      duration: 700,
      channels: ['sms'],
      details: ['Friendly intro', 'Self-serve estimate booking', 'Opt-out supported'],
      action: 'SMS_SENT',
      log: 'SMS sent with estimate calendar link'
    },
    {
      type: 'crm',
      title: 'CRM + Pipeline',
      description: 'Contact created and routed',
      duration: 1000,
      channels: ['app'],
      details: ['Pipeline: New Quote', 'Round-robin by skill/area', 'Slack/Email alert to dispatcher'],
      action: 'CRM_PROCESSING',
      log: 'GHL contact/opportunity created; routed to Crew A'
    },
    {
      type: 'calendar',
      title: 'Dispatch Scheduling',
      description: 'Customer chooses a slot; buffers applied',
      duration: 800,
      channels: ['calendar', 'web'],
      details: ['Travel buffers', 'Crew calendars in sync', 'Auto-confirm'],
      action: 'CALENDAR_READY',
      log: 'Estimate booked for Tue 2:30pm'
    },
    {
      type: 'remind',
      title: 'No-Show Reduction',
      description: 'Multi-reminder SMS/email before visit',
      duration: 600,
      channels: ['sms', 'email'],
      details: ['24h + 2h reminders', '"On my way" text', 'Easy reschedule'],
      action: 'REMINDERS_SCHEDULED',
      log: 'Reminders queued; link to reschedule included'
    },
    {
      type: 'review',
      title: 'After-Job Review',
      description: 'Friendly review request',
      duration: 500,
      channels: ['sms', 'email'],
      details: ['Google review link', 'Timing based on completion', 'Follow-up if no response'],
      action: 'REVIEW_REQUESTED',
      log: 'Sent review request post-visit'
    },
    {
      type: 'kpi',
      title: 'Ops Dashboard',
      description: 'Utilization + bookings + revenue',
      duration: 400,
      channels: ['app'],
      details: ['Crew utilization', 'Quote→job rate', 'Avg ticket'],
      action: 'DASHBOARD_UPDATE',
      log: 'Dashboard updated for dispatcher'
    }
  ]
};

const CHILDCARE_AUTOMATION = {
  steps: [
    {
      type: 'trigger',
      title: 'Parent Inquiry Captured',
      description: 'Parent submits interest form or chat',
      duration: 500,
      channels: ['web'],
      details: ['Child age/campus preference', 'Contact details', 'GDPR/CASL consent'],
      action: 'TRIGGER_RECEIVED',
      log: 'Inquiry: 3yo program, NW campus preferred'
    },
    {
      type: 'sms',
      title: 'Instant Info via SMS',
      description: 'Auto-reply with programs + tour link',
      duration: 700,
      channels: ['sms'],
      details: ['Personalized reply', 'Common FAQs', 'Tour booking link'],
      action: 'SMS_SENT',
      log: 'SMS sent with tour booking link + FAQs'
    },
    {
      type: 'email',
      title: 'Welcome Email Pack',
      description: 'Programs overview, fees range, PDF',
      duration: 1000,
      channels: ['email'],
      details: ['Age-specific info pack', 'Director intro', 'Policies overview'],
      action: 'EMAIL_SENT',
      log: 'Email: Programs & Fees Overview (PDF attached)'
    },
    {
      type: 'calendar',
      title: 'Tour Scheduling',
      description: 'Parent books a campus tour',
      duration: 800,
      channels: ['calendar', 'web'],
      details: ['Campus-specific slots', 'Buffers + confirmations', 'Reminders set'],
      action: 'CALENDAR_READY',
      log: 'Tour booked Thu 11:00am, NW campus'
    },
    {
      type: 'remind',
      title: 'Tour Reminders',
      description: '24h & 2h reminders with details',
      duration: 600,
      channels: ['sms', 'email'],
      details: ['Parking/arrival info', 'Easy reschedule', 'Attendance confirm'],
      action: 'REMINDERS_SCHEDULED',
      log: 'Tour reminders queued'
    },
    {
      type: 'drip',
      title: 'Post-Tour Next Steps',
      description: 'Follow-up to encourage enrollment',
      duration: 900,
      channels: ['email', 'sms'],
      details: ['Thank-you message', 'Enrollment packet', 'Waitlist option if full'],
      action: 'POST_TOUR_SEQUENCE',
      log: 'Sent enrollment packet + next steps'
    },
    {
      type: 'kpi',
      title: 'Campus Dashboards',
      description: 'Tours, enrollments, conversion',
      duration: 400,
      channels: ['app'],
      details: ['Per-campus metrics', 'Lead sources', 'Conversion trends'],
      action: 'DASHBOARD_UPDATE',
      log: 'Director dashboard updated'
    }
  ]
};

/* -------------------------------------------------------------------------- */
/* Content Data                                                               */
/* -------------------------------------------------------------------------- */
const CONTENT = {
  'real-estate': {
    heroTitle: 'Automations that win more deals in Real Estate',
    heroSub: 'From lead capture to follow-up and bookings – done for you in weeks, not months.',
    outcomes: ['Sub-60s speed-to-lead with 24/7 replies', '+25–60% more booked appointments', '40–120 admin hours saved per month'],
    packages: [
      {
        key: 'pilot',
        name: 'Pilot',
        who: 'Test our results first',
        pilot: true,
        outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'],
        includes: [
          'Missed-call text-back system',
          'Basic listing inquiry forms',
          'Simple showing scheduler',
          'Review collection for agent profiles',
          '30-day trial period'
        ],
        weeks: 1, setup: '$497', monthly: 'one-time'
      },
      {
        key: 'starter',
        name: 'Starter',
        who: 'Solo agents / new teams',
        outcomes: ['Faster reply times', 'Professional presence', 'Fewer no-shows'],
        includes: [
          'Professional agent website with IDX integration',
          'Lead capture pages + property valuation tools',
          'CRM pipeline (Lead → Showing → Under Contract)',
          'Immediate SMS/email + 2-day follow-up',
          'Showing scheduler with calendar sync',
          'Review booster + Google Business optimization'
        ],
        weeks: 2, setup: '$1,000', monthly: '$300'
      },
      {
        key: 'growth',
        name: 'Growth',
        who: 'Established agents / teams',
        popular: true,
        outcomes: ['Lead-to-appointment up', 'Hands-off nurture', 'Always-on growth'],
        includes: [
          'Everything in Starter',
          'Advanced website with neighborhood pages',
          'Open-house kiosk mode (QR sign-in)',
          'AI agents for listing inquiries (chat/SMS)',
          'Multi-channel nurture (SMS/email/VM)',
          'Inventory/listing sync automation',
          'Ads pipeline + lead routing rules',
          'Reactivation campaigns for old leads'
        ],
        weeks: 3, setup: '$1,400', monthly: '$600'
      },
      {
        key: 'scale',
        name: 'Scale',
        who: 'Teams / brokerages',
        outcomes: ['Team coordination', 'Advanced reporting', 'Scalable systems'],
        includes: [
          'Everything in Growth',
          'Team/brokerage website with agent profiles',
          'Real Estate Growth OS bundle',
          'Team lead routing by territory/specialty',
          'Attribution tracking (ad → closing)',
          'QA & call coaching for agent teams',
          'Multi-location management',
          'Quarterly campaign sprints'
        ],
        weeks: 4, setup: '$2,000', monthly: '$1,000'
      }
    ],
    timeline: [
      { w: 'Week 1 – Discover', before: 'Leads scattered, slow replies, mixed adoption.', after: 'Clear goals, mapped stack, audit + intake complete.' },
      { w: 'Week 2 – Design', before: 'No shared flows or templates.', after: 'Approved flowchart + copy + booking play, roles set.' },
      { w: 'Week 3–4 – Build', before: 'Manual follow-ups, missed handoffs.', after: 'Automations live: instant reply, nurture, routing, reminders.' },
      { w: 'Week 5 – Launch', before: 'No visibility on ROI.', after: 'Dashboards + training + 30-day optimization window.' }
    ],
    impact: {
      client: 'Comox Realty – Calgary',
      problem: 'Leads slipping through cracks; slow response; event engagement underperforming.',
      solution: 'Growth package: unified capture, sub-60s replies, GHL pipeline, booking + reminders, event follow-ups.',
      metrics: [{ k: 'Speed-to-lead', v: '-58%' }, { k: 'Booked appts', v: '+44%' }, { k: 'Open-house RSVPs', v: '+27%' }],
      quote: 'Nothing falls through—agents get assignments instantly and prospects hear from us fast.',
      note: 'Pilot over 60 days; anonymized metrics.'
    },
    tech: [
      { name: 'GoHighLevel', desc: 'All-in-one CRM, pipelines, calendars, SMS/email.' },
      { name: 'Make.com', desc: 'Advanced workflow automation across apps.' },
      { name: 'Zapier', desc: 'Fast connectors for simple app-to-app tasks.' },
      { name: 'Twilio', desc: 'Programmable calls/SMS for routing and alerts.' },
      { name: 'Google Business', desc: 'Reviews, local presence, messaging.' },
      { name: 'Instantly AI', desc: 'Cold email at scale (warming, rotation, analytics).' },
      { name: 'n8n', desc: 'Self-hostable automation workflows with nodes.' },
      { name: 'Figma', desc: 'Design systems, landing pages, assets.' },
      { name: 'OpenAI', desc: 'Generative text + assistants for FAQs and replies.' },
      { name: 'ElevenLabs', desc: 'Realistic voice for IVR/voicemail.' },
      { name: 'QuickBooks', desc: 'Invoicing + bookkeeping sync.' },
      { name: 'Calendly', desc: 'Scheduling with round-robin and buffers.' }
    ],
    faq: [
      { q: 'How fast is setup?', a: 'Typically 2–4 weeks depending on tier and integrations.' },
      { q: 'Do you replace our CRM?', a: 'We can build on GoHighLevel or integrate with your CRM.' },
      { q: 'What about IDX?', a: 'We can integrate IDX or use high-converting non-IDX funnels.' },
      { q: 'What about training?', a: 'SOPs + Looms + 30-day calibration are included.' },
      { q: 'Can we start small?', a: 'Yes—Starter tier lands quick wins, then expand.' },
      { q: "What's the monthly retainer for?", a: 'Maintenance, optimizations, support, tool subscriptions.' }
    ],
    automationFlow: REAL_ESTATE_AUTOMATION
  },

  'home-services': {
    heroTitle: 'Automations that book more jobs for Home Services',
    heroSub: 'Capture, dispatch, and collect—faster. Ideal for HVAC, plumbing, electrical, cleaning, and more.',
    outcomes: ['Sub-2m speed-to-lead + instant SMS', 'Fewer no-shows with smart reminders', 'Auto-dispatch + reviews after every job'],
    packages: [
      {
        key: 'pilot',
        name: 'Pilot',
        who: 'Test our results first',
        pilot: true,
        outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'],
        includes: [
          'Missed-call text-back system',
          'Basic estimate request forms',
          'Simple job scheduler',
          'Review collection system',
          '30-day trial period'
        ],
        weeks: 1, setup: '$497', monthly: 'one-time'
      },
      {
        key: 'starter',
        name: 'Starter',
        who: 'Small crews',
        outcomes: ['Faster replies', 'Professional image', 'On-my-way texts'],
        includes: [
          'Professional service website with galleries',
          'Estimate request forms + photo upload',
          'CRM pipeline (Lead → Estimate → Complete)',
          'Immediate SMS/email + 2-day follow-up',
          'Job booking + tech arrival notifications',
          'Review booster system'
        ],
        weeks: 2, setup: '$1,000', monthly: '$300'
      },
      {
        key: 'growth',
        name: 'Growth',
        who: 'Growing teams',
        popular: true,
        outcomes: ['More booked jobs', 'Reduced no-shows', 'Higher conversion'],
        includes: [
          'Everything in Starter',
          'Advanced website with service calculators',
          'Service dispatch & "on my way" texts',
          'AI agents for service inquiries',
          'Multi-channel follow-up sequences',
          'Intake & eSign for service agreements',
          'Local SEO + Google My Business optimization',
          'Lead scoring by job value/urgency'
        ],
        weeks: 3, setup: '$1,400', monthly: '$600'
      },
      {
        key: 'scale',
        name: 'Scale',
        who: 'Multi-crew ops',
        outcomes: ['Crew coordination', 'Quality control', 'Operational excellence'],
        includes: [
          'Everything in Growth',
          'Multi-location website with territories',
          'Multi-crew routing and job assignment',
          'Call tracking + recordings for QC',
          'Payments & invoicing automation',
          'QA scorecards for technician performance',
          'Multi-location management for franchises',
          'Inventory sync for parts/materials'
        ],
        weeks: 4, setup: '$2,000', monthly: '$1,000'
      }
    ],
    timeline: [
      { w: 'Week 1 – Discover', before: 'Manual quoting, delayed replies, missed jobs.', after: 'Goals set, stack mapped, intake confirmed.' },
      { w: 'Week 2 – Design', before: 'Unclear booking process.', after: 'Approved flow, copy, and booking UX.' },
      { w: 'Week 3–4 – Build', before: 'No automations or routing.', after: 'Live: instant replies, dispatch, reminders.' },
      { w: 'Week 5 – Launch', before: 'No tracking or reviews.', after: 'Dashboards + review engine + training.' }
    ],
    impact: {
      client: 'Local HVAC Co. – Alberta',
      problem: 'Slow responses and manual dispatch caused lost jobs and low review volume.',
      solution: 'Instant SMS + booking link, round-robin dispatch, multi-reminder prevention, review automation.',
      metrics: [{ k: 'Speed-to-lead', v: '-65%' }, { k: 'Booked jobs', v: '+32%' }, { k: 'No-shows', v: '-22%' }],
      quote: 'We book jobs while competitors are still returning calls.',
      note: 'Results from first 90 days; representative of similar installs.'
    },
    tech: [
      { name: 'GoHighLevel', desc: 'CRM, calendars, 2-way SMS/email, pipelines.' },
      { name: 'Calendly', desc: 'Scheduling with buffers and routing.' },
      { name: 'Twilio', desc: 'Call/SMS, missed-call text-back, IVR.' },
      { name: 'Make.com', desc: 'Advanced multi-app automations and dispatch logic.' },
      { name: 'Zapier', desc: 'Quick connectors and simple zaps.' },
      { name: 'Google Business', desc: 'Reviews + messaging to boost local SEO.' },
      { name: 'QuickBooks/Xero', desc: 'Invoices, deposits, reconciliation.' },
      { name: 'Slack', desc: 'Instant team alerts + handoffs.' }
    ],
    faq: [
      { q: 'Can you work with our current booking tool?', a: 'Yes. We integrate with your calendar/dispatch, or provide a high-converting booking page.' },
      { q: 'What about after-hours calls?', a: 'Missed-call text-back and autoresponders ensure no lead waits overnight.' },
      { q: 'Can we route by service area or crew?', a: 'Yes. Rules can route by postal code, skill, or availability.' },
      { q: 'How do you reduce no-shows?', a: 'Multi-reminder flows (email/SMS), prep instructions, easy rescheduling links.' }
    ],
    automationFlow: HOME_SERVICES_AUTOMATION
  },

  'childcare-education': {
    heroTitle: 'Automations that boost tour bookings for Childcare & Montessori',
    heroSub: 'Parents get fast answers, book tours instantly, and glide through enrollment—without staff bottlenecks.',
    outcomes: ['Instant replies via SMS + email', 'More tours booked, fewer no-shows', 'Clear pipeline across campuses'],
    packages: [
      {
        key: 'pilot',
        name: 'Pilot',
        who: 'Test our results first',
        pilot: true,
        outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'],
        includes: [
          'Missed-call text-back system',
          'Basic program inquiry forms',
          'Simple tour scheduler',
          'Parent review collection',
          '30-day trial period'
        ],
        weeks: 1, setup: '$497', monthly: 'one-time'
      },
      {
        key: 'starter',
        name: 'Starter',
        who: 'Single location',
        outcomes: ['Faster replies', 'Professional presence', 'More tours'],
        includes: [
          'Professional childcare website with programs',
          'Program pages + enrollment forms',
          'CRM pipeline (Inquiry → Tour → Enrolled)',
          'Immediate SMS/email + 2-day follow-up',
          'Tour booking + reminder system',
          'Review prompts for parent testimonials'
        ],
        weeks: 2, setup: '$1,000', monthly: '$300'
      },
      {
        key: 'growth',
        name: 'Growth',
        who: 'Multi-programs',
        popular: true,
        outcomes: ['Automated enrollment', 'Parent engagement', 'Hands-off nurture'],
        includes: [
          'Everything in Starter',
          'Enhanced website with virtual tours',
          'Waitlist & enrollment automation',
          'AI agents for enrollment inquiries',
          'Multi-language communications (Spanish+)',
          'Client/parent portals for updates',
          'No-show reduction for tours',
          'Email templates for seasonal campaigns'
        ],
        weeks: 3, setup: '$1,400', monthly: '$600'
      },
      {
        key: 'scale',
        name: 'Scale',
        who: 'Multi-site orgs',
        outcomes: ['Multi-site coordination', 'Compliance management', 'Scalable operations'],
        includes: [
          'Everything in Growth',
          'Multi-site website with locations',
          'Multi-site management for chains',
          'Lead routing by program/age/location',
          'Compliance & consent management',
          'Payment & billing automation (tuition)',
          'Customer feedback & NPS tracking',
          'Staff onboarding & training automation'
        ],
        weeks: 4, setup: '$2,000', monthly: '$1,000'
      }
    ],
    timeline: [
      { w: 'Week 1 – Discover', before: 'Leads stuck in inbox/chat; slow response.', after: 'Goals set, stack mapped, campus intake aligned.' },
      { w: 'Week 2 – Design', before: 'Parents confused about programs/fees.', after: 'Approved info packs + tour booking flow.' },
      { w: 'Week 3–4 – Build', before: 'Manual follow-ups; missed opportunities.', after: 'Live: instant replies, tour booking, reminders, nurture.' },
      { w: 'Week 5 – Launch', before: 'No clear metrics.', after: 'Dashboards + training + 30-day optimizations.' }
    ],
    impact: {
      client: 'Sunvalley Kids Montessori',
      problem: 'Slow responses; parents dropped off; not enough qualified leads.',
      solution: 'Instant replies with FAQs, self-serve tour booking, 48h follow-up if no tour.',
      metrics: [{ k: 'Speed-to-lead', v: '-80%' }, { k: 'Inbound inquiries', v: '+35%' }, { k: 'Tour-to-enrollment', v: '+19%' }],
      quote: 'Parents get answers right away—tours book themselves. Staff focus on families, not chasing leads.',
      note: 'Snapshot of first 90 days after launch.'
    },
    tech: [
      { name: 'GoHighLevel', desc: 'Central CRM + pipeline + calendar + 2-way SMS/email.' },
      { name: 'Calendly', desc: 'Parent-friendly tour scheduling and reminders.' },
      { name: 'Twilio', desc: 'SMS for instant replies and reminders.' },
      { name: 'Make.com / Zapier', desc: 'Automations between site, chat, CRM, and email tools.' },
      { name: 'Google Business', desc: 'Local presence and reviews for each campus.' },
      { name: 'Facebook/Google Ads', desc: 'Lead capture → CRM automatically.' }
    ],
    faq: [
      { q: 'Can we keep our current website/chat?', a: 'Yes—forms and chat can feed the CRM automatically; we can also provide conversion-optimized pages.' },
      { q: 'How do you handle multiple campuses?', a: 'Route by parent choice or postal code; balance by capacity and availability.' },
      { q: 'What do parents receive automatically?', a: 'Instant SMS + email with program details, fees overview, and tour booking link.' },
      { q: 'How do you reduce no-shows for tours?', a: 'Clear confirmations, 24h/2h reminders, easy rescheduling.' }
    ],
    automationFlow: CHILDCARE_AUTOMATION
  }
};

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
    <section id={`industry-${slug}`} className="section" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="container page-pad space-y-16">
        <nav className="pt-2 -mb-8">
          <div className="inline-flex items-center gap-2 text-base" style={{ color: 'var(--darkest-brown)' }}>
            <Link to="/industries" className="hover:underline" style={{ color: 'var(--darkest-brown)' }}>Industries</Link>
            <span className="text-gray-400">/</span>
            <span>{meta.title}</span>
          </div>
        </nav>

        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 section-header-underline animate-in" style={{ color: 'var(--darkest-brown)' }}>
            {content.heroTitle}
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{content.heroSub}</p>
        </header>

        <section className="grid sm:grid-cols-3 gap-6">
          {content.outcomes.map((o, i) => (
            <div key={i} className="p-6 rounded-xl border-2 text-center hover:shadow-lg transition-all" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
              <div className="font-semibold text-lg" style={{ color: 'var(--darkest-brown)' }}>{o}</div>
            </div>
          ))}
        </section>

        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>Industry Packages</h2>
            <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>Choose the package that fits your current business size and growth goals.</p>
          </div>
          <ModernPackages packages={content.packages} industry={meta.title} />
        </section>

        <section className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>See Your Automation in Action</h2>
              <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>Watch exactly what happens when a new lead comes in—from capture to first booking.</p>
            </div>
            <InteractiveAutomationDemo automationFlow={content.automationFlow} />
          </div>
          <div className="lg:col-span-2"><ModernImpactCard impact={content.impact} /></div>
        </section>

        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>From Audit to Outcomes</h2>
            <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>See what changes week by week during implementation.</p>
          </div>
          <ModernTimeline timeline={content.timeline} />
        </section>

        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>Technology Stack</h2>
            <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>Best-in-class tools integrated for your needs.</p>
          </div>
          <ModernTechStack items={content.tech} />
        </section>

        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>Frequently Asked Questions</h2>
          </div>
          <ModernFAQ faq={content.faq} />
        </section>

        <section className="text-center py-12 px-8 rounded-3xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>Ready to Transform Your {meta.title} Business?</h2>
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
            <Link to="/solutions" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 font-semibold hover:shadow-lg transition-all transform hover:-translate-y-0.5" style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)' }}>
              Browse All Solutions
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}
