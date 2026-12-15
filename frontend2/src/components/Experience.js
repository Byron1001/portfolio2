import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    id: '01',
    role: 'AI Engineer',
    company: 'Ernst & Young Malaysia',
    team: 'Consulting, AI & Data',
    period: 'Jan 2025 – Present',
    current: true,
    highlights: [
      'Built multi-agent systems using AutoGen for generative tasks, automation, and context-aware knowledge retrieval across enterprise workflows.',
      'Developed optimized data ingestion pipelines using parallel computing — significantly reducing latency for large document handling at scale.',
      'Engineered LLM-based services for image search, service routing algorithms, and customized response generation with accuracy and relevance tuning.',
      'Integrated AWS RDS, Kendra, Bedrock, CodeCommit, CodePipeline, and Docker into secure, scalable AI-driven applications.',
      'Applied Redis for high-speed caching and inter-service communication within NGINX + Docker microservices environments.',
    ],
    stack: ['AutoGen', 'AWS Bedrock', 'AWS Kendra', 'Redis', 'Docker', 'NGINX', 'LangChain'],
  },
  {
    id: '02',
    role: 'Head of Department',
    company: 'Asia Pacific Analytics Club, APU',
    team: 'Public Relations & Marketing',
    period: 'May 2023 – Apr 2024',
    current: false,
    highlights: [
      'Designed and executed event marketing plans across 4 channels — social media, video, booth, and engagement — with 20+ committee members.',
      'Built an integrated calendar coordinating marketing initiatives across 4 departments, enabling precise scheduling and cross-team alignment.',
      'Secured sponsorships and invited prominent speakers for the club\'s tech talk series. Emceed member events and ran committee recruitment.',
    ],
    stack: [],
  },
];

export default function Experience() {
  const expRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-item', {
        opacity: 0,
        y: 16,
        duration: 0.65,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.exp-list', start: 'top 80%' },
      });
    }, expRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="experience" id="experience" ref={expRef}>
      <div className="section-header">
        <span className="section-index">02</span>
        <span className="section-label">Experience</span>
      </div>

      <div className="exp-list">
        {EXPERIENCE.map((e) => (
          <div key={e.id} className="exp-item">
            <span className="exp-num">{e.id}</span>
            <div className="exp-body">
              <div className="exp-header">
                <div className="exp-period">
                  <span>{e.period}</span>
                  {e.current && <span className="exp-current">Current</span>}
                </div>
                <h3 className="exp-role">{e.role}</h3>
                <p className="exp-company">{e.company} · {e.team}</p>
              </div>

              <ul className="exp-highlights">
                {e.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>

              {e.stack.length > 0 && (
                <div className="exp-stack">
                  {e.stack.map((s) => (
                    <span key={s} className="exp-stack-tag">{s}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
