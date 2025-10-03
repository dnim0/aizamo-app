import React, { useState, useEffect } from 'react';

const LOADING_PHASES = [
  { text: 'Initializing AI modules', duration: 800 },
  { text: 'Loading neural networks', duration: 900 },
  { text: 'Connecting data pipelines', duration: 700 },
  { text: 'Optimizing algorithms', duration: 600 },
  { text: 'Finalizing architecture', duration: 500 }
];

// Bot detection function
const isBotUserAgent = () => {
  if (typeof navigator === 'undefined') return false;
  
  const botPatterns = [
    'googlebot', 'bingbot', 'slurp', 'duckduckbot', 'baiduspider',
    'yandexbot', 'facebookexternalhit', 'twitterbot', 'rogerbot',
    'linkedinbot', 'embedly', 'quora link preview', 'showyoubot',
    'outbrain', 'pinterest', 'developers.google.com', 'slackbot',
    'vkshare', 'w3c_validator', 'redditbot', 'applebot', 'whatsapp',
    'flipboard', 'tumblr', 'bitlybot', 'skypeuripreview', 'nuzzel',
    'discordbot', 'google page speed', 'qwantify', 'pinterestbot',
    'chrome-lighthouse', 'headlesschrome', 'phantomjs', 'selenium'
  ];
  
  const userAgent = navigator.userAgent.toLowerCase();
  return botPatterns.some(pattern => userAgent.includes(pattern));
};

const EnhancedAIzamoLoader = ({ onComplete }) => {
  const [isAnimating, setIsAnimating] = useState(true);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showContent, setShowContent] = useState(true);
  const [isBot] = useState(() => isBotUserAgent());
  const [showGradient, setShowGradient] = useState(false);

  useEffect(() => {
    // If it's a bot, skip the loading screen immediately
    if (isBot) {
      if (typeof window !== 'undefined') {
        window.prerenderReady = true;
        
        const meta = document.createElement('meta');
        meta.name = 'prerender-status-code';
        meta.content = '200';
        document.head.appendChild(meta);
      }
      
      setIsAnimating(false);
      onComplete?.();
      return;
    }

    // Delay gradient application to avoid initial render lag
    const gradientTimer = setTimeout(() => {
      setShowGradient(true);
    }, 100);

    // Original human user loading experience
    const totalDuration = 4000;
    let startTime = Date.now();
    
    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / totalDuration) * 100, 100);
      
      setProgress(newProgress);

      const phaseIndex = Math.min(
        Math.floor((newProgress / 100) * LOADING_PHASES.length),
        LOADING_PHASES.length - 1
      );
      setCurrentPhase(phaseIndex);

      if (newProgress < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        if (typeof window !== 'undefined') {
          window.prerenderReady = true;
        }
        
        setTimeout(() => {
          setIsAnimating(false);
          onComplete?.();
        }, 300);
      }
    };

    requestAnimationFrame(updateProgress);

    return () => clearTimeout(gradientTimer);
  }, [onComplete, isBot]);

  if (isBot || !isAnimating) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-4 opacity-100 transition-opacity duration-500"
      style={{
        backgroundColor: '#EDE3DB',
        contain: 'layout style paint',
      }}
    >
      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Large Particle Animation */}
        <div className="relative w-64 h-48 mb-12 flex items-center justify-center">
          <div className="relative w-full h-full">
            
            {/* Large floating particles with gradient */}
            {[
              { size: 'w-16 h-16', left: '15%', top: '20%', delay: '0.2s', duration: '3s' },
              { size: 'w-20 h-20', left: '50%', top: '30%', delay: '0.4s', duration: '3.5s' },
              { size: 'w-14 h-14', left: '75%', top: '25%', delay: '0.6s', duration: '3.2s' },
              { size: 'w-12 h-12', left: '25%', top: '60%', delay: '0.8s', duration: '3.3s' },
              { size: 'w-18 h-18', left: '70%', top: '65%', delay: '1.0s', duration: '3.6s' }
            ].map((particle, i) => (
              <div
                key={i}
                className={`absolute ${particle.size} rounded-full opacity-0 animate-particle-float-large`}
                style={{
                  left: particle.left,
                  top: particle.top,
                  background: `linear-gradient(135deg, rgba(150, 114, 89, ${0.6 - i * 0.1}), rgba(99, 72, 50, ${0.4 - i * 0.08}))`,
                  boxShadow: `0 8px 32px rgba(150, 114, 89, ${0.3 - i * 0.05})`,
                  animationDelay: particle.delay,
                  animationDuration: particle.duration,
                  transform: 'translate(-50%, -50%)',
                  backdropFilter: 'blur(2px)'
                }}
              />
            ))}

            {/* Connecting lines between particles */}
            <svg className="absolute inset-0 w-full h-full opacity-0 animate-connections-fade" style={{ animationDelay: '1.2s' }}>
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#967259" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#634832" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <line x1="15%" y1="20%" x2="50%" y2="30%" stroke="url(#lineGradient)" strokeWidth="1.5" />
              <line x1="50%" y1="30%" x2="75%" y2="25%" stroke="url(#lineGradient)" strokeWidth="1.5" />
              <line x1="25%" y1="60%" x2="50%" y2="30%" stroke="url(#lineGradient)" strokeWidth="1.5" />
              <line x1="50%" y1="30%" x2="70%" y2="65%" stroke="url(#lineGradient)" strokeWidth="1.5" />
            </svg>

            {/* Small accent particles */}
            {[
              { left: '40%', top: '15%', delay: '1.4s' },
              { left: '60%', top: '45%', delay: '1.6s' },
              { left: '35%', top: '75%', delay: '1.8s' }
            ].map((particle, i) => (
              <div
                key={`small-${i}`}
                className="absolute w-3 h-3 rounded-full opacity-0 animate-small-particle-float"
                style={{
                  left: particle.left,
                  top: particle.top,
                  background: 'radial-gradient(circle, #967259, transparent)',
                  boxShadow: '0 0 12px rgba(150, 114, 89, 0.6)',
                  animationDelay: particle.delay,
                  transform: 'translate(-50%, -50%)'
                }}
              />
            ))}
          </div>
        </div>

        {/* Logo section */}
        <div className="text-center mb-12 relative">
          <div className="relative inline-block">
            <h1
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight transition-all duration-300"
              style={showGradient ? { 
                background: 'linear-gradient(135deg, #967259 0%, #634832 50%, #38220f 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              } : {
                color: '#634832'
              }}
            >
              AIzamo
            </h1>
            
            {/* Signature underline */}
            <div className="absolute bottom-0 left-0 w-full h-1">
              <div
                className="absolute bottom-0 left-0 h-0.5 animate-underline-draw"
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, #967259 30%, #634832 50%, #967259 70%, transparent 100%)',
                  width: '100%',
                  opacity: 0,
                  animationDelay: '1.8s'
                }}
              />
            </div>
          </div>
          
          <div
            className="text-lg sm:text-xl mt-6 font-light tracking-wide"
            style={{ color: '#947C70' }}
          >
            Intelligent Automation Solutions
          </div>
        </div>

        {/* Progress section */}
        <div className="w-full max-w-md space-y-6">
          {/* Phase indicator */}
          <div className="text-center">
            <div
              className="text-base font-medium mb-2 min-h-[24px]"
              style={{ color: '#402E2A' }}
            >
              {LOADING_PHASES[currentPhase]?.text || 'Ready'}
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="relative">
            <div
              className="w-full h-2 rounded-full overflow-hidden"
              style={{ backgroundColor: 'rgba(148, 124, 112, 0.2)' }}
            >
              <div
                className="h-full rounded-full transform origin-left"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #947C70 0%, #402E2A 100%)',
                  willChange: 'width',
                }}
              />
            </div>
            
            <div
              className="text-sm text-center mt-3 font-medium"
              style={{ color: '#947C70' }}
            >
              {Math.round(progress)}%
            </div>
          </div>

          {/* System status indicators */}
          <div className="flex justify-center space-x-8">
            {[
              { label: 'CORE', threshold: 25 },
              { label: 'AI', threshold: 50 },
              { label: 'NET', threshold: 75 },
              { label: 'SYS', threshold: 100 }
            ].map((module) => {
              const isActive = progress >= module.threshold;
              return (
                <div
                  key={module.label}
                  className="flex flex-col items-center space-y-2"
                >
                  <div
                    className="w-3 h-3 rounded-full border-2"
                    style={{
                      backgroundColor: isActive ? '#402E2A' : 'transparent',
                      borderColor: isActive ? '#402E2A' : '#947C70'
                    }}
                  />
                  <span
                    className="text-xs font-mono tracking-wider"
                    style={{ color: isActive ? '#402E2A' : '#947C70' }}
                  >
                    {module.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes particle-float-large {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
          }
          20% {
            opacity: 0.8;
          }
          50% {
            transform: translate(-50%, -60%) scale(1);
          }
          100% {
            opacity: 0.6;
            transform: translate(-50%, -50%) scale(1);
          }
        }

        @keyframes connections-fade {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 0.4;
          }
        }

        @keyframes small-particle-float {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) translateY(0);
          }
          50% {
            opacity: 1;
            transform: translate(-50%, -50%) translateY(-20px);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) translateY(-40px);
          }
        }

        @keyframes underline-draw {
          0% {
            opacity: 0;
            transform: scaleX(0);
          }
          100% {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        .animate-particle-float-large {
          animation: particle-float-large 3s ease-in-out forwards infinite;
        }

        .animate-connections-fade {
          animation: connections-fade 1s ease-out forwards;
        }

        .animate-small-particle-float {
          animation: small-particle-float 3s ease-out infinite;
        }

        .animate-underline-draw {
          animation: underline-draw 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default EnhancedAIzamoLoader;