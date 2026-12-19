import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || 'Recruiter / Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s connect</h2>
          <p className="section-subtitle">
            {PROFILE.status} for {PROFILE.targetRoles} in {PROFILE.location} and across India.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <a href={`mailto:${PROFILE.email}`} className="contact-item">
              <div className="contact-item__left">
                <div className="contact-item__icon">
                  <Mail size={19} />
                </div>
                <div>
                  <div className="contact-item__label">Email</div>
                  <div className="contact-item__value">{PROFILE.email}</div>
                </div>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={13} style={{ display: 'inline', marginRight: 4 }} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} style={{ display: 'inline', marginRight: 4 }} />
                    Copy
                  </>
                )}
              </button>
            </a>

            <a
              href={PROFILE.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div className="contact-item__left">
                <div className="contact-item__icon">
                  <Linkedin size={19} />
                </div>
                <div>
                  <div className="contact-item__label">LinkedIn</div>
                  <div className="contact-item__value">{PROFILE.linkedin.label}</div>
                </div>
              </div>
            </a>

            <a
              href={PROFILE.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div className="contact-item__left">
                <div className="contact-item__icon">
                  <Github size={19} />
                </div>
                <div>
                  <div className="contact-item__label">GitHub</div>
                  <div className="contact-item__value">github.com/{PROFILE.github.label}</div>
                </div>
              </div>
            </a>

            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-item">
              <div className="contact-item__left">
                <div className="contact-item__icon">
                  <Phone size={19} />
                </div>
                <div>
                  <div className="contact-item__label">Phone</div>
                  <div className="contact-item__value">{PROFILE.phone}</div>
                </div>
              </div>
            </a>

            <div className="contact-item">
              <div className="contact-item__left">
                <div className="contact-item__icon">
                  <MapPin size={19} />
                </div>
                <div>
                  <div className="contact-item__label">Location</div>
                  <div className="contact-item__value">{PROFILE.location}</div>
                </div>
              </div>
            </div>
          </div>

          <form className="surface-card contact-form" onSubmit={handleSubmit}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
              Send a quick message
            </h3>
            <div className="form-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Recruiter or Hiring Manager"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@company.com"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Share details about an opportunity or collaboration..."
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                required
              />
            </div>

            <button type="submit" className="btn btn--primary">
              <Send size={16} />
              <span>Compose Email</span>
            </button>

            <p className="form-note">
              Opens your default email client pre-filled to {PROFILE.email}.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
