import React from 'react';
import './Footer.css';

const NAV = [
  { label: 'About',      href: '#about'      },
  { label: 'Experience', href: '#experience'  },
  { label: 'Skills',     href: '#skills'      },
  { label: 'Projects',   href: '#projects'    },
  { label: 'Contact',    href: '#contact'     },
];

const SOCIAL = [
  { label: 'LinkedIn',   href: 'https://www.linkedin.com/in/neaw-aik-ka102802/' },
  { label: 'GitHub',     href: 'https://github.com/Byron1001'                   },
  { label: 'HuggingFace',href: 'https://huggingface.co/ziq'                     },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* Top grid */}
        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand">
            <span className="footer-logo">BN</span>
            <p className="footer-tagline">
              AI Engineer · Ernst &amp; Young Malaysia<br />
              <span className="footer-tagline-sub">Master's Researcher · Universiti Malaya</span>
            </p>
            <p className="footer-desc">
              Enterprise AI. Research-grade. Production-ready.
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <span className="footer-col-title">Navigation</span>
            <ul className="footer-links">
              {NAV.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="footer-link">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="footer-col">
            <span className="footer-col-title">Connect</span>
            <ul className="footer-links">
              {SOCIAL.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="footer-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label} ↗
                  </a>
                </li>
              ))}
            </ul>
            <div className="footer-contact-links">
              <a href="mailto:aikka1282002@gmail.com" className="footer-email">
                aikka1282002@gmail.com
              </a>
              <a href="https://wa.me/60177214871" className="footer-whatsapp" target="_blank" rel="noopener noreferrer">
                +60 17 7214 871
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <span className="footer-copy">
            © 2026 Byron Neaw Aik Ka · Kuala Lumpur, Malaysia
          </span>
          <button className="footer-top-btn" onClick={scrollTop} aria-label="Back to top">
            ↑ Back to top
          </button>
        </div>

      </div>
    </footer>
  );
}
