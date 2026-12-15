import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

import './Projects.css';


const PROJECTS = [
  {
    id: '01',
    name: 'DocTrustAI',
    year: '2025–2026',
    description:
      "Master's thesis at Universiti Malaya. Detects tampered documents — invoices, certificates, contracts — using four forensic agents (error levels, copy-move, JPEG artifacts, OCR geometry) fused with a 7B visual AI model. Fused accuracy 0.917; journal manuscript in progress.",
    metric: 'Fused 0.917',
    tags: ['Python', 'FastAPI', 'Docker', 'OpenCV', 'Qwen2.5-VL'],
    link: 'https://github.com/Byron1001/DocTrustAI',
    image: `${process.env.PUBLIC_URL}/images/projects/doctrust.png`,
    badge: 'Master\'s Thesis',
  },
  {
    id: '02',
    name: 'Depression NLP Dataset',
    year: '2022',
    description:
      'Published mental health NLP dataset (46k labelled posts) and trained a depression classification model on HuggingFace. The dataset (46k labelled posts) has been cited in 4 published academic papers. The model (22.7M params) achieves 95.6% accuracy on depression detection.',
    metric: '95.6% accuracy',
    tags: ['HuggingFace', 'NLP', 'Text Classification', 'PyTorch'],
    link: 'https://huggingface.co/ziq/depression_tweet',
    image: null,
    badge: 'Published',
  },
  {
    id: '03',
    name: 'RSNA Abdominal Trauma Detection',
    year: '2023',
    description:
      'Competed in the Kaggle RSNA 2023 Abdominal Trauma Detection competition. Published the processed CT scan dataset (70k image-mask pairs, 5-organ segmentation) on HuggingFace — 143 downloads/month, cited in 1 published paper.',
    metric: '70k CT scans',
    tags: ['PyTorch', 'Medical Imaging', 'Segmentation', 'Kaggle'],
    link: 'https://huggingface.co/datasets/ziq/RSNA-ATD2023',
    image: null,
    badge: 'Competition',
  },
  {
    id: '04',
    name: 'DietHub-NLP',
    year: '2024',
    description:
      'Nutrition app that reads recipe ingredients from any URL and predicts sugar levels using a custom-trained AI model running entirely in the browser. Published 3 ingredient datasets on HuggingFace (70k+ combined downloads). Local language model generates health explanations.',
    metric: '70k+ downloads',
    tags: ['HuggingFace', 'ONNX', 'Next.js', 'FastAPI', 'SHAP'],
    link: 'https://github.com/Byron1001/DietHub-NLP',
    image: `${process.env.PUBLIC_URL}/images/projects/diethub.png`,
    badge: 'Full-Stack',
  },
  {
    id: '05',
    name: 'UHI Index · EY Challenge',
    year: '2024',
    description:
      'Predicted Urban Heat Island intensity across New York City from Sentinel-2 & Landsat-8 satellite imagery. Extra Trees Regressor achieved R² ≈ 0.997. Placed top-20 globally in the EY Open Science Data Challenge.',
    metric: 'R² 0.997 · Top-20',
    tags: ['Python', 'Scikit-learn', 'Satellite Data', 'GIS'],
    link: 'https://github.com/Byron1001/uhi_index',
    image: null,
    badge: 'Competition',
  },
  {
    id: '06',
    name: 'AI Object Detection Benchmark',
    year: '2024',
    description:
      'Benchmarked four object detection architectures (YOLOv8s, RT-DETR, SSD, EfficientDet-D0) on a 30-class wildlife anti-poaching dataset with night-condition images. YOLOv8s achieved mAP@50 of 0.749. Includes FastAPI inference server with a planned iOS Swift companion.',
    metric: 'YOLOv8 mAP 0.749',
    tags: ['PyTorch', 'YOLOv8', 'RT-DETR', 'FastAPI', 'Swift'],
    link: 'https://github.com/Byron1001/AI-techniques',
    image: null,
    badge: 'Research',
  },
  {
    id: '07',
    name: 'PMC-VQA',
    year: '2023',
    description:
      'Medical visual question answering system trained on 227k image-question pairs from published clinical research. Implements two architecture variants (MedVInT-TE and MedVInT-TD) achieving state-of-the-art results on PMC-VQA and VQA-RAD benchmarks.',
    metric: 'SOTA Benchmarks',
    tags: ['PyTorch', 'DeepSpeed', 'HuggingFace', 'PMC-LLaMA'],
    link: 'https://github.com/Byron1001/PMC-VQA',
    image: null,
    badge: 'Research',
  },
  {
    id: '08',
    name: 'UM Datathon · Financial ML',
    year: '2024',
    description:
      'UM Datathon 2024 — built a financial time series modelling and algorithmic trading strategy pipeline. Best strategy (Supertrend) achieved Sharpe ratio of 14.03. Tested ARIMA, SARIMAX, LSTM, Facebook Prophet, Z-score signals, and on-chain indicators.',
    metric: 'Sharpe 14.03',
    tags: ['Python', 'LSTM', 'Prophet', 'ARIMA', 'Pandas'],
    link: 'https://github.com/Byron1001/um-datathon',
    image: null,
    badge: 'Competition',
  },
  {
    id: '09',
    name: 'NextShore',
    year: '2024',
    description:
      'AI market intelligence SaaS for Chinese businesses entering Malaysia — workspace with live AI research chat, report generation (Word/PDF), company profiling, and SEO-prerendered public site. Built in React + TypeScript + Express + Supabase; deployed on Railway.',
    metric: 'Live · nextshore.my',
    tags: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'Gemini'],
    link: 'https://nextshore.my',
    image: null,
    badge: 'Live',
  },
  {
    id: '10',
    name: 'Double Brain Creative',
    year: '2025',
    description:
      'Client website for Double Brain Creative & Event Sdn Bhd, a Malaysian event management company. Built with Astro + Sanity CMS so the client self-publishes content in ~30 seconds. Deployed on Vercel. Total infrastructure cost: $0/month.',
    metric: 'Live · Client Project',
    tags: ['Astro', 'Sanity CMS', 'Vercel', 'TypeScript'],
    link: 'https://doublebraincreative.com',
    image: null,
    badge: 'Live',
  },
  {
    id: '11',
    name: 'claw-code',
    year: '2026',
    description:
      'Clean-room Python + Rust rewrite of an AI coding agent harness — rebuilding the tool wiring, MCP orchestration, and CLI from scratch. Went viral on GitHub within hours of release. Built via AI-orchestrated development.',
    metric: '50k GitHub Stars',
    tags: ['Python', 'Rust', 'MCP', 'AI Agents', 'CLI'],
    link: 'https://github.com/Byron1001/claw-code',
    image: null,
    badge: 'Open Source',
  },
  {
    id: '12',
    name: 'reFood',
    year: '2024',
    description:
      'Live PWA connecting KL restaurants with customers buying surplus food at half-price — reducing food waste while helping restaurants recover value. Time-decay pricing, waitlist management, and food safety compliance built in. Deployed via GitHub Actions.',
    metric: 'Live PWA',
    tags: ['Vanilla JS', 'PWA', 'GitHub Actions', 'Service Worker'],
    link: 'https://github.com/Byron1001/reFood',
    image: `${process.env.PUBLIC_URL}/images/projects/refood.png`,
    badge: 'Live',
  },
  {
    id: '13',
    name: 'doof.',
    year: '2024',
    description:
      'Marketing site for a food-tech startup connecting F&B outlets with consumers via surplus inventory discounts. Built with Next.js 15, GSAP animations, and Lenis scroll. Deployed on GitHub Actions CI/CD.',
    metric: 'Live · Startup',
    tags: ['Next.js', 'TypeScript', 'GSAP', 'Lenis'],
    link: 'https://github.com/Byron1001/doof',
    image: null,
    badge: 'Live',
  },
  {
    id: '14',
    name: 'Mastercard Future Advisors Challenge 2026',
    year: '2026',
    description:
      'Competed in Mastercard Future Advisors Challenge (MFAC 2026). Designed "PULSE" — a Gen Z banking product for Priceless Bank to grow from 80k → 500k users in 5 years. Built a full working Next.js demo app with eKYC flow, spending advisor, savings buckets, and admin KPI dashboard.',
    metric: 'Competition · 500k Target',
    tags: ['Next.js', 'TypeScript', 'Strategy', 'FinTech', 'Mastercard'],
    link: 'https://github.com/Byron1001',
    image: null,
    badge: 'Competition',
  },
  {
    id: '15',
    name: 'EY AI & Data Challenge 2026',
    year: '2026',
    description:
      'EY Open Science Data Challenge 2026 — predicted 3 water quality parameters (Total Alkalinity, Electrical Conductance, Dissolved Reactive Phosphorus) for South African rivers using Landsat-8, Sentinel-2, and TerraClimate satellite data. Engineered multi-buffer extraction strategy (50m–10,000m) for optimal spatial features.',
    metric: 'Satellite ML · 3 Parameters',
    tags: ['Python', 'Random Forest', 'Satellite Data', 'GIS', 'Planetary Computer'],
    link: 'https://github.com/Byron1001',
    image: `${process.env.PUBLIC_URL}/images/projects/eyodc26.png`,
    badge: 'Competition',
  },
  {
    id: '16',
    name: 'Anti-Poaching iOS App + Research Paper',
    year: '2024',
    description:
      'Built a real-time wildlife anti-poaching detection iOS app (Swift + CoreML + YOLO) that labels detected "person" as "Poacher" with confidence score. Accompanied by a research paper: "Comparative Evaluation of Deep Learning Models for African Wildlife Detection Toward Sustainable Anti-Poaching Surveillance".',
    metric: 'iOS App + Paper',
    tags: ['Swift', 'CoreML', 'YOLOv8', 'iOS', 'PyTorch'],
    link: 'https://github.com/Byron1001/AI-techniques',
    image: null,
    badge: 'Research',
  },
  {
    id: '17',
    name: 'Brain MRI Explainable AI',
    year: '2026',
    description:
      'Explainable AI pipeline for brain tumor classification (glioma, meningioma, pituitary, no tumor) on 800+ MRI images. Applied LIME, SHAP (global + local + waterfall), counterfactual explanations, and XGBoost interpretable models to make the model\'s decisions auditable and trustworthy.',
    metric: 'XAI · 4-class MRI',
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
  const sectionRef = useRef(null);
  const rowRefs = useRef([]);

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
