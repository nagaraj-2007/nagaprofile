import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';

const RESUME_SKILLS = [
  'Dart',
  'Flutter',
  'Firebase',
  'Google Sheets API',
  'JavaScript',
  'React',
  'C++',
  'HTML & CSS',
  'Git & GitHub',
  'Cloud Architecture (Learning)',
];

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="resume-dialog">
        <div className="resume-toolbar">
          <strong id="resume-dialog-title">Resume Preview</strong>
          <div className="resume-toolbar-actions">
            <button
              type="button"
              className="btn btn-primary btn-small"
              onClick={() => window.print()}
            >
              <Printer size={16} aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={16} aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
        </div>

        <div className="resume-sheet">
          <div className="resume-sheet-header">
            <h2>Naga Raj</h2>
            <p className="resume-role">
              Flutter Developer &bull; API Integrator &bull; Aspiring Cloud Architect
            </p>
            <div className="resume-links">
              <span>
                GitHub:{' '}
                <a href="https://github.com/nagaraj-2007" target="_blank" rel="noopener noreferrer">
                  github.com/nagaraj-2007
                </a>
              </span>
              <span>
                LinkedIn:{' '}
                <a
                  href="https://www.linkedin.com/in/nagaraj-cloud"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/nagaraj-cloud
                </a>
              </span>
            </div>
          </div>

          <section className="resume-section">
            <h3>Summary</h3>
            <p>
              Flutter developer focused on building clean, cross-platform mobile applications with
              real-time API and Firebase integrations, currently expanding into cloud architecture
              and distributed systems.
            </p>
          </section>

          <section className="resume-section">
            <h3>Technical Skills</h3>
            <div className="resume-tags">
              {RESUME_SKILLS.map((skill) => (
                <span key={skill} className="resume-tag">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h3>Featured Projects</h3>
            <div className="resume-item">
              <div className="resume-item-head">
                <span>Math Quiz App</span>
                <span className="resume-item-meta">Flutter &bull; Dart &bull; Google Sheets API</span>
              </div>
              <ul>
                <li>
                  Built an interactive quiz application with separate Teacher (question authoring)
                  and Student flows.
                </li>
                <li>
                  Connected Google Sheets as a lightweight real-time backend for dynamic question
                  updates.
                </li>
              </ul>
            </div>

            <div className="resume-item">
              <div className="resume-item-head">
                <span>Physics Quiz Platform</span>
                <span className="resume-item-meta">Flutter &bull; Firebase</span>
              </div>
              <ul>
                <li>
                  Designed scalable quiz state management and structured problem sets for
                  educational practice.
                </li>
              </ul>
            </div>

            <div className="resume-item">
              <div className="resume-item-head">
                <span>Tic Tac Toe &amp; Smart Calculator</span>
                <span className="resume-item-meta">Flutter &bull; Dart</span>
              </div>
              <ul>
                <li>
                  Created responsive mobile UI utilities showcasing clean state handling and
                  intuitive dark/light layouts.
                </li>
              </ul>
            </div>
          </section>

          <section className="resume-section">
            <h3>Journey &amp; Focus</h3>
            <div className="resume-item">
              <div className="resume-item-head">
                <span>Cloud Architecture &amp; Microservices (Learning)</span>
                <span className="resume-item-meta">2025 &ndash; 2027</span>
              </div>
              <p>
                Studying cloud fundamentals, scalable backend services, and distributed
                architecture patterns.
              </p>
            </div>
            <div className="resume-item">
              <div className="resume-item-head">
                <span>Flutter &amp; API Mobile Development</span>
                <span className="resume-item-meta">2024 &ndash; 2025</span>
              </div>
              <p>
                Built multiple cross-platform mobile apps integrating Firebase and Google Sheets
                APIs.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
