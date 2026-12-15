import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';


const STATS = [
  { value: 1, suffix: '+', label: 'Years at EY' },
  { value: 5, suffix: '+', label: 'AI Projects Shipped' },
  { value: 3, suffix: '+', label: 'AI Systems in Production' },
];

export default function About() {
  const sectionRef   = useRef(null);
  const statementRef = useRef(null);
  const photoWrapRef = useRef(null);
  const statsRef     = useRef(null);
  const statNumRefs  = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Statement: scale + opacity reveal
      gsap.fromTo(
        statementRef.current,
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          immediateRender: false, // don't set opacity:0 on mount — stays visible if trigger never fires
          scrollTrigger: {
            trigger: statementRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Photo: clip-path wipe from bottom
      gsap.fromTo(
        photoWrapRef.current,
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: photoWrapRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Stats: count-up, staggered
      STATS.forEach((stat, i) => {
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: stat.value,
          duration: 1.5,
          delay: i * 0.15,
          ease: 'power2.out',
          snap: { snapTo: 1 },
          onUpdate() {
            const el = statNumRefs.current[i];
            if (el) el.textContent = Math.round(proxy.val) + stat.suffix;
          },
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      });

      // Bio, tags, links: staggered fade-up
      const fadeEls = sectionRef.current?.querySelectorAll(
        '.about-bio, .about-tags, .about-links'
      );
      if (fadeEls?.length) {
        gsap.fromTo(
          fadeEls,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: fadeEls[0],
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

    }, sectionRef);

    // Re-evaluate trigger positions after layout settles (handles hash/direct navigation)
    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { cancelAnimationFrame(rafId); ctx.revert(); };
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="section-header">
        <span className="section-index">01</span>
        <span className="section-label">About</span>
      </div>

      <div className="about-body">
        {/* Left: sticky serif statement */}
        <div className="about-left">
          <p className="about-statement" ref={statementRef}>
            Building intelligence that makes it to production.
          </p>
        </div>

        {/* Right: photo + content stack */}
        <div className="about-right">
          <div className="about-photo-wrap" ref={photoWrapRef}>
            <img
              src="/images/byron.jpg"
              alt="Byron Neaw Aik Ka"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/images/byron_ai.png';
              }}
            />
          </div>

          <div className="about-stats" ref={statsRef}>
            {STATS.map((stat, i) => (
              <div className="about-stat" key={stat.label}>
                <span
                  className="about-stat__num"
                  ref={(el) => { statNumRefs.current[i] = el; }}
                >
                  {`0${stat.suffix}`}
                </span>
                <span className="about-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>

          <p className="about-bio">
            AI Engineer at Ernst &amp; Young Malaysia's Consulting, AI &amp; Data team.
            I build multi-agent systems, LLM pipelines, and production ML applications
            for enterprise clients. Previously led Public Relations at Asia Pacific
            Analytics Club, APU.
          </p>

          <div className="about-tags">
            <span className="tag tag--accent">AI Engineer · EY Malaysia</span>
            <span className="tag">APU, Kuala Lumpur</span>
            <span className="tag">Available for Projects</span>
          </div>

          <div className="about-links">
            <a
              href="https://www.linkedin.com/in/neaw-aik-ka102802/"
              target="_blank"
              rel="noopener noreferrer"
              className="about-link"
            >
              LinkedIn →
            </a>
            <a
              href="https://github.com/Byron1001"
              target="_blank"
              rel="noopener noreferrer"
              className="about-link"
            >
              GitHub →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
