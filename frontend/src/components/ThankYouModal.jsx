// src/components/ThankYouModal.jsx
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle, X, Calendar, Link as LinkIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CalendlyButton from './CalendlyButton';
import CTAButton from './CTAButton';

const ThankYouModal = ({
  open,
  onClose,
  name = '',
  calendlyUrl,
  prefillName,
  prefillEmail,
}) => {
  const navigate = useNavigate();
  const dialogRef = useRef(null);
  const openerRef = useRef(null); // restore focus to opener
  const bookBtnRef = useRef(null);

  // Toast state
  const [toast, setToast] = useState(null); // { msg: string }
  const showToast = (msg, ms = 4000) => {
    setToast({ msg });
    if (ms > 0) setTimeout(() => setToast(null), ms);
  };

  // remember opener (for focus restore)
  useEffect(() => {
    if (open) openerRef.current = document.activeElement;
  }, [open]);

  // lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prevOverflow; };
  }, [open]);

  // focus primary button + trap focus inside dialog
  useEffect(() => {
    if (!open) return;
    bookBtnRef.current?.focus();
    const handleKey = (e) => {
      if (e.key === 'Escape') { onClose?.(); return; }
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll(
          'a,button,input,select,textarea,[tabindex]:not([tabindex="-1"])'
        );
        const focusables = Array.from(f).filter(el => !el.hasAttribute('disabled'));
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  // restore focus to opener on close
  useEffect(() => {
    if (!open && openerRef.current instanceof HTMLElement) openerRef.current.focus();
  }, [open]);

  // backdrop click (ignore inner clicks)
  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose?.();
  };

  // reduced-motion aware animation
  const prefersReduced = typeof window !== 'undefined'
    && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const panelStyle = prefersReduced
    ? {}
    : { transition: 'transform .18s ease, opacity .18s ease', transform: 'translateY(0)', opacity: 1 };

  const handleBackToSite = () => {
    try {
      window.gtag?.('event', 'thanks_back_click');
      window.plausible?.('thanks_back_click');
      window.posthog?.capture?.('thanks_back_click');
    } catch {}
    try { navigate('/'); } finally { onClose?.(); }
  };

  // Calendly: auto-close after booking + toast
  useEffect(() => {
    if (!open) return;
    const handler = (event) => {
      const ev = String(event?.data?.event || '').toLowerCase();
      if (ev === 'calendly.event_scheduled') {
        try {
          window.gtag?.('event', 'thanks_booked');
          window.plausible?.('thanks_booked');
          window.posthog?.capture?.('thanks_booked');
        } catch {}
        showToast('Booked! See you soon 👋', 1800);
        setTimeout(() => onClose?.(), 1800);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [open, onClose]);

  // Copy invite link fallback
  const handleCopyInvite = async () => {
    if (!calendlyUrl) return;
    try {
      await navigator.clipboard.writeText(calendlyUrl);
      showToast('Invite link copied to clipboard');
      try {
        window.gtag?.('event', 'thanks_copy_invite');
        window.plausible?.('thanks_copy_invite');
        window.posthog?.capture?.('thanks_copy_invite');
      } catch {}
    } catch {
      // fallback prompt (rare, old browsers)
      const ok = window.prompt('Copy this link:', calendlyUrl);
      if (ok !== null) showToast('Link ready to paste');
    }
  };

  if (!open) return null;

  const modal = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
      style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(2px)' }}
      onClick={handleBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="thankyou-title"
      aria-describedby="thankyou-desc"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-lg rounded-2xl shadow-xl p-6 md:p-8"
        style={{ backgroundColor: 'var(--white)', border: '1px solid var(--light-brown)' }}
      >
        {/* Close (X) */}
        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute top-3 right-3 p-2 rounded-full hover:opacity-80 transition"
          style={{ backgroundColor: 'var(--cream)' }}
        >
          <X size={18} style={{ color: 'var(--darkest-brown)' }} />
        </button>

        {/* Toast (inside modal, top-right) */}
        {toast && (
          <div
            className="absolute right-3 top-3 text-sm px-3 py-2 rounded-lg shadow"
            style={{ background: 'var(--cream)', border: '1px solid var(--light-brown)', color: 'var(--darkest-brown)' }}
            role="status"
            aria-live="polite"
          >
            {toast.msg}
          </div>
        )}

        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <CheckCircle size={28} style={{ color: 'var(--medium-brown)' }} />
          <h3 id="thankyou-title" className="text-2xl font-bold" style={{ color: 'var(--darkest-brown)' }}>
            Thank you{name ? `, ${name}` : ''}!
          </h3>
        </div>

        {/* Body text */}
        <p id="thankyou-desc" className="mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          We’ve received your message and will get back to you within 12 hours.
          If you’d like to skip the wait, you can book a quick call now.
        </p>

        {/* Actions: primary left (book), secondary right (back) */}
        <div className="flex flex-col sm:flex-row gap-3 sm:justify-between" style={panelStyle}>
          {calendlyUrl ? (
            <CalendlyButton
              url={calendlyUrl}
              name={prefillName}
              email={prefillEmail}
              utm={{ source: 'website', campaign: 'contact-thanks' }}
              className="btn btn-primary w-full sm:w-auto px-6 py-3"
              ref={bookBtnRef}
              onClick={() => {
                try {
                  window.gtag?.('event', 'thanks_book_click');
                  window.plausible?.('thanks_book_click');
                  window.posthog?.capture?.('thanks_book_click');
                } catch {}
              }}
            >
              <span className="inline-flex items-center gap-2">
                <Calendar size={18} />
                Book Free Consultation
              </span>
            </CalendlyButton>
          ) : (
            <CTAButton
              label="Book Free Consultation"
              variant="dark"
              size="md"
              className="w-full sm:w-auto"
              ref={bookBtnRef}
            />
          )}

          <CTAButton
            label="Back to site"
            variant="light"
            size="md"
            className="w-full sm:w-auto"
            onClick={handleBackToSite}
          />
        </div>

        {/* Fallback row: copy invite link (helps if Calendly popups are blocked) */}
        {calendlyUrl && (
          <div className="mt-3 flex items-center justify-end">
            <button
              type="button"
              onClick={handleCopyInvite}
              className="inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:opacity-80"
              style={{ color: 'var(--medium-brown)' }}
            >
              <LinkIcon size={16} />
              Copy invite link
            </button>
          </div>
        )}
      </div>
    </div>
  );

  // render in portal for reliable stacking
  const portalTarget = typeof document !== 'undefined' ? document.body : null;
  return portalTarget ? createPortal(modal, portalTarget) : modal;
};

export default ThankYouModal;
