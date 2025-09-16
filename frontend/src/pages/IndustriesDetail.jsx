// frontend/src/pages/IndustriesDetail.jsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { industries } from '@/data/industries';
import CTAButton from '@/components/CTAButton';
import NotFound from '@/pages/NotFound';
import { Check, Play, Pause, RotateCcw, TrendingUp, ArrowRight, Monitor, Smartphone, Mail, MessageCircle, Phone, Calendar } from 'lucide-react';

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
    
    // Add log entry
    setLogs(prev => [...prev, {
      timestamp: new Date().toLocaleTimeString(),
      step: currentStep + 1,
      action: step.action,
      details: step.log || step.description
    }]);

    // Mark step as completed after delay
    setTimeout(() => {
      setCompletedSteps(prev => [...prev, currentStep]);
      
      if (currentStep < steps.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        setIsPlaying(false);
      }
    }, step.duration || 2000);
  };

  useEffect(() => {
    let interval;
    if (isPlaying && currentStep < steps.length) {
      interval = setTimeout(() => {
        play();
      }, 100);
    }
    return () => clearTimeout(interval);
  }, [isPlaying, currentStep]);

  const getStepIcon = (type) => {
    const iconMap = {
      trigger: '🎯',
      email: '📧', 
      sms: '💬',
      call: '📞',
      calendar: '📅',
      crm: '💼',
      data: '📊',
      ai: '🤖',
      notification: '🔔',
      review: '⭐',
      payment: '💳'
    };
    return iconMap[type] || '⚡';
  };

  return (
    <div className="rounded-3xl border-2 overflow-hidden" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
      {/* Header */}
      <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-bold" style={{ color: 'var(--darkest-brown)' }}>
            {headline}
          </h3>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} 
                 style={{ backgroundColor: isPlaying ? '#22c55e' : '#6b7280' }}></div>
            <span className="text-xs" style={{ color: 'var(--text-light)' }}>
              {isPlaying ? 'Running' : completedSteps.length === steps.length && steps.length > 0 ? 'Complete' : 'Ready'}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-xs px-3 py-1 rounded-full border transition-all"
            style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}
          >
            {showDetails ? 'Hide' : 'Show'} Details
          </button>
          <button
            onClick={reset}
            className="p-2 rounded-full hover:bg-gray-100 transition-all"
            disabled={isPlaying}
            aria-label="Reset demo"
            title="Reset demo"
          >
            <RotateCcw size={16} style={{ color: 'var(--text-light)' }} />
          </button>
          <button
            onClick={() => {
              if (isPlaying) {
                setIsPlaying(false);
              } else {
                play();
              }
            }}
            className="p-2 rounded-full transition-all hover:shadow-lg"
            style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}
            aria-label={isPlaying ? 'Pause demo' : 'Play demo'}
            title={isPlaying ? 'Pause demo' : 'Play demo'}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 p-6">
        {/* Workflow Visualization */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-semibold mb-4" style={{ color: 'var(--darkest-brown)' }}>
            Automation Flow
          </h4>
          
          <div className="space-y-3">
            {steps.map((step, index) => {
              const isActive = index === currentStep && isPlaying;
              const isCompleted = completedSteps.includes(index);
              const isPending = index > currentStep;
              
              return (
                <div
                  key={index}
                  className={`flex items-start gap-4 p-4 rounded-xl border-2 transition-all duration-500 ${
                    isActive ? 'shadow-lg scale-102' : ''
                  }`}
                  style={{
                    borderColor: isCompleted ? 'var(--medium-brown)' : 
                                isActive ? 'var(--medium-brown)' : 
                                'var(--light-brown)',
                    backgroundColor: isCompleted ? 'rgba(148, 124, 112, 0.1)' :
                                   isActive ? 'rgba(148, 124, 112, 0.05)' :
                                   'var(--white)',
                    opacity: isPending ? 0.6 : 1
                  }}
                >
                  <div className="flex-shrink-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all ${
                      isActive ? 'animate-pulse' : ''
                    }`}
                    style={{
                      backgroundColor: isCompleted ? 'var(--medium-brown)' :
                                     isActive ? 'var(--medium-brown)' :
                                     'var(--light-brown)',
                      color: isCompleted || isActive ? 'white' : 'var(--darkest-brown)'
                    }}>
                      {isCompleted ? '✔︎' : getStepIcon(step.type)}
                    </div>
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-semibold" style={{ color: 'var(--darkest-brown)' }}>
                        {step.title}
                      </h5>
                      <span className="text-xs px-2 py-0.5 rounded-full border"
                            style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
                        {step.duration ? `~${step.duration/1000}s` : '< 1s'}
                      </span>
                    </div>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
                      {step.description}
                    </p>
                    
                    {showDetails && step.details && (
                      <div className="space-y-2">
                        {step.details.map((detail, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-light)' }}>
                            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                            {detail}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {step.channels && (
                    <div className="flex gap-1">
                      {step.channels.map((channel, i) => {
                        const channelIcons = {
                          email: Mail,
                          sms: MessageCircle,
                          call: Phone,
                          app: Smartphone,
                          web: Monitor,
                          calendar: Calendar
                        };
                        const IconComp = channelIcons[channel] || Monitor;
                        return (
                          <div key={i} className="w-6 h-6 rounded-full flex items-center justify-center border"
                               style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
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

        {/* Live Logs */}
        <div className="space-y-4">
          <h4 className="font-semibold" style={{ color: 'var(--darkest-brown)' }}>
            System Logs
          </h4>
          
          <div className="rounded-xl border p-4 h-80 overflow-y-auto font-mono text-xs space-y-2"
               style={{ backgroundColor: '#0a0a0a', borderColor: 'var(--light-brown)' }}>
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
                  <div className="text-gray-300 pl-4 text-xs leading-relaxed">
                    {log.details}
                  </div>
                </div>
              ))
            )}
            {/* streamer */}
            {/* {isPlaying && (
              <div className="text-yellow-400 animate-pulse">
                ▸ Processing step {currentStep + 1}...
              </div>
            )} */}
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl border text-center" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
              <div className="text-lg font-bold" style={{ color: 'var(--darkest-brown)' }}>
                {completedSteps.length}/{steps.length || 0}
              </div>
              <div className="text-xs" style={{ color: 'var(--text-light)' }}>
                Steps Complete
              </div>
            </div>
            <div className="p-3 rounded-xl border text-center" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
              <div className="text-lg font-bold" style={{ color: 'var(--darkest-brown)' }}>
                ~{Math.round(steps.reduce((acc, step) => acc + (step.duration || 1000), 0) / 1000)}s
              </div>
              <div className="text-xs" style={{ color: 'var(--text-light)' }}>
                Total Runtime
              </div>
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
function ModernPackages({ packages }) {
  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {packages.map((pkg) => (
        <div
          key={pkg.key}
          className={`relative rounded-3xl border-2 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
            pkg.popular ? 'ring-2 ring-opacity-50 scale-105' : 'hover:scale-102'
          }`}
          style={{ 
            backgroundColor: 'var(--white)', 
            borderColor: pkg.popular ? 'var(--medium-brown)' : 'var(--light-brown)',
            ...(pkg.popular && { ringColor: 'var(--medium-brown)' })
          }}
        >
          {pkg.popular && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span 
                className="px-4 py-1 rounded-full text-xs font-semibold text-white"
                style={{ backgroundColor: 'var(--medium-brown)' }}
              >
                Most Popular
              </span>
            </div>
          )}

          <div className="text-center mb-6">
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
              {pkg.name}
            </h3>
            <div className="text-xs px-3 py-1 rounded-full border inline-block mb-4" 
                 style={{ borderColor: 'var(--light-brown)', color: 'var(--text-light)' }}>
              {pkg.who}
            </div>
            
            <div className="space-y-1">
              <div className="text-3xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                {pkg.setup}
              </div>
              <div className="text-base" style={{ color: 'var(--text-light)' }}>
                setup + {pkg.monthly}/month
              </div>
              <div className="text-sm" style={{ color: 'var(--text-light)' }}>
                ~{pkg.weeks} weeks implementation
              </div>
            </div>
          </div>

          {/* Outcomes */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--darkest-brown)' }}>
              Key Outcomes:
            </h4>
            <div className="flex flex-wrap gap-2">
              {pkg.outcomes.map((outcome, i) => (
                <span 
                  key={i}
                  className="text-xs px-2 py-1 rounded-full border"
                  style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)', backgroundColor: 'rgba(148, 124, 112, 0.1)' }}
                >
                  {outcome}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mb-8 space-y-3">
            {pkg.includes.map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <Check size={16} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--medium-brown)' }} />
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {feature}
                </span>
              </div>
            ))}
          </div>

          <CTAButton
            label="Get Started"
            to="/get-started"
            variant={pkg.popular ? "dark" : "light"}
            size="md"
            fullWidth
            useNavLink
          />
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
          <h3 className="text-xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
            Impact Snapshot
          </h3>
          <p className="text-sm" style={{ color: 'var(--text-light)' }}>
            {impact.client}
          </p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
          <h4 className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
            Challenge
          </h4>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {impact.problem}
          </p>
        </div>
        
        <div className="p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
          <h4 className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
            Solution
          </h4>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {impact.solution}
          </p>
        </div>
      </div>

      {impact.metrics?.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          {impact.metrics.map((metric, i) => (
            <div key={i} className="text-center p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
              <div className="text-xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                {metric.v}
              </div>
              <div className="text-xs" style={{ color: 'var(--text-light)' }}>
                {metric.k}
              </div>
            </div>
          ))}
        </div>
      )}

      {impact.quote && (
        <blockquote className="text-sm italic p-4 rounded-xl border" style={{ color: 'var(--text-secondary)', borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
          {impact.quote}
        </blockquote>
      )}
      
      {impact.note && (
        <p className="text-xs mt-4" style={{ color: 'var(--text-light)' }}>
          {impact.note}
        </p>
      )}
    </div>
  );
}

function ModernTimeline({ timeline }) {
  return (
    <div className="space-y-6">
      {timeline.map((phase, index) => (
        <div key={index} className="flex gap-6">
          <div className="flex-shrink-0 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" 
                 style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}>
              {index + 1}
            </div>
            {index < timeline.length - 1 && (
              <div className="w-0.5 h-16 mt-2" style={{ backgroundColor: 'var(--light-brown)' }}></div>
            )}
          </div>
          
          <div className="flex-grow">
            <h4 className="font-semibold mb-3" style={{ color: 'var(--darkest-brown)' }}>
              {phase.w}
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
                <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
                  Before
                </div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {phase.before}
                </div>
              </div>
              <div className="p-4 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
                <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
                  After
                </div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {phase.after}
                </div>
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
          <div className="p-4 rounded-xl border text-center transition-all hover:shadow-lg hover:-translate-y-1"
               style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
            <div className="font-semibold text-sm" style={{ color: 'var(--darkest-brown)' }}>
              {tech.name}
            </div>
          </div>
          
          <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
            <div className="p-3 rounded-lg border shadow-lg" style={{ background: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <div className="text-xs font-semibold mb-1" style={{ color: 'var(--darkest-brown)' }}>
                {tech.name}
              </div>
              <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {tech.desc}
              </div>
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
        <div key={i} className="p-6 rounded-xl border-2 hover:shadow-lg transition-all" 
             style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
          <h4 className="font-semibold mb-3" style={{ color: 'var(--darkest-brown)' }}>
            {item.q}
          </h4>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {item.a}
          </p>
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
      details: [
        'Form validation and data capture',
        'Lead source tracking and attribution',
        'Initial lead scoring based on criteria'
      ],
      action: 'TRIGGER_RECEIVED',
      log: 'Lead form submitted from Facebook Ad campaign "Calgary Homes 2025" - Contact: John D., Email: john@email.com, Phone: +1-403-xxx-xxxx, Interest: 3BR house, Budget: $450k'
    },
    {
      type: 'crm',
      title: 'CRM Processing',
      description: 'Lead added to GoHighLevel, opportunity created',
      duration: 1500,
      channels: ['app'],
      details: [
        'Contact record created/updated in GHL',
        'Opportunity pipeline stage set to "New Lead"',
        'Lead assigned to available agent via round-robin',
        'Internal alert sent to assigned agent'
      ],
      action: 'CRM_PROCESSING',
      log: 'GoHighLevel: Contact "John D." created/updated → Opportunity "Calgary 3BR Search" created in pipeline → Stage: New Lead → Assigned to: Agent Sarah M. → Internal Slack notification sent'
    },
    {
      type: 'sms',
      title: 'Instant SMS Response',
      description: 'Welcome SMS sent within 60 seconds',
      duration: 800,
      channels: ['sms'],
      details: [
        'Personalized welcome message with agent info',
        'Next steps clearly outlined',
        'Direct reply capability enabled'
      ],
      action: 'SMS_SENT',
      log: 'SMS sent to +1-403-xxx-xxxx: "Hi John! This is Sarah from Premier Realty. I got your inquiry about 3BR homes in Calgary. I have some great options in your $450k range. When works best for a quick call? Reply STOP to opt out."'
    },
    {
      type: 'email',
      title: 'Welcome Email',
      description: 'Detailed email with listings and agent bio',
      duration: 1200,
      channels: ['email'],
      details: [
        'Personalized email template with agent bio',
        '3-5 relevant property listings included',
        'Market insights and buyer guide attached',
        'Scheduling link for property tours'
      ],
      action: 'EMAIL_SENT',
      log: 'Email sent to john@email.com: "Welcome to Your Home Search Journey" → Includes: Agent bio, 4 matching listings, Calgary market report, calendar booking link for tours'
    },
    {
      type: 'calendar',
      title: 'Booking Integration',
      description: 'Calendar link provided for easy scheduling',
      duration: 600,
      channels: ['calendar', 'web'],
      details: [
        'Calendly link embedded in communications',
        'Available time slots synchronized',
        'Automated confirmation and reminders set'
      ],
      action: 'CALENDAR_READY',
      log: 'Calendly integration activated → Available slots: Today 2-6pm, Tomorrow 10am-4pm → Auto-confirmation enabled → 24hr and 2hr reminder notifications queued'
    },
    {
      type: 'ai',
      title: 'Follow-up Sequence',
      description: 'Smart follow-up campaign activated',
      duration: 1000,
      channels: ['email', 'sms'],
      details: [
        'Multi-touch campaign scheduled',
        'Day 1, 3, 7, 14 follow-up messages',
        'Content personalized based on preferences',
        'Automated until prospect responds or books'
      ],
      action: 'NURTURE_ACTIVATED',
      log: 'Multi-channel nurture sequence activated → Day 1: Market update email → Day 3: SMS check-in → Day 7: New listings alert → Day 14: Personal video message → Sequence runs until response or booking'
    },
    {
      type: 'notification',
      title: 'Agent Dashboard',
      description: 'Real-time updates to agent dashboard and mobile',
      duration: 400,
      channels: ['app', 'email'],
      details: [
        'Lead details pushed to agent dashboard',
        'Mobile app notification sent',
        'Lead scoring and priority ranking updated'
      ],
      action: 'DASHBOARD_UPDATE',
      log: 'Agent dashboard updated → New high-priority lead notification → Mobile push sent to Sarah M. → Lead score: 85/100 (high intent, qualified budget, local area)'
    }
  ]
};

const HOME_SERVICES_AUTOMATION = {
  steps: [
    {
      type: 'trigger',
      title: 'Job Request Captured',
      description: 'Prospect requests quote (site/chat/ad) for a home service (HVAC, plumbing, cleaning, etc.)',
      duration: 500,
      channels: ['web'],
      details: ['Service type, urgency, postal code captured', 'Source attribution saved'],
      action: 'TRIGGER_RECEIVED',
      log: 'Quote form submitted: "Water heater replacement" in T2P • Urgency: 24–48h • Contact: Maria R.'
    },
    {
      type: 'crm',
      title: 'Create Job + Assign',
      description: 'Contact + job ticket created in CRM; assign via round-robin',
      duration: 1200,
      channels: ['app'],
      details: ['Pipeline stage = New Request', 'Dispatch calendar checked', 'Slack alert to dispatcher'],
      action: 'JOB_CREATED',
      log: 'GHL contact + opportunity created → Stage "New Request" → Assigned to tech queue A → Slack #dispatch pinged'
    },
    {
      type: 'sms',
      title: 'Instant SMS + Options',
      description: 'SMS with pricing overview and fastest available time',
      duration: 800,
      channels: ['sms'],
      details: ['Reply YES to book, or choose a slot', 'Two-way texting enabled'],
      action: 'SMS_SENT',
      log: 'SMS to Maria: "We can replace your heater as early as tomorrow 9–11am. Reply YES to book or tap to pick a time."'
    },
    {
      type: 'calendar',
      title: 'Self-Serve Scheduling',
      description: 'Customer picks a 2-hour window; confirmations + reminders go out',
      duration: 700,
      channels: ['calendar', 'web'],
      details: ['Buffer times + travel zones enforced', 'No-show prevention reminders'],
      action: 'SLOT_BOOKED',
      log: 'Booking link opened → Customer chose Tue 10–12 → Auto-confirm + reminders set (24h/3h)'
    },
    {
      type: 'email',
      title: 'Pre-Visit Checklist',
      description: 'Email with technician bio, prep checklist, and payment options',
      duration: 900,
      channels: ['email'],
      details: ['Photo/ID of tech', 'Checklist tailored to job type', 'Deposit link if required'],
      action: 'EMAIL_SENT',
      log: 'Email: "What to expect tomorrow" → includes tech bio, parking instructions, optional deposit'
    },
    {
      type: 'ai',
      title: 'Nurture Missed Leads',
      description: 'If unbooked after 24h, kick off 7-day follow-up across SMS/email',
      duration: 1000,
      channels: ['sms', 'email'],
      details: ['Dynamic offers', 'Seasonal tips', 'Stops on reply'],
      action: 'NURTURE_STARTED',
      log: 'Lead unbooked after 24h → 7-day follow-up activated with 2 SMS + 2 emails'
    },
    {
      type: 'review',
      title: 'Review + Referral',
      description: 'Post-job review request + referral incentive',
      duration: 600,
      channels: ['sms', 'email'],
      details: ['Google review link', 'Referral code auto-generated'],
      action: 'REVIEW_REQUESTED',
      log: 'Job closed-won → Review request sent (Google) + referral code shared'
    }
  ]
};

const CHILDCARE_AUTOMATION = {
  steps: [
    {
      type: 'trigger',
      title: 'Inquiry / Tour Request',
      description: 'Parent submits interest form or messages chat about enrollment',
      duration: 500,
      channels: ['web'],
      details: ['Child age, location, start date captured', 'Source tagged (Google/FB/referral)'],
      action: 'INQUIRY_RECEIVED',
      log: 'Form: "Toddler program for Sept start" • Parent: A. Singh • Preferred campus: Sunvalley'
    },
    {
      type: 'crm',
      title: 'Create Lead + Route',
      description: 'Record created in CRM; campus coordinator assigned automatically',
      duration: 1200,
      channels: ['app'],
      details: ['Pipeline stage = New Inquiry', 'Capacity/waitlist checked', 'Internal email/slack notification'],
      action: 'LEAD_ROUTED',
      log: 'GHL contact created → Stage "New Inquiry" → Assigned to Sunvalley campus coordinator → Slack alert'
    },
    {
      type: 'sms',
      title: 'Instant SMS to Parent',
      description: 'Warm, helpful SMS with answers to common questions + tour link',
      duration: 700,
      channels: ['sms'],
      details: ['Two-way texting enabled', 'Opt-out respected', 'Fallback to email if SMS fails'],
      action: 'SMS_SENT',
      log: 'SMS: "Hi! Thanks for your interest in Sunvalley Kids Montessori. Would you like to book a tour this week?"'
    },
    {
      type: 'email',
      title: 'Program Info Pack',
      description: 'Email with fees, schedules, and FAQs tailored to age group',
      duration: 1000,
      channels: ['email'],
      details: ['PDF/landing page with details', 'CTA to book tour', 'Campus map + parking'],
      action: 'INFO_SENT',
      log: 'Email sent: "Programs, fees, and next steps" → includes tour booking link'
    },
    {
      type: 'calendar',
      title: 'Tour Scheduling',
      description: 'Parent chooses a tour slot; reminders reduce no-shows',
      duration: 800,
      channels: ['calendar', 'web'],
      details: ['Automated confirmations', '24h/2h reminders', 'Easy rescheduling'],
      action: 'TOUR_BOOKED',
      log: 'Tour booked: Thu 2:30pm • Confirmation + reminders queued'
    },
    {
      type: 'ai',
      title: 'Follow-up & Waitlist',
      description: 'If no tour in 48h, follow-up sequence; if full, offer waitlist flow',
      duration: 1000,
      channels: ['sms', 'email'],
      details: ['Personalized based on age/campus', 'Stops on reply/book'],
      action: 'FOLLOWUP_STARTED',
      log: '48h no booking → follow-up SMS + email sent with open slots next week'
    },
    {
      type: 'notification',
      title: 'Staff Dashboard Update',
      description: 'Coordinator sees live updates; tasks auto-created',
      duration: 600,
      channels: ['app', 'email'],
      details: ['Checklist for tour day', 'Enrollment packet link', 'Post-tour survey'],
      action: 'DASH_UPDATED',
      log: 'Coordinator dashboard: tour checklist created • Enrollment packet prepared'
    }
  ]
};

/* -------------------------------------------------------------------------- */
/* Content Data                                                               */
/* -------------------------------------------------------------------------- */
const CONTENT = {
  'real-estate': {
    heroTitle: 'Automations that win more deals in Real Estate',
    heroSub: 'From lead capture to follow-up and bookings — done for you in weeks, not months.',
    outcomes: [
      'Sub-60s speed-to-lead with 24/7 replies',
      '+25–60% more booked appointments', 
      '40–120 admin hours saved per month',
    ],
    packages: [
      {
        key: 'starter',
        name: 'Starter',
        who: 'Solo agents / new teams',
        outcomes: ['Faster reply times', 'Cleaner pipeline', 'Fewer no-shows'],
        includes: [
          'Lead capture pages + forms',
          'GHL pipeline with stages + alerts',
          'Immediate SMS/email + 2-day smart follow-up', 
          'Booking page + calendar sync',
          'Review booster + Google Business prompts',
        ],
        weeks: 2, setup: '$1.5k–$3k', monthly: '$300–$600',
      },
      {
        key: 'growth',
        name: 'Growth',
        who: 'Established agents / teams',
        popular: true,
        outcomes: ['Lead-to-appointment up', 'Hands-off nurture', 'Stronger brand'],
        includes: [
          'Everything in Starter',
          'Multi-channel nurture (SMS/email/VM)',
          'No-show reduction (smart reminders)',
          'Listings/landing page templates',
          'Ads pipeline + lead routing rules',
          'Lightweight SEO + GMB optimization',
        ],
        weeks: 3, setup: '$3k–$6k', monthly: '$600–$1.2k',
      },
      {
        key: 'scale',
        name: 'Scale',
        who: 'Teams / brokerages',
        outcomes: ['Team routing', 'Reporting & QA', 'Always-on growth'],
        includes: [
          'Everything in Growth',
          'Round-robin + lead scoring',
          'AI agent for listing inquiries (beta)',
          'Call tracking + whisper + recordings',
          'Quarterly campaign sprints (ads + email)',
          'Dashboards (appointments, speed-to-lead, ROI)',
        ],
        weeks: 4, setup: '$6k–$12k', monthly: '$1.2k–$3k',
      },
    ],
    timeline: [
      { w: 'Week 1 — Discover', before: 'Leads scattered, slow replies, mixed adoption.', after: 'Clear goals, mapped stack, audit + intake complete.' },
      { w: 'Week 2 — Design',   before: 'No shared flows or templates.',                 after: 'Approved flowchart + copy + booking play, roles set.' },
      { w: 'Week 3–4 — Build',  before: 'Manual follow-ups, missed handoffs.',           after: 'Automations live: instant reply, nurture, routing, reminders.' },
      { w: 'Week 5 — Launch',   before: 'No visibility on ROI.',                          after: 'Dashboards + training + 30-day optimization window.' },
    ],
    impact: {
      client: 'Comox Realty — Calgary',
      problem: 'Leads slipping through cracks without nurturing; slow response due to manual admin; open house/event engagement underperforming.',
      solution: 'Implemented Growth package: unified capture, sub-60s replies, GHL pipeline/opportunities, booking + reminders, event follow-ups.',
      metrics: [
        { k: 'Speed-to-lead', v: '-58%' },
        { k: 'Booked appts', v: '+44%' },
        { k: 'Open-house RSVPs', v: '+27%' },
      ],
      quote: 'Nothing falls through—agents get assignments instantly and prospects hear from us fast.',
      note: 'Pilot over 60 days; anonymized metrics.',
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
      { name: 'ElevenLabs', desc: 'Realistic voice for IVR/voicemail/overviews.' },
      { name: 'QuickBooks', desc: 'Invoicing + bookkeeping sync.' },
      { name: 'Calendly', desc: 'Scheduling with round-robin and buffers.' },
    ],
    faq: [
      { q: 'How fast is setup?', a: 'Typically 2–4 weeks depending on tier and integrations.' },
      { q: 'Do you replace our CRM?', a: 'We can build on GoHighLevel or integrate with your current CRM.' },
      { q: 'What about IDX?', a: 'We can integrate IDX or use high-converting non-IDX funnels.' },
      { q: 'What about training?', a: 'SOPs + Looms + 30-day calibration are included.' },
      { q: 'Can we start small?', a: 'Yes—Starter tier lands quick wins, then expand.' },
      { q: 'What\'s the monthly retainer for?', a: 'System maintenance, optimizations, support, and tool subscriptions.' },
    ],
    automationFlow: REAL_ESTATE_AUTOMATION,
  },

  /* ----------------------------- Home Services ---------------------------- */
  'home-services': {
    heroTitle: 'Automations that book more jobs for Home Services',
    heroSub: 'Capture, dispatch, and collect—faster. Perfect for HVAC, plumbing, electrical, cleaning, and more.',
    outcomes: [
      'Sub-2m speed-to-lead + instant SMS',
      'Fewer no-shows with smart reminders',
      'Auto-dispatch + reviews after every job',
    ],
    packages: [
      {
        key: 'starter',
        name: 'Starter',
        who: 'Solo operators / small teams',
        outcomes: ['Faster response', 'More bookings', 'Cleaner CRM'],
        includes: [
          'Quote/intake form + chat-to-CRM',
          'Immediate SMS/email reply',
          'Self-serve booking page + buffers',
          'Basic pipeline with alerts',
          'Post-job review request',
        ],
        weeks: 2, setup: '$1.5k–$3k', monthly: '$300–$600',
      },
      {
        key: 'growth',
        name: 'Growth',
        who: 'Growing teams with dispatch',
        popular: true,
        outcomes: ['Auto-routing', 'Higher conversion', 'Lower no-shows'],
        includes: [
          'Everything in Starter',
          'Dispatch calendar + round-robin',
          '7-day nurture for unbooked quotes',
          'No-show reduction (multi-reminders)',
          'Google Business review booster',
        ],
        weeks: 3, setup: '$3k–$6k', monthly: '$600–$1.2k',
      },
      {
        key: 'scale',
        name: 'Scale',
        who: 'Multi-crew / multi-location',
        outcomes: ['Reporting', 'QA + recordings', 'Always-on growth'],
        includes: [
          'Everything in Growth',
          'Call tracking + whisper + recordings',
          'Tech utilization dashboards',
          'Seasonal campaigns (email/SMS)',
          'Accounting sync (QB/Xero) + deposits',
        ],
        weeks: 4, setup: '$6k–$12k', monthly: '$1.2k–$3k',
      },
    ],
    timeline: [
      { w: 'Week 1 — Discover', before: 'Manual quoting, delayed replies, missed jobs.', after: 'Goals set, stack mapped, intake confirmed.' },
      { w: 'Week 2 — Design',   before: 'Unclear booking process.',                      after: 'Approved flow, copy, and booking UX.' },
      { w: 'Week 3–4 — Build',  before: 'No automations or routing.',                    after: 'Live: instant replies, dispatch, reminders.' },
      { w: 'Week 5 — Launch',   before: 'No tracking or reviews.',                       after: 'Dashboards + review engine + training.' },
    ],
    impact: {
      client: 'Local HVAC Co. — Alberta',
      problem: 'Slow response to quote requests and manual dispatch caused lost jobs and poor review volume.',
      solution: 'Instant SMS + booking link, round-robin dispatch, multi-reminder no-show prevention, and review automation.',
      metrics: [
        { k: 'Speed-to-lead', v: '-65%' },
        { k: 'Booked jobs', v: '+32%' },
        { k: 'No-shows', v: '-22%' },
      ],
      quote: 'We book jobs while competitors are still calling prospects back.',
      note: 'Results from first 90 days; representative of similar installs.',
    },
    tech: [
      { name: 'GoHighLevel', desc: 'CRM, calendars, 2-way SMS/email, pipelines.' },
      { name: 'Calendly', desc: 'Customer scheduling with buffers and routing.' },
      { name: 'Twilio', desc: 'Call/SMS, missed-call text-back, IVR.' },
      { name: 'Make.com', desc: 'Advanced multi-app automations and dispatch logic.' },
      { name: 'Zapier', desc: 'Quick connectors and simple zaps.' },
      { name: 'Google Business', desc: 'Reviews + messaging to boost local SEO.' },
      { name: 'QuickBooks/Xero', desc: 'Invoices, deposits, and reconciliation.' },
      { name: 'Slack', desc: 'Instant team alerts + job handoffs.' },
    ],
    faq: [
      { q: 'Can you work with our current booking tool?', a: 'Yes. We integrate with your existing calendar/dispatch, or provide a high-converting booking page.' },
      { q: 'What about after-hours calls?', a: 'We set up missed-call text-back and autoresponders so no lead waits overnight.' },
      { q: 'Can we route by service area or crew?', a: 'Yep. Rules can route by postal code, skill, or availability.' },
      { q: 'How do you reduce no-shows?', a: 'Multi-reminder flows (email/SMS), prep instructions, and easy rescheduling links.' },
      { q: 'Do you help with reviews?', a: 'Every job triggers a friendly review request to Google (timed for best response).' },
    ],
    automationFlow: HOME_SERVICES_AUTOMATION,
  },

  /* -------------------------------- Childcare ----------------------------- */
  'childcare-education': {
    heroTitle: 'Automations that boost tour bookings for Childcare & Montessori',
    heroSub: 'Parents get fast answers, book tours instantly, and glide through enrollment—without staff bottlenecks.',
    outcomes: [
      'Instant replies via SMS + email',
      'More tours booked, fewer no-shows',
      'Clear pipeline across campuses',
    ],
    packages: [
      {
        key: 'starter',
        name: 'Starter',
        who: 'Single-campus centers',
        outcomes: ['Faster responses', 'More tours', 'Simpler follow-up'],
        includes: [
          'Inquiry form + chat-to-CRM',
          'Instant SMS/email reply with FAQs',
          'Self-serve tour scheduling',
          'Basic pipeline + alerts',
        ],
        weeks: 2, setup: '$1.5k–$3k', monthly: '$300–$600',
      },
      {
        key: 'growth',
        name: 'Growth',
        who: 'Multi-class / growing centers',
        popular: true,
        outcomes: ['Higher conversion to tours', 'Less admin load', 'Better parent experience'],
        includes: [
          'Everything in Starter',
          'Age/campus-specific info packs',
          '48h follow-up if no tour booked',
          'No-show reduction reminders',
          'Post-tour next steps automation',
        ],
        weeks: 3, setup: '$3k–$6k', monthly: '$600–$1.2k',
      },
      {
        key: 'scale',
        name: 'Scale',
        who: 'Multi-campus networks',
        outcomes: ['Routing by campus', 'Dashboards + QA', 'Always-on growth'],
        includes: [
          'Everything in Growth',
          'Campus routing rules + load balancing',
          'Director dashboards by campus',
          'Enrollment packet automation',
          'Quarterly outreach sprints',
        ],
        weeks: 4, setup: '$6k–$12k', monthly: '$1.2k–$3k',
      },
    ],
    timeline: [
      { w: 'Week 1 — Discover', before: 'Leads stuck in inbox/chat; slow response.', after: 'Goals set, stack mapped, campus intake aligned.' },
      { w: 'Week 2 — Design',   before: 'Parents confused about programs/fees.',     after: 'Approved info packs + tour booking flow.' },
      { w: 'Week 3–4 — Build',  before: 'Manual follow-ups; missed opportunities.',  after: 'Live: instant replies, tour booking, reminders, nurture.' },
      { w: 'Week 5 — Launch',   before: 'No clear metrics.',                           after: 'Dashboards + training + 30-day optimizations.' },
    ],
    impact: {
      client: 'Sunvalley Kids Montessori',
      problem: 'Marketing wasn’t generating enough qualified leads, and response times to chat/email were slow—parents waited and dropped off.',
      solution: 'We implemented instant SMS/email replies with program FAQs, self-serve tour booking, and a 48h follow-up if no tour was scheduled.',
      metrics: [
        { k: 'Speed-to-lead', v: '-80%' },
        { k: 'Inbound inquiries', v: '+35%' },
        { k: 'Tour-to-enrollment', v: '+19%' },
      ],
      quote: 'Parents finally get answers right away—and tours book themselves. Our team spends time with families, not chasing leads.',
      note: 'Snapshot over the first 90 days after launch.',
    },
    tech: [
      { name: 'GoHighLevel', desc: 'Central CRM + pipeline + calendar + 2-way SMS/email.' },
      { name: 'Calendly', desc: 'Parent-friendly tour scheduling and reminders.' },
      { name: 'Twilio', desc: 'SMS for instant replies and reminders.' },
      { name: 'Make.com / Zapier', desc: 'Automations between site, chat, CRM, and email tools.' },
      { name: 'Google Business', desc: 'Local presence and reviews for each campus.' },
      { name: 'Facebook/Google Ads', desc: 'Targeted campaign capture to CRM automatically.' },
    ],
    faq: [
      { q: 'Can we keep our current website/chat?', a: 'Yes—forms and chat can feed the CRM automatically; we also provide conversion-optimized pages if needed.' },
      { q: 'How do you handle multiple campuses?', a: 'We route by parent choice or postal code, balancing capacity and staff availability.' },
      { q: 'What do parents receive automatically?', a: 'Instant SMS + email with program details, fees overview, and a link to book a tour.' },
      { q: 'How do you reduce no-shows for tours?', a: 'Clear confirmations, 24h/2h reminders, and easy rescheduling from the same link.' },
      { q: 'Do you support waitlists?', a: 'Yes—families can join a waitlist and receive updates or alternates at nearby campuses.' },
    ],
    automationFlow: CHILDCARE_AUTOMATION,
  },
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
          <Link to="/industries" className="hover:underline" style={{ color: 'var(--darkest-brown)' }}>
            Industries
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span>{meta.title}</span>
        </nav>
        <header className="space-y-2">
          <h1 className="text-3xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
            {meta.title}
          </h1>
          {meta.subtitle && <p className="text-gray-600 max-w-2xl">{meta.subtitle}</p>}
        </header>
        <p style={{ color: 'var(--text-secondary)' }}>
          We're preparing a tailored package for this industry. In the meantime, explore our{' '}
          <Link to="/solutions" className="underline">solutions</Link> or{' '}
          <Link to="/get-started" className="underline">get started</Link>.
        </p>
      </article>
    );
  }

  return (
    <section id={`industry-${slug}`} className="section" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="container page-pad space-y-16">
        {/* Breadcrumbs */}
        <nav className="pt-2 -mb-8">
          <div className="inline-flex items-center gap-2 text-base" style={{ color: 'var(--darkest-brown)' }}>
            <Link to="/industries" className="hover:underline" style={{ color: 'var(--darkest-brown)' }}>
              Industries
            </Link>
            <span className="text-gray-400">/</span>
            <span>{meta.title}</span>
          </div>
        </nav>

        {/* Header */}
        <header className="text-center">
          <h1
            className="text-4xl md:text-5xl font-bold mb-6 section-header-underline animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            {content.heroTitle}
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {content.heroSub}
          </p>
        </header>

        {/* Outcomes */}
        <section className="grid sm:grid-cols-3 gap-6">
          {content.outcomes.map((outcome, i) => (
            <div key={i} className="p-6 rounded-xl border-2 text-center hover:shadow-lg transition-all"
                 style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
              <div className="font-semibold text-lg" style={{ color: 'var(--darkest-brown)' }}>
                {outcome}
              </div>
            </div>
          ))}
        </section>

        {/* Packages */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Industry Packages
            </h2>
            <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Choose the package that fits your current business size and growth goals.
            </p>
          </div>
          <ModernPackages packages={content.packages} />
        </section>

        {/* Interactive Demo + Impact */}
        <section className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                See Your Automation in Action
              </h2>
              <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                Watch exactly what happens when a new lead comes in—from initial capture to first appointment booking.
              </p>
            </div>
            <InteractiveAutomationDemo automationFlow={content.automationFlow} />
          </div>
          
          <div className="lg:col-span-2">
            <ModernImpactCard impact={content.impact} />
          </div>
        </section>

        {/* Timeline */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              From Audit to Outcomes
            </h2>
            <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              See what changes week by week during your automation implementation.
            </p>
          </div>
          <ModernTimeline timeline={content.timeline} />
        </section>

        {/* Tech Stack */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Technology Stack
            </h2>
            <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Best-in-class tools integrated seamlessly for your industry's unique needs.
            </p>
          </div>
          <ModernTechStack items={content.tech} />
        </section>

        {/* FAQ */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Frequently Asked Questions
            </h2>
          </div>
          <ModernFAQ faq={content.faq} />
        </section>

        {/* Bottom CTAs */}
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
              to="/get-started"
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
    </section>
  );
}
