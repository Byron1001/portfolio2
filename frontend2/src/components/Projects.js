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
  { id: 'experience', label: 'Past Projects' },
  { id: 'research',   label: 'Research & Publication' },
  { id: 'other',      label: 'Other' },
];

const PROJECTS = [
  // ── Research & Publication ──────────────────────────────────────
  {
    id: 'r01',
    category: 'research',
    name: 'DocTrustAI',
    year: '2025–2026',
    description:
      'Detects if a document such as an invoice, certificate or contract has been tampered with. Uses AI image analysis to flag forgeries automatically without any training data. Master thesis at Universiti Malaya.',
    metric: '91.7% detection',
    tags: ['Python', 'FastAPI', 'Docker', 'OpenCV'],
    link: 'https://github.com/Byron1001/DocTrustAI',
    doi: null,
    liveUrl: null,
    image: `${process.env.PUBLIC_URL}/images/projects/doctrust-slide.png`,
    badge: "Master's Thesis",
  },
  {
    id: 'r02',
    category: 'research',
    name: 'Sign Language Recognition & Translation',
    year: '2025',
    description:
      'Real-time bimodal sign language recognition and translation combining hand gesture and facial expression AI. Translates sign language into text with 99.95% accuracy. Published at IEEE ASYU 2025.',
    metric: 'IEEE ASYU 2025',
    tags: ['Python', 'PyTorch', 'OpenCV'],
    link: 'https://github.com/Byron1001',
    doi: 'https://doi.org/10.1109/ASYU67174.2025.11208332',
    liveUrl: null,
    image: null,
    badge: 'IEEE 2025',
  },
  {
    id: 'r03',
    category: 'research',
    name: 'Anti-Poaching AI · iOS App + IEEE Paper',
    year: '2026',
    description:
      'Real-time iOS app that detects potential poachers from wildlife camera footage. Benchmarked 4 AI detection models including YOLOv8 and RT-DETR. Published at IEEE iCoMET 2026.',
    metric: 'IEEE iCoMET 2026',
    tags: ['Swift', 'CoreML', 'YOLOv8', 'PyTorch', 'iOS'],
    link: 'https://github.com/JianHengHin0831/AI-techniques',
    doi: 'https://doi.org/10.1109/iCoMET69771.2026.11591850',
    liveUrl: null,
    image: null,
    badge: 'IEEE 2026',
  },
  {
    id: 'r04',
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
    id: 'r05',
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
    id: 'r06',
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
    id: 'r07',
    category: 'research',
    name: 'Brain MRI Explainable AI',
    year: '2026',
    description:
      'An AI system that classifies brain tumours from MRI scans and explains why it made each decision using SHAP and LIME. Built so doctors can verify and trust the result.',
    metric: 'XAI · Medical AI',
    tags: ['Python', 'Scikit-learn'],
    link: 'https://github.com/Byron1001',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Research',
  },

  {
    id: 'r08',
    category: 'research',
    name: 'SkinVibe — Image Recognition App',
    year: '2024',
    description:
      'Developed and reviewed SkinVibe, an image recognition application for skin condition analysis. Covers model development, application architecture, and performance evaluation.',
    metric: 'Published · ResearchGate',
    tags: ['Python', 'OpenCV'],
    link: 'https://www.researchgate.net/publication/377931138_Image_recognition_SkinVibe_application_development_and_review',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Published',
  },
  {
    id: 'r09',
    category: 'research',
    name: 'Risk Prediction on Autonomous Vehicles',
    year: '2024',
    description:
      'Applied risk prediction and decision-making models to autonomous vehicles. Covers hazard detection, scenario analysis and AI-driven decision frameworks for safe autonomous navigation.',
    metric: 'Published · ResearchGate',
    tags: ['Python'],
    link: 'https://www.researchgate.net/publication/377930972_Application_of_risk_prediction_and_decision_making_on_Autonomous_Vehicles',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Published',
  },
  {
    id: 'r10',
    category: 'research',
    name: 'CreativeCube — Agile Systems Development',
    year: '2024',
    description:
      'Systems development project for CreativeCube using agile methodologies — covering sprint planning, iterative delivery, and software engineering practices for a real client system.',
    metric: 'Published · ResearchGate',
    tags: ['Agile', 'Systems Design'],
    link: 'https://www.researchgate.net/publication/377930605_Systems_Development_projects_for_CreativeCube_using_agile_development_methodologies',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Published',
  },
  {
    id: 'r11',
    category: 'research',
    name: 'Malaysia Nursing Care & Rehabilitation Centre',
    year: '2022',
    description:
      'Identified key issues in Malaysia\'s nursing care and rehabilitation centres and proposed data-driven solutions to improve patient care quality, operational efficiency, and system design.',
    metric: 'Published · ResearchGate',
    tags: ['Research', 'Healthcare'],
    link: 'https://www.researchgate.net/publication/365681952_Issues_and_Proposed_Solution_of_Malaysia_Nursing_Care_and_Rehabilitation_centre',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Published',
  },

  // ── Past Projects (websites only) ──────────────────────────────────────────────────
  {
    id: 'e00',
    category: 'other',
    name: 'Voice-To-Text Scam Detection',
    year: '2024',
    description:
      'Collaborative fraud prevention system that converts voice calls to text and detects scam patterns using NLP. Built with teammates to tackle voice phishing and financial fraud.',
    metric: 'Fraud detection',
    tags: ['Python', 'NLP'],
    link: 'https://github.com/Byron1001/Voice-To-Text-Scam-detection-',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Full-Stack',
  },
  {
    id: 'e00b',
    category: 'other',
    name: 'AB Testing Analysis',
    year: '2024',
    description:
      'Statistical A/B testing framework using Python to evaluate experiment results, compute significance, and support data-driven product decisions.',
    metric: 'Python analysis',
    tags: ['Python', 'Pandas'],
    link: 'https://github.com/Byron1001/AB-Testing',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Analysis',
  },
  {
    id: 'e00c',
    category: 'other',
    name: 'Natural Scene Classification',
    year: '2024',
    description:
      'Deep learning model that classifies natural scenes including mountains, forests, oceans and urban environments. Built collaboratively using CNN architectures.',
    metric: 'CV classification',
    tags: ['Python', 'PyTorch'],
    link: 'https://github.com/Byron1001/Natural-scene-classification',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Full-Stack',
  },
  {
    id: 'e00d',
    category: 'other',
    name: 'Wheat Head Detection',
    year: '2024',
    description:
      'Computer vision model for detecting wheat heads in agricultural field images. Built for precision farming and crop yield estimation using object detection.',
    metric: 'Object detection',
    tags: ['Python', 'PyTorch'],
    link: 'https://github.com/Byron1001/wheat-detection',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Full-Stack',
  },
  {
    id: 'e00e',
    category: 'other',
    name: 'Bank Loan Status Classification',
    year: '2024',
    description:
      'Machine learning model that predicts bank loan approval status based on applicant financial data. Covers feature engineering, model selection and evaluation.',
    metric: 'ML classification',
    tags: ['Python', 'Scikit-learn'],
    link: 'https://github.com/Byron1001/bank-loan-status-classification',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Analysis',
  },
  {
    id: 'e00f',
    category: 'other',
    name: 'Stroke Prediction · R Shiny',
    year: '2023',
    description:
      'Stroke risk prediction system using Random Forest model deployed as a live R Shiny web application. Built collaboratively with full model training, evaluation and interactive deployment.',
    metric: 'Live R Shiny app',
    tags: ['R'],
    link: 'https://github.com/Byron1001/strokePrediction',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Full-Stack',
  },
  {
    id: 'e00g',
    category: 'other',
    name: 'Stroke Data Analysis',
    year: '2024',
    description:
      'Exploratory data analysis on stroke patient data using R. Covers statistical analysis, visualisation and identifying key risk factors for stroke prediction.',
    metric: 'Data analysis',
    tags: ['R'],
    link: 'https://github.com/Byron1001/stroke-analysis',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Analysis',
  },
  {
    id: 'e00h',
    category: 'other',
    name: 'Framingham Heart Study Analysis',
    year: '2024',
    description:
      'Statistical analysis of the Framingham Heart Study dataset to identify cardiovascular disease risk factors using machine learning and data visualisation.',
    metric: 'Medical data analysis',
    tags: ['Python'],
    link: 'https://github.com/Byron1001/Framingham-heart-analysis',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Analysis',
  },
  {
    id: 'e00i',
    category: 'other',
    name: 'Rental Property Management System',
    year: '2024',
    description:
      'Command-line rental property management system built in C++ covering tenant management, payment tracking and property records with file-based data persistence.',
    metric: 'C++ system',
    tags: ['C++'],
    link: 'https://github.com/Byron1001/rental-property-management-system',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Full-Stack',
  },
  {
    id: 'e00j',
    category: 'other',
    name: 'Bike Sales Analysis',
    year: '2024',
    description:
      'Sales data analysis and visualisation for a bike retailer covering revenue trends, customer segmentation and product performance insights.',
    metric: 'Sales analytics',
    tags: ['Pandas'],
    link: 'https://github.com/Byron1001/Bike-sales-analysis',
    doi: null,
    liveUrl: null,
    image: null,
    badge: 'Analysis',
  },
  {
    id: 'e01',
    category: 'experience',
    name: 'DietHub-NLP',
    year: '2024',
    description:
      'Reads any recipe URL and predicts the sugar levels of ingredients using AI that runs entirely in the browser with no server needed.',
    metric: 'Live · ingbetic.vercel.app',
    tags: ['HuggingFace', 'Next.js', 'FastAPI'],
    link: 'https://github.com/aakorry/DietHub-NLP',
    doi: null,
    liveUrl: 'https://ingbetic.vercel.app',
    image: `${process.env.PUBLIC_URL}/images/projects/diethub.png`,
    badge: 'Full-Stack',
  },
  {
    id: 'e02',
    category: 'experience',
    name: 'Double Brain Creative',
    year: '2025',
    description:
      'Built a client website for a Malaysian event management company. The client can update their own content in 30 seconds with no developer needed. Zero monthly cost.',
    metric: 'Live · Client project',
    tags: ['TypeScript'],
    link: 'https://byron1001.github.io/firm-demo/',
    doi: null,
    liveUrl: 'https://byron1001.github.io/firm-demo/',
    image: `${process.env.PUBLIC_URL}/images/projects/doublebrain.png`,
    badge: 'Live',
  },
  {
    id: 'e03',
    category: 'experience',
    name: 'reFood',
    year: '2024',
    description:
      'Connects KL restaurants with customers buying surplus food at half price. Reduces food waste while helping restaurants earn from leftovers. Fully live.',
    metric: 'Live mobile app',
    tags: ['React'],
    link: 'https://byron1001.github.io/reFood/',
    doi: null,
    liveUrl: 'https://byron1001.github.io/reFood/',
    image: `${process.env.PUBLIC_URL}/images/projects/refood.png`,
    badge: 'Live',
  },
  {
    id: 'e04',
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

  // ── Moved to Research & Publication ───────────────────────────────────────────────────────
  {
    id: 'o00',
    category: 'other',
    name: 'APU Google Employment Trend Talk',
    year: '2024',
    description:
      'Organised a career-focused event with 200 attendees featuring Country Managers from Google Malaysia, Awantec and CloudMile as speakers. Led a 30-member team across media, advertising, logistics and emcee to ensure seamless execution. Secured collaboration with GDSC and APAC APU.',
    metric: '200+ attendees',
    tags: ['Event Management', 'Leadership'],
    link: 'https://www.youtube.com/watch?v=5j1NwWzL1sg',
    doi: null,
    liveUrl: null,
    image: `${process.env.PUBLIC_URL}/images/projects/google-talk.jpg`,
    badge: 'Volunteering',
  },
  {
    id: 'o01',
    category: 'other',
    name: 'UHI Index · EY Open Science Challenge',
    year: '2025',
    description:
      'Used satellite imagery to predict urban heat across New York City at 99.7% accuracy. Finished Top 3 in Malaysia at the EY Open Science Data Challenge.',
    metric: 'Top 3 · Malaysia',
    tags: ['Python', 'Scikit-learn'],
    link: 'https://github.com/Byron1001/uhi_index',
    doi: null,
    liveUrl: null,
    image: `${process.env.PUBLIC_URL}/images/projects/eyodc26.png`,
    badge: 'Competition',
  },
  {
    id: 'o02',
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
    id: 'o03',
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
    id: 'o04',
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
  }, [tab]);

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
              key={`${project.category}-${project.id}`}
              className={`project-row${isOpen ? ' is-open' : ''}`}
              ref={(el) => (rowRefs.current[i] = el)}
            >
              <button
                className="project-row-header"
                onClick={() => toggle(project.id)}
                aria-expanded={isOpen}
                aria-controls={`panel-${project.id}`}
              >
                <span className="project-number">{String(i + 1).padStart(2, '0')}</span>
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
                          : project.link.includes('researchgate')
                          ? '→ View on ResearchGate ↗'
                          : project.link.includes('youtube')
                          ? '→ Watch on YouTube ↗'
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
          <img src={`${process.env.PUBLIC_URL}/images/icons/researchgate.webp`} width="16" height="16" alt="" aria-hidden="true" style={{objectFit:'contain'}} />
          View all publications on ResearchGate ↗
        </a>
      )}
    </section>
  );
}
