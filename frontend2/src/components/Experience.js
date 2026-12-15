import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    id: 1,
    period: 'Jan 2025 – Present',
    current: true,
    role: 'AI Engineer',
    company: 'Ernst & Young Malaysia',
    team: 'Consulting, AI & Data',
    highlights: [
      'Built multi-agent systems using AutoGen for generative tasks, automation, and context-aware knowledge retrieval across enterprise workflows.',
      'Developed optimized data ingestion pipelines with parallel computing — significantly reducing document processing latency at scale.',
      'Engineered LLM-based services for image search, service routing, and customized response generation with accuracy tuning.',
      'Integrated AWS RDS, Kendra, Bedrock, CodeCommit, CodePipeline, and Docker into secure, scalable AI-driven applications.',
      'Applied Redis for high-speed caching and inter-service communication in NGINX + Docker microservices environments.',
    ],
    stack: ['AutoGen', 'AWS Bedrock', 'AWS Kendra', 'Redis', 'Docker', 'NGINX', 'LangChain', 'Python', 'FastAPI'],
  },
  {
    id: 2,
    period: 'May 2023 – Apr 2024',
    current: false,
    role: 'Head of Department',
    company: 'Asia Pacific Analytics Club, APU',
    team: 'Public Relations & Marketing',
    highlights: [
      'Designed and executed event marketing plans across 4 channels for 20+ committee members.',
      'Built integrated calendar coordinating marketing initiatives across 4 departments, enabling precise scheduling.',
      "Secured sponsorships and invited prominent speakers for the club's tech talk series.",
    ],
    stack: [],
  },
];

const MOBILE_SHOW = 2;

export default function Experience() {
  const sectionRef = useRef(null);
  const spineRef = useRef(null);
  const itemsRef = useRef([]);
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Spine draws downward on scroll
      gsap.from(spineRef.current, {
        scaleY: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: spineRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      const items = itemsRef.current.filter(Boolean);
      if (items.length) {
        // Items slide in staggered from left
        gsap.from(items, {
          x: -20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: items[0],
            start: 'top 85%',
            once: true,
          },
        });

        // Tech tags fade in after each parent item
        items.forEach((item) => {
          const tags = item.querySelectorAll('.exp-tag');
          if (!tags.length) return;
          gsap.from(tags, {
            opacity: 0,
            y: 6,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              once: true,
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggle = (id) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section className="experience" ref={sectionRef} id="experience">
      <div className="exp-header">
        <span className="exp-number">02</span>
        <h2 className="exp-title">Experience</h2>
      </div>

      <div className="exp-timeline">
        <div className="exp-spine" ref={spineRef} />

        {EXPERIENCES.map((exp, i) => (
          <div
            key={exp.id}
            className="exp-item"
            ref={(el) => { itemsRef.current[i] = el; }}
          >
            <div className={`exp-dot${exp.current ? ' exp-dot--current' : ''}`} />

            <div className="exp-meta">
              <span className="exp-period">{exp.period}</span>
              {exp.current && <span className="exp-badge">Current</span>}
            </div>

            <h3 className="exp-role">{exp.role}</h3>
            <p className="exp-company">
              {exp.company}&nbsp;&middot;&nbsp;{exp.team}
            </p>

            <ul className="exp-highlights">
              {exp.highlights.map((h, idx) => (
                <li
                  key={idx}
                  className={
                    !expanded[exp.id] && idx >= MOBILE_SHOW
                      ? 'exp-highlight-item exp-highlight-item--hidden'
                      : 'exp-highlight-item'
                  }
                >
                  <span className="exp-dash" aria-hidden="true">—</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {exp.highlights.length > MOBILE_SHOW && (
              <button
                className="exp-toggle"
                onClick={() => toggle(exp.id)}
                aria-expanded={!!expanded[exp.id]}
              >
                {expanded[exp.id]
                  ? 'Show less ↑'
                  : `Show ${exp.highlights.length - MOBILE_SHOW} more ↓`}
              </button>
            )}

            {exp.stack.length > 0 && (
              <div className="exp-stack">
                {exp.stack.map((tag) => (
                  <span key={tag} className="exp-tag">{tag}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
