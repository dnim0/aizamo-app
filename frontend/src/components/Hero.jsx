// frontend/src/components/Hero.jsx
import React, { useEffect, useRef, useState } from 'react';
import CTAButton from './CTAButton';
import { Zap, Shield, TrendingUp } from 'lucide-react';

export default function Hero({
  kicker = '',
  titleTop = 'Automate the Ordinary',
  titleBottom = 'Scale the Extraordinary',
  typewriter = 'The future of business is automated. Transform your organization with intelligent systems that work for you. From automated workflows to lead conversion optimization, we have you covered.',
  primaryCta = { label: 'Get Started', to: '/get-started' },
  secondaryCta = { label: 'View Solutions', to: '/solutions' },
}) {
  const particlesRef = useRef(null);
  const dataFlowRef = useRef(null);
  const [typed, setTyped] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [typewriterComplete, setTypewriterComplete] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    let i = 0, raf, last = 0;
    const speed = 30;
    const step = (t) => {
      if (t - last >= speed) {
        if (i < typewriter.length) {
          setTyped(typewriter.slice(0, i + 1));
          i++; last = t;
        } else {
          setTypewriterComplete(true);
          return;
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => raf && cancelAnimationFrame(raf);
  }, [isVisible, typewriter]);

  // Elegant morphing shapes system
  useEffect(() => {
    const createMorphingShape = () => {
      if (!particlesRef.current) return;
      const el = document.createElement('div');
      
      const shapes = ['circle', 'square', 'diamond', 'hexagon'];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      
      el.className = `morphing-shape ${shape}`;
      const size = Math.random() * 40 + 20;
      const x = Math.random() * 90 + 5;
      const y = Math.random() * 90 + 5;
      const duration = Math.random() * 8 + 12;
      
      const opacity = Math.random() * 0.15 + 0.05;
      
      el.style.cssText = `
        position: absolute;
        left: ${x}%;
        top: ${y}%;
        width: ${size}px;
        height: ${size}px;
        background: linear-gradient(45deg, 
          rgba(148, 124, 112, ${opacity}), 
          rgba(74, 60, 50, ${opacity * 0.7}), 
          rgba(219, 193, 172, ${opacity * 0.5})
        );
        border-radius: ${shape === 'circle' ? '50%' : shape === 'diamond' ? '0' : '8px'};
        ${shape === 'diamond' ? 'transform: rotate(45deg);' : ''}
        ${shape === 'hexagon' ? 'clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);' : ''}
        animation: elegantMorph ${duration}s ease-in-out infinite;
        will-change: transform, opacity;
        pointer-events: none;
      `;
      
      particlesRef.current.appendChild(el);
      
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, duration * 1000);
    };

    const createGentleWave = () => {
      if (!dataFlowRef.current) return;
      const el = document.createElement('div');
      
      const side = Math.random() < 0.5 ? 'left' : 'right';
      const startY = Math.random() * 30 + 35;
      
      el.style.cssText = `
        position: absolute;
        ${side}: 0;
        top: ${startY}%;
        width: 200px;
        height: 1px;
        background: linear-gradient(to ${side === 'left' ? 'right' : 'left'}, 
          transparent, 
          rgba(148, 124, 112, 0.3), 
          rgba(74, 60, 50, 0.2),
          transparent);
        border-radius: 50px;
        animation: gentleWave 8s ease-in-out forwards;
        pointer-events: none;
      `;
      
      dataFlowRef.current.appendChild(el);
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 8000);
    };

    const shapeInterval = setInterval(createMorphingShape, 4000);
    const waveInterval = setInterval(createGentleWave, 6000);
    
    setTimeout(createMorphingShape, 1000);
    setTimeout(createGentleWave, 3000);
    
    return () => {
      clearInterval(shapeInterval);
      clearInterval(waveInterval);
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setIsVisible(true)),
      { threshold: 0.3 }
    );
    const el = document.getElementById('hero');
    if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  const primaryLabel = primaryCta?.label || 'Get Started';
  const primaryTo = primaryCta?.to || '/get-started';
  const secondaryLabel = secondaryCta?.label || 'View Solutions';
  const secondaryTo = secondaryCta?.to || '/solutions';

  return (
    <>
      <style jsx>{`
        @keyframes elegantMorph {
          0%, 100% { 
            transform: scale(1) rotate(0deg);
            opacity: 0.3;
            filter: blur(0px);
          }
          25% { 
            transform: scale(1.2) rotate(90deg);
            opacity: 0.6;
            filter: blur(0.5px);
          }
          50% { 
            transform: scale(0.8) rotate(180deg);
            opacity: 0.4;
            filter: blur(1px);
          }
          75% { 
            transform: scale(1.1) rotate(270deg);
            opacity: 0.7;
            filter: blur(0.2px);
          }
        }
        
        @keyframes gentleWave {
          0% { 
            opacity: 0; 
            transform: translateX(-100%) scaleY(1);
          }
          20% { 
            opacity: 1;
            transform: translateX(-50%) scaleY(1.2);
          }
          50% { 
            opacity: 0.8;
            transform: translateX(0%) scaleY(0.8);
          }
          80% { 
            opacity: 0.6;
            transform: translateX(50%) scaleY(1.1);
          }
          100% { 
            opacity: 0; 
            transform: translateX(100%) scaleY(1);
          }
        }
        
        @keyframes backgroundBreathing {
          0%, 100% { 
            transform: scale(1);
            opacity: 0.8;
          }
          50% { 
            transform: scale(1.05);
            opacity: 0.6;
          }
        }
        
        .network-grid {
          background-image: 
            radial-gradient(circle at 2px 2px, rgba(148, 124, 112, 0.15) 1px, transparent 0);
          background-size: 40px 40px;
          animation: backgroundBreathing 8s ease-in-out infinite;
        }
        
        .morphing-shape {
          transition: all 0.3s ease;
        }
        
        .morphing-shape:hover {
          transform: scale(1.1) !important;
          opacity: 0.8 !important;
        }
      `}</style>
      
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32"
        style={{
          background: `
            radial-gradient(circle at 25% 25%, rgba(148, 124, 112, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(74, 60, 50, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 0%, rgba(66, 153, 225, 0.05) 0%, transparent 70%),
            linear-gradient(135deg, var(--cream) 0%, rgba(236, 224, 209, 0.9) 100%)
          `
        }}
      >
        {/* All decorative/animation layers with pointer-events disabled */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
          <div className="absolute inset-0 network-grid opacity-30"></div>
          <div ref={dataFlowRef} className="absolute inset-0"></div>
          <div ref={particlesRef} className="particles-container absolute inset-0"></div>
          
          <div className="absolute inset-0 opacity-15">
            <div className="absolute top-20 left-16 w-4 h-4 rounded-full" style={{ background: 'var(--medium-brown)', boxShadow: '0 0 10px rgba(148, 124, 112, 0.5)' }}></div>
            <div className="absolute top-32 left-32 w-2 h-2 rounded-full" style={{ background: 'var(--dark-brown)' }}></div>
            <div className="absolute top-24 left-48 w-3 h-3 rounded-full" style={{ background: 'var(--medium-brown)' }}></div>
            
            <svg className="absolute top-20 left-16 w-40 h-20" style={{ overflow: 'visible' }}>
              <line x1="8" y1="8" x2="80" y2="24" stroke="rgba(148, 124, 112, 0.3)" strokeWidth="1" strokeDasharray="2,2" />
              <line x1="8" y1="8" x2="140" y2="12" stroke="rgba(148, 124, 112, 0.3)" strokeWidth="1" strokeDasharray="2,2" />
            </svg>
            
            <div className="absolute top-40 right-20 w-5 h-5 rounded-full" style={{ background: 'var(--medium-brown)', boxShadow: '0 0 12px rgba(148, 124, 112, 0.6)' }}></div>
            <div className="absolute top-60 right-32 w-3 h-3 rounded-full" style={{ background: 'var(--dark-brown)' }}></div>
            <div className="absolute bottom-40 right-16 w-4 h-4 rounded-full" style={{ background: 'var(--medium-brown)' }}></div>
            
            <div className="absolute bottom-20 left-1/4 w-6 h-6 rounded-full" style={{ background: 'var(--medium-brown)', boxShadow: '0 0 15px rgba(148, 124, 112, 0.7)' }}></div>
            <div className="absolute bottom-32 left-1/3 w-3 h-3 rounded-full" style={{ background: 'var(--dark-brown)' }}></div>
            <div className="absolute bottom-24 left-1/2 w-4 h-4 rounded-full" style={{ background: 'var(--medium-brown)' }}></div>
            
            <div className="absolute top-1/2 left-8 w-16 h-1" style={{ background: 'linear-gradient(to right, transparent, var(--medium-brown), transparent)' }}></div>
            <div className="absolute top-1/3 right-8 w-20 h-1" style={{ background: 'linear-gradient(to left, transparent, var(--medium-brown), transparent)' }}></div>
          </div>
        </div>

        {/* Content layer with higher z-index and pointer-events enabled */}
        <div className="container relative" style={{ zIndex: 10, pointerEvents: 'auto' }}>
          <div className="text-center max-w-4xl mx-auto">
            {kicker && (
              <div className="inline-flex items-center justify-center mb-6">
                <span className="px-4 py-2 rounded-full border-2 text-sm font-semibold uppercase tracking-wide flex items-center gap-2"
                      style={{ borderColor: 'var(--medium-brown)', color: 'var(--medium-brown)', backgroundColor: 'rgba(148, 124, 112, 0.1)' }}>
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
                  {kicker}
                </span>
              </div>
            )}

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 enhanced-fade-in-up">
              <div className="flex flex-col items-center">
                <span style={{ color: 'var(--medium-brown)' }}>{titleTop}</span>
                <div className="flex items-center my-4 w-full max-w-md">
                  <div className="flex-grow h-px opacity-40" style={{ background: 'linear-gradient(to right, transparent, var(--medium-brown), transparent)' }}></div>
                  <div className="px-4 flex gap-1">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--medium-brown)' }}></div>
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--medium-brown)', animationDelay: '0.5s' }}></div>
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--medium-brown)', animationDelay: '1s' }}></div>
                  </div>
                  <div className="flex-grow h-px opacity-40" style={{ background: 'linear-gradient(to left, transparent, var(--medium-brown), transparent)' }}></div>
                </div>
                <span style={{ color: 'var(--darkest-brown)' }}>{titleBottom}</span>
              </div>
            </h1>

            <div
              className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto min-h-[120px] flex items-center justify-center"
              style={{ color: 'var(--text-secondary)' }}
            >
              <p className="typewriter-container">
                {typed}
                {!typewriterComplete && <span className="typewriter-cursor">|</span>}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <CTAButton
                label={primaryLabel}
                to={primaryTo}
                variant="dark"
                size="lg"
                useNavLink={true}
                className="relative overflow-hidden group"
                style={{
                  ...primaryCta?.style,
                  boxShadow: '0 4px 14px rgba(148, 124, 112, 0.3)'
                }}
              />
              <CTAButton
                label={secondaryLabel}
                to={secondaryTo}
                variant="light"
                size="lg"
                useNavLink={true}
                className="relative group"
                style={{
                  ...secondaryCta?.style,
                  borderWidth: '2px'
                }}
              />
            </div>

            {/* Updated Stats - Value Propositions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="text-center stats-card relative p-6 rounded-2xl"
                   style={{ 
                     background: 'linear-gradient(135deg, rgba(255,255,255,0.7), rgba(236,224,209,0.35))',
                     border: '1px solid rgba(148, 124, 112, 0.2)'
                   }}>
                <div className="relative">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                       style={{ background: 'var(--medium-brown)' }}>
                    <Zap size={28} color="white" />
                  </div>
                  <div className="text-lg font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                    Launch Fast
                  </div>
                  <div className="text-sm" style={{ color: 'var(--text-light)' }}>
                    From consultation to go-live in 2-4 weeks
                  </div>
                </div>
              </div>
              
              <div className="text-center stats-card relative p-6 rounded-2xl"
                   style={{ 
                     background: 'linear-gradient(135deg, rgba(255,255,255,0.7), rgba(236,224,209,0.35))',
                     border: '1px solid rgba(148, 124, 112, 0.2)'
                   }}>
                <div className="relative">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                       style={{ background: 'var(--medium-brown)' }}>
                    <Shield size={28} color="white" />
                  </div>
                  <div className="text-lg font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                    Risk-Free Trial
                  </div>
                  <div className="text-sm" style={{ color: 'var(--text-light)' }}>
                    30-day money-back guarantee
                  </div>
                </div>
              </div>
              
              <div className="text-center stats-card relative p-6 rounded-2xl"
                   style={{ 
                     background: 'linear-gradient(135deg, rgba(255,255,255,0.7), rgba(236,224,209,0.35))',
                     border: '1px solid rgba(148, 124, 112, 0.2)'
                   }}>
                <div className="relative">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                       style={{ background: 'var(--medium-brown)' }}>
                    <TrendingUp size={28} color="white" />
                  </div>
                  <div className="text-lg font-bold mb-2" style={{ color: 'var(--darkest-brown)' }}>
                    Proven Results
                  </div>
                  <div className="text-sm" style={{ color: 'var(--text-light)' }}>
                    Average 40% increase in qualified leads
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}