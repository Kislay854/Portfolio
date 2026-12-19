import { useState } from 'react';
import { AlertCircle, Clock, ExternalLink, FlaskConical, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: 'progress', label: 'In Progress' },
  { key: 'verify', label: 'Verify Completion' },
  { key: 'prototype', label: 'Prototype' },
];

const STATUS_ICONS = {
  progress: Clock,
  verify: AlertCircle,
  prototype: FlaskConical,
};

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.statusVariant === filter);

  return (
    <section id="projects" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Selected work &amp; active builds</h2>
          <p className="section-subtitle">
            Each project displays its transparent development and verification status so work in
            progress is never misrepresented as finished.
          </p>
        </div>

        <div className="projects-toolbar">
          <div className="filter-group" role="tablist" aria-label="Filter projects by status">
            {FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={filter === item.key}
                className={`filter-btn ${filter === item.key ? 'filter-btn--active' : ''}`}
                onClick={() => setFilter(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <span className="projects-note">
            Showing {visibleProjects.length} of {PROJECTS.length} projects
          </span>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => {
            const StatusIcon = STATUS_ICONS[project.statusVariant] || Clock;
            return (
              <article className="project-card" key={project.id}>
                <div className="project-card__media">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="project-card__img"
                    loading="lazy"
                  />
                </div>

                <div className="project-card__body">
                  <span className={`project-status project-status--${project.statusVariant}`}>
                    <StatusIcon size={13} />
                    <span>{project.status}</span>
                  </span>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">{project.description}</p>

                  <div className="project-card__tech">
                    {project.techStack.map((tech) => (
                      <span className="tech-pill" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__footer">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link"
                    >
                      <Github size={16} />
                      <span>View on GitHub</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
