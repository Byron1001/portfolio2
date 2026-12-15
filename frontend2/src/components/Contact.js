import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const card1Ref  = useRef(null);
  const card2Ref  = useRef(null);
  const socialRef = useRef(null);
  const chartRef  = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        headingRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
        }
      );

      // Cards stagger
      gsap.fromTo(
        [card1Ref.current, card2Ref.current],
        { scale: 0.97, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: { trigger: card1Ref.current, start: 'top 85%' },
        }
      );

      // Social row
      gsap.fromTo(
        socialRef.current,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: socialRef.current, start: 'top 90%' },
        }
      );

      // GitHub chart
      gsap.fromTo(
        chartRef.current,
        { opacity: 0, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: chartRef.current, start: 'top 90%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-inner">

        {/* ── Section label ── */}
        <div className="contact-label">
          <span className="contact-num">05</span>
          <span className="contact-label-text">Contact</span>
        </div>

        {/* ── Heading ── */}
        <h2 className="contact-heading" ref={headingRef}>
          Let's build something<br />
          <em>intelligent together.</em>
        </h2>

        {/* ── Contact cards ── */}
        <div className="contact-cards">

          {/* Card 1 — Email */}
          <div className="contact-card contact-card--email" ref={card1Ref}>
            <div className="contact-card__icon" aria-hidden="true">
              <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
                <rect x="1" y="1" width="26" height="18" rx="2"
                  stroke="currentColor" strokeWidth="1.5" />
                <path d="M1 4L14 11.5L27 4"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="contact-card__label">Email</span>
            <span className="contact-card__value">aikka1282002@gmail.com</span>
            <a className="contact-card__cta" href="mailto:aikka1282002@gmail.com">
              Send a message →
            </a>
          </div>

          {/* Card 2 — WhatsApp (highlighted) */}
          <div className="contact-card contact-card--whatsapp" ref={card2Ref}>
            <div className="contact-card__icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                <path
                  d="M13 2C7.477 2 3 6.477 3 12c0 2.07.6 4.002 1.635 5.63L3 23l5.556-1.609A10.03 10.03 0 0013 22c5.523 0 10-4.477 10-10S18.523 2 13 2z"
                  stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
                />
                <path
                  d="M9.6 10.4c.1-.75.55-1.3 1.05-1.3.45 0 .78.28.95.82l.48 1.38c.12.38.03.78-.27 1.04l-.38.35a4.65 4.65 0 002.08 2.08l.35-.38c.26-.3.66-.39 1.04-.27l1.38.48c.54.17.82.5.82.95 0 .5-.55 1.24-1.3 1.35-2.18.14-5.35-2.37-5.2-5.5z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="contact-card__label">WhatsApp</span>
            <span className="contact-card__value">+60 17 7214 871</span>
            <a
              className="contact-card__cta contact-card__cta--primary"
              href="https://wa.me/60177214871"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start a chat →
            </a>
          </div>

        </div>

        {/* ── Social row ── */}
        <div className="contact-social" ref={socialRef}>
          <a
            className="contact-social__link"
            href="https://www.linkedin.com/in/neaw-aik-ka102802/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            className="contact-social__link"
            href="https://github.com/Byron1001"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </div>

        {/* ── GitHub activity chart ── */}
        <div className="contact-chart" ref={chartRef}>
          <p className="contact-chart__label">GitHub Activity · Byron1001</p>
          <img
            src="https://ghchart.rshah.org/0052FF/Byron1001"
            alt="GitHub contributions chart"
            className="contact-chart__img"
            loading="lazy"
          />
        </div>

        {/* ── Footer ── */}
        <footer className="contact-footer">
          <span className="contact-footer__copy">© 2026 Byron Neaw Aik Ka</span>
          <span className="contact-footer__loc">Kuala Lumpur, Malaysia</span>
        </footer>

      </div>
    </section>
  );
}
