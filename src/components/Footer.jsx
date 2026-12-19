import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          &copy; {year} {PROFILE.name}. Built with React &amp; Vite • {PROFILE.location}
        </p>
        <div className="footer__links">
          <a href={`mailto:${PROFILE.email}`}>Email</a>
          <a href={PROFILE.github.url} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedin.url} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
