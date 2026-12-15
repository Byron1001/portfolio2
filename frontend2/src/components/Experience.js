import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Experience.css';


const EXPERIENCES = [
  {
    id: 'ey',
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
    id: 'nextshore',
    role: 'AI & Market Research Lead',
    company: 'NextShore (新岸)',
    team: 'Malaysia–China Expansion Consulting',
    period: '2024 – Present',
    current: true,
    highlights: [
      'Co-leads AI solutions and market intelligence at a Malaysia–China cross-border consulting firm, helping Chinese companies establish a Malaysian presence.',
      'Contributes technical AI capability to business expansion projects — market analysis, opportunity identification, and digital solution design.',
      'Works in a multilingual, cross-cultural team (EN · ZH · MY · 粤) alongside specialists in strategy, partnerships, and brand.',
    ],
    stack: ['Python', 'AI Analysis', 'Market Research'],
  },
  {
    id: 'um',
    role: 'Master of Artificial Intelligence (In Progress)',
    company: 'Universiti Malaya (UM)',
    team: 'Faculty of Computer Science & Information Technology',
    period: 'Oct 2026 – Jun 2027',
    current: true,
    highlights: [
      'Thesis: "DocTrust AI: Evidence-Grounded and Self-Verifying Detection of Tampered Factual Documents with Hybrid Forensic Agents and a Versioned Perturbation Faithfulness Protocol".',
      'Key result: 0.917 fused detection accuracy on held-out test set (SCD-60); AUROC up to 0.883 per agent — training-free, runs on consumer hardware.',
      'Five research contributions including a versioned Perturbation Faithfulness Protocol (v1.0) with OSF pre-registration and honest negative reporting.',
      'Code, locked thresholds, manifests, and 45 passing tests released alongside the report.',
    ],
    stack: ['Python', 'Qwen2.5-VL', 'OpenCV', 'PaddleOCR', 'FastAPI', 'Docker'],
  },
  {
    id: 'apu',
    role: 'BSc (Hons) Artificial Intelligence',
    company: 'Asia Pacific University (APU)',
    team: 'School of Technology',
    period: '2021 – 2024',
    current: false,
    highlights: [
      'Graduated with a degree in Artificial Intelligence — covering machine learning, deep learning, data engineering, and software systems.',
      'Final year projects included medical VQA research (PMC-VQA) and NLP-based nutrition analysis (DietHub), both published on GitHub.',
      'Active member of the Analytics Club — eventually promoted to Head of Department for Public Relations.',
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
