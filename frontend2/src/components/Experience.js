import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

import './Experience.css';


const I = `${process.env.PUBLIC_URL}/images/icons/`;

const EXPERIENCES = [
  {
    id: 'ey',
    icon: I + 'ey.svg',
    iconBg: '#FFE600',
    role: 'AI Engineer',
    company: 'Ernst & Young Malaysia',
    team: 'Consulting, AI & Data',
    period: 'Jan 2025 – Present · 2+ years',
    current: true,
    highlights: [
      'Build and deploy AI products for enterprise clients — multi-agent systems, LLM pipelines, and document intelligence tools used in live consulting engagements.',
      'Redesigned data ingestion architecture with parallel computing for a large-scale client pipeline, cutting processing time significantly.',
      'Shipped production LLM services for real client traffic — image search, service routing, and AI-generated responses with custom accuracy tuning.',
      'Owned cloud infrastructure end-to-end: AWS Bedrock, Kendra, RDS, Docker, and CI/CD — from first commit to deployed and monitored.',
      'Built microservices communication layer using Redis and NGINX, now handling live requests in a production environment.',
    ],
    stack: ['AutoGen', 'AWS Bedrock', 'AWS Kendra', 'LangChain', 'Docker', 'Redis', 'Python', 'FastAPI'],
  },
  {
    id: 'apac',
    icon: I + 'apac_club.svg',
    iconBg: '#0052FF',
    role: 'Head of Department',
    company: 'Asia Pacific Analytics Club, APU',
    team: 'Public Relations & Marketing',
    period: 'May 2023 – Apr 2024',
    current: false,
    highlights: [
      'Led a 20-person committee across 4 departments — coordinating events, speakers, sponsorships, and marketing for a university tech club.',
      'Ran the club\'s tech talk series from end to end: sourcing industry sponsors, inviting guest speakers, and managing event logistics.',
      'Designed and maintained a cross-channel marketing calendar covering social media, video, booth, and engagement — consistent monthly delivery.',
    ],
    stack: [],
  },
  {
    id: 'um',
    icon: I + 'um_official.png',
    iconBg: '#003580',
    role: 'Master of Artificial Intelligence (In Progress)',
    company: 'Universiti Malaya (UM)',
    team: 'Faculty of Computer Science & Information Technology',
    period: 'Oct 2026 – Jun 2027',
    current: true,
    highlights: [
      'Thesis: "DocTrust AI: Evidence-Grounded and Self-Verifying Detection of Tampered Factual Documents with Hybrid Forensic Agents and a Versioned Perturbation Faithfulness Protocol".',
      'Key result: 0.917 fused detection accuracy on held-out test set (SCD-60); AUROC up to 0.883 per agent — training-free, runs on consumer hardware.',
      'Five research contributions including a versioned Perturbation Faithfulness Protocol (v1.0) with OSF pre-registration and honest negative reporting.',
      'Published reproducible codebase alongside the thesis — locked detection thresholds, manifests, and 45 passing tests.',
    ],
    stack: ['Python', 'Qwen2.5-VL', 'OpenCV', 'PaddleOCR', 'FastAPI', 'Docker'],
  },
  {
    id: 'apu',
    icon: I + 'apu.svg',
    iconBg: '#D63E2A',
    role: 'BSc (Hons) Data Science',
    company: 'Asia Pacific University (APU)',
    team: 'School of Technology',
    period: '2021 – 2024',
    current: false,
    highlights: [
      'Graduated with a degree in Data Science — covering machine learning, deep learning, data engineering, and software systems.',
      'Final-year research: PMC-VQA (medical image Q&A on 227k training pairs) and DietHub (NLP nutrition analysis — live at ingbetic.vercel.app).',
      'Led Public Relations for APU\'s Analytics Club — managing media, events, and sponsorship across a 20-person committee.',
    ],
    stack: ['Python', 'PyTorch', 'TensorFlow', 'SQL', 'Java'],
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
      // Spine draws downward scrubbed to scroll
      gsap.fromTo(spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: spineRef.current,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: 1,
          },
        }
      );

      const items = itemsRef.current.filter(Boolean);
      if (items.length) {
        // Items scrub in individually as they enter viewport
        items.forEach((item) => {
          gsap.fromTo(item,
            { opacity: 0, x: -20 },
            {
              opacity: 1,
              x: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                end: 'top 50%',
                scrub: 0.8,
              },
            }
          );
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
        <h2 className="exp-title">Track Record</h2>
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
            <div className="exp-company-row">
              {exp.icon && (
                <span
                  className="exp-company-icon"
                  style={{ background: exp.iconBg || 'transparent' }}
                >
                  <img src={exp.icon} alt="" aria-hidden="true" />
                </span>
              )}
              <p className="exp-company">
                {exp.company}&nbsp;&middot;&nbsp;{exp.team}
              </p>
            </div>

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
