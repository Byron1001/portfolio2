import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  {
    category: 'Machine Learning',
    items: [
      { name: 'PyTorch',            primary: true  },
      { name: 'TensorFlow',         primary: true  },
      { name: 'Scikit-learn',       primary: true  },
      { name: 'Keras',              primary: false },
      { name: 'Gradient Boosting',  primary: false },
      { name: 'Ensemble Methods',   primary: false },
      { name: 'timm',               primary: false },
      { name: 'HuggingFace',        primary: true  },
    ],
  },
  {
    category: 'LLM & AI Systems',
    items: [
      { name: 'LangChain',          primary: true  },
      { name: 'Prompt Engineering', primary: true  },
      { name: 'AutoGen',            primary: true  },
      { name: 'AWS Bedrock',        primary: true  },
      { name: 'Semantic Search',    primary: false },
      { name: 'RAG / Chunking',     primary: false },
      { name: 'HuggingFace',        primary: false },
    ],
  },
  {
    category: 'Backend & Languages',
    items: [
      { name: 'Python',   primary: true  },
      { name: 'FastAPI',  primary: true  },
      { name: 'SQL',      primary: true  },
      { name: 'R',        primary: false },
      { name: 'Java',     primary: false },
      { name: 'C++',      primary: false },
      { name: 'Rust',     primary: false },
      { name: 'OpenCV',   primary: false },
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    items: [
      { name: 'AWS Bedrock',       primary: true  },
      { name: 'AWS Kendra',        primary: true  },
      { name: 'AWS RDS',           primary: false },
      { name: 'Docker',            primary: true  },
      { name: 'Redis',             primary: true  },
      { name: 'NGINX',             primary: false },
      { name: 'Azure Databricks',  primary: false },
      { name: 'CodePipeline',      primary: false },
    ],
  },
  {
    category: 'Data & Visualization',
    items: [
      { name: 'Pandas',            primary: true  },
      { name: 'NumPy',             primary: true  },
      { name: 'PowerBI',           primary: false },
      { name: 'Plotly',            primary: false },
      { name: 'Matplotlib',        primary: false },
      { name: 'Seaborn',           primary: false },
      { name: 'Microsoft Fabric',  primary: false },
    ],
  },
  {
    category: 'Methodology',
    items: [
      { name: 'CRISP-DM',           primary: true  },
      { name: 'Agile / SCRUM',      primary: true  },
      { name: 'Statistical Testing', primary: false },
      { name: 'A/B Testing',        primary: false },
      { name: 'XAI (SHAP, LIME)',   primary: false },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const introRef   = useRef(null);
  const gridRef    = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro text: clip-path wipe from left
      gsap.fromTo(
        introRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: introRef.current,
            start: 'top 85%',
          },
        }
      );

      // Category cards: stagger up from y:20
      const cards = gridRef.current.querySelectorAll('.skill-card');
      gsap.from(cards, {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
        },
      });

      // Skill tags within each card: scale + fade stagger
      cards.forEach((card) => {
        const tags = card.querySelectorAll('.skill-tag');
        gsap.from(tags, {
          opacity: 0,
          scale: 0.9,
          stagger: 0.03,
          duration: 0.35,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="skills" ref={sectionRef} id="skills">
      <div className="skills-header">
        <span className="skills-label">03</span>
        <h2 className="skills-title">Skills</h2>
      </div>

      <p className="skills-intro" ref={introRef}>
        Every tool below has shipped in production or research.
      </p>

      <div className="skills-grid" ref={gridRef}>
        {SKILLS.map(({ category, items }) => (
          <div className="skill-card" key={category}>
            <p className="skill-card-title">{category}</p>
            <div className="skill-tags">
              {items.map(({ name, primary }) => (
                <span
                  key={name}
                  className={`skill-tag${primary ? ' skill-tag--primary' : ''}`}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
