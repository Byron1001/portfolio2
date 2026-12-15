import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Contact.css';

export default function Contact() {
  const sectionRef  = useRef(null);
  const headingRef  = useRef(null);
  const leftRef     = useRef(null);
  const rightRef    = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 85%', once: true } }
      );
      gsap.fromTo(leftRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: leftRef.current, start: 'top 82%', once: true } }
      );
      gsap.fromTo(rightRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: 0.15,
          scrollTrigger: { trigger: rightRef.current, start: 'top 82%', once: true } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-inner">

        {/* Header — matches all section headers */}
        <div className="section-header contact-header">
          <span className="section-index">05</span>
          <span className="section-label">Let's Talk</span>
          <span className="contact-status">
            <span className="contact-status-dot" aria-hidden="true" />
            Available for projects
          </span>
        </div>

        {/* Heading */}
        <h2 className="contact-heading" ref={headingRef}>
          Let's build something<br />
          <em>that matters.</em>
        </h2>

        {/* Two-column layout */}
        <div className="contact-body">

          {/* Left — context */}
          <div className="contact-left" ref={leftRef}>
            <p className="contact-desc">
              Open to freelance and consulting projects — enterprise AI,
              applied research, and full-stack builds.
              Based in Kuala Lumpur. Usually respond within 24 hours.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-label">Email</span>
                <a href="mailto:aikka1282002@gmail.com" className="contact-info-value">
                  aikka1282002@gmail.com
                </a>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-label">Phone</span>
                <a href="tel:+60177214871" className="contact-info-value">
                  +60 17 7214 871
                </a>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-label">Location</span>
                <span className="contact-info-value contact-info-value--muted">
                  Kuala Lumpur, Malaysia
                </span>
              </div>
            </div>

            <div className="contact-social-row">
              <a href="https://www.linkedin.com/in/neaw-aik-ka102802/" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn ↗
              </a>
              <a href="https://github.com/Byron1001" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
                GitHub ↗
              </a>
              <a href="https://huggingface.co/ziq" target="_blank" rel="noopener noreferrer" className="contact-social-link">HuggingFace ↗</a>
            </div>
          </div>

          {/* Right — CTAs */}
          <div className="contact-right" ref={rightRef}>

            {/* Primary: WhatsApp */}
            <a
              href="https://wa.me/60177214871"
              className="contact-cta contact-cta--primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-cta-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.42A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm.019 15.998c-1.635 0-3.179-.49-4.448-1.332l-.318-.189-3.3.942.906-3.207-.206-.328A8.03 8.03 0 013.98 12c0-4.418 3.6-8 8.038-8 4.44 0 8.038 3.582 8.038 8 0 4.419-3.597 7.998-8.037 7.998zm4.408-5.98c-.242-.122-1.43-.705-1.651-.786-.222-.08-.383-.121-.545.121-.16.242-.625.787-.766.948-.14.161-.281.182-.523.06-.242-.12-1.022-.376-1.945-1.198-.72-.64-1.207-1.43-1.349-1.671-.141-.242-.015-.373.106-.494.109-.108.242-.282.363-.423.12-.141.161-.242.242-.403.08-.161.04-.302-.02-.424-.06-.12-.545-1.312-.747-1.796-.197-.473-.397-.408-.545-.416-.14-.007-.302-.009-.462-.009-.16 0-.422.06-.643.302-.22.242-.846.826-.846 2.015 0 1.188.866 2.336.987 2.497.12.161 1.704 2.602 4.129 3.648.577.249 1.027.398 1.378.51.579.184 1.106.158 1.523.096.464-.069 1.43-.584 1.63-1.148.202-.564.202-1.047.142-1.148-.06-.101-.221-.161-.463-.283z"/>
                </svg>
              </span>
              <span className="contact-cta-text">Message on WhatsApp</span>
              <span className="contact-cta-arrow">→</span>
            </a>

            {/* Secondary: Email */}
            <a
              href="mailto:aikka1282002@gmail.com"
              className="contact-cta contact-cta--secondary"
            >
              <span className="contact-cta-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="M2 7l10 7 10-7"/>
                </svg>
              </span>
              <span className="contact-cta-text">Send an email</span>
              <span className="contact-cta-arrow">→</span>
            </a>

            <p className="contact-response-note">
              Typically responds within 24 hours
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
