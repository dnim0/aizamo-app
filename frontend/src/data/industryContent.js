// frontend/src/data/industryContent.js

/* ------------------------- Automation Flows ------------------------- */
const REAL_ESTATE_AUTOMATION = {
  steps: [
    { type: 'trigger', title: 'Lead Captured', description: 'New lead submits form on website or Facebook ad', duration: 500, channels: ['web'], details: ['Form validation and data capture', 'Lead source tracking and attribution', 'Initial lead scoring based on criteria'], action: 'TRIGGER_RECEIVED', log: 'Lead form submitted from Facebook Ad campaign "Calgary Homes 2025" - Contact: John D.' },
    { type: 'crm', title: 'CRM Processing', description: 'Lead added to GoHighLevel, opportunity created', duration: 1500, channels: ['app'], details: ['Contact created/updated', 'Pipeline stage "New Lead"', 'Round-robin assignment', 'Internal alert'], action: 'CRM_PROCESSING', log: 'GHL: Opportunity created → Assigned to Agent Sarah M.' },
    { type: 'sms', title: 'Instant SMS Response', description: 'Welcome SMS sent within 60 seconds', duration: 800, channels: ['sms'], details: ['Personalized welcome', 'Next steps', 'Reply to engage'], action: 'SMS_SENT', log: 'SMS sent: intro + quick call prompt' },
    { type: 'email', title: 'Welcome Email', description: 'Email with listings and agent bio', duration: 1200, channels: ['email'], details: ['Template with bio', '3-5 listings', 'Market insights', 'Booking link'], action: 'EMAIL_SENT', log: 'Email: listings + booking link' },
    { type: 'calendar', title: 'Booking Integration', description: 'Calendly link for tours', duration: 600, channels: ['calendar', 'web'], details: ['Embedded link', 'Synced slots', 'Auto-confirm + reminders'], action: 'CALENDAR_READY', log: 'Calendly available slots shared' },
    { type: 'ai', title: 'Follow-up Sequence', description: 'Smart 2-week nurture', duration: 1000, channels: ['email', 'sms'], details: ['Day 1 email', 'Day 3 SMS', 'Day 7 listings alert', 'Day 14 video'], action: 'NURTURE_ACTIVATED', log: 'Nurture scheduled until booking' },
    { type: 'notification', title: 'Agent Dashboard', description: 'Realtime updates + scoring', duration: 400, channels: ['app', 'email'], details: ['Dashboard push', 'Mobile notification', 'Score updated'], action: 'DASHBOARD_UPDATE', log: 'Agent notified; score 85/100' }
  ]
};

const HOME_SERVICES_AUTOMATION = {
  steps: [
    { type: 'trigger', title: 'Quote Request Captured', description: 'Customer submits job request form or calls', duration: 500, channels: ['web', 'call'], details: ['Service type + ZIP captured', 'Photos/notes optional', 'Consent & attribution'], action: 'TRIGGER_RECEIVED', log: 'New quote request: AC tune-up, NW Calgary' },
    { type: 'sms', title: 'Instant Text Back', description: 'Auto-SMS with booking link & ETA', duration: 700, channels: ['sms'], details: ['Friendly intro', 'Self-serve estimate booking', 'Opt-out supported'], action: 'SMS_SENT', log: 'SMS sent with estimate calendar link' },
    { type: 'crm', title: 'CRM + Pipeline', description: 'Contact created and routed', duration: 1000, channels: ['app'], details: ['Pipeline: New Quote', 'Round-robin by skill/area', 'Slack/Email alert to dispatcher'], action: 'CRM_PROCESSING', log: 'GHL contact/opportunity created; routed to Crew A' },
    { type: 'calendar', title: 'Dispatch Scheduling', description: 'Customer chooses a slot; buffers applied', duration: 800, channels: ['calendar', 'web'], details: ['Travel buffers', 'Crew calendars in sync', 'Auto-confirm'], action: 'CALENDAR_READY', log: 'Estimate booked for Tue 2:30pm' },
    { type: 'remind', title: 'No-Show Reduction', description: 'Multi-reminder SMS/email before visit', duration: 600, channels: ['sms', 'email'], details: ['24h + 2h reminders', '"On my way" text', 'Easy reschedule'], action: 'REMINDERS_SCHEDULED', log: 'Reminders queued; link to reschedule included' },
    { type: 'review', title: 'After-Job Review', description: 'Friendly review request', duration: 500, channels: ['sms', 'email'], details: ['Google review link', 'Timing based on completion', 'Follow-up if no response'], action: 'REVIEW_REQUESTED', log: 'Sent review request post-visit' },
    { type: 'kpi', title: 'Ops Dashboard', description: 'Utilization + bookings + revenue', duration: 400, channels: ['app'], details: ['Crew utilization', 'Quote→job rate', 'Avg ticket'], action: 'DASHBOARD_UPDATE', log: 'Dashboard updated for dispatcher' }
  ]
};

const CHILDCARE_AUTOMATION = {
  steps: [
    { type: 'trigger', title: 'Parent Inquiry Captured', description: 'Parent submits interest form or chat', duration: 500, channels: ['web'], details: ['Child age/campus preference', 'Contact details', 'GDPR/CASL consent'], action: 'TRIGGER_RECEIVED', log: 'Inquiry: 3yo program, NW campus preferred' },
    { type: 'sms', title: 'Instant Info via SMS', description: 'Auto-reply with programs + tour link', duration: 700, channels: ['sms'], details: ['Personalized reply', 'Common FAQs', 'Tour booking link'], action: 'SMS_SENT', log: 'SMS sent with tour booking link + FAQs' },
    { type: 'email', title: 'Welcome Email Pack', description: 'Programs overview, fees range, PDF', duration: 1000, channels: ['email'], details: ['Age-specific info pack', 'Director intro', 'Policies overview'], action: 'EMAIL_SENT', log: 'Email: Programs & Fees Overview (PDF attached)' },
    { type: 'calendar', title: 'Tour Scheduling', description: 'Parent books a campus tour', duration: 800, channels: ['calendar', 'web'], details: ['Campus-specific slots', 'Buffers + confirmations', 'Reminders set'], action: 'CALENDAR_READY', log: 'Tour booked Thu 11:00am, NW campus' },
    { type: 'remind', title: 'Tour Reminders', description: '24h & 2h reminders with details', duration: 600, channels: ['sms', 'email'], details: ['Parking/arrival info', 'Easy reschedule', 'Attendance confirm'], action: 'REMINDERS_SCHEDULED', log: 'Tour reminders queued' },
    { type: 'drip', title: 'Post-Tour Next Steps', description: 'Follow-up to encourage enrollment', duration: 900, channels: ['email', 'sms'], details: ['Thank-you message', 'Enrollment packet', 'Waitlist option if full'], action: 'POST_TOUR_SEQUENCE', log: 'Sent enrollment packet + next steps' },
    { type: 'kpi', title: 'Campus Dashboards', description: 'Tours, enrollments, conversion', duration: 400, channels: ['app'], details: ['Per-campus metrics', 'Lead sources', 'Conversion trends'], action: 'DASHBOARD_UPDATE', log: 'Director dashboard updated' }
  ]
};

/* ------------------------------- CONTENT ------------------------------- */
const industryContent = {
  'real-estate': {
    heroTitle: 'Automations that win more deals in Real Estate',
    heroSub: 'From lead capture to follow-up and bookings – done for you in weeks, not months.',
    outcomes: ['Sub-60s speed-to-lead with 24/7 replies', '+25–60% more booked appointments', '40–120 admin hours saved per month'],
    packages: [
      { key: 'pilot', name: 'Pilot', who: 'Test our results first', pilot: true, outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'], includes: ['Missed-call text-back system', 'Basic listing inquiry forms', 'Simple showing scheduler', 'Review collection for agent profiles', '30-day trial period'], weeks: 1, setup: '$497', monthly: 'one-time' },
      { key: 'starter', name: 'Starter', who: 'Solo agents / new teams', outcomes: ['Faster reply times', 'Professional presence', 'Fewer no-shows'], includes: ['Professional agent website with IDX integration', 'Lead capture pages + property valuation tools', 'CRM pipeline (Lead → Showing → Under Contract)', 'Immediate SMS/email + 2-day follow-up', 'Showing scheduler with calendar sync', 'Review booster + Google Business optimization'], weeks: 2, setup: '$1,000', monthly: '$300' },
      { key: 'growth', name: 'Growth', who: 'Established agents / teams', popular: true, outcomes: ['Lead-to-appointment up', 'Hands-off nurture', 'Always-on growth'], includes: ['Everything in Starter', 'Advanced website with neighborhood pages', 'Open-house kiosk mode (QR sign-in)', 'AI agents for listing inquiries (chat/SMS)', 'Multi-channel nurture (SMS/email/VM)', 'Inventory/listing sync automation', 'Ads pipeline + lead routing rules', 'Reactivation campaigns for old leads'], weeks: 3, setup: '$1,400', monthly: '$600' },
      { key: 'scale', name: 'Scale', who: 'Teams / brokerages', outcomes: ['Team coordination', 'Advanced reporting', 'Scalable systems'], includes: ['Everything in Growth', 'Team/brokerage website with agent profiles', 'Real Estate Growth OS bundle', 'Team lead routing by territory/specialty', 'Attribution tracking (ad → closing)', 'QA & call coaching for agent teams', 'Multi-location management', 'Quarterly campaign sprints'], weeks: 4, setup: '$2,000', monthly: '$1,000' }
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
      { key: 'pilot', name: 'Pilot', who: 'Test our results first', pilot: true, outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'], includes: ['Missed-call text-back system', 'Basic estimate request forms', 'Simple job scheduler', 'Review collection system', '30-day trial period'], weeks: 1, setup: '$497', monthly: 'one-time' },
      { key: 'starter', name: 'Starter', who: 'Small crews', outcomes: ['Faster replies', 'Professional image', 'On-my-way texts'], includes: ['Professional service website with galleries', 'Estimate request forms + photo upload', 'CRM pipeline (Lead → Estimate → Complete)', 'Immediate SMS/email + 2-day follow-up', 'Job booking + tech arrival notifications', 'Review booster system'], weeks: 2, setup: '$1,000', monthly: '$300' },
      { key: 'growth', name: 'Growth', who: 'Growing teams', popular: true, outcomes: ['More booked jobs', 'Reduced no-shows', 'Higher conversion'], includes: ['Everything in Starter', 'Advanced website with service calculators', 'Service dispatch & "on my way" texts', 'AI agents for service inquiries', 'Multi-channel follow-up sequences', 'Intake & eSign for service agreements', 'Local SEO + Google My Business optimization', 'Lead scoring by job value/urgency'], weeks: 3, setup: '$1,400', monthly: '$600' },
      { key: 'scale', name: 'Scale', who: 'Multi-crew ops', outcomes: ['Crew coordination', 'Quality control', 'Operational excellence'], includes: ['Everything in Growth', 'Multi-location website with territories', 'Multi-crew routing and job assignment', 'Call tracking + recordings for QC', 'Payments & invoicing automation', 'QA scorecards for technician performance', 'Multi-location management for franchises', 'Inventory sync for parts/materials'], weeks: 4, setup: '$2,000', monthly: '$1,000' }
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
      { key: 'pilot', name: 'Pilot', who: 'Test our results first', pilot: true, outcomes: ['Risk-free trial', 'Quick setup', 'Proven results'], includes: ['Missed-call text-back system', 'Basic program inquiry forms', 'Simple tour scheduler', 'Parent review collection', '30-day trial period'], weeks: 1, setup: '$497', monthly: 'one-time' },
      { key: 'starter', name: 'Starter', who: 'Single location', outcomes: ['Faster replies', 'Professional presence', 'More tours'], includes: ['Professional childcare website with programs', 'Program pages + enrollment forms', 'CRM pipeline (Inquiry → Tour → Enrolled)', 'Immediate SMS/email + 2-day follow-up', 'Tour booking + reminder system', 'Review prompts for parent testimonials'], weeks: 2, setup: '$1,000', monthly: '$300' },
      { key: 'growth', name: 'Growth', who: 'Multi-programs', popular: true, outcomes: ['Automated enrollment', 'Parent engagement', 'Hands-off nurture'], includes: ['Everything in Starter', 'Enhanced website with virtual tours', 'Waitlist & enrollment automation', 'AI agents for enrollment inquiries', 'Multi-language communications (Spanish+)', 'Client/parent portals for updates', 'No-show reduction for tours', 'Email templates for seasonal campaigns'], weeks: 3, setup: '$1,400', monthly: '$600' },
      { key: 'scale', name: 'Scale', who: 'Multi-site orgs', outcomes: ['Multi-site coordination', 'Compliance management', 'Scalable operations'], includes: ['Everything in Growth', 'Multi-site website with locations', 'Multi-site management for chains', 'Lead routing by program/age/location', 'Compliance & consent management', 'Payment & billing automation (tuition)', 'Customer feedback & NPS tracking', 'Staff onboarding & training automation'], weeks: 4, setup: '$2,000', monthly: '$1,000' }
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

export default industryContent;
