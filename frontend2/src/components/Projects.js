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
  {
    id: '01',
    category: 'research',
    name: 'DocTrustAI',
    year: '2025–2026',
    description:
      "Detects if a document — invoice, certificate, or contract — has been tampered with. Uses AI image analysis to flag forgeries automatically, training-free.",
    metric: '91.7% detection',
    tags: ['Python', 'FastAPI', 'Docker', 'OpenCV', 'Qwen2.5-VL'],
    link: 'https://github.com/Byron1001',
    image: `${process.env.PUBLIC_URL}/images/projects/doctrust-slide.png`,
    badge: 'Master\'s Thesis',
  },
  {
    id: '02',
    category: 'research',
    name: 'Depression NLP Dataset',
    year: '2022',
    description:
      'Published a mental health dataset used in AI research. The depression detection model built from it achieves 95.6% accuracy and has been cited in 4 academic papers.',
    metric: 'Cited in 4 papers',
    tags: ['HuggingFace', 'NLP', 'Text Classification', 'PyTorch'],
    link: 'https://huggingface.co/ziq/depression_tweet',
    image: null,
    badge: 'Published',
  },
  {
    id: '03',
    category: 'research',
    name: 'RSNA Abdominal Trauma Detection',
    year: '2023',
    description:
      'Competed in a Kaggle medical imaging challenge. Published a dataset of 70,000 CT scan images for abdominal trauma detection, used by other researchers worldwide.',
    metric: '70k medical images',
    tags: ['PyTorch', 'Medical Imaging', 'Segmentation', 'Kaggle'],
    link: 'https://huggingface.co/datasets/ziq/RSNA-ATD2023',
    image: null,
    badge: 'Competition',
  },
  {
    id: '04',
    category: 'experience',
    name: 'DietHub-NLP',
    year: '2024',
    description:
      'A nutrition app that reads any recipe URL and predicts the sugar levels of ingredients — using AI that runs entirely in the browser, no server needed.',
    metric: 'Runs in browser',
    tags: ['HuggingFace', 'ONNX', 'Next.js', 'FastAPI', 'SHAP'],
    link: 'https://github.com/aakorry/DietHub-NLP',
    image: `${process.env.PUBLIC_URL}/images/projects/diethub.png`,
    badge: 'Full-Stack',
  },
  {
    id: '05',
    category: 'other',
    name: 'UHI Index · EY Challenge',
    year: '2025',
    description:
      'Used satellite imagery to predict urban heat across New York City — 99.7% accurate. Finished top-3 in Malaysia in the EY Open Science Data Challenge.',
    metric: 'Top 3 · Malaysia',
    tags: ['Python', 'Scikit-learn', 'Satellite Data', 'GIS'],
    link: 'https://github.com/Byron1001',
    image: `${process.env.PUBLIC_URL}/images/projects/eyodc26.png`,
    badge: 'Competition',
  },
  {
    id: '06',
    category: 'research',
    name: 'AI Object Detection Benchmark',
    year: '2024',
    description:
      'Tested four different AI vision models to detect poachers and wildlife in a national park camera system. Includes a real iOS app that labels detected people in live camera feeds.',
    metric: 'iOS app · live detection',
    tags: ['PyTorch', 'YOLOv8', 'RT-DETR', 'FastAPI', 'Swift'],
    link: 'https://github.com/Byron1001',
    image: null,
    badge: 'Research',
  },
  {
    id: '07',
    category: 'research',
    name: 'PMC-VQA',
    year: '2023',
    description:
      'Built an AI that can answer questions about medical images — trained on 227,000 image-and-question pairs from published clinical research.',
    metric: '227k training pairs',
    tags: ['PyTorch', 'DeepSpeed', 'HuggingFace', 'PMC-LLaMA'],
    link: 'https://github.com/Byron1001',
    image: null,
    badge: 'Research',
  },
  {
    id: '08',
    category: 'other',
    name: 'UM Datathon · Financial ML',
    year: '2024',
    description:
      'Built algorithmic trading strategies for a university competition, testing 20+ approaches including LSTM neural networks and statistical models on real financial data.',
    metric: 'Competition entry',
    tags: ['Python', 'LSTM', 'Prophet', 'ARIMA', 'Pandas'],
    link: 'https://github.com/Byron1001',
    image: `${process.env.PUBLIC_URL}/images/projects/datathon-slide.png`,
    badge: 'Competition',
  },
  {
    id: '09',
    category: 'experience',
    name: 'NextShore',
    year: '2024',
    description:
      'Built the full website and AI analysis tools for NextShore — a consulting company that helps Chinese businesses expand into Malaysia. Live at nextshore.my.',
    metric: 'Live · nextshore.my',
    tags: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'Gemini'],
    link: 'https://nextshore.my',
    liveUrl: 'https://nextshore.my',
    image: `${process.env.PUBLIC_URL}/images/projects/nextshore.png`,
    badge: 'Live',
  },
  {
    id: '10',
    category: 'experience',
    name: 'Double Brain Creative',
    year: '2025',
    description:
      'Built a client website for a Malaysian event management company. The client can update their own content in 30 seconds — no developer needed. Zero monthly cost.',
    metric: 'Live · Client project',
    tags: ['Astro', 'Sanity CMS', 'Vercel', 'TypeScript'],
    link: 'https://byron1001.github.io/firm-demo/',
    liveUrl: 'https://byron1001.github.io/firm-demo/',
    image: null,
    badge: 'Live',
  },

  {
    id: '11',
    category: 'experience',
    name: 'reFood',
    year: '2024',
    description:
      'A mobile app connecting KL restaurants with customers buying surplus food at half-price — reducing food waste while helping restaurants earn from leftovers. Fully live.',
    metric: 'Live mobile app',
    tags: ['Vanilla JS', 'Mobile App', 'Offline-ready'],
    link: 'https://byron1001.github.io/reFood/',
    liveUrl: 'https://byron1001.github.io/reFood/',
    image: `${process.env.PUBLIC_URL}/images/projects/refood.png`,
    badge: 'Live',
  },
  {
    id: '12',
    category: 'experience',
    name: 'doof.',
    year: '2024',
    description:
      'Marketing website for a food-tech startup that connects restaurants with customers via surplus food deals.',
    metric: 'Live · Startup',
    tags: ['Next.js', 'TypeScript', 'GSAP', 'Lenis'],
    link: 'https://byron1001.github.io/doof/',
    liveUrl: 'https://byron1001.github.io/doof/',
    image: `${process.env.PUBLIC_URL}/images/projects/doof.png`,
    badge: 'Live',
  },
  {
    id: '13',
    category: 'other',
    name: 'Mastercard Future Advisors Challenge 2026',
    year: '2026',
    description:
      "Competed in Mastercard's national challenge. Designed a Gen Z banking product to grow a bank from 80,000 to 500,000 users, and built a working demo app.",
    metric: 'Competition',
    tags: ['Next.js', 'TypeScript', 'Strategy', 'FinTech', 'Mastercard'],
    link: 'https://github.com/Byron1001',
    image: null,
    badge: 'Competition',
  },
  {
    id: '14',
    category: 'other',
    name: 'EY AI & Data Challenge 2026',
    year: '2026',
    description:
      'Competed in an EY global data science challenge. Used satellite imagery to predict water quality in South African rivers using three different environmental measurements.',
    metric: 'Global competition',
    tags: ['Python', 'Random Forest', 'Satellite Data', 'GIS', 'Planetary Computer'],
    link: 'https://github.com/Byron1001',
    image: `${process.env.PUBLIC_URL}/images/projects/eyodc26.png`,
    badge: 'Competition',
  },
  {
    id: '15',
    category: 'research',
    name: 'Anti-Poaching iOS App + Research Paper',
    year: '2024',
    description:
      'Built a real-time iOS app that uses AI to detect potential poachers from wildlife camera footage. Also published a research paper comparing four different AI detection models.',
    metric: 'iOS app · Research',
    tags: ['Swift', 'CoreML', 'YOLOv8', 'iOS', 'PyTorch'],
    link: 'https://doi.org/10.1109/iCoMET69771.2026.11591850',
    image: null,
    badge: 'IEEE 2026',
  },
  {
    id: '16',
    category: 'research',
    name: 'Brain MRI Explainable AI',
    year: '2026',
    description:
      "Built an AI system that classifies brain tumours from MRI scans — and explains WHY it made each decision, so doctors can verify and trust the result.",
    metric: 'XAI · Medical AI',
    tags: ['Python', 'SHAP', 'LIME', 'XGBoost', 'Medical Imaging'],
    link: 'https://github.com/Byron1001',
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
      // Set visible immediately — no stagger entrance for long lists
      gsap.set(rows, { opacity: 1, y: 0, filter: 'blur(0px)' });
      // Subtle fade-in for first 6 only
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
                    <a
                      href={project.link}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.link.includes('doi.org') || project.link.includes('ieee')
                        ? '→ View Paper ↗'
                        : project.link.includes('huggingface')
                        ? '→ View on HuggingFace ↗'
                        : project.link === 'https://github.com/Byron1001'
                        ? '→ GitHub Profile ↗'
                        : project.link.includes('github.com')
                        ? '→ View on GitHub'
                        : '→ View Project ↗'}
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className="project-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ marginLeft: '1.5rem' }}
                      >
                        → View Live ↗
                      </a>
                    )}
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
