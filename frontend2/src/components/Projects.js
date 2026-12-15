import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: '01',
    name: 'DocTrustAI',
    year: '2025',
    description:
      'Multi-agent AI pipeline detecting document tampering via forensic signals (ELA, copy-move, DCT) and VLM verification using Qwen2.5-VL-7B. AUROC up to 0.883 on individual agents; fusion rule combines forensic + VLM verdicts.',
    tags: ['Python', 'FastAPI', 'Docker', 'OpenCV', 'VLM'],
    link: 'https://github.com/Byron1001/DocTrustAI',
    image: '/images/projects/doctrust.png',
  },
  {
    id: '02',
    name: 'DietHub-NLP',
    year: '2024',
    description:
      'Edge-deployed NLP app that scrapes recipe URLs, fine-tunes DistilBERT for sugar estimation (regression loss 0.069), exports to ONNX int8 for client-side inference, with Llama 2 7B generating health explanations.',
    tags: ['HuggingFace', 'ONNX', 'Next.js', 'FastAPI', 'SHAP'],
    link: 'https://github.com/Byron1001/DietHub-NLP',
    image: '/images/projects/diethub.png',
  },
  {
    id: '03',
    name: 'UHI Index · EY Challenge',
    year: '2024',
    description:
      'Urban Heat Island prediction from Sentinel-2 & Landsat-8 satellite data. Extra Trees Regressor achieved R² ≈ 0.997. Secured top-20 finish in the EY Open Science Data Challenge.',
    tags: ['Python', 'Scikit-learn', 'GIS', 'Satellite Data'],
    link: 'https://github.com/Byron1001/uhi_index',
    image: null,
  },
  {
    id: '04',
    name: 'reFood',
    year: '2024',
    description:
      "PWA connecting KL restaurants with surplus food buyers at half-price. Fully spec'd product with time-decay pricing, mystery bag flows, waitlist/FIFO logic, and PDPA compliance. Deployed via GitHub Actions.",
    tags: ['Vanilla JS', 'PWA', 'GitHub Actions', 'Service Worker'],
    link: 'https://github.com/Byron1001/reFood',
    image: '/images/projects/refood.png',
  },
  {
    id: '05',
    name: 'PMC-VQA',
    year: '2023',
    description:
      'Medical visual question answering system aligning a vision encoder with LLaMA using 227k medical image–question pairs. Implements MedVInT-TE and MedVInT-TD architectures; SOTA on PMC-VQA and VQA-RAD benchmarks.',
    tags: ['PyTorch', 'DeepSpeed', 'HuggingFace', 'PMC-LLaMA'],
    link: 'https://github.com/Byron1001/PMC-VQA',
    image: null,
  },
];

export default function Projects() {
  const [openId, setOpenId] = useState(null);
  const projectsRef = useRef(null);

  const toggle = (id) => setOpenId(openId === id ? null : id);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-row', {
        opacity: 0,
        y: 10,
        filter: 'blur(4px)',
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.projects-list', start: 'top 82%' },
      });
    }, projectsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="projects" id="projects" ref={projectsRef}>
      <div className="section-header">
        <span className="section-index">04</span>
        <span className="section-label">Selected Work</span>
      </div>

      <div className="projects-list">
        {PROJECTS.map((p) => (
          <div
            key={p.id}
            className={`project-row${openId === p.id ? ' project-row--open' : ''}`}
            onClick={() => toggle(p.id)}
          >
            <div className="project-header">
              <span className="project-num">{p.id}</span>
              <span className="project-name">{p.name}</span>
              <span className="project-year">{p.year}</span>
            </div>

            <div className="project-detail">
              <div className="project-detail-main">
                <p className="project-desc">{p.description}</p>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="project-tag">{t}</span>
                  ))}
                </div>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  GitHub ↗
                </a>
              </div>
              {p.image && (
                <img
                  src={p.image}
                  alt={p.name}
                  className="project-img"
                  loading="lazy"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
