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

  /* ── Section header GSAP typing reveal ───────────────── */
  useEffect(() => {
    // Split element text into individual character spans, return spans + cleanup fn
    function splitChars(el) {
      const original = el.textContent;
      el.textContent = '';
      const chars = original.split('').map(char => {
        const s = document.createElement('span');
        s.style.display = 'inline';
        s.style.whiteSpace = 'pre';
        s.textContent = char;
        el.appendChild(s);
        return s;
      });
      return { chars, restore: () => { el.textContent = original; } };
    }

    const restoreFns = [];

    const ctx = gsap.context(() => {
      document.querySelectorAll(
        '.section-header, .exp-header, .projects-header'
      ).forEach((header) => {
        const num   = header.querySelector('.section-index, .exp-number, .projects-index');
        const label = header.querySelector('.section-label, .exp-title, .projects-title');
        if (!num && !label) return;

        // .projects-title changes dynamically with tab — skip char split to avoid React DOM conflict
        const isProjectsHeader = header.classList.contains('projects-header');

        const numSplit   = num   ? splitChars(num)   : null;
        const labelSplit = (!isProjectsHeader && label) ? splitChars(label) : null;
        if (numSplit)   restoreFns.push(numSplit.restore);
        if (labelSplit) restoreFns.push(labelSplit.restore);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger:            header,
            start:              'top 90%',
            end:                'top 30%',
            scrub:              0.8,
            invalidateOnRefresh: true,
          },
        });

        const numOpacity = window.innerWidth <= 768 ? 0.8 : 0.6;

        if (numSplit) {
          tl.fromTo(numSplit.chars,
            { opacity: 0 },
            { opacity: numOpacity, duration: 0.1, stagger: 0.1, ease: 'none' },
            0
          );
        }

        if (labelSplit) {
          tl.fromTo(labelSplit.chars,
            { opacity: 0 },
            { opacity: 1, duration: 0.1, stagger: 0.05, ease: 'none' },
            0.3
          );
        } else if (label) {
          // Simple fade for dynamic labels (projects-title)
          tl.fromTo(label,
            { opacity: 0 },
            { opacity: 1, duration: 0.3, ease: 'none' },
            0.3
          );
        }
      });
    });

    const t1 = setTimeout(() => ScrollTrigger.refresh(), 500);
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1200);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('load', onLoad);
      ctx.revert();
      restoreFns.forEach(fn => fn());
    };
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
