import { Code2, Cpu, Database } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const HIGHLIGHTS = [
  {
    icon: Code2,
    title: 'Java Full Stack Engineering',
    desc: 'Building scalable backend services with Java & Spring Boot paired with responsive React.js interfaces.',
  },
  {
    icon: Cpu,
    title: 'AI & Computer Vision',
    desc: 'Exploring practical vision and AI pipelines using Python, OpenCV, and YOLOv8.',
  },
  {
    icon: Database,
    title: 'Data & SQL Foundations',
    desc: 'Experience with relational databases, SQL data manipulation, and Power BI reporting from BCCL.',
  },
];

export default function About() {
  return (
    <section id="about" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">Engineering software with clarity &amp; purpose</h2>
        </div>

        <div className="about-grid">
          <div className="about-left">
            <div className="surface-card about-copy">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="about-highlights">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="highlight-item" key={item.title}>
                    <div className="highlight-item__icon">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="highlight-item__title">{item.title}</h3>
                      <p className="highlight-item__desc">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="about-portrait-card">
            <div className="about-portrait-card__frame">
              <img
                src={PROFILE.portrait}
                alt={`${PROFILE.name} — Java Full Stack Developer`}
                className="about-portrait-card__img"
              />
            </div>
            <div className="about-portrait-card__caption">
              <div className="about-portrait-card__name">{PROFILE.name}</div>
              <div className="about-portrait-card__meta">
                {PROFILE.location} &middot; UEM Kolkata Graduate
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
