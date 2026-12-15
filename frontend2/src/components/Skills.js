import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  {
    category: 'Machine Learning',
    items: [
      { label: 'PyTorch', primary: true },
      { label: 'TensorFlow', primary: true },
      { label: 'Scikit-learn', primary: true },
      { label: 'Keras' },
      { label: 'Gradient Boosting' },
      { label: 'Ensemble Methods' },
      { label: 'timm' },
    ],
  },
  {
    category: 'LLM & AI Systems',
    items: [
      { label: 'LangChain', primary: true },
      { label: 'Prompt Engineering', primary: true },
      { label: 'AutoGen', primary: true },
      { label: 'HuggingFace' },
      { label: 'Semantic Search' },
      { label: 'RAG / Chunking' },
      { label: 'AWS Bedrock' },
    ],
  },
  {
    category: 'Languages & Frameworks',
    items: [
      { label: 'Python', primary: true },
      { label: 'FastAPI' },
      { label: 'SQL' },
      { label: 'R' },
      { label: 'Java' },
      { label: 'C++' },
      { label: 'Rust' },
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    items: [
      { label: 'AWS Bedrock', primary: true },
      { label: 'AWS Kendra' },
      { label: 'AWS RDS' },
      { label: 'Docker' },
      { label: 'Redis' },
      { label: 'NGINX' },
      { label: 'Azure Databricks' },
    ],
  },
  {
    category: 'Data & Visualization',
    items: [
      { label: 'Pandas' },
      { label: 'NumPy' },
      { label: 'PowerBI' },
      { label: 'Plotly' },
      { label: 'Matplotlib' },
      { label: 'Seaborn' },
      { label: 'Microsoft Fabric' },
    ],
  },
];

export default function Skills() {
  const skillsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-row', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.skills-grid', start: 'top 80%' },
      });
    }, skillsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="skills" id="skills" ref={skillsRef}>
      <div className="section-header">
        <span className="section-index">03</span>
        <span className="section-label">Skills</span>
      </div>

      <div className="skills-grid">
        {SKILLS.map((group) => (
          <div key={group.category} className="skill-row">
            <span className="skill-category">{group.category}</span>
            <div className="skill-items">
              {group.items.map((item) => (
                <span
                  key={item.label}
                  className={`skill-tag${item.primary ? ' skill-tag--primary' : ''}`}
                >
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
