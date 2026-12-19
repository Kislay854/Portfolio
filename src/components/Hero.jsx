import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-showcase">
          <div className="hero-showcase__topbar">
            <span className="hero-showcase__brand">{PROFILE.brand}</span>
            <div className="status-pill status-pill--emerald">
              <span className="status-dot status-dot--emerald" aria-hidden="true" />
              <span>{PROFILE.status}</span>
            </div>
          </div>

          <div className="hero-showcase__media">
            <img
              src="/images/hero-workstation.jpg"
              alt="Developer coding at a dark triple-monitor workstation with purple ambient lighting"
              className="hero-showcase__img"
            />
          </div>

          <div className="hero-showcase__content">
            <div className="hero-showcase__intro-row">
              <div className="hero-showcase__avatar-wrap">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="hero-showcase__avatar"
                />
              </div>
              <div>
                <p className="hero-showcase__eyebrow">{PROFILE.eyebrow}</p>
                <h1 className="hero-showcase__title">{PROFILE.heroStatement}</h1>
              </div>
            </div>

            <p className="hero-showcase__subtitle">{PROFILE.headline}</p>

            <div className="hero-showcase__tags" aria-label="Core technologies">
              {PROFILE.heroTags.map((tag, index) => (
                <span
                  key={tag}
                  className={`hero-tag ${index === 0 ? 'hero-tag--featured' : ''}`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="hero-showcase__actions">
              <a href="#projects" className="btn btn--primary btn--block">
                <span>View Projects</span>
              </a>
              <a href="#contact" className="btn btn--secondary btn--block">
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero-showcase__footer">
              <span className="hero-showcase__location">
                <MapPin size={15} />
                <span>
                  {PROFILE.location} &middot; Open to Software Development Opportunities
                </span>
              </span>

              <div className="hero-showcase__links">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hero-showcase__icon-link"
                  aria-label="Email Kislay Prasad"
                >
                  <Mail size={16} />
                  <span>Email</span>
                </a>
                <a
                  href={PROFILE.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-showcase__icon-link"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-showcase__icon-link"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
