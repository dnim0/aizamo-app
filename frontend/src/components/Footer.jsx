// frontend/src/components/Footer.jsx
import React, { useState, useMemo } from 'react';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import Modal from './Modal';
import CTAButton from '@/components/CTAButton';
import { Link, useLocation } from 'react-router-dom';

// Pull from the same data as Navigation (keeps things in sync)
import { solutions as SOLUTIONS } from '@/data/solutions';
import { industries as INDUSTRIES } from '@/data/industries';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalContent, setModalContent] = useState(null);

  const openModal = (title, content) => {
    setModalTitle(title);
    setModalContent(content);
    setIsOpen(true);
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  // If already on "/", allow smooth scroll to home sections
  const scrollToSection = (sectionId) => {
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/#${sectionId}`;
    }
  };

  // Keep the footer small: show a few highlights only.
  const { topSolutions, topIndustries } = useMemo(() => {
    const allSolutions = [
      ...SOLUTIONS.filter(s => s.group === 'core'),
      ...SOLUTIONS.filter(s => s.group === 'plug'),
    ];
    return {
      topSolutions: allSolutions.slice(0, 3),
      topIndustries: INDUSTRIES.slice(0, 3),
    };
  }, []);

  const privacyContent = (
    <div className="space-y-4">
      <p><strong>Last updated:</strong> {new Date().toISOString().slice(0,10)}</p>
      <section>
        <h3 className="text-white font-semibold mb-1">1. Information We Collect</h3>
        <p>Contact details you submit (name, email, phone), and usage data such as pages visited.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">2. Use of Information</h3>
        <p>Responding to inquiries, providing services, improving the site, and communications.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">3. Cookies & Analytics</h3>
        <p>We may use cookies/analytics. Manage cookies in your browser settings.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">4. Sharing</h3>
        <p>No selling of personal data. Limited sharing with providers (e.g., hosting/analytics) under contract.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">5. Your Rights</h3>
        <p>Request access/correction/deletion: <a className="underline" href="mailto:automate@aizamo.com">automate@aizamo.com</a></p>
      </section>
    </div>
  );

  const termsContent = (
    <div className="space-y-4">
      <p><strong>Last updated:</strong> {new Date().toISOString().slice(0,10)}</p>
      <section>
        <h3 className="text-white font-semibold mb-1">1. Acceptance</h3>
        <p>By using this site, you agree to these Terms.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">2. Services</h3>
        <p>AI automation and related solutions; scope/pricing defined per agreement.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">3. User Responsibilities</h3>
        <p>No unlawful use. Don't disrupt the service or infringe rights.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">4. IP</h3>
        <p>Site content is owned by AIzamo unless stated otherwise.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">5. Liability</h3>
        <p>Provided "as is." We disclaim warranties and limit liability to the extent allowed by law.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">6. Governing Law</h3>
        <p>As per our principal place of business unless agreed otherwise.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">7. Contact</h3>
        <p><a className="underline" href="mailto:automate@aizamo.com">automate@aizamo.com</a></p>
      </section>
    </div>
  );

  return (
    <footer 
      className="relative" 
      style={{ backgroundColor: 'var(--darkest-brown)' }}
    >
      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold mb-6 text-white">AIzamo</h3>
            <p className="mb-6 text-lg leading-relaxed" style={{ color: 'var(--light-brown)' }}>
              Transform your business with intelligent automation systems. Save time, boost revenue, and scale without the complexity.
            </p>
            
            <div className="space-y-4 text-sm mb-8">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: 'var(--medium-brown)' }}>
                  <Mail size={18} color="white" />
                </div>
                <div>
                  <a href="mailto:automate@aizamo.com" style={{ color: 'var(--light-brown)' }} className="hover:underline text-base font-medium">
                    automate@aizamo.com
                  </a>
                  <p className="text-xs text-gray-400">Get in touch for automation consulting</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: 'var(--medium-brown)' }}>
                  <Phone size={18} color="white" />
                </div>
                <div>
                  <a href="tel:+14038003135" style={{ color: 'var(--light-brown)' }} className="hover:underline text-base font-medium">
                    +1 (403) 800-3135
                  </a>
                  <p className="text-xs text-gray-400">Free consultation calls available</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: 'var(--medium-brown)' }}>
                  <MapPin size={18} color="white" />
                </div>
                <div>
                  <span style={{ color: 'var(--light-brown)' }} className="text-base font-medium">Remote Services Globally</span>
                  <p className="text-xs text-gray-400">Serving businesses worldwide</p>
                </div>
              </div>
            </div>

            {/* Enhanced CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <CTAButton
                to="/get-started"
                label="Get Started Today"
                variant="dark"
                size="lg"
                useNavLink
                className="rounded-xl"
                onClick={() => {
                  try {
                    window.gtag?.('event', 'footer_cta_click', { from: 'footer_company' });
                    window.plausible?.('footer_cta_click', { props: { from: 'footer_company' } });
                  } catch {}
                }}
                aria-label="Get Started with AIzamo"
              />
              <CTAButton
                to="/solutions"
                label="View Solutions"
                variant="light"
                size="lg"
                useNavLink
                className="rounded-xl"
                aria-label="View our automation solutions"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:opacity-80 transition-opacity text-base" style={{ color: 'var(--light-brown)' }}>Home</Link></li>
              <li><Link to="/solutions" className="hover:opacity-80 transition-opacity text-base" style={{ color: 'var(--light-brown)' }}>Solutions</Link></li>
              <li><Link to="/industries" className="hover:opacity-80 transition-opacity text-base" style={{ color: 'var(--light-brown)' }}>Industries</Link></li>
              <li><Link to="/pricing" className="hover:opacity-80 transition-opacity text-base" style={{ color: 'var(--light-brown)' }}>Pricing</Link></li>
              <li><Link to="/case-studies" className="hover:opacity-80 transition-opacity text-base" style={{ color: 'var(--light-brown)' }}>Case Studies</Link></li>
              <li><Link to="/about" className="hover:opacity-80 transition-opacity text-base" style={{ color: 'var(--light-brown)' }}>About</Link></li>
              <li><Link to="/resources/faq" className="hover:opacity-80 transition-opacity text-base" style={{ color: 'var(--light-brown)' }}>FAQ</Link></li>
            </ul>
          </div>

          {/* Popular Solutions & Industries */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Popular</h4>
            <div className="space-y-6">
              <div>
                <div className="text-sm uppercase tracking-wide text-gray-400 mb-3">Solutions</div>
                <ul className="space-y-2">
                  {topSolutions.map(s => (
                    <li key={s.slug}>
                      <Link
                        to={`/solutions/${s.slug}`}
                        className="hover:opacity-80 transition-opacity text-sm"
                        style={{ color: 'var(--light-brown)' }}
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                  <li className="pt-1">
                    <Link to="/solutions" className="text-sm underline hover:opacity-90" style={{ color: 'var(--medium-brown)' }}>
                      View All Solutions →
                    </Link>
                  </li>
                </ul>
              </div>
              
              <div>
                <div className="text-sm uppercase tracking-wide text-gray-400 mb-3">Industries</div>
                <ul className="space-y-2">
                  {topIndustries.map(i => (
                    <li key={i.slug}>
                      <Link
                        to={`/industries/${i.slug}`}
                        className="hover:opacity-80 transition-opacity text-sm"
                        style={{ color: 'var(--light-brown)' }}
                      >
                        {i.title}
                      </Link>
                    </li>
                  ))}
                  <li className="pt-1">
                    <Link to="/industries" className="text-sm underline hover:opacity-90" style={{ color: 'var(--medium-brown)' }}>
                      View All Industries →
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 pt-12 border-t" style={{ borderColor: 'var(--dark-brown)' }}>
          <div className="text-center max-w-3xl mx-auto">
            <h4 className="text-3xl font-bold mb-4 text-white">Stay Ahead with AI Automation</h4>
            <p className="mb-8 text-lg" style={{ color: 'var(--light-brown)' }}>
              Get the latest insights on business automation, AI trends, and growth strategies delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl border-2 bg-transparent focus:outline-none text-white placeholder-gray-400 text-base"
                style={{ borderColor: 'var(--dark-brown)' }}
              />
              <CTAButton
                label="Subscribe"
                variant="dark"
                size="lg"
                className="rounded-xl whitespace-nowrap"
              />
            </div>
            <p className="text-xs text-gray-400 mt-4">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t py-8" style={{ borderColor: 'var(--dark-brown)' }}>
        <div className="container flex flex-col md:flex-row justify-between items-center">
          <p className="text-base" style={{ color: 'var(--light-brown)' }}>
            © {currentYear} AIzamo. All rights reserved.
          </p>
          <div className="flex items-center space-x-8 mt-6 md:mt-0">
            <button
              type="button"
              className="transition-colors underline-offset-4 hover:underline text-base"
              style={{ color: 'var(--light-brown)' }}
              onClick={() => openModal('Privacy Policy', privacyContent)}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="transition-colors underline-offset-4 hover:underline text-base"
              style={{ color: 'var(--light-brown)' }}
              onClick={() => openModal('Terms of Service', termsContent)}
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-3 rounded-full transition-all hover:scale-110 hover:shadow-lg"
              style={{ backgroundColor: 'var(--medium-brown)' }}
              aria-label="Back to top"
            >
              <ArrowUp size={24} color="white" />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <Modal
          title={modalTitle}
          content={modalContent}
          onClose={() => setIsOpen(false)}
        />
      )}
    </footer>
  );
};

export default Footer;