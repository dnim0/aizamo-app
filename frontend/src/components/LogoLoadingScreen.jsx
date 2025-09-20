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
  const [showContent, setShowContent] = useState(false);
  const [isBot] = useState(() => isBotUserAgent());

  useEffect(() => {
    // If it's a bot, skip the loading screen immediately
    if (isBot) {
      // Signal that content is ready for bots
      if (typeof window !== 'undefined') {
        window.prerenderReady = true;
        
        // Add prerender status code
        const meta = document.createElement('meta');
        meta.name = 'prerender-status-code';
        meta.content = '200';
        document.head.appendChild(meta);
      }
      
      // Immediately complete loading for bots
      setIsAnimating(false);
      onComplete?.();
      return;
    }

    // Original human user loading experience
    setTimeout(() => setShowContent(true), 0);

    const totalDuration = 4000; // 4 seconds total
    let startTime = Date.now();
    
    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / totalDuration) * 100, 100);
      
      setProgress(newProgress);

      // Update phase based on progress
      const phaseIndex = Math.min(
        Math.floor((newProgress / 100) * LOADING_PHASES.length),
        LOADING_PHASES.length - 1
      );
      setCurrentPhase(phaseIndex);

      if (newProgress < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        // Signal content is ready
        if (typeof window !== 'undefined') {
          window.prerenderReady = true;
        }
        
        // Smooth exit animation
        setTimeout(() => {
          setIsAnimating(false);
          onComplete?.();
        }, 300);
      }
    };

    requestAnimationFrame(updateProgress);
  }, [onComplete, isBot]);

  // Don't render anything for bots
  if (isBot || !isAnimating) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-4 transition-opacity duration-500 ${
        showContent ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        backgroundColor: '#EDE3DB',
      }}
    >
      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Techy block assembly animation - like original code */}
        <div className="relative w-64 h-48 mb-12">
          <div className="relative aspect-square flex items-center justify-center">
            
            {/* Core foundation blocks */}
            <div className="absolute inset-0">
              {/* Bottom tier - foundation */}
              {[
                { x: '30%', y: '70%', size: 'w-8 h-4 sm:w-10 sm:h-5', delay: '0.2s' },
                { x: '50%', y: '70%', size: 'w-8 h-4 sm:w-10 sm:h-5', delay: '0.4s' },
                { x: '70%', y: '70%', size: 'w-8 h-4 sm:w-10 sm:h-5', delay: '0.6s' }
              ].map((block, i) => (
                <div
                  key={`bottom-${i}`}
                  className={`absolute ${block.size} animate-block-slide-up`}
                  style={{
                    left: block.x,
                    top: block.y,
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: '#402E2A',
                    animationDelay: block.delay,
                    opacity: 0
                  }}
                />
              ))}

              {/* Middle tier */}
              {[
                { x: '40%', y: '55%', size: 'w-6 h-6 sm:w-8 sm:h-8', delay: '0.8s' },
                { x: '60%', y: '55%', size: 'w-6 h-6 sm:w-8 sm:h-8', delay: '1.0s' }
              ].map((block, i) => (
                <div
                  key={`middle-${i}`}
                  className={`absolute ${block.size} animate-block-slide-right`}
                  style={{
                    left: block.x,
                    top: block.y,
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: '#947C70',
                    animationDelay: block.delay,
                    opacity: 0
                  }}
                />
              ))}

              {/* Top tier - processor blocks */}
              {[
                { x: '35%', y: '40%', size: 'w-4 h-4 sm:w-6 sm:h-5', delay: '1.2s' },
                { x: '50%', y: '35%', size: 'w-6 h-3 sm:w-8 sm:h-4', delay: '1.4s' },
                { x: '65%', y: '40%', size: 'w-4 h-4 sm:w-6 sm:h-5', delay: '1.6s' }
              ].map((block, i) => (
                <div
                  key={`top-${i}`}
                  className={`absolute ${block.size} animate-block-slide-down`}
                  style={{
                    left: block.x,
                    top: block.y,
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: '#402E2A',
                    animationDelay: block.delay,
                    opacity: 0
                  }}
                />
              ))}

              {/* Central processing unit */}
              <div
                className="absolute w-8 h-8 sm:w-10 sm:h-10 animate-block-scale-in"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  backgroundColor: '#947C70',
                  border: '2px solid #402E2A',
                  animationDelay: '1.8s',
                  opacity: 0
                }}
              >
                <div 
                  className="absolute inset-1"
                  style={{ backgroundColor: 'rgba(64, 46, 42, 0.3)' }}
                />
              </div>

              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <line x1="50" y1="70" x2="50" y2="50" stroke="#947C70" strokeWidth="1" opacity="0" className="animate-line-draw" style={{ animationDelay: '2.0s' }} />
                <line x1="40" y1="55" x2="50" y2="50" stroke="#947C70" strokeWidth="1" opacity="0" className="animate-line-draw" style={{ animationDelay: '2.2s' }} />
                <line x1="60" y1="55" x2="50" y2="50" stroke="#947C70" strokeWidth="1" opacity="0" className="animate-line-draw" style={{ animationDelay: '2.4s' }} />
              </svg>
            </div>
          </div>
        </div>

        {/* Logo section */}
        <div className="text-center mb-12 relative">
          <div className="relative inline-block">
            <h1
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight"
              style={{ 
                background: 'linear-gradient(135deg, #967259 0%, #634832 50%, #38220f 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              AIzamo
            </h1>
            
            {/* Signature underline - matching nav colors */}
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
          
          {/* Progress bar - TRULY constant speed */}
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

          {/* System status indicators - simplified */}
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

      {/* Original techy CSS animations from your code */}
      <style jsx>{`
        @keyframes block-slide-up {
          0% {
            opacity: 0;
            transform: translate(-50%, 20px);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }

        @keyframes block-slide-right {
          0% {
            opacity: 0;
            transform: translate(-100px, -50%);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }

        @keyframes block-slide-down {
          0% {
            opacity: 0;
            transform: translate(-50%, -100px);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }

        @keyframes block-scale-in {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
          }
          50% {
            opacity: 0.7;
            transform: translate(-50%, -50%) scale(1.2);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }

        @keyframes line-draw {
          0% {
            opacity: 0;
            stroke-dasharray: 100;
            stroke-dashoffset: 100;
          }
          100% {
            opacity: 0.6;
            stroke-dasharray: 100;
            stroke-dashoffset: 0;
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

        .animate-block-slide-up {
          animation: block-slide-up 0.8s ease-out forwards;
        }

        .animate-block-slide-right {
          animation: block-slide-right 0.8s ease-out forwards;
        }

        .animate-block-slide-down {
          animation: block-slide-down 0.8s ease-out forwards;
        }

        .animate-block-scale-in {
          animation: block-scale-in 1s ease-out forwards;
        }

        .animate-line-draw {
          animation: line-draw 0.6s ease-out forwards;
        }

        .animate-underline-draw {
          animation: underline-draw 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default EnhancedAIzamoLoader;