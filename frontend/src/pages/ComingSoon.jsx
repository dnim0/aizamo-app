// File: frontend/src/pages/ComingSoon.jsx
import React, { useState, useEffect } from "react";
import { 
  Clock, Bell, ArrowLeft, Mail, CheckCircle, 
  Zap, Target, BookOpen, MessageCircle 
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import CTAButton from "@/components/CTAButton";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const location = useLocation();

  // Extract the resource type from the URL
  const getResourceType = () => {
    const path = location.pathname;
    if (path.includes('/playbooks/')) return 'Playbook';
    if (path.includes('/templates/')) return 'Template';
    if (path.includes('/blog/')) return 'Blog Post';
    if (path.includes('/webinars/')) return 'Webinar';
    return 'Resource';
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  const resourceType = getResourceType();

  return (
    <section className="section min-h-screen flex items-center" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="container page-pad">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12">
            <div className="w-24 h-24 mx-auto mb-8 rounded-full flex items-center justify-center animate-pulse"
                 style={{ backgroundColor: 'var(--medium-brown)' }}>
              <Clock size={48} color="white" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: 'var(--darkest-brown)' }}>
              {resourceType} Coming Soon
            </h1>
            
            <p className="text-xl leading-relaxed mb-8 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              We're putting the finishing touches on this {resourceType.toLowerCase()}. It will be available soon with comprehensive guides, templates, and expert insights.
            </p>
          </div>

          {/* What to Expect */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="p-6 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center"
                   style={{ backgroundColor: 'var(--medium-brown)' }}>
                <Target size={24} color="white" />
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                Step-by-Step Guides
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-light)' }}>
                Detailed instructions with screenshots and best practices
              </p>
            </div>

            <div className="p-6 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center"
                   style={{ backgroundColor: 'var(--medium-brown)' }}>
                <Zap size={24} color="white" />
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                Ready-to-Use Templates
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-light)' }}>
                Copy-paste workflows you can implement immediately
              </p>
            </div>

            <div className="p-6 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center"
                   style={{ backgroundColor: 'var(--medium-brown)' }}>
                <BookOpen size={24} color="white" />
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                Expert Insights
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-light)' }}>
                Pro tips and common pitfalls from our automation specialists
              </p>
            </div>
          </div>

          {/* Email Signup */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="p-8 rounded-2xl border-2" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              {!isSubscribed ? (
                <div>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Bell size={20} style={{ color: 'var(--medium-brown)' }} />
                    <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                      Get Notified When It's Ready
                    </h3>
                  </div>
                  
                  <p className="mb-6" style={{ color: 'var(--text-light)' }}>
                    Be the first to access this {resourceType.toLowerCase()} when it launches. Plus, get exclusive early access to all our new resources.
                  </p>
                  
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="flex-1 px-4 py-3 rounded-lg border-2 focus:outline-none transition-all"
                      style={{ 
                        borderColor: 'var(--light-brown)',
                        backgroundColor: 'var(--white)'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--medium-brown)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--light-brown)'}
                    />
                    <button 
                      type="submit"
                      className="px-8 py-3 rounded-lg text-white font-semibold hover:shadow-lg transition-all duration-300"
                      style={{ backgroundColor: 'var(--medium-brown)' }}
                    >
                      Notify Me
                    </button>
                  </form>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                       style={{ backgroundColor: 'var(--medium-brown)' }}>
                    <CheckCircle size={32} color="white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                    You're All Set!
                  </h3>
                  <p style={{ color: 'var(--text-light)' }}>
                    We'll email you as soon as this {resourceType.toLowerCase()} is available.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Available Resources */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
              Available Now
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to="/resources/faq"
                className="px-6 py-3 rounded-xl border-2 font-medium hover:shadow-md transition-all"
                style={{ 
                  backgroundColor: 'var(--white)', 
                  borderColor: 'var(--light-brown)', 
                  color: 'var(--text-primary)' 
                }}
              >
                FAQ
              </Link>
              <Link 
                to="/resources/roi-calculator"
                className="px-6 py-3 rounded-xl border-2 font-medium hover:shadow-md transition-all"
                style={{ 
                  backgroundColor: 'var(--white)', 
                  borderColor: 'var(--light-brown)', 
                  color: 'var(--text-primary)' 
                }}
              >
                ROI Calculator
              </Link>
              <Link 
                to="/case-studies"
                className="px-6 py-3 rounded-xl border-2 font-medium hover:shadow-md transition-all"
                style={{ 
                  backgroundColor: 'var(--white)', 
                  borderColor: 'var(--light-brown)', 
                  color: 'var(--text-primary)' 
                }}
              >
                Case Studies
              </Link>
              <Link 
                to="/pricing"
                className="px-6 py-3 rounded-xl border-2 font-medium hover:shadow-md transition-all"
                style={{ 
                  backgroundColor: 'var(--white)', 
                  borderColor: 'var(--light-brown)', 
                  color: 'var(--text-primary)' 
                }}
              >
                Pricing
              </Link>
            </div>
          </div>

          {/* CTA Section */}
          <div className="p-8 rounded-2xl border-2 mb-8" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                 style={{ backgroundColor: 'var(--medium-brown)' }}>
              <MessageCircle size={32} color="white" />
            </div>
            
            <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Can't Wait? Let's Talk
            </h3>
            <p className="mb-6 max-w-xl mx-auto" style={{ color: 'var(--text-light)' }}>
              Get personalized guidance now. Book a free consultation to discuss your specific automation needs and get started immediately.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton
                label="Book Free Consultation"
                to="/get-started"
                variant="dark"
                size="lg"
                useNavLink
              />
              <CTAButton
                label="View All Resources"
                to="/resources"
                variant="light"
                size="lg"
                useNavLink
              />
            </div>
          </div>

          {/* Back Navigation */}
          <Link 
            to="/resources"
            className="inline-flex items-center gap-2 font-medium hover:underline transition-all"
            style={{ color: 'var(--medium-brown)' }}
          >
            <ArrowLeft size={18} />
            Back to Resources
          </Link>
        </div>
      </div>
    </section>
  );
}