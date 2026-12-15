import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: '01',
    name: 'DocTrustAI',
    year: '2025',
    description:
      'Multi-agent AI pipeline detecting document tampering via forensic signals (ELA, copy-move, DCT histogram) and VLM verification using Qwen2.5-VL-7B. Fusion rule combines forensic + VLM verdicts. AUROC up to 0.883 on individual agents.',
    metric: 'AUROC 0.883',
    tags: ['Python', 'FastAPI', 'Docker', 'OpenCV', 'Qwen2.5-VL'],
    link: 'https://github.com/Byron1001/DocTrustAI',
    image: '/images/projects/doctrust.png',
    badge: 'Research',
  },
  {
    id: '02',
    name: 'DietHub-NLP',
    year: '2024',
    description:
      'Edge-deployed NLP: fine-tuned DistilBERT for sugar estimation (regression loss 0.069), exported to ONNX int8 for client-side inference. Llama 2 7B via Ollama generates health explanations. XAI: SHAP, LIME, CAPTUM.',
    metric: 'Loss 0.069',
    tags: ['HuggingFace', 'ONNX', 'Next.js', 'FastAPI', 'SHAP'],
    link: 'https://github.com/Byron1001/DietHub-NLP',
    image: '/images/projects/diethub.png',
    badge: 'Full-Stack',
  },
  {
    id: '03',
    name: 'UHI Index · EY Challenge',
    year: '2024',
    description:
      'Urban Heat Island prediction from Sentinel-2 & Landsat-8 satellite imagery. Extra Trees Regressor achieved R² ≈ 0.997 near-zero MSE. Top-20 finish in EY Open Science Data Challenge globally.',
    metric: 'R² 0.997',
    tags: ['Python', 'Scikit-learn', 'Satellite Data', 'GIS'],
    link: 'https://github.com/Byron1001/uhi_index',
    image: null,
    badge: 'Competition',
  },
  {
    id: '04',
    name: 'reFood',
    year: '2024',
    description:
      'PWA connecting KL restaurants with surplus food buyers at half-price. Time-decay pricing, mystery bag flows, waitlist/FIFO logic, PDPA compliance. Deployed via GitHub Actions → GitHub Pages. Full product spec: 33 sections.',
    metric: 'Live PWA',
    tags: ['Vanilla JS', 'PWA', 'GitHub Actions', 'Service Worker'],
    link: 'https://github.com/Byron1001/reFood',
    image: '/images/projects/refood.png',
    badge: 'Live',
  },
  {
    id: '05',
    name: 'PMC-VQA',
    year: '2023',
    description:
      'Medical visual question answering: aligns vision encoder with LLaMA using 227k medical image–question pairs. MedVInT-TE and MedVInT-TD architectures trained with DeepSpeed ZeRO-2. SOTA on PMC-VQA and VQA-RAD benchmarks.',
    metric: 'SOTA Benchmarks',
    tags: ['PyTorch', 'DeepSpeed', 'HuggingFace', 'PMC-LLaMA'],
    link: 'https://github.com/Byron1001/PMC-VQA',
    image: null,
    badge: 'Research',
  },
];

function ChevronIcon({ className }) {
  return (
    <svg
      className={className}
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 1L5 5L9 1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Projects() {
  const [openId, setOpenId] = useState(null);
  const sectionRef = useRef(null);
  const rowRefs = useRef([]);

  useEffect(() => {
    const rows = rowRefs.current.filter(Boolean);
    if (!rows.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rows,
        { opacity: 0, y: 10, filter: 'blur(4px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <header className="projects-header">
        <span className="projects-index">04</span>
        <h2 className="projects-title">Selected Work</h2>
      </header>

      <div className="projects-list">
        {PROJECTS.map((project, i) => {
          const isOpen = openId === project.id;
          const badgeKey = project.badge.toLowerCase().replace(/[\s-]+/g, '');

          return (
            <div
              key={project.id}
              className={`project-row${isOpen ? ' is-open' : ''}`}
              ref={(el) => (rowRefs.current[i] = el)}
            >
              <button
                className="project-row-header"
                onClick={() => toggle(project.id)}
                aria-expanded={isOpen}
                aria-controls={`panel-${project.id}`}
              >
                <span className="project-number">{project.id}</span>
                <span className="project-name">{project.name}</span>

                <div className="project-badges">
                  <span className={`project-badge badge--${badgeKey}`}>
                    {project.badge}
                  </span>
                  <span
                    className={`project-metric${project.badge === 'Live' ? ' metric--live' : ''}`}
                  >
                    {project.metric}
                  </span>
                </div>

                <span className="project-year">{project.year}</span>
                <ChevronIcon
                  className={`project-chevron${isOpen ? ' is-open' : ''}`}
                />
              </button>

              <div
                className="project-panel"
                id={`panel-${project.id}`}
                role="region"
                aria-hidden={!isOpen}
              >
                <div className="project-panel-inner">
                  <div className="project-panel-content">
                    <p className="project-description">{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      → View on GitHub
                    </a>
                  </div>

                  {project.image && (
                    <div className="project-image-wrap">
                      <img
                        src={project.image}
                        alt={`${project.name} preview`}
                        className="project-image"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
