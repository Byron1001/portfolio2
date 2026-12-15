import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.from('.hero-grid', {
        opacity: 0,
        duration: 1.8,
        ease: 'power2.out',
      });

      tl.from('.hero-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        ease: 'power3.out',
      }, '-=0.8');

      tl.from('.hero-index', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.5,
        ease: 'power3.out',
      }, '-=0.4');

      tl.from('.hero-name-line', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.75,
        stagger: 0.18,
        ease: 'power3.out',
      }, '-=0.2');

      tl.from(['.hero-role', '.hero-scroll'], {
        opacity: 0,
        y: 8,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
      }, '-=0.35');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef} id="home">
      {/* Neural grid panel — Ex Machina */}
      <div className="hero-grid" aria-hidden="true">
        <svg
          className="hero-grid-svg"
          viewBox="0 0 400 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMaxYMid slice"
        >
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={50 * i} x2="400" y2={50 * i}
              stroke="#0052FF" strokeWidth="0.5"
              strokeOpacity={i % 3 === 0 ? '0.18' : '0.08'} />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`v${i}`} x1={50 * i} y1="0" x2={50 * i} y2="600"
              stroke="#0052FF" strokeWidth="0.5"
              strokeOpacity={i % 3 === 0 ? '0.18' : '0.08'} />
          ))}
          <circle cx="200" cy="300" r="4" fill="#0052FF" fillOpacity="0.45" />
          <circle cx="150" cy="200" r="2.5" fill="#0052FF" fillOpacity="0.3" />
          <circle cx="250" cy="400" r="2.5" fill="#0052FF" fillOpacity="0.3" />
          <circle cx="100" cy="350" r="1.5" fill="#0052FF" fillOpacity="0.2" />
          <circle cx="300" cy="150" r="1.5" fill="#0052FF" fillOpacity="0.2" />
          <line x1="150" y1="200" x2="200" y2="300" stroke="#0052FF" strokeWidth="0.75" strokeOpacity="0.22" />
          <line x1="200" y1="300" x2="250" y2="400" stroke="#0052FF" strokeWidth="0.75" strokeOpacity="0.22" />
          <line x1="100" y1="350" x2="200" y2="300" stroke="#0052FF" strokeWidth="0.75" strokeOpacity="0.14" />
          <line x1="200" y1="300" x2="300" y2="150" stroke="#0052FF" strokeWidth="0.75" strokeOpacity="0.14" />
        </svg>
      </div>

      <div className="hero-line" aria-hidden="true" />
      <div className="hero-index mono">00 / Overview</div>

      <div className="hero-content">
        <div className="hero-name">
          <span className="hero-name-line hero-name-line--sans">Byron Neaw</span>
          <span className="hero-name-line hero-name-line--serif">Aik Ka</span>
        </div>
        <p className="hero-role">AI Engineer · Ernst &amp; Young Malaysia</p>
      </div>

      <div className="hero-scroll">
        <span className="hero-scroll-line" aria-hidden="true" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
