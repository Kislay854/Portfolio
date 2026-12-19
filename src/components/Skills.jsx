import { BrainCircuit, Database, Layers, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICONS = [Layers, BrainCircuit, Database, Wrench];

export default function Skills() {
  return (
    <section id="skills" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">Technical stack &amp; capabilities</h2>
          <p className="section-subtitle">
            Technologies spanning Java full stack development, computer vision, and relational data
            management.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div className="surface-card" key={category.title}>
                <div className="skill-card__header">
                  <div className="skill-card__icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="skill-card__title">{category.title}</h3>
                    <p className="skill-card__sub">{category.subtitle}</p>
                  </div>
                </div>

                <div className="tag-list">
                  {category.items.map((skill) => (
                    <span className="tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
