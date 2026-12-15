import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Process.css';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    weeks: 'Wks 1–2',
    title: 'Discover & Plan',
    description:
      'Review your current Forms & Sheets, map every workflow, and agree on exact scope. No surprises later — every requirement confirmed upfront.',
    deliverable: 'Requirements doc + field mapping + agreed scope',
  },
  {
    num: '02',
    weeks: 'Wks 3–6',
    title: 'Build Core Workspace',
    description:
      'Ship the core: student profiles, screening → interview → offer, payment flows. The Malaysia team gets early access by Week 4.',
    deliverable: 'Working pilot system live for testing',
  },
  {
    num: '03',
    weeks: 'Wks 7–10',
    title: 'Sync & Test',
    description:
      'Connect Google Sheets sync, payment verification, dashboard, and reporting. Rigorous testing with real data before go-live.',
    deliverable: 'Full system tested + dashboard live',
  },
  {
    num: '04',
    weeks: 'Wks 11–12',
    title: 'Go-live & Support',
    description:
      'Historical data import, online staff training session, go-live. 15-day bug-fix warranty included. Daily backups from day one.',
    deliverable: 'Live system + training + documentation',
  },
];

const PRINCIPLES = [
  {
    title: 'Fixed price. No surprises.',
    desc: 'RM 7,500 total. 3 milestones. You pay only as work is delivered.',
  },
  {
    title: 'You own everything.',
    desc: 'Source code, database, domain — all in IK\'s name from day one.',
  },
  {
    title: 'Built to grow.',
    desc: 'New countries and programmes added on the same system as IK expands.',
  },
];

export default function Process() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-title', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.process-title', start: 'top 85%' },
      });

      gsap.from('.process-connector', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.process-steps', start: 'top 80%' },
      });

      gsap.from('.step-card', {
        x: -24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.process-steps', start: 'top 80%' },
      });

      gsap.from('.principle-item', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.process-principles', start: 'top 85%' },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section className="process" id="process" ref={ref}>
      <div className="section-header">
        <span className="section-index">05</span>
        <span className="section-label">How I deliver</span>
      </div>

      <p className="process-title">
        Four phases. Fixed price.<br />
        <em>Working software you own.</em>
      </p>

      <div className="process-steps-wrap">
        <div className="process-connector" aria-hidden="true" />
        <div className="process-steps">
          {STEPS.map((step) => (
            <div key={step.num} className="step-card">
              <span className="step-watermark">{step.num}</span>
              <span className="step-weeks">{step.weeks}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
              <p className="step-deliverable">→ {step.deliverable}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="process-principles">
        {PRINCIPLES.map((p, i) => (
          <div key={i} className="principle-item">
            <strong className="principle-title">{p.title}</strong>
            <p className="principle-desc">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="process-bottom-cta">
        <span className="process-cta-text">
          Ready to start? Let's discuss the plan.
        </span>
        <a href="#proposal" className="process-cta-link">→ See the full proposal</a>
      </div>
    </section>
  );
}
