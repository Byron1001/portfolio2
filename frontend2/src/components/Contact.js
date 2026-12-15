import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const contactRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-heading', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-heading', start: 'top 85%' },
      });

      gsap.from(['.contact-email', '.contact-social'], {
        opacity: 0,
        y: 10,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.contact-email', start: 'top 90%' },
      });
    }, contactRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="contact" id="contact" ref={contactRef}>
      <div className="section-header">
        <span className="section-index">05</span>
        <span className="section-label">Contact</span>
      </div>

      <div className="contact-body">
        <p className="contact-heading">
          Let's build something<br />
          <em>intelligent together.</em>
        </p>
        <a href="mailto:aikka1282002@gmail.com" className="contact-email">
          aikka1282002@gmail.com
        </a>
        <div className="contact-social">
          <a
            href="https://www.linkedin.com/in/neaw-aik-ka102802/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/Byron1001"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </div>

        <div className="contact-github">
          <p className="contact-github-label">GitHub Activity</p>
          <img
            src="https://ghchart.rshah.org/0052FF/Byron1001"
            alt="Byron's GitHub contributions over the past year"
            className="contact-github-chart"
          />
        </div>
      </div>

      <div className="contact-footer">
        <span>© 2026 Byron Neaw Aik Ka</span>
        <span>Kuala Lumpur, Malaysia</span>
      </div>
    </section>
  );
}
