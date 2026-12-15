import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Stats.css';


const STATS = [
  {
    value: 5,
    label: 'Years in AI',
    context: 'Python, ML/AI, full-stack development since 2019',
    prefix: '',
    suffix: '+',
    decimals: 0,
  },
  {
    value: 2,
    label: 'Years at EY',
    context: 'AI Engineer, Consulting AI & Data, Kuala Lumpur',
    prefix: '',
    suffix: '+',
    decimals: 0,
  },
  {
    value: 13,
    label: 'Projects shipped',
    context: 'Research, full-stack apps, live products, open source',
    prefix: '',
    suffix: '',
    decimals: 0,
  },
  {
    value: 6,
    label: 'Papers citing work',
    context: 'Academic citations — NLP datasets used in published research',
    prefix: '',
    suffix: '+',
    decimals: 0,
  },
];

function fmt(val, decimals) {
  if (decimals > 0) return val.toFixed(decimals);
  return Math.round(val).toLocaleString('en-US');
}

export default function Stats() {
  const sectionRef = useRef(null);
  const numRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in items (time-based, quick)
      gsap.from(numRefs.current, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      });

      // Scrub numbers to scroll position
      STATS.forEach((stat, i) => {
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: stat.value,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'bottom 30%',
            scrub: 1.5,
          },
          onUpdate: () => {
            const el = numRefs.current[i];
            if (el) el.textContent = stat.prefix + fmt(proxy.val, stat.decimals) + stat.suffix;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="stats-section" id="stats" ref={sectionRef} aria-label="Key metrics">
      <p className="stats-eyebrow">By the numbers</p>
      <div className="stats-container">
        <div className="stats-grid">
          {STATS.map((stat, i) => (
            <article className="stat-item" key={i}>
              <div
                className="stat-number"
                ref={el => { numRefs.current[i] = el; }}
                aria-label={`${stat.prefix}${fmt(stat.value, stat.decimals)}${stat.suffix} ${stat.label}`}
              >
                {stat.prefix + fmt(stat.value, stat.decimals) + stat.suffix}
              </div>
              <p className="stat-label">{stat.label}</p>
              <p className="stat-context">{stat.context}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
