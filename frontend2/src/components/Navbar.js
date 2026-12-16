import React, { useEffect, useState } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Profile',    href: '#about'      },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack',      href: '#skills'     },
  { label: 'Projects',   href: '#projects'   },
  { label: "Let's Talk", href: '#contact'    },
];

const SECTION_IDS = ['about', 'experience', 'skills', 'projects', 'contact'];

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false);
  const [activeSection,  setActiveSection]  = useState('');
  const [menuOpen,       setMenuOpen]       = useState(false);

  // ── Frosted glass on scroll ──────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Active section via IntersectionObserver ──────────
  useEffect(() => {
    const visibility = {};
    const observers = [];

    SECTION_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          visibility[id] = entry.isIntersecting;
          // first visible section in document order wins
          const active = SECTION_IDS.find(sid => visibility[sid]);
          if (active) setActiveSection(active);
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
      );

      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(obs => obs.disconnect());
  }, []);

  // ── Prevent body scroll when overlay is open ────────
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);
  const isActive = href => activeSection === href.replace('#', '');

  return (
    <>
      <nav
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="navbar__inner">
          {/* Logo */}
          <a href="#home" className="navbar__logo" aria-label="Byron Neaw — home">
            BN
          </a>

          {/* Desktop links — absolutely centred */}
          <ul className="navbar__links" >
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`navbar__link${isActive(href) ? ' navbar__link--active' : ''}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + hamburger */}
          <div className="navbar__right">
            <a href="#contact" className="navbar__cta">
              Start a Project
            </a>
            <button
              className={`navbar__hamburger${menuOpen ? ' hamburger--open' : ''}`}
              onClick={() => setMenuOpen(o => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <svg className="hamburger-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <line className="hb-line hb-line-1" x1="2" y1="5" x2="18" y2="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line className="hb-line hb-line-2" x1="2" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line className="hb-line hb-line-3" x1="2" y1="15" x2="18" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      <div
        className={`navbar__overlay${menuOpen ? ' navbar__overlay--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!menuOpen}
      >
        <ul className="navbar__overlay-links" >
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className={`navbar__overlay-link${isActive(href) ? ' navbar__overlay-link--active' : ''}`}
                onClick={close}
                tabIndex={menuOpen ? 0 : -1}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="navbar__overlay-cta"
              onClick={close}
              tabIndex={menuOpen ? 0 : -1}
            >
              Start a Project
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
