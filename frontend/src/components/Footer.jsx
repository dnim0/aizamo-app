// frontend/src/components/Footer.jsx
import React, { useState, useMemo } from 'react';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import Modal from './Modal';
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

  // If already on "/", allow smooth scroll to home sections (kept from your original)
  const scrollToSection = (sectionId) => {
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Navigate with hash; your Home can pick this up if needed
      window.location.href = `/#${sectionId}`;
    }
  };

  // Keep the footer small: show a few highlights only.
  const { topSolutions, topIndustries } = useMemo(() => {
    const allSolutions = [...SOLUTIONS.filter(s => s.group === 'core'), ...SOLUTIONS.filter(s => s.group === 'plug')];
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
        <p>No unlawful use. Don’t disrupt the service or infringe rights.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">4. IP</h3>
        <p>Site content is owned by AIzamo unless stated otherwise.</p>
      </section>
      <section>
        <h3 className="text-white font-semibold mb-1">5. Liability</h3>
        <p>Provided “as is.” We disclaim warranties and limit liability to the extent allowed by law.</p>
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
      {/* subtle top band (kept for rhythm) */}
      <div className="pt-12">
        <div className="container py-10">{/* intentionally minimal */}</div>
      </div>

      {/* Main Footer Content (compact) */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Company */}
          <div>
            <h3 className="text-3xl font-bold mb-4 text-white">AIzamo</h3>
            <p className="mb-5" style={{ color: 'var(--light-brown)' }}>
              SMB automation & AI solutions. Save time, boost revenue.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center">
                <Mail size={18} className="mr-3" style={{ color: 'var(--medium-brown)' }} />
                <a href="mailto:automate@aizamo.com" style={{ color: 'var(--light-brown)' }} className="hover:underline">
                  automate@aizamo.com
                </a>
              </div>
              <div className="flex items-center">
                <Phone size={18} className="mr-3" style={{ color: 'var(--medium-brown)' }} />
                <a href="tel:+14038003135" style={{ color: 'var(--light-brown)' }} className="hover:underline">
                  +1 (403) 800-3135
                </a>
              </div>
              <div className="flex items-center">
                <MapPin size={18} className="mr-3" style={{ color: 'var(--medium-brown)' }} />
                <span style={{ color: 'var(--light-brown)' }}>Remote Services Globally</span>
              </div>
            </div>

            {/* Small actions */}
            <div className="mt-5 flex gap-3">
              <Link
                to="/get-started"
                className="px-4 py-2 rounded-lg font-semibold transition-all hover:opacity-90"
                style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}
                onClick={() => {
                  try {
                    window.gtag?.('event', 'footer_cta_click', { from: 'footer_company' });
                    window.plausible?.('footer_cta_click', { props: { from: 'footer_company' } });
                  } catch {}
                }}
              >
                Get Started
              </Link>
              <button
                type="button"
                className="px-4 py-2 rounded-lg border hover:opacity-80 transition-all text-sm"
                style={{ borderColor: 'var(--medium-brown)', color: 'white' }}
                onClick={() => scrollToSection('services')}
              >
                Our Services
              </button>
            </div>
          </div>

          {/* Explore (mirrors main nav items, concise) */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-white">Explore</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:opacity-80" style={{ color: 'var(--light-brown)' }}>Home</Link></li>
              <li><Link to="/solutions" className="hover:opacity-80" style={{ color: 'var(--light-brown)' }}>Solutions</Link></li>
              <li><Link to="/industries" className="hover:opacity-80" style={{ color: 'var(--light-brown)' }}>Industries</Link></li>
              <li><Link to="/pricing" className="hover:opacity-80" style={{ color: 'var(--light-brown)' }}>Pricing</Link></li>
              <li><Link to="/case-studies" className="hover:opacity-80" style={{ color: 'var(--light-brown)' }}>Case Studies</Link></li>
              <li><Link to="/about" className="hover:opacity-80" style={{ color: 'var(--light-brown)' }}>About</Link></li>
              <li><Link to="/resources" className="hover:opacity-80" style={{ color: 'var(--light-brown)' }}>Resources</Link></li>
              <li><Link to="/resources/faq" className="hover:opacity-80" style={{ color: 'var(--light-brown)' }}>FAQ</Link></li>
            </ul>
          </div>

          {/* Highlights (tiny, dynamic; keeps footer small) */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-white">Highlights</h4>
            <div className="grid grid-cols-1 gap-5">
              <div>
                <div className="text-sm uppercase tracking-wide text-gray-400 mb-2">Solutions</div>
                <ul className="space-y-2">
                  {topSolutions.map(s => (
                    <li key={s.slug}>
                      <Link
                        to={`/solutions/${s.slug}`}
                        className="hover:opacity-80"
                        style={{ color: 'var(--light-brown)' }}
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                  <li className="pt-1">
                    <Link to="/solutions" className="text-sm underline hover:opacity-90" style={{ color: 'var(--light-brown)' }}>
                      All Solutions →
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <div className="text-sm uppercase tracking-wide text-gray-400 mb-2">Industries</div>
                <ul className="space-y-2">
                  {topIndustries.map(i => (
                    <li key={i.slug}>
                      <Link
                        to={`/industries/${i.slug}`}
                        className="hover:opacity-80"
                        style={{ color: 'var(--light-brown)' }}
                      >
                        {i.title}
                      </Link>
                    </li>
                  ))}
                  <li className="pt-1">
                    <Link to="/industries" className="text-sm underline hover:opacity-90" style={{ color: 'var(--light-brown)' }}>
                      All Industries →
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter (kept slim) */}
        <div className="mt-10 pt-8 border-t" style={{ borderColor: 'var(--dark-brown)' }}>
          <div className="text-center max-w-2xl mx-auto">
            <h4 className="text-2xl font-bold mb-3 text-white">Stay Updated with AI Trends</h4>
            <p className="mb-5" style={{ color: 'var(--light-brown)' }}>
              Tips on automation and growth — straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border-2 bg-transparent focus:outline-none transition-colors text-white placeholder-gray-400"
                style={{ borderColor: 'var(--dark-brown)' }}
              />
              <button 
                type="button"
                className="px-6 py-3 rounded-lg font-semibold transition-all hover:opacity-80"
                style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t py-6" style={{ borderColor: 'var(--dark-brown)' }}>
        <div className="container flex flex-col md:flex-row justify-between items-center">
          <p style={{ color: 'var(--light-brown)' }}>
            © {currentYear} AIzamo. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <button
              type="button"
              className="transition-colors underline-offset-4 hover:underline"
              style={{ color: 'var(--light-brown)' }}
              onClick={() => openModal('Privacy Policy', privacyContent)}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="transition-colors underline-offset-4 hover:underline"
              style={{ color: 'var(--light-brown)' }}
              onClick={() => openModal('Terms of Service', termsContent)}
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-full transition-transform hover:scale-110"
              style={{ backgroundColor: 'var(--medium-brown)' }}
              aria-label="Back to top"
            >
              <ArrowUp size={20} color="white" />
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
