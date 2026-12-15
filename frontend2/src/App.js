import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    let rafId = null;
    const onMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
        rafId = null;
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  /* ── Section header GSAP reveal ──────────────────────── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      document.querySelectorAll(
        '.section-header, .exp-header, .projects-header'
      ).forEach((header) => {
        const num   = header.querySelector('.section-index, .exp-number, .projects-index');
        const label = header.querySelector('.section-label, .exp-title, .projects-title');

        if (num)   gsap.set(num,   { opacity: 0, x: -20 });
        if (label) gsap.set(label, { opacity: 0, y: 16 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: header,
            start:   'top 95%',
            once:    true,
          },
        });

        if (num) {
          tl.to(num, {
            opacity:  0.12,
            x:        0,
            duration: 0.65,
            ease:     'power2.out',
          });
        }

        if (label) {
          tl.to(label, {
            opacity:  1,
            y:        0,
            duration: 0.75,
            ease:     'power3.out',
          }, num ? '-=0.45' : 0);
        }
      });
    });

    // Refresh after Hero pin adds its extra scroll height
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => { clearTimeout(t); ctx.revert(); };
  }, []);

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
