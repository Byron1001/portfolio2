import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Hero.css';


// ── Role cycling data ──────────────────────────────────────────────────────
const ROLES = [
  'AI Engineer · Ernst & Young Malaysia',
  'Full-Stack & ML Engineer',
  'LLM Systems · Automation · Cloud',
];

// ── Neural grid: nodes + edges ─────────────────────────────────────────────
// 24 nodes scattered across a 600×900 viewBox, weight-biased toward center
const NODES = [
  /* top sparse */
  { x: 120, y:  90, r: 2.0, type: 'dim'    }, // 0
  { x: 360, y:  60, r: 3.0, type: 'normal' }, // 1
  { x: 540, y: 120, r: 2.0, type: 'dim'    }, // 2
  /* upper-mid */
  { x:  60, y: 210, r: 2.5, type: 'normal' }, // 3
  { x: 240, y: 180, r: 3.5, type: 'active' }, // 4
  { x: 420, y: 210, r: 3.0, type: 'normal' }, // 5
  { x: 555, y: 270, r: 2.0, type: 'dim'    }, // 6
  /* central hub */
  { x: 150, y: 330, r: 3.0, type: 'normal' }, // 7
  { x: 330, y: 300, r: 5.0, type: 'hero'   }, // 8  ← main hub
  { x: 510, y: 330, r: 3.0, type: 'normal' }, // 9
  /* mid-lower */
  { x:  60, y: 450, r: 2.0, type: 'dim'    }, // 10
  { x: 210, y: 420, r: 3.5, type: 'active' }, // 11
  { x: 420, y: 450, r: 4.0, type: 'active' }, // 12
  { x: 570, y: 390, r: 2.0, type: 'dim'    }, // 13
  /* lower-mid */
  { x: 150, y: 540, r: 2.5, type: 'normal' }, // 14
  { x: 360, y: 570, r: 3.5, type: 'active' }, // 15
  { x: 510, y: 510, r: 2.5, type: 'normal' }, // 16
  /* low */
  { x:  90, y: 660, r: 2.0, type: 'dim'    }, // 17
  { x: 270, y: 660, r: 3.0, type: 'normal' }, // 18
  { x: 450, y: 690, r: 3.0, type: 'normal' }, // 19
  { x: 570, y: 630, r: 2.0, type: 'dim'    }, // 20
  /* bottom */
  { x: 180, y: 780, r: 2.0, type: 'dim'    }, // 21
  { x: 390, y: 810, r: 2.5, type: 'normal' }, // 22
  { x: 540, y: 750, r: 2.0, type: 'dim'    }, // 23
];

const EDGES = [
  [0,1],[1,2],[1,4],
  [0,3],[3,4],[3,7],
  [2,5],[4,5],[5,6],[5,8],[5,9],
  [6,9],[4,8],
  [7,8],[8,9],[8,11],[8,12],
  [9,12],[9,13],
  [10,11],[11,12],[11,14],[11,15],
  [12,15],[12,16],
  [14,15],[15,16],[15,18],[15,19],
  [16,19],[16,20],
  [17,18],[18,19],[18,22],
  [19,22],[19,23],[20,23],
  [21,22],[22,23],
];

// ── NeuralGrid SVG ─────────────────────────────────────────────────────────
function NeuralGrid() {
  return (
    <svg
      viewBox="0 0 600 900"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        {/* Subtle base grid pattern */}
        <pattern id="ngGrid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path
            d="M 60 0 L 0 0 0 60"
            fill="none"
            stroke="rgba(0,82,255,0.07)"
            strokeWidth="0.5"
          />
        </pattern>
        {/* Glow for the main hub node */}
        <radialGradient id="ngHeroGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="rgba(0,82,255,0.14)" />
          <stop offset="100%" stopColor="rgba(0,82,255,0)"    />
        </radialGradient>
        {/* Soft glow for active nodes */}
        <radialGradient id="ngActiveGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="rgba(0,82,255,0.07)" />
          <stop offset="100%" stopColor="rgba(0,82,255,0)"    />
        </radialGradient>
      </defs>

      {/* Background grid */}
      <rect width="600" height="900" fill="url(#ngGrid)" />

      {/* Edges */}
      {EDGES.map(([from, to], i) => {
        const a = NODES[from];
        const b = NODES[to];
        return (
          <line
            key={i}
            x1={a.x} y1={a.y}
            x2={b.x} y2={b.y}
            stroke="rgba(0,82,255,0.15)"
            strokeWidth="0.75"
          />
        );
      })}

      {/* Nodes */}
      {NODES.map((node, i) => {
        const isHero   = node.type === 'hero';
        const isActive = node.type === 'active';
        const isDim    = node.type === 'dim';

        return (
          <g key={i}>
            {/* Outer glow rings */}
            {isHero && (
              <circle
                cx={node.x} cy={node.y}
                r={node.r * 5.5}
                fill="url(#ngHeroGlow)"
              />
            )}
            {isActive && (
              <circle
                cx={node.x} cy={node.y}
                r={node.r * 3.5}
                fill="url(#ngActiveGlow)"
              />
            )}
            {/* Core dot */}
            <circle
              cx={node.x} cy={node.y}
              r={node.r}
              fill={
                isHero   ? 'rgba(0,82,255,0.90)' :
                isActive ? 'rgba(0,82,255,0.68)' :
                isDim    ? 'rgba(0,82,255,0.12)' :
                           'rgba(0,82,255,0.30)'
              }
              stroke={isHero || isActive ? 'none' : 'rgba(0,82,255,0.30)'}
              strokeWidth={isHero || isActive ? 0 : '0.6'}
            />
          </g>
        );
      })}
    </svg>
  );
}

// ── Hero component ─────────────────────────────────────────────────────────
export default function Hero() {
  const heroRef    = useRef(null);
  const gridRef    = useRef(null);
  const lineRef    = useRef(null);
  const labelRef   = useRef(null);
  const name1Ref   = useRef(null);
  const name2Ref   = useRef(null);
  const roleRef    = useRef(null);
  const taglineRef = useRef(null);
  const ctasRef    = useRef(null);
  const scrollRef  = useRef(null);
  const roleIdxRef = useRef(0);
  const isScrollingRef = useRef(false);

  useEffect(() => {
    const ctaItems = ctasRef.current ? Array.from(ctasRef.current.children) : [];

    const ctx = gsap.context(() => {
      // ── Initial states (prevent flash before animation) ──────────────────
      gsap.set(gridRef.current,     { opacity: 0 });
      gsap.set(lineRef.current,     { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(labelRef.current,    { clipPath: 'inset(0 100% 0 0)' });
      gsap.set(name1Ref.current,    { clipPath: 'inset(0 100% 0 0)' });
      gsap.set(name2Ref.current,    { clipPath: 'inset(0 100% 0 0)' });
      gsap.set(roleRef.current,     { opacity: 0, y: 8, clipPath: 'inset(0 0% 0 0)' });
      gsap.set(taglineRef.current,  { opacity: 0, y: 8 });
      gsap.set(ctaItems,            { opacity: 0, y: 12 });
      gsap.set(scrollRef.current,   { opacity: 0 });

      // ── Entrance timeline ─────────────────────────────────────────────────
      const tl = gsap.timeline({ delay: 0.05 });

      tl
        // 1. Neural grid fades in
        .to(gridRef.current, {
          opacity: 1, duration: 1.0, ease: 'power2.inOut',
        })
        // 2. Ruled line scaleX 0 → 1
        .to(lineRef.current, {
          scaleX: 1, duration: 0.9, ease: 'power3.inOut',
        }, '-=1.4')
        // 3. Top-right label wipes in
        .to(labelRef.current, {
          clipPath: 'inset(0 0% 0 0)', duration: 0.65, ease: 'power3.out',
        }, '-=0.7')
        // 4. Name line 1 wipes in
        .to(name1Ref.current, {
          clipPath: 'inset(0 0% 0 0)', duration: 0.75, ease: 'power3.out',
        }, '-=0.4')
        // 5. Name line 2 wipes in (staggered 0.18s)
        .to(name2Ref.current, {
          clipPath: 'inset(0 0% 0 0)', duration: 0.75, ease: 'power3.out',
        }, '-=0.57')
        // 6. Role text
        .to(roleRef.current, {
          opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
        }, '-=0.3')
        // 7. Tagline
        .to(taglineRef.current, {
          opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
        }, '-=0.4')
        // 8. CTA buttons staggered
        .to(ctaItems, {
          opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.1,
        }, '-=0.35')
        // 9. Scroll indicator
        .to(scrollRef.current, {
          opacity: 1, duration: 0.5, ease: 'power2.out',
        }, '-=0.3');

      // ── Scrollytelling: pin hero + chapter transitions ─────────────────
      const chapters = [
        'AI Engineer · Ernst & Young Malaysia',
        'Researcher · Universiti Malaya',
        'Available for Projects · KL, Malaysia',
      ];

      const storyTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'bottom bottom',
          end: '+=400',
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          onToggle: (self) => { isScrollingRef.current = self.isActive; },
        },
      });

      storyTl
        .to(roleRef.current, { opacity: 0, y: -10, duration: 0.5 })
        .call(() => { if (roleRef.current) roleRef.current.textContent = chapters[1]; })
        .to(roleRef.current, { opacity: 1, y: 0, duration: 0.5 })
        .to(roleRef.current, { opacity: 0, y: -10, duration: 0.5 }, '+=0.5')
        .call(() => { if (roleRef.current) roleRef.current.textContent = chapters[2]; })
        .to(roleRef.current, { opacity: 1, y: 0, duration: 0.5 });
    }, heroRef);

    // ── Role cycling (every 3s, clip-path wipe swap) ──────────────────────
    const cycleRole = () => {
      if (isScrollingRef.current) return; // skip while hero is pinned
      const nextIdx = (roleIdxRef.current + 1) % ROLES.length;
      roleIdxRef.current = nextIdx;

      // Exit: wipe right edge inward → text erased right-to-left
      gsap.to(roleRef.current, {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.42,
        ease: 'power3.in',
        onComplete: () => {
          if (!roleRef.current) return;
          roleRef.current.textContent = ROLES[nextIdx];
          // Enter: right edge grows outward → text revealed left-to-right
          gsap.fromTo(
            roleRef.current,
            { clipPath: 'inset(0 100% 0 0)' },
            { clipPath: 'inset(0 0% 0 0)', duration: 0.42, ease: 'power3.out' }
          );
        },
      });
    };

    const intervalId = setInterval(cycleRole, 3000);

    return () => {
      clearInterval(intervalId);
      // eslint-disable-next-line react-hooks/exhaustive-deps
      const roleEl = roleRef.current;
      if (roleEl) gsap.killTweensOf(roleEl);
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero" ref={heroRef} id="home">

      {/* ── Neural grid panel (right 45%) ── */}
      <div className="hero-grid" ref={gridRef} aria-hidden="true">
        <NeuralGrid />
      </div>

      {/* ── Top-right mono label ── */}
      <span className="hero-label" ref={labelRef}>
        Open to freelance projects&nbsp;·&nbsp;KL, Malaysia
      </span>

      {/* ── Full-width horizontal rule at ~38% height ── */}
      <div className="hero-rule" ref={lineRef} aria-hidden="true" />

      {/* ── Bottom-left primary content ── */}
      <div className="hero-content">
        <div className="hero-name">
          <h1 className="hero-name-primary" ref={name1Ref}>Byron Neaw</h1>
          <h1 className="hero-name-secondary" ref={name2Ref}>Aik Ka</h1>
        </div>

        <span className="hero-role" ref={roleRef}>{ROLES[0]}</span>

        <p className="hero-tagline" ref={taglineRef}>
          I turn messy processes into software that actually works.
        </p>

        <div className="hero-ctas" ref={ctasRef}>
          <a href="#experience" className="btn-secondary">View Work ↓</a>
          <a href="#contact"  className="btn-primary"  >Get in touch →</a>
        </div>
      </div>

      {/* ── Scroll indicator (bottom-right) ── */}
      <div className="hero-scroll" ref={scrollRef} aria-hidden="true">
        <div className="hero-scroll-line" />
        <span className="hero-scroll-text">Scroll</span>
      </div>

    </section>
  );
}
