import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">Industry internship &amp; hands-on training</h2>
        </div>

        {EXPERIENCE.map((item) => (
          <article className="surface-card timeline-card" key={item.organization}>
            <div className="exp-header">
              <div>
                <h3 className="exp-role">{item.role}</h3>
                <p className="exp-org">{item.organization}</p>
              </div>
              <span className="exp-badge">
                <Briefcase size={13} style={{ display: 'inline', marginRight: 6, verticalAlign: -2 }} />
                {item.type}
              </span>
            </div>

            <ul className="exp-list">
              {item.highlights.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>

            <div className="tag-list">
              {item.skills.map((skill) => (
                <span className="tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
