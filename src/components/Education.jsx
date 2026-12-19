import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic background</h2>
        </div>

        {EDUCATION.map((edu) => (
          <article className="surface-card timeline-card" key={edu.institution}>
            <div className="exp-header">
              <div>
                <h3 className="exp-role">{edu.degree}</h3>
                <p className="exp-org">{edu.institution}</p>
              </div>
              <span className="exp-badge">
                <GraduationCap
                  size={14}
                  style={{ display: 'inline', marginRight: 6, verticalAlign: -2 }}
                />
                {edu.status}
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              Core Focus: {edu.focus}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
