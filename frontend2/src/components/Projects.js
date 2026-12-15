import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';


const PROJECTS = [
  {
    id: '01',
    name: 'DocTrustAI',
    year: '2025',
    description:
      "Master's thesis research at Universiti Malaya. Detects whether a document has been tampered with — using forensic image analysis (error levels, copy-move, JPEG artifacts) and a 7B visual AI model. Fused accuracy 0.917 on held-out test; AUROC up to 0.883 per agent. Training-free, runs on consumer hardware.",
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
      'A nutrition app that reads recipe ingredients from any URL and predicts sugar levels using a custom-trained AI model that runs entirely in the browser — no server needed. A local language model then explains the health implications in plain English.',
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
      'Predicted Urban Heat Island intensity across New York City from satellite imagery. The model explained 99.7% of variation in actual temperature readings (R² 0.997). Placed top-20 globally in the EY Open Science Data Challenge.',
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
      'A mobile web app connecting KL restaurants with customers buying surplus food at half-price — reducing food waste while helping restaurants recover value. Fully live and deployed, with real-world pricing logic, waitlist management, and food safety compliance built in.',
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
      'An AI system that answers questions about medical images — trained on 227,000 image-and-question pairs from published research. Implements two architecture variants and achieves state-of-the-art results on two standard medical AI benchmarks.',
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
