import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger'; // registered in App.js — imported here for .refresh() only
import './About.css';


const STATS = [
  { label: 'Years at EY', value: 2, suffix: '+' },
  { label: 'Years in AI', value: 5, suffix: '+' },
  { label: 'Projects shipped', value: 10, suffix: '+' },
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
        <span className="section-label">Profile</span>
      </div>

      <div className="about-body">
        {/* Left: sticky serif statement */}
        <div className="about-left">
          <p className="about-statement" ref={statementRef}>
            Research-grade thinking.<br />
            <em>I build what didn&apos;t exist before.</em>
          </p>
          <div className="about-orgs">
            <img src={`${process.env.PUBLIC_URL}/images/icons/ey_logo.webp`} alt="Ernst & Young" className="about-org-logo about-org-logo--lg" />
            <img src={`${process.env.PUBLIC_URL}/images/icons/um_logo.webp`} alt="Universiti Malaya" className="about-org-logo" />
            <img src={`${process.env.PUBLIC_URL}/images/icons/apu_logo.webp`} alt="Asia Pacific University" className="about-org-logo about-org-logo--lg" />
          </div>
        </div>

        {/* Right: photo + content stack */}
        <div className="about-right">
          <div className="about-photo-wrap" ref={photoWrapRef}>
            <img
              src={`${process.env.PUBLIC_URL}/images/byron_ai.png`}
              alt="Byron Neaw Aik Ka"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `${process.env.PUBLIC_URL}/images/byron.jpg`;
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
            AI Engineer at Ernst &amp; Young Malaysia, building AI products for enterprise clients. AI &amp; Market Research Lead at NextShore. BSc (Hons) in Data Science, Asia Pacific University. Master's candidate at Universiti Malaya.
          </p>

          <div className="about-tags">
            <span className="tag tag--accent">AI Engineer · Ernst &amp; Young</span>
            <span className="tag">MAI · Universiti Malaya</span>
            <span className="tag">AI Lead · NextShore</span>
            <span className="tag">BSc Data Science · APU</span>
          </div>

          <div className="about-links">
            <a
              href="https://www.linkedin.com/in/neaw-aik-ka102802/"
              target="_blank"
              rel="noopener noreferrer"
              className="about-link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn ↗
            </a>
            <a
              href="https://www.researchgate.net/profile/Neaw-Aik-Ka"
              target="_blank"
              rel="noopener noreferrer"
              className="about-link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a12.193 12.193 0 0 0-.351 1.907 31.507 31.507 0 0 0-.07 1.643c0 .745.07 1.573.21 2.479.138.908.356 1.729.654 2.465.298.736.72 1.348 1.263 1.837.544.489 1.228.734 2.054.734.72 0 1.33-.16 1.834-.477s.882-.735 1.133-1.252c.254-.516.398-1.09.434-1.72.038-.628.057-1.293.057-1.994v-1.1h-4.8v1.636h2.65c-.038.628-.196 1.133-.476 1.517-.278.384-.686.577-1.222.577-.608 0-1.065-.243-1.371-.73-.306-.485-.459-1.277-.459-2.374 0-.99.154-1.735.459-2.237.306-.503.763-.754 1.371-.754.47 0 .847.145 1.133.435.284.29.46.667.527 1.133h2.3c-.094-.99-.49-1.78-1.185-2.368C21.46.294 20.605 0 19.586 0zM0 1.093v21.814h7.598c1.254 0 2.344-.175 3.272-.524.928-.349 1.7-.826 2.316-1.43a5.804 5.804 0 0 0 1.397-2.126c.306-.808.459-1.676.459-2.606 0-1.496-.357-2.74-1.07-3.73-.714-.99-1.738-1.627-3.072-1.909 1.1-.394 1.93-.99 2.49-1.788.558-.8.837-1.737.837-2.812 0-.856-.163-1.624-.49-2.303-.326-.68-.789-1.252-1.39-1.72-.6-.465-1.323-.82-2.17-1.065C9.339 1.215 8.4 1.093 7.372 1.093H0zm2.65 2.303h4.372c1.49 0 2.6.311 3.329.933.728.621 1.093 1.516 1.093 2.683 0 1.168-.365 2.063-1.093 2.684-.729.621-1.838.932-3.329.932H2.65V3.396zm0 9.526h4.8c1.584 0 2.775.342 3.573 1.025.798.683 1.197 1.705 1.197 3.065 0 1.36-.399 2.381-1.197 3.065-.798.682-1.989 1.024-3.573 1.024H2.65v-8.18z"/>
              </svg>
              ResearchGate ↗
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="about-link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/neaw-aik-ka102802/overlay/1752095102654/single-media-viewer/?profileId=ACoAADjQUNgB6qId9_196SBo3niJZQnFKhJEbXY"
              target="_blank"
              rel="noopener noreferrer"
              className="about-link about-link--cv"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
              View CV ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
