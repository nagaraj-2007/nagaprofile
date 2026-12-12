import { ArrowRight, Cloud, FileText } from 'lucide-react';

export default function Hero({ onOpenResume }) {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="gradient-blob blob-1" />
        <div className="gradient-blob blob-2" />
      </div>

      <div className="container hero-layout">
        <div className="hero-content reveal">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>Open to Flutter &amp; Cloud Opportunities</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="text-gradient">Naga Raj</span>
          </h1>

          <p className="hero-role">Flutter Developer &bull; Problem Solver &bull; Cloud Learner</p>

          <p className="hero-description">
            I craft clean, responsive cross-platform mobile apps with Flutter, integrate real-time
            APIs, and am actively diving deeper into cloud architecture and scalable backend systems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
              <FileText size={18} aria-hidden="true" />
              <span>View Resume</span>
            </button>
            <a href="#contact" className="btn btn-ghost">
              Get in Touch
            </a>
          </div>

          <div className="hero-metrics">
            <div className="metric-item">
              <span className="metric-value">Flutter &amp; Dart</span>
              <span className="metric-label">Core Mobile Stack</span>
            </div>
            <div className="metric-divider" aria-hidden="true" />
            <div className="metric-item">
              <span className="metric-value">APIs &amp; Firebase</span>
              <span className="metric-label">Real-Time Backends</span>
            </div>
            <div className="metric-divider" aria-hidden="true" />
            <div className="metric-item">
              <span className="metric-value">Cloud Path</span>
              <span className="metric-label">2025 &ndash; 2027 Focus</span>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="portrait-frame">
            <div className="portrait-ring" aria-hidden="true" />
            <img
              src="assert/Gemini_Generated_Image_6snb266snb266snb.png"
              alt="Portrait of Naga Raj at a developer workstation"
              width={420}
              height={420}
            />
            <div className="floating-chip chip-top">
              <span className="chip-dot" />
              <span>Flutter Apps</span>
            </div>
            <div className="floating-chip chip-bottom">
              <Cloud size={16} aria-hidden="true" />
              <span>Cloud Architecture</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
