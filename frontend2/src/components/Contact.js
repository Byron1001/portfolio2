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

        {/* Label */}
        <div className="contact-label">
          <span className="contact-num">05</span>
          <span className="contact-label-text">Contact</span>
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
              I'm currently open to freelance and consulting projects —
              AI systems, full-stack builds, and anything that ships.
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
              <a href="https://www.linkedin.com/in/neaw-aik-ka102802/" target="_blank" rel="noopener noreferrer" className="contact-social-link">LinkedIn ↗</a>
              <a href="https://github.com/Byron1001" target="_blank" rel="noopener noreferrer" className="contact-social-link">GitHub ↗</a>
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
