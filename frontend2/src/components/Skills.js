import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

import './Skills.css';

const I = `${process.env.PUBLIC_URL}/images/icons/`;

const SKILLS = [
  {
    category: 'Machine Learning',
    items: [
      { name: 'PyTorch',           primary: true,  icon: I+'pytorch.svg'     },
      { name: 'TensorFlow',        primary: true,  icon: I+'tensorflow.svg'  },
      { name: 'Scikit-learn',      primary: true,  icon: I+'scikitlearn.svg' },
      { name: 'Keras',             primary: false, icon: I+'keras.svg'       },
      { name: 'Gradient Boosting', primary: false, icon: null                },
      { name: 'Ensemble Methods',  primary: false, icon: null                },
      { name: 'timm',              primary: false, icon: null                },
      { name: 'HuggingFace',       primary: true,  icon: I+'huggingface.svg' },
    ],
  },
  {
    category: 'LLM & AI Systems',
    items: [
      { name: 'LangChain',          primary: true,  icon: I+'langchain.svg'  },
      { name: 'Prompt Engineering', primary: true,  icon: null               },
      { name: 'AutoGen',            primary: true,  icon: null               },
      { name: 'AWS Bedrock',        primary: true,  icon: null               },
      { name: 'Semantic Search',    primary: false, icon: null               },
      { name: 'RAG / Chunking',     primary: false, icon: null               },
      { name: 'HuggingFace',        primary: false, icon: I+'huggingface.svg'},
    ],
  },
  {
    category: 'Backend & Languages',
    items: [
      { name: 'Python',  primary: true,  icon: I+'python.svg'  },
      { name: 'FastAPI', primary: true,  icon: I+'fastapi.svg' },
      { name: 'SQL',     primary: true,  icon: I+'mysql.svg'   },
      { name: 'R',       primary: false, icon: I+'r.svg'       },
      { name: 'Java',    primary: false, icon: I+'java.svg'    },
      { name: 'C++',     primary: false, icon: I+'cplusplus.svg'},
      { name: 'Rust',    primary: false, icon: I+'rust.svg'    },
      { name: 'OpenCV',  primary: false, icon: I+'opencv.svg'  },
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    items: [
      { name: 'AWS Bedrock',      primary: true,  icon: null               },
      { name: 'AWS Kendra',       primary: true,  icon: null               },
      { name: 'AWS RDS',          primary: false, icon: null               },
      { name: 'Docker',           primary: true,  icon: I+'docker.svg'     },
      { name: 'Redis',            primary: true,  icon: I+'redis.svg'      },
      { name: 'NGINX',            primary: false, icon: I+'nginx.svg'      },
      { name: 'Azure Databricks', primary: false, icon: I+'databricks.svg' },
      { name: 'GitHub Actions',   primary: false, icon: I+'githubactions.svg'},
    ],
  },
  {
    category: 'Data & Visualization',
    items: [
      { name: 'Pandas',    primary: true,  icon: I+'pandas.svg'  },
      { name: 'NumPy',     primary: true,  icon: I+'numpy.svg'   },
      { name: 'Plotly',    primary: false, icon: I+'plotly.svg'  },
      { name: 'Matplotlib',primary: false, icon: null            },
      { name: 'Seaborn',   primary: false, icon: null            },
      { name: 'Jupyter',   primary: false, icon: I+'jupyter.svg' },
      { name: 'Streamlit', primary: false, icon: I+'streamlit.svg'},
    ],
  },
  {
    category: 'Frameworks & Tools',
    items: [
      { name: 'Next.js',         primary: true,  icon: I+'nextdotjs.svg'  },
      { name: 'React',           primary: false, icon: I+'react.svg'      },
      { name: 'TypeScript',      primary: false, icon: I+'typescript.svg' },
      { name: 'Flask',           primary: false, icon: I+'flask.svg'      },
      { name: 'PostgreSQL',      primary: false, icon: I+'postgresql.svg' },
      { name: 'Supabase',        primary: false, icon: I+'supabase.svg'   },
      { name: 'Git',             primary: false, icon: I+'git.svg'        },
    ],
  },
];

export default function Skills() {
  const skillsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skills-intro',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out',
          scrollTrigger: { trigger: '.skills-intro', start: 'top 95%', once: true } }
      );

      // Scrub each card in as it enters the viewport
      const cards = skillsRef.current?.querySelectorAll('.skill-card');
      cards?.forEach((card) => {
        gsap.fromTo(card,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 55%',
              scrub: 0.8,
            },
          }
        );
      });

      gsap.from('.skill-tag', {
        opacity: 0,
        scale: 0.9,
        duration: 0.3,
        stagger: 0.02,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.skills-grid', start: 'top 75%' },
      });
    }, skillsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="skills" id="skills" ref={skillsRef}>
      <div className="section-header">
        <span className="section-index">03</span>
        <span className="section-label">Stack</span>
      </div>

      <p className="skills-intro">
        Every tool below has shipped in production or research.
      </p>

      <div className="skills-grid">
        {SKILLS.map((group) => (
          <div key={group.category} className="skill-card">
            <p className="skill-card-title">{group.category}</p>
            <div className="skill-items">
              {group.items.map((item) => (
                <span
                  key={item.name}
                  className={`skill-tag${item.primary ? ' skill-tag--primary' : ''}`}
                >
                  {item.icon && (
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      className="skill-icon"
                    />
                  )}
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
