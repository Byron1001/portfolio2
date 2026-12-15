import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-statement', {
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-statement', start: 'top 82%' },
      });

      gsap.from('.about-detail', {
        opacity: 0,
        y: 18,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.about-right', start: 'top 78%' },
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about" id="about" ref={aboutRef}>
      <div className="section-header">
        <span className="section-index">01</span>
        <span className="section-label">About</span>
      </div>

      <div className="about-body">
        <div className="about-left">
          <p className="about-statement">
            Building intelligence<br />
            <em>that serves people.</em>
          </p>
        </div>

        <div className="about-right">
          <div className="about-photo about-detail">
            <img src="/images/byron.jpg" alt="Byron Neaw Aik Ka" />
          </div>

          <p className="about-bio about-detail">
            AI Engineer at Ernst &amp; Young Malaysia's Consulting, AI &amp; Data team.
            I build multi-agent systems, LLM pipelines, and ML applications that drive
            real outcomes for enterprise clients. Previously Head of Department at
            Asia Pacific Analytics Club, APU.
          </p>

          <div className="about-tags about-detail">
            <span className="tag tag--accent">AI Engineer · EY Malaysia</span>
            <span className="tag">APU, Kuala Lumpur</span>
            <span className="tag">Jan 2025 – Present</span>
          </div>

          <div className="about-links about-detail">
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
