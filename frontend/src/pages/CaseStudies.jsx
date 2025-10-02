// frontend/src/pages/CaseStudies.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Clock, Users, Target, CheckCircle, Play, Building, Home, GraduationCap, Wrench, Sparkles } from 'lucide-react';
import CTAButton from '../components/CTAButton';

export default function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCase, setSelectedCase] = useState(null);

  const caseStudies = [
    {
      id: 'comox-realty',
      industry: 'real-estate',
      client: 'Comox Realty',
      location: 'Calgary, AB',
      size: 'Mid-size brokerage (12 agents)',
      package: 'Growth',
      timeline: '3 weeks',
      investment: '$4,500 setup + $800/month',
      challenge: 'Leads slipping through cracks without proper nurturing; slow response times due to manual admin processes; poor open house and event engagement tracking.',
      solution: 'Implemented comprehensive Growth package including unified lead capture system, sub-60 second automated responses, GoHighLevel CRM pipeline with opportunities, automated booking system with smart reminders, and event follow-up automation.',
      results: [
        { metric: 'Speed-to-lead response', value: '-58%', detail: 'From 8+ minutes to <60 seconds average' },
        { metric: 'Booked appointments', value: '+44%', detail: 'From 23% to 33% conversion rate' },
        { metric: 'Open house RSVPs', value: '+27%', detail: 'Increased from 15 to 19 average attendees' },
        { metric: 'Agent productivity', value: '+40 hrs/month', detail: 'Saved per agent through automation' }
      ],
      testimonial: {
        quote: "Nothing falls through the cracks anymore. Agents get lead assignments instantly and prospects hear from us fast. The automation has transformed how we operate—we're closing more deals with less stress.",
        author: 'Sarah Mitchell',
        title: 'Broker/Owner'
      },
      roi: '340% in first 6 months',
      timeframe: '60-day pilot program',
      tags: ['lead-response', 'crm-automation', 'appointment-booking']
    },
    {
      id: 'north-peak-plumbing',
      industry: 'home-services',
      client: 'North Peak Plumbing',
      location: 'Edmonton, AB', 
      size: 'Growing service company (6 technicians)',
      package: 'Growth',
      timeline: '3 weeks',
      investment: '$3,800 setup + $650/month',
      challenge: 'High volume of missed calls during peak hours; slow quote response times leading to lost customers; manual dispatch processes causing inefficient routing and customer confusion.',
      solution: 'Deployed Growth automation package with instant quote responses, intelligent job routing system, automated dispatch with technician assignment, on-my-way customer notifications, and post-service review automation.',
      results: [
        { metric: 'Job bookings', value: '+38%', detail: 'Increased from 31% to 43% quote-to-booking rate' },
        { metric: 'Response time', value: '<90 seconds', detail: 'Down from 12+ minutes average' },
        { metric: 'Customer no-shows', value: '-22%', detail: 'Reduced through automated reminders' },
        { metric: 'Dispatch efficiency', value: '+35%', detail: 'Optimized routing and scheduling' }
      ],
      testimonial: {
        quote: "We look bigger and move faster than our competitors. Customers know exactly when we're coming and jobs rarely get lost in the shuffle. It's like having a full admin team working 24/7.",
        author: 'Mike Rodriguez',
        title: 'Owner/Operator'
      },
      roi: '285% in first 90 days',
      timeframe: '90-day implementation period',
      tags: ['dispatch-automation', 'customer-communication', 'job-routing']
    },
    {
      id: 'sunvalley-montessori',
      industry: 'childcare-education',
      client: 'Sunvalley Kids Montessori',
      location: 'Calgary, AB',
      size: 'Multi-program childcare (3 age groups)',
      package: 'Growth',
      timeline: '3 weeks', 
      investment: '$4,200 setup + $750/month',
      challenge: 'Inefficient marketing campaigns attracting unqualified leads; slow response times to website inquiries and phone calls; missed tour opportunities leading to enrollment gaps and waitlist confusion.',
      solution: 'Implemented Growth package featuring optimized lead capture forms, instant SMS/email response system, automated tour scheduling with coordinator assignment, multi-touch follow-up sequences, and integrated parent communication hub.',
      results: [
        { metric: 'Tour bookings', value: '+65%', detail: 'From 12 to 20 average weekly tours' },
        { metric: 'Response time', value: '<2 minutes', detail: 'Down from 4+ hours average' },
        { metric: 'Admin time saved', value: '20 hrs/week', detail: 'Staff can focus on children vs admin' },
        { metric: 'Enrollment conversion', value: '+41%', detail: 'Tour-to-enrollment improvement' }
      ],
      testimonial: {
        quote: "Parents get immediate responses and tours fill up consistently. Our staff can focus on what matters most—the children—instead of chasing leads and managing spreadsheets.",
        author: 'Lisa Chen',
        title: 'Program Director'
      },
      roi: '410% over first enrollment period',
      timeframe: 'First enrollment period after implementation',
      tags: ['tour-automation', 'parent-communication', 'enrollment-optimization']
    }
  ];

  const industries = [
    { key: 'all', label: 'All Industries', icon: Target },
    { key: 'real-estate', label: 'Real Estate', icon: Home },
    { key: 'home-services', label: 'Home Services', icon: Wrench },
    { key: 'childcare-education', label: 'Childcare & Education', icon: GraduationCap }
  ];

  const filteredCases = activeFilter === 'all' 
    ? caseStudies 
    : caseStudies.filter(cs => cs.industry === activeFilter);

  const CaseStudyCard = ({ caseStudy, isExpanded, onClick }) => {
    const IconComponent = industries.find(i => i.key === caseStudy.industry)?.icon || Building;
    
    return (
      <div 
        className={`rounded-3xl border-2 p-8 transition-all duration-300 cursor-pointer ${
          isExpanded ? 'ring-2 ring-opacity-50' : 'hover:shadow-xl hover:-translate-y-1'
        }`}
        style={{ 
          backgroundColor: 'var(--white)', 
          borderColor: isExpanded ? 'var(--medium-brown)' : 'var(--light-brown)',
          ...(isExpanded && { ringColor: 'var(--medium-brown)' })
        }}
        onClick={() => onClick(isExpanded ? null : caseStudy.id)}
      >
        {/* Header with Industry Icon */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            {/* Industry Icon */}
            <div className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0" 
                 style={{ backgroundColor: 'var(--medium-brown)' }}>
              <IconComponent size={28} color="white" />
            </div>
            <div>
              <h3 className="text-xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
                {caseStudy.client}
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-light)' }}>
                {caseStudy.location} • {caseStudy.size}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium px-3 py-1 rounded-full border" 
                 style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)', backgroundColor: 'rgba(148, 124, 112, 0.1)' }}>
              {caseStudy.package} Package
            </div>
          </div>
        </div>

        {/* Key Metrics Preview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {caseStudy.results.slice(0, 4).map((result, i) => (
            <div key={i} className="text-center p-3 rounded-xl border" 
                 style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
              <div className="text-lg font-bold" style={{ color: 'var(--darkest-brown)' }}>
                {result.value}
              </div>
              <div className="text-xs" style={{ color: 'var(--text-light)' }}>
                {result.metric}
              </div>
            </div>
          ))}
        </div>

        {/* Challenge Preview */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
            Challenge
          </h4>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {caseStudy.challenge.slice(0, 150)}...
          </p>
        </div>

        {/* Expand/Collapse Indicator */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-light)' }}>
            <Clock size={14} />
            <span>{caseStudy.timeline} implementation</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--medium-brown)' }}>
            {isExpanded ? 'Show less' : 'View full case study'}
            <ArrowRight size={14} className={`transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
          </div>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="mt-8 pt-8 border-t space-y-8" style={{ borderColor: 'var(--light-brown)' }}>
            {/* Full Solution */}
            <div>
              <h4 className="text-sm font-semibold mb-3 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
                Solution Implemented
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {caseStudy.solution}
              </p>
            </div>

            {/* Detailed Results */}
            <div>
              <h4 className="text-sm font-semibold mb-4 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
                Detailed Results
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {caseStudy.results.map((result, i) => (
                  <div key={i} className="p-4 rounded-xl border" 
                       style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium" style={{ color: 'var(--darkest-brown)' }}>
                        {result.metric}
                      </span>
                      <span className="text-lg font-bold" style={{ color: 'var(--medium-brown)' }}>
                        {result.value}
                      </span>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-light)' }}>
                      {result.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ROI & Investment */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
                <h4 className="text-sm font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
                  Return on Investment
                </h4>
                <div className="text-2xl font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>
                  {caseStudy.roi}
                </div>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {caseStudy.timeframe}
                </p>
              </div>
              
              <div className="p-6 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--white)' }}>
                <h4 className="text-sm font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
                  Investment
                </h4>
                <div className="text-lg font-bold mb-1" style={{ color: 'var(--darkest-brown)' }}>
                  {caseStudy.investment}
                </div>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {caseStudy.timeline} implementation timeline
                </p>
              </div>
            </div>

            {/* Testimonial */}
            <div className="p-6 rounded-xl border" style={{ borderColor: 'var(--light-brown)', backgroundColor: 'var(--cream)' }}>
              <blockquote className="text-base italic mb-4" style={{ color: 'var(--text-secondary)' }}>
                "{caseStudy.testimonial.quote}"
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold" 
                     style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}>
                  {caseStudy.testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: 'var(--darkest-brown)' }}>
                    {caseStudy.testimonial.author}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--text-light)' }}>
                    {caseStudy.testimonial.title}, {caseStudy.client}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="case-studies" className="section" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="container page-pad space-y-12">
        {/* Header */}
        <header className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4 section-header-underline animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            Client Success Stories
          </h1>

          {/* Centered note directly under headline */}
          <div className="flex justify-center mb-6">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
              style={{
                background: 'rgba(148, 124, 112, 0.1)',
                color: 'var(--medium-brown)',
                border: '1px solid var(--light-brown)'
              }}
            >
              <Sparkles size={16} />
              Case Studies
            </span>
          </div>

          <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Real businesses, measurable results. See how our automation solutions have transformed 
            operations and driven growth for companies across different industries.
          </p>
        </header>

        {/* Stats Overview */}
        <section className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="text-center p-6 rounded-xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            <div className="text-3xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>3</div>
            <div className="text-sm" style={{ color: 'var(--text-light)' }}>Industries Served</div>
          </div>
          <div className="text-center p-6 rounded-xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            <div className="text-3xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>340%</div>
            <div className="text-sm" style={{ color: 'var(--text-light)' }}>Average ROI</div>
          </div>
          <div className="text-center p-6 rounded-xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            <div className="text-3xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>3 weeks</div>
            <div className="text-sm" style={{ color: 'var(--text-light)' }}>Avg Implementation</div>
          </div>
          <div className="text-center p-6 rounded-xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            <div className="text-3xl font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>100%</div>
            <div className="text-sm" style={{ color: 'var(--text-light)' }}>Client Satisfaction</div>
          </div>
        </section>

        {/* Industry Filter */}
        <section className="flex justify-center mb-8">
          <div className="inline-flex rounded-2xl p-1 border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            {industries.map((industry) => {
              const IconComponent = industry.icon;
              return (
                <button
                  key={industry.key}
                  onClick={() => setActiveFilter(industry.key)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all ${
                    activeFilter === industry.key ? 'text-white' : 'hover:bg-gray-50'
                  }`}
                  style={activeFilter === industry.key 
                    ? { backgroundColor: 'var(--medium-brown)' } 
                    : { color: 'var(--text-secondary)' }
                  }
                >
                  <IconComponent size={16} />
                  <span className="hidden sm:inline">{industry.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Case Studies */}
        <section className="space-y-8">
          {filteredCases.map((caseStudy) => (
            <CaseStudyCard
              key={caseStudy.id}
              caseStudy={caseStudy}
              isExpanded={selectedCase === caseStudy.id}
              onClick={setSelectedCase}
            />
          ))}
        </section>

        {/* Results Summary */}
        <section className="text-center py-12 px-8 rounded-3xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            These results aren't unique—they're what happens when you implement proven automation 
            systems designed specifically for your industry. Get your custom strategy today.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <CTAButton
              label="Get Your Custom Strategy"
              to="/get-started"
              variant="dark"
              size="lg"
            />
            <CTAButton
              label="View Industry Solutions"
              to="/industries"
              variant="light"
              size="lg"
            />
          </div>

          {/* Trust Indicators */}
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
              <CheckCircle size={16} />
              <span>Results typically seen within 30 days</span>
            </div>
            <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
              <CheckCircle size={16} />
              <span>Expert monitoring & optimization included</span>
            </div>
            <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
              <CheckCircle size={16} />
              <span>30-day training & support period</span>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
