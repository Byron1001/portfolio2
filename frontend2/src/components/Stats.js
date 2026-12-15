import React, { useEffect, useRef } from 'react';
import './Stats.css';

const STATS = [
  {
    value: 5,
    label: 'Years in AI',
    context: 'Python, ML/AI, full-stack development since 2019',
    prefix: '',
    suffix: '+',
  },
  {
    value: 2,
    label: 'Years at EY',
    context: 'AI Engineer, Consulting AI & Data, Kuala Lumpur',
    prefix: '',
    suffix: '+',
  },
  {
    value: 13,
    label: 'Projects shipped',
    context: 'Research, full-stack apps, live products, open source',
    prefix: '',
    suffix: '',
  },
  {
    value: 6,
    label: 'Papers citing work',
    context: 'Academic citations — NLP datasets used in published research',
    prefix: '',
    suffix: '+',
  },
];

function countUp(el, target, suffix, prefix, delay = 0) {
  const DURATION = 1600;
  setTimeout(() => {
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      el.textContent = prefix + Math.round(eased * target) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, delay);
}

export default function Stats() {
  const sectionRef = useRef(null);
  const numRefs   = useRef([]);
  const fired     = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired.current) {
          fired.current = true;
          STATS.forEach((stat, i) => {
            const el = numRefs.current[i];
            if (el) countUp(el, stat.value, stat.suffix, stat.prefix, i * 120);
          });
        }
      },
      { threshold: 0.35 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" id="stats" ref={sectionRef} aria-label="Key metrics">
      <p className="stats-eyebrow">The numbers speak.</p>
      <div className="stats-container">
        <div className="stats-grid">
          {STATS.map((stat, i) => (
            <article className="stat-item" key={i}>
              <div
                className="stat-number"
                ref={el => { numRefs.current[i] = el; }}
                aria-label={`${stat.prefix}${stat.value}${stat.suffix} ${stat.label}`}
              >
                {stat.prefix}0{stat.suffix}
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
