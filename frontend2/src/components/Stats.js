import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Stats.css';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 0.997,  label: 'R² Score',       context: 'UHI prediction — EY Challenge top-20',      prefix: '',    suffix: '',  decimals: 3 },
  { value: 0.883,  label: 'AUROC',           context: 'DocTrustAI document tampering detection',   prefix: '',    suffix: '',  decimals: 3 },
  { value: 80,     label: 'Staff Hours',     context: 'Freed monthly with IK Compass (scenario)',  prefix: '',    suffix: '+', decimals: 0 },
  { value: 7500,   label: 'Project Budget',  context: 'IK Compass fixed price vs RM 30k+ agency', prefix: 'RM ', suffix: '',  decimals: 0 },
  { value: 227000, label: 'Training Pairs',  context: 'Medical VQA dataset — PMC-VQA SOTA',        prefix: '',    suffix: '+', decimals: 0 },
  { value: 11,     label: 'Modules',         context: 'Phase 1 scope — IK Compass delivery',       prefix: '',    suffix: '',  decimals: 0 },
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
      const items = gsap.utils.toArray('.stat-item', sectionRef.current);
      gsap.set(items, { opacity: 0, y: 24 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 85%',
        once: true,
        onEnter() {
          // Fade in staggered first
          gsap.to(items, {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
          });

          // Count up each number, staggered to match fade-in
          STATS.forEach((stat, i) => {
            const el = numRefs.current[i];
            if (!el) return;
            const proxy = { val: 0 };
            gsap.to(proxy, {
              val: stat.value,
              duration: 1.5,
              delay: i * 0.08,
              ease: 'power2.out',
              onUpdate() {
                el.textContent =
                  stat.prefix + fmt(proxy.val, stat.decimals) + stat.suffix;
              },
            });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="stats-section" ref={sectionRef} aria-label="Key metrics">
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
