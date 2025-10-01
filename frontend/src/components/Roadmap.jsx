// File: frontend/src/components/Roadmap.jsx
import React from 'react';
import { Search, Lightbulb, Cog, Rocket, Map } from 'lucide-react';
import { mockData } from '../data/mock';

const iconMap = { Search, Lightbulb, Cog, Rocket };

export default function Roadmap() {
  return (
    <section id="roadmap" className="section py-24">
      <div className="container">
        {/* Header - Consistent with other sections */}
        <div className="text-center mb-20">
          <h2
            className="text-5xl md:text-6xl font-bold mb-4 section-header-underline text-center animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            Your 4-Step Roadmap
          </h2>
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                  style={{ 
                    background: 'rgba(148, 124, 112, 0.1)',
                    color: 'var(--medium-brown)',
                    border: '1px solid var(--light-brown)'
                  }}>
              <Map size={16} />
              Implementation Journey
            </span>
          </div>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            A proven 4-step approach to transform your business with AI-powered systems
          </p>
        </div>

        {/* Timeline */}
        <Timeline />
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative">
        {/* Center line (desktop only) */}
        <div
          className="hidden md:block absolute left-1/2 -translate-x-1/2 w-1"
          style={{
            height: 'calc(100% - 200px)',
            top: '100px',
            background:
              'linear-gradient(to bottom, transparent 0%, var(--medium-brown) 20%, var(--medium-brown) 80%, transparent 100%)'
          }}
        />
        {mockData.roadmap.map((step, index) => (
          <Step key={step.id} step={step} index={index} />
        ))}
      </div>
    </div>
  );
}

function Step({ step, index }) {
  const Icon = iconMap[step.icon];
  const isEven = index % 2 === 0;
  const deliverable = step.deliverable;
  const impact = step.impact;

  return (
    <div id={`step-${step.id}`} className="mb-10 md:mb-16 anchor-offset">
      {/* MOBILE: compact single-column */}
      <div className="md:hidden grid grid-cols-[2.75rem,1fr] gap-4">
        <div className="relative flex justify-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 bg-white"
            style={{ borderColor: 'var(--medium-brown)' }}
          >
            <Icon size={22} style={{ color: 'var(--medium-brown)' }} />
          </div>
          {index !== mockData.roadmap.length - 1 && (
            <span
              className="absolute top-12 left-1/2 -translate-x-1/2 w-px h-[calc(100%+2.5rem)]"
              style={{ backgroundColor: 'var(--light-brown)' }}
            />
          )}
        </div>

        <div
          className="p-6 rounded-2xl shadow-lg border-2 hover:shadow-xl transition-all duration-300"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: 'var(--light-brown)' }}
        >
          <div className="text-sm font-bold mb-2" style={{ color: 'var(--medium-brown)' }}>
            {step.duration} • {step.phase}
          </div>
          <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--darkest-brown)' }}>
            {step.title}
          </h3>
          <p className="text-base mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {step.description}
          </p>

          {/* Outcome chips */}
          <div className="flex flex-wrap gap-2 text-xs">
            {deliverable && (
              <span 
                className="px-3 py-1 rounded-full border"
                style={{ borderColor: 'var(--light-brown)', color: 'var(--text-secondary)' }}
              >
                📋 {deliverable}
              </span>
            )}
            <span 
              className="px-3 py-1 rounded-full border"
              style={{ borderColor: 'var(--light-brown)', color: 'var(--text-secondary)' }}
            >
              ⏱️ {step.duration}
            </span>
            {impact && (
              <span
                className="px-3 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--medium-brown)',
                  color: 'white'
                }}
              >
                🎯 {impact}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* DESKTOP: alternating layout */}
      <div className={`hidden md:flex items-center ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`w-5/12 ${isEven ? 'text-right pr-8' : 'text-left pl-8'}`}>
          <div
            className="p-8 rounded-2xl shadow-lg border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: 'var(--light-brown)' }}
          >
            <div className={`text-sm font-bold mb-3 ${isEven ? 'text-right' : 'text-left'}`} style={{ color: 'var(--medium-brown)' }}>
              {step.duration} • {step.phase}
            </div>
            <h3 className={`text-2xl font-bold mb-4 ${isEven ? 'text-right' : 'text-left'}`} style={{ color: 'var(--darkest-brown)' }}>
              {step.title}
            </h3>
            <p className={`text-lg mb-6 leading-relaxed ${isEven ? 'text-right' : 'text-left'}`} style={{ color: 'var(--text-secondary)' }}>
              {step.description}
            </p>

            {/* Outcome chips */}
            <div className={`flex flex-wrap gap-3 text-sm ${isEven ? 'justify-end' : 'justify-start'}`}>
              {deliverable && (
                <span 
                  className="px-4 py-2 rounded-full border"
                  style={{ borderColor: 'var(--light-brown)', color: 'var(--text-secondary)' }}
                >
                  📋 {deliverable}
                </span>
              )}
              <span 
                className="px-4 py-2 rounded-full border"
                style={{ borderColor: 'var(--light-brown)', color: 'var(--text-secondary)' }}
              >
                ⏱️ {step.duration}
              </span>
              {impact && (
                <span
                  className="px-4 py-2 rounded-full"
                  style={{
                    backgroundColor: 'var(--medium-brown)',
                    color: 'white'
                  }}
                >
                  🎯 {impact}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="w-2/12 flex justify-center">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center shadow-xl border-4 bg-white relative z-10 hover:scale-110 transition-transform duration-300"
            style={{ borderColor: 'var(--medium-brown)' }}
          >
            <Icon size={32} style={{ color: 'var(--medium-brown)' }} />
          </div>
        </div>

        <div className="w-5/12" />
      </div>
    </div>
  );
}