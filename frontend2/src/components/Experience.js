import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

import './Experience.css';

const I = `${process.env.PUBLIC_URL}/images/icons/`;

const STACK_ICONS = {
  'Python':         'python',
  'PyTorch':        'pytorch',
  'TensorFlow':     'tensorflow',
  'FastAPI':        'fastapi',
  'Docker':         'docker',
  'Redis':          'redis',
  'LangChain':      'langchain',
  'OpenCV':         'opencv',
  'Pandas':         'pandas',
  'React':          'react',
  'TypeScript':     'typescript',
  'Supabase':       'supabase',
  'SQL':            'mysql',
  'Java':           'java',
  'GitHub Actions': 'githubactions',
  'AutoGen':        'autogen',
  'AWS Bedrock':    'aws',
  'AWS Kendra':     'aws',
  'AWS RDS':        'aws',
  'Databricks':     'databricks',
};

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
      'Build and deploy AI products for enterprise clients. Multi-agent systems, LLM pipelines and document intelligence tools running in live consulting engagements.',
      'Redesigned data ingestion architecture with parallel computing for a large-scale client pipeline. Processing time cut significantly.',
      'Shipped production LLM services for real client traffic. Image search, service routing and AI-generated responses with custom accuracy tuning.',
      'Owned cloud infrastructure end to end. AWS Bedrock, Kendra, RDS, Docker and CI/CD from first commit to deployed and monitored.',
      'Built the microservices communication layer using Redis and NGINX. Now handling live requests in a production environment.',
    ],
    stack: ['AutoGen', 'AWS Bedrock', 'AWS Kendra', 'LangChain', 'Docker', 'Redis', 'Python', 'FastAPI'],
  },
  {
    id: 'apac',
    icon: I + 'apac_logo.webp',
    iconBg: 'transparent',
    role: 'Head of Public Relations & Marketing',
    company: 'Asia Pacific Analytics Club (APAC)',
    team: 'Public Relations & Marketing',
    period: 'May 2023 – Apr 2024 · 1 yr',
    current: false,
    highlights: [
      'Responsible for the development and implementation of promising tactics for comprehensive APAC event marketing.',
      'Managed several departments maximizing cooperation, coordinating multi-platform posting and facilitating excellent collaboration and communication.',
      'Added exposure to the event by securing collaborations, sponsorships and inviting prominent speakers.',
      'Developed social media video promotion which was a major factor in the event marketing performance.',
      'Engaged audiences across LinkedIn, Instagram, Teams, Facebook and Discord with compelling captions for effective PR management.',
      'Elevated the online presence of the WorldQuantBrain Hackathon through strategic and engaging posts.',
      'Hosted successful APAC Pizza Night member meet-up and Data Dash hackathon station.',
    ],
    stack: [],
  },
  {
    id: 'um',
    icon: I + 'um_logo.webp',
    iconBg: '#003580',
    role: 'Master of Artificial Intelligence (In Progress)',
    company: 'Universiti Malaya (UM)',
    team: 'Faculty of Computer Science & Information Technology',
    period: 'Oct 2026 – Jun 2027',
    current: true,
    highlights: [
      "Master's thesis is DocTrustAI. An AI system that detects forged documents including invoices, certificates and contracts without any training data.",
      '91.7% detection accuracy on a held-out test set, running entirely on consumer hardware. Five peer-reviewed research contributions.',
      'Multi-agent pipeline with four forensic specialists including ELA, copy-move, JPEG artefact and OCR analysis. Fused by a Qwen2.5-VL verifier and rules engine.',
      'Published reproducible codebase alongside the thesis with locked detection thresholds, manifests and 45 passing tests.',
    ],
    stack: ['Python', 'Qwen2.5-VL', 'OpenCV', 'PaddleOCR', 'FastAPI', 'Docker'],
  },
  {
    id: 'apu',
    icon: I + 'apu_logo.webp',
    iconBg: '#D63E2A',
    role: 'BSc (Hons) Data Science',
    company: 'Asia Pacific University (APU)',
    team: 'School of Technology',
    period: '2021 – 2024',
    current: false,
    highlights: [
      'Graduated with a degree in Data Science covering machine learning, deep learning, data engineering and software systems.',
      'Final-year project built a real-time bimodal sign language recognition and translation system achieving 99.95% accuracy using ResNet-LSTM. Published at IEEE ASYU 2025 in Bursa, Turkey and cited 3 times. Addresses communication barriers for the Deaf and Hard-of-Hearing community.',
      'Led Public Relations for the APU Analytics Club managing media, events and sponsorship across a 20-person committee.',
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
        items.forEach((item) => {
          gsap.fromTo(item,
            { opacity: 0, x: -20, immediateRender: false },
            {
              opacity: 1,
              x: 0,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                once: true,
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
            <div className="exp-company-row">
              {exp.icon && (
                <span
                  className={`exp-company-icon${exp.id !== 'ey' ? ' exp-company-icon--lg' : ''}`}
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
                {exp.stack.map((tag) => {
                  const icon = STACK_ICONS[tag];
                  return (
                    <span key={tag} className="exp-tag">
                      {icon && (
                        <img
                          src={`${I}${icon}.svg`}
                          alt=""
                          aria-hidden="true"
                          className="exp-tag-icon"
                        />
                      )}
                      {tag}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
