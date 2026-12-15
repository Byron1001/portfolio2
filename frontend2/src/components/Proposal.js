import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Proposal.css';

gsap.registerPlugin(ScrollTrigger);

const PROBLEMS = [
  'Scattered Google Sheets across many copies',
  'No live view by programme or batch',
  'Payment proofs checked by hand',
  'Interview lists re-typed into Excel',
  'Status known only by asking each country',
];

const SOLUTIONS = [
  'One student profile per ID, full history',
  'Live dashboard: programme, batch, stage',
  'Proof Submitted ≠ Payment Verified — clear flow',
  'Filter, shortlist, export — one click',
  'Real-time view, every country, every stage',
];

const OUTCOMES = [
  'One source of truth',
  'Real-time visibility',
  'Every fee tracked',
  'Zero re-typing',
  '~80 hrs freed / month',
];

const MILESTONES = [
  { amount: 'RM 2,500', label: 'At kick-off', note: 'Start work immediately' },
  { amount: 'RM 2,500', label: 'Core accepted', note: 'Working pilot live (Wk 4)', highlight: true },
  { amount: 'RM 2,500', label: 'After sign-off', note: 'Go-live complete (Wk 12)' },
];

const PHASES = [
  { weeks: 'Wks 1–2', label: 'Discover & Plan' },
  { weeks: 'Wks 3–6', label: 'Core Workspace', note: 'Pilot Wk 4' },
  { weeks: 'Wks 7–10', label: 'Sync & Payments' },
  { weeks: 'Wks 11–12', label: 'Go-live' },
];

export default function Proposal() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.proposal-heading', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.proposal-heading', start: 'top 85%' },
      });

      gsap.from('.proposal-col', {
        opacity: 0,
        y: 20,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.proposal-compare', start: 'top 80%' },
      });

      gsap.from('.proposal-table tr', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.5,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.proposal-table', start: 'top 82%' },
      });

      gsap.from('.milestone-card', {
        opacity: 0,
        scale: 0.92,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.milestones', start: 'top 82%' },
      });

      gsap.from('.proposal-cta-block', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.proposal-cta-block', start: 'top 88%' },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section className="proposal" id="proposal" ref={ref}>
      <div className="proposal-inner">
        <div className="proposal-top">
          <span className="proposal-eyebrow">IK Compass · Phase 1 Proposal</span>
          <h2 className="proposal-heading">
            Built for<br />
            <em>International Kingdom.</em>
          </h2>
          <p className="proposal-sub">
            Replacing scattered Google Sheets with one Student Management System —
            11 modules, live in ~3 months, owned entirely by IK.
          </p>
        </div>

        {/* Problem / Solution / Outcome */}
        <div className="proposal-compare">
          <div className="proposal-col proposal-col--problem">
            <h3 className="proposal-col-title">The problem today</h3>
            <ul>
              {PROBLEMS.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
          <div className="proposal-col proposal-col--solution">
            <h3 className="proposal-col-title">IK Compass</h3>
            <ul>
              {SOLUTIONS.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
          <div className="proposal-col proposal-col--outcome">
            <h3 className="proposal-col-title">The outcome</h3>
            <ul>
              {OUTCOMES.map((o, i) => <li key={i}>{o}</li>)}
            </ul>
          </div>
        </div>

        {/* Budget comparison */}
        <div className="proposal-section-label">Budget comparison</div>
        <table className="proposal-table">
          <thead>
            <tr>
              <th>Item</th>
              <th className="col-byron">Byron · IK Compass</th>
              <th>Local Agency</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Phase 1 build</td>
              <td className="col-byron highlight-cell">RM 7,500 nett · fixed</td>
              <td className="col-muted">Over RM 30,000</td>
            </tr>
            <tr>
              <td>Monthly support & hosting</td>
              <td className="col-byron highlight-cell">RM 77–116, paid by IK</td>
              <td className="col-muted">15–20% of build / yr</td>
            </tr>
            <tr>
              <td>Software licences</td>
              <td className="col-byron highlight-cell">RM 0</td>
              <td className="col-muted">RM 0</td>
            </tr>
            <tr>
              <td>Ownership</td>
              <td className="col-byron highlight-cell">Full — code, DB, domain all IK's</td>
              <td className="col-muted">Varies</td>
            </tr>
          </tbody>
        </table>

        {/* Payment milestones */}
        <div className="proposal-section-label">Pay only as work is delivered</div>
        <div className="milestones">
          {MILESTONES.map((m, i) => (
            <div key={i} className={`milestone-card${m.highlight ? ' milestone-card--highlight' : ''}`}>
              <span className="milestone-amount">{m.amount}</span>
              <span className="milestone-label">{m.label}</span>
              <span className="milestone-note">{m.note}</span>
            </div>
          ))}
        </div>

        {/* 12-week timeline */}
        <div className="proposal-section-label">12-week timeline</div>
        <div className="proposal-timeline">
          {PHASES.map((p, i) => (
            <div key={i} className="timeline-phase">
              <span className="timeline-weeks">{p.weeks}</span>
              <span className="timeline-label">{p.label}</span>
              {p.note && <span className="timeline-note">{p.note}</span>}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="proposal-cta-block">
          <p className="proposal-cta-heading">
            Ready to replace your spreadsheets?
          </p>
          <div className="proposal-cta-buttons">
            <a
              href="https://wa.me/60177214871"
              target="_blank"
              rel="noopener noreferrer"
              className="proposal-btn proposal-btn--whatsapp"
            >
              WhatsApp Byron →
            </a>
            <a
              href="mailto:aikka1282002@gmail.com"
              className="proposal-btn proposal-btn--email"
            >
              Send an Email
            </a>
          </div>
          <p className="proposal-contact-line">
            +60 17 7214 871 · aikka1282002@gmail.com
          </p>
        </div>
      </div>
    </section>
  );
}
