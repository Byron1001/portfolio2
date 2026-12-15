import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

import './Projects.css';

const P = `${process.env.PUBLIC_URL}/images/icons/`;

const TAG_ICONS = {
  'Python':         'python',
  'PyTorch':        'pytorch',
  'FastAPI':        'fastapi',
  'Docker':         'docker',
  'OpenCV':         'opencv',
  'HuggingFace':    'huggingface',
  'Scikit-learn':   'scikitlearn',
  'Next.js':        'nextdotjs',
  'TypeScript':     'typescript',
  'React':          'react',
  'Supabase':       'supabase',
  'GitHub Actions': 'githubactions',
  'Pandas':         'pandas',
  'Kaggle':         'kaggle',
  'Mastercard':     'mastercard',
};

const TABS = [
  { id: 'experience', label: 'Experience' },
  { id: 'research',   label: 'Research & Publication' },
  { id: 'other',      label: 'Other' },
];

const PROJECTS = [
  // ── Research & Publication ──────────────────────────────────────
  {
    id: '01',
    category: 'research',
    name: 'DocTrustAI',
    year: '2025–2026',
    description:
      'Detects if a document — invoice, certificate, or contract — has been tampered with. Uses AI image analysis to flag forgeries automatically, training-free. Master\'s thesis at Universiti Malaya.',
    metric: '91.7% detection',
    tags: ['Python', 'FastAPI', 'Docker', 'OpenCV'],
    link: 'https://github.com/Byron1001/DocTrustAI',
    doi: null,
    liveUrl: null,
    image: `${process.env.PUBLIC_URL}/images/projects/doctrust-slide.png`,
    badge: "Master's Thesis",
  },
  {
    id: '02',
    category: 'research',
    name: 'Sign Language Recognition & Translation',
    year: '2025',
    description:
      'Built a real-time bimodal sign language recognition and translation system — combining hand gesture and facial expression AI to translate sign language into text. Published at IEEE ASYU 2025.',
    metric: 'IEEE ASYU 2025',
    tags: ['Python', 'PyTorch', 'OpenCV'],
    link: 'https://github.com/Byron1001',
    doi: 'https://doi.org/10.1109/ASYU67174.2025.11208332',
    liveUrl: null,
    image: null,
    badge: 'IEEE 2025',
  },
  {
    id: '03',
    category: 'research',
    name: 'Anti-Poaching AI · iOS App + IEEE Paper',
    year: '2026',
    description:
      'Built a real-time iOS app that detects potential poachers from wildlife camera footage. Benchmarked 4 AI detection models (YOLOv8, RT-DETR, EfficientDet, MobileNet) — published as "Comparative Evaluation of Deep Learning Models for Wildlife Detection Toward Sustainable Anti-Poaching Surveillance" at IEEE iCoMET 2026.',
    metric: 'IEEE iCoMET 2026',
    tags: ['Swift', 'CoreML', 'YOLOv8', 'PyTorch', 'iOS'],
    link: 'https://github.com/Byron1001/AI-techniques',
    doi: 'https://doi.org/10.1109/iCoMET69771.2026.11591850',
    liveUrl: null,
    image: null,
    badge: 'IEEE 2026',
  },
  {
    id: '03',
    category: 'research',
    name: 'Depression NLP Dataset',
    year: '2022',
    description:
      'Published a mental health NLP dataset on HuggingFace used in AI research. The depression detection model achieves 95.6% accuracy and has been cited in 4 academic papers.',
    metric: 'Cited in 4 papers',
    tags: ['HuggingFace', 'PyTorch'],
    link: 'https://huggingface.co/ziq/depression_tweet',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Published',
  },
  {
    id: '04',
    category: 'research',
    name: 'RSNA Abdominal Trauma Detection',
    year: '2023',
    description:
      'Competed in a Kaggle medical imaging challenge. Published a dataset of 70,000 CT scan images for abdominal trauma detection, used by other researchers worldwide.',
    metric: '70k medical images',
    tags: ['PyTorch', 'Kaggle'],
    link: 'https://huggingface.co/datasets/ziq/RSNA-ATD2023',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Published',
  },
  {
    id: '05',
    category: 'research',
    name: 'PMC-VQA',
    year: '2023',
    description:
      'Built an AI that answers questions about medical images — trained on 227,000 image-and-question pairs from published clinical research papers.',
    metric: '227k training pairs',
    tags: ['PyTorch', 'HuggingFace'],
    link: 'https://github.com/Byron1001/PMC-VQA',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Research',
  },
  {
    id: '06',
    category: 'research',
    name: 'Brain MRI Explainable AI',
    year: '2026',
    description:
      'Built an AI system that classifies brain tumours from MRI scans and explains WHY it made each decision using SHAP and LIME, so doctors can verify and trust the result.',
    metric: 'XAI · Medical AI',
    tags: ['Python', 'Scikit-learn'],
    link: 'https://github.com/Byron1001',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Research',
  },

  // ── Experience ──────────────────────────────────────────────────
  {
    id: '07',
    category: 'experience',
    name: 'DietHub-NLP',
    year: '2024',
    description:
      'A nutrition app that reads any recipe URL and predicts the sugar levels of ingredients — using AI that runs entirely in the browser, no server needed.',
    metric: 'Live · ingbetic.vercel.app',
    tags: ['HuggingFace', 'Next.js', 'FastAPI'],
    link: 'https://github.com/aakorry/DietHub-NLP',
    doi: null,
    liveUrl: 'https://ingbetic.vercel.app',
    image: `${process.env.PUBLIC_URL}/images/projects/diethub.png`,
    badge: 'Full-Stack',
  },
  {
    id: '08',
    category: 'experience',
    name: 'Double Brain Creative',
    year: '2025',
    description:
      'Built a client website for a Malaysian event management company. The client can update their own content in 30 seconds — no developer needed. Zero monthly cost.',
    metric: 'Live · Client project',
    tags: ['TypeScript'],
    link: 'https://byron1001.github.io/firm-demo/',
    doi: null,
    liveUrl: 'https://byron1001.github.io/firm-demo/',
    image: null,
    badge: 'Live',
  },
  {
    id: '09',
    category: 'experience',
    name: 'reFood',
    year: '2024',
    description:
      'A mobile app connecting KL restaurants with customers buying surplus food at half-price — reducing food waste while helping restaurants earn from leftovers. Fully live.',
    metric: 'Live mobile app',
    tags: ['React'],
    link: 'https://byron1001.github.io/reFood/',
    doi: null,
    liveUrl: 'https://byron1001.github.io/reFood/',
    image: `${process.env.PUBLIC_URL}/images/projects/refood.png`,
    badge: 'Live',
  },
  {
    id: '10',
    category: 'experience',
    name: 'doof.',
    year: '2024',
    description:
      'Marketing website for a food-tech startup that connects restaurants with customers via surplus food deals.',
    metric: 'Live · Startup',
    tags: ['Next.js', 'TypeScript'],
    link: 'https://byron1001.github.io/doof/',
    doi: null,
    liveUrl: 'https://byron1001.github.io/doof/',
    image: `${process.env.PUBLIC_URL}/images/projects/doof.png`,
    badge: 'Live',
  },

  // ── Other ───────────────────────────────────────────────────────
  {
    id: '11',
    category: 'other',
    name: 'UHI Index · EY Open Science Challenge',
    year: '2025',
    description:
      'Used satellite imagery to predict urban heat across New York City — 99.7% accurate. Finished Top 3 in Malaysia in the EY Open Science Data Challenge.',
    metric: 'Top 3 · Malaysia',
    tags: ['Python', 'Scikit-learn'],
    link: 'https://github.com/Byron1001/uhi_index',
    doi: null,
    liveUrl: null,
    image: `${process.env.PUBLIC_URL}/images/projects/eyodc26.png`,
    badge: 'Competition',
  },
  {
    id: '12',
    category: 'other',
    name: 'UM Datathon · Financial ML',
    year: '2024',
    description:
      'Built algorithmic trading strategies for a university competition, testing 20+ approaches including LSTM neural networks and statistical models on real financial data.',
    metric: 'Competition entry',
    tags: ['Python', 'Pandas'],
    link: 'https://github.com/Byron1001/um-datathon',
    doi: null,
    liveUrl: null,
    image: `${process.env.PUBLIC_URL}/images/projects/datathon-slide.png`,
    badge: 'Competition',
  },
  {
    id: '13',
    category: 'other',
    name: 'Mastercard Future Advisors Challenge 2026',
    year: '2026',
    description:
      "Competed in Mastercard's national challenge. Designed a Gen Z banking product to grow a bank from 80,000 to 500,000 users, and built a working demo app.",
    metric: 'National competition',
    tags: ['Next.js', 'TypeScript'],
    link: 'https://github.com/Byron1001',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Competition',
  },
  {
    id: '14',
    category: 'other',
    name: 'EY AI & Data Challenge 2026',
    year: '2026',
    description:
      'Competed in an EY global data science challenge. Used satellite imagery to predict water quality in South African rivers using 3 different environmental measurements.',
    metric: 'Global competition',
    tags: ['Python', 'Scikit-learn'],
    link: 'https://github.com/Byron1001',
    doi: null,
    liveUrl: null,
    image: `${process.env.PUBLIC_URL}/images/projects/eyodc26.png`,
    badge: 'Competition',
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
  const [tab, setTab] = useState('experience');
  const sectionRef = useRef(null);
  const rowRefs = useRef([]);

  useEffect(() => {
    rowRefs.current = [];
  }, [tab]);

  useEffect(() => {
    const rows = rowRefs.current.filter(Boolean);
    if (!rows.length) return;

    const ctx = gsap.context(() => {
      gsap.set(rows, { opacity: 1, y: 0 });
      gsap.fromTo(
        rows.slice(0, 6),
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));
  const visible = PROJECTS.filter((p) => p.category === tab);

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <header className="projects-header">
        <span className="projects-index">04</span>
        <h2 className="projects-title">
          {TABS.find((t) => t.id === tab)?.label}
        </h2>
      </header>

      <div className="projects-tabs" role="tablist" aria-label="Project categories">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={`projects-tab${tab === t.id ? ' is-active' : ''}`}
            onClick={() => { setTab(t.id); setOpenId(null); }}
          >
            {t.label}
            <span className="projects-tab-count">
              {PROJECTS.filter((p) => p.category === t.id).length}
            </span>
          </button>
        ))}
      </div>

      <div className="projects-list">
        {visible.map((project, i) => {
          const isOpen = openId === project.id;
          const badgeKey = project.badge.toLowerCase().replace(/[\s']+/g, '');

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
                  <span className={`project-metric${project.badge === 'Live' ? ' metric--live' : ''}`}>
                    {project.metric}
                  </span>
                </div>

                <span className="project-year">{project.year}</span>
                <ChevronIcon className={`project-chevron${isOpen ? ' is-open' : ''}`} />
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
                      {project.tags.map((tag) => {
                        const icon = TAG_ICONS[tag];
                        return (
                          <span key={tag} className="project-tag">
                            {icon && (
                              <img
                                src={`${P}${icon}.svg`}
                                alt=""
                                aria-hidden="true"
                                className="project-tag-icon"
                              />
                            )}
                            {tag}
                          </span>
                        );
                      })}
                    </div>

                    <div className="project-links">
                      {project.doi && (
                        <a href={project.doi} className="project-link project-link--doi" target="_blank" rel="noopener noreferrer">
                          → DOI · View Paper ↗
                        </a>
                      )}
                      <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                        {project.link.includes('huggingface')
                          ? '→ View on HuggingFace ↗'
                          : '→ View on GitHub ↗'}
                      </a>
                      {project.liveUrl && (
                        <a href={project.liveUrl} className="project-link" target="_blank" rel="noopener noreferrer">
                          → View Live ↗
                        </a>
                      )}
                    </div>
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

      {tab === 'research' && (
        <a
          href="https://www.researchgate.net/profile/Neaw-Aik-Ka"
          target="_blank"
          rel="noopener noreferrer"
          className="projects-rg-link"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a12.193 12.193 0 0 0-.351 1.907 31.507 31.507 0 0 0-.07 1.643c0 .745.07 1.573.21 2.479.138.908.356 1.729.654 2.465.298.736.72 1.348 1.263 1.837.544.489 1.228.734 2.054.734.72 0 1.33-.16 1.834-.477s.882-.735 1.133-1.252c.254-.516.398-1.09.434-1.72.038-.628.057-1.293.057-1.994v-1.1h-4.8v1.636h2.65c-.038.628-.196 1.133-.476 1.517-.278.384-.686.577-1.222.577-.608 0-1.065-.243-1.371-.73-.306-.485-.459-1.277-.459-2.374 0-.99.154-1.735.459-2.237.306-.503.763-.754 1.371-.754.47 0 .847.145 1.133.435.284.29.46.667.527 1.133h2.3c-.094-.99-.49-1.78-1.185-2.368C21.46.294 20.605 0 19.586 0zM0 1.093v21.814h7.598c1.254 0 2.344-.175 3.272-.524.928-.349 1.7-.826 2.316-1.43a5.804 5.804 0 0 0 1.397-2.126c.306-.808.459-1.676.459-2.606 0-1.496-.357-2.74-1.07-3.73-.714-.99-1.738-1.627-3.072-1.909 1.1-.394 1.93-.99 2.49-1.788.558-.8.837-1.737.837-2.812 0-.856-.163-1.624-.49-2.303-.326-.68-.789-1.252-1.39-1.72-.6-.465-1.323-.82-2.17-1.065C9.339 1.215 8.4 1.093 7.372 1.093H0zm2.65 2.303h4.372c1.49 0 2.6.311 3.329.933.728.621 1.093 1.516 1.093 2.683 0 1.168-.365 2.063-1.093 2.684-.729.621-1.838.932-3.329.932H2.65V3.396zm0 9.526h4.8c1.584 0 2.775.342 3.573 1.025.798.683 1.197 1.705 1.197 3.065 0 1.36-.399 2.381-1.197 3.065-.798.682-1.989 1.024-3.573 1.024H2.65v-8.18z"/>
          </svg>
          View all publications on ResearchGate ↗
        </a>
      )}
    </section>
  );
}
