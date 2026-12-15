import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Proposal.css';


const WA_ICON = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const EMAIL_ICON = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export default function Proposal() {
  const sectionRef  = useRef(null);
  const headingRef  = useRef(null);
  const col0Ref     = useRef(null);
  const col1Ref     = useRef(null);
  const col2Ref     = useRef(null);
  const tableRef    = useRef(null);
  const card0Ref    = useRef(null);
  const card1Ref    = useRef(null);
  const card2Ref    = useRef(null);
  const timelineRef = useRef(null);
  const ctaRef      = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Heading: clip-path wipe from left ──────────────────
      if (headingRef.current) {
        gsap.fromTo(headingRef.current,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
          }
        );
      }

      // ── Three columns: stagger y + opacity ─────────────────
      const cols = [col0Ref.current, col1Ref.current, col2Ref.current].filter(Boolean);
      if (cols.length) {
        gsap.fromTo(cols,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1, y: 0,
            duration: 0.65, stagger: 0.14,
            ease: 'power2.out',
            scrollTrigger: { trigger: cols[0], start: 'top 83%' },
          }
        );
      }

      // ── Table rows: stagger opacity ────────────────────────
      if (tableRef.current) {
        const rows = tableRef.current.querySelectorAll('tr');
        if (rows.length) {
          gsap.fromTo(rows,
            { autoAlpha: 0, x: -12 },
            {
              autoAlpha: 1, x: 0,
              duration: 0.4, stagger: 0.07,
              ease: 'power2.out',
              scrollTrigger: { trigger: tableRef.current, start: 'top 83%' },
            }
          );
        }
      }

      // ── Milestone cards: scale + opacity ───────────────────
      const cards = [card0Ref.current, card1Ref.current, card2Ref.current].filter(Boolean);
      if (cards.length) {
        gsap.fromTo(cards,
          { autoAlpha: 0, scale: 0.92 },
          {
            autoAlpha: 1, scale: 1,
            duration: 0.55, stagger: 0.1,
            ease: 'back.out(1.4)',
            scrollTrigger: { trigger: cards[0], start: 'top 83%' },
          }
        );
      }

      // ── Timeline: fade + slight y ──────────────────────────
      if (timelineRef.current) {
        gsap.fromTo(timelineRef.current,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1, y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: { trigger: timelineRef.current, start: 'top 83%' },
          }
        );
      }

      // ── CTA block: fade + y ────────────────────────────────
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1, y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: { trigger: ctaRef.current, start: 'top 88%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="proposal" id="proposal" ref={sectionRef}>
      <div className="proposal__inner">

        {/* ══════════════════════════════════════════════
            HEADER
        ══════════════════════════════════════════════ */}
        <header className="proposal__header" ref={headingRef}>
          <span className="proposal__eyebrow">IK Compass · Phase 1 Proposal</span>
          <h2 className="proposal__heading">
            Built for<br />
            <em>International Kingdom.</em>
          </h2>
          <p className="proposal__sub">
            Replacing scattered Google Sheets with one Student Management System —
            11 modules, live in ~3 months, owned entirely by IK.
          </p>
        </header>

        {/* ══════════════════════════════════════════════
            THREE COLUMNS: PROBLEM / COMPASS / OUTCOME
        ══════════════════════════════════════════════ */}
        <div className="proposal__columns">

          <div className="proposal__col proposal__col--problem" ref={col0Ref}>
            <div className="proposal__col-eyebrow">
              <span className="proposal__col-icon" aria-hidden="true">⚠</span>
              The Problem
            </div>
            <ul className="proposal__col-list">
              <li className="proposal__col-item proposal__item--problem">Scattered Google Sheets</li>
              <li className="proposal__col-item proposal__item--problem">No live view by programme</li>
              <li className="proposal__col-item proposal__item--problem">Payment proofs checked by hand</li>
              <li className="proposal__col-item proposal__item--problem">Interview lists re-typed into Excel</li>
            </ul>
          </div>

          <div className="proposal__col proposal__col--solution" ref={col1Ref}>
            <div className="proposal__col-eyebrow">
              <span className="proposal__col-icon" aria-hidden="true">✦</span>
              IK Compass
            </div>
            <ul className="proposal__col-list">
              <li className="proposal__col-item proposal__item--solution">One student profile per ID</li>
              <li className="proposal__col-item proposal__item--solution">Live dashboard: programme, batch, stage</li>
              <li className="proposal__col-item proposal__item--solution">Proof Submitted ≠ Payment Verified — clear flow</li>
              <li className="proposal__col-item proposal__item--solution">Filter, shortlist, export — one click</li>
            </ul>
          </div>

          <div className="proposal__col proposal__col--outcome" ref={col2Ref}>
            <div className="proposal__col-eyebrow">
              <span className="proposal__col-icon proposal__col-icon--green" aria-hidden="true">✓</span>
              The Outcome
            </div>
            <ul className="proposal__col-list">
              <li className="proposal__col-item proposal__item--outcome">One source of truth</li>
              <li className="proposal__col-item proposal__item--outcome">Real-time visibility</li>
              <li className="proposal__col-item proposal__item--outcome">Every fee tracked</li>
              <li className="proposal__col-item proposal__item--outcome">Zero re-typing</li>
            </ul>
          </div>

        </div>
        <p className="proposal__columns-note">
          Estimated saving across UKFL, GPP and CLEP:&nbsp;
          <strong>~80 staff hours freed / month</strong>.
        </p>

        {/* ══════════════════════════════════════════════
            BUDGET COMPARISON TABLE
        ══════════════════════════════════════════════ */}
        <div className="proposal__budget">
          <span className="proposal__section-label">Cost Comparison</span>
          <div className="proposal__table-scroll">
            <table className="proposal__table" ref={tableRef}>
              <thead>
                <tr>
                  <th>Item</th>
                  <th className="col-accent">Byron (IK Compass)</th>
                  <th>Local Agency</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Phase 1 build</td>
                  <td className="col-accent"><strong>RM 7,500 nett, fixed</strong></td>
                  <td className="col-muted">Over RM 30,000</td>
                </tr>
                <tr>
                  <td>Monthly support &amp; hosting</td>
                  <td className="col-accent">RM 77–116 / mo, paid by IK</td>
                  <td className="col-muted">15–20% of build / yr</td>
                </tr>
                <tr>
                  <td>Software licences</td>
                  <td className="col-accent">RM 0</td>
                  <td className="col-muted">RM 0</td>
                </tr>
                <tr>
                  <td>Ownership</td>
                  <td className="col-accent">Full — code, database, domain all IK's</td>
                  <td className="col-muted">Varies</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            PAYMENT MILESTONES
        ══════════════════════════════════════════════ */}
        <div className="proposal__milestones">
          <span className="proposal__section-label">Payment Milestones — Pay as Work is Delivered</span>
          <div className="proposal__cards">

            <div className="proposal__card" ref={card0Ref}>
              <span className="proposal__card-step">01</span>
              <div className="proposal__card-amount">RM 2,500</div>
              <div className="proposal__card-label">At kick-off</div>
              <div className="proposal__card-sub">Work begins immediately</div>
            </div>

            <div className="proposal__card proposal__card--featured" ref={card1Ref}>
              <span className="proposal__card-step proposal__card-step--featured">02</span>
              <div className="proposal__card-amount">RM 2,500</div>
              <div className="proposal__card-label">Core-feature acceptance</div>
              <div className="proposal__card-sub">You test, you approve</div>
            </div>

            <div className="proposal__card" ref={card2Ref}>
              <span className="proposal__card-step">03</span>
              <div className="proposal__card-amount">RM 2,500</div>
              <div className="proposal__card-label">Final sign-off</div>
              <div className="proposal__card-sub">Go-live ready</div>
            </div>

          </div>
          <p className="proposal__cards-note">Total: RM 7,500 · No surprises.</p>
        </div>

        {/* ══════════════════════════════════════════════
            12-WEEK TIMELINE
        ══════════════════════════════════════════════ */}
        <div className="proposal__timeline" ref={timelineRef}>
          <span className="proposal__section-label">12-Week Delivery Plan</span>

          <div className="proposal__tl-track">

            {/* Row 1: dot + pilot badge (consistent height ensures line alignment) */}
            <div className="proposal__tl-step">
              <div className="proposal__tl-badge-slot" />
              <div className="proposal__tl-dot" />
            </div>
            <div className="proposal__tl-step proposal__tl-step--pilot">
              <div className="proposal__tl-badge-slot">
                <span className="proposal__pilot-badge">🇲🇾 Malaysia Pilot by Wk 4</span>
              </div>
              <div className="proposal__tl-dot proposal__tl-dot--accent" />
            </div>
            <div className="proposal__tl-step">
              <div className="proposal__tl-badge-slot" />
              <div className="proposal__tl-dot" />
            </div>
            <div className="proposal__tl-step">
              <div className="proposal__tl-badge-slot" />
              <div className="proposal__tl-dot proposal__tl-dot--end" />
            </div>

          </div>

          {/* Row 2: labels — separate grid so they align 1-to-1 with the dots above */}
          <div className="proposal__tl-labels">
            <div className="proposal__tl-label">
              <span className="proposal__tl-week">Week 1–2</span>
              <span className="proposal__tl-phase">Discover &amp; Plan</span>
            </div>
            <div className="proposal__tl-label">
              <span className="proposal__tl-week">Week 3–6</span>
              <span className="proposal__tl-phase">Core Workspace</span>
            </div>
            <div className="proposal__tl-label">
              <span className="proposal__tl-week">Week 7–10</span>
              <span className="proposal__tl-phase">Sync &amp; Payments</span>
            </div>
            <div className="proposal__tl-label">
              <span className="proposal__tl-week">Week 11–12</span>
              <span className="proposal__tl-phase">Go-live</span>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            CTA
        ══════════════════════════════════════════════ */}
        <div className="proposal__cta" ref={ctaRef}>
          <h2 className="proposal__cta-heading">
            Ready to replace<br />your spreadsheets?
          </h2>
          <p className="proposal__cta-sub">
            No obligation — just 30 minutes to walk through your current process.
          </p>
          <div className="proposal__cta-actions">
            <a
              href="https://wa.me/60177214871"
              target="_blank"
              rel="noopener noreferrer"
              className="proposal__btn proposal__btn--wa"
            >
              {WA_ICON}
              WhatsApp Byron
            </a>
            <a
              href="mailto:aikka1282002@gmail.com"
              className="proposal__btn proposal__btn--email"
            >
              {EMAIL_ICON}
              Send an Email
            </a>
          </div>
          <p className="proposal__cta-contact">+60 17-721 4871 · aikka1282002@gmail.com</p>
        </div>

      </div>
    </section>
  );
}
