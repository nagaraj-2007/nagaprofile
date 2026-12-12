import { useEffect, useMemo, useState } from 'react';
import { Smartphone } from 'lucide-react';
import {
  FALLBACK_PROJECTS,
  PROJECT_FILTERS,
  SHEET_URLS,
  fetchSheetData,
  safeUrl,
} from '../data/portfolioData';
import { useScrollReveal } from '../hooks/usePortfolioEffects';

function matchesFilter(project, filter) {
  if (filter === 'all') return true;
  const haystack = project.stack.join(' ').toLowerCase();
  if (filter === 'sheets') {
    return haystack.includes('sheet') || haystack.includes('api');
  }
  return haystack.includes(filter);
}

export default function Projects() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const controller = new AbortController();

    fetchSheetData(SHEET_URLS.projects, controller.signal).then((data) => {
      if (!data.length) return;

      const normalized = [...data]
        .sort((a, b) => Number(a.order || 0) - Number(b.order || 0))
        .map((row) => {
          const title = (row.title || row['title '] || '').trim();
          if (!title) return null;
          const stackRaw = (row.stack || row['stack '] || '').trim();
          return {
            title,
            description: (row.description || row['description '] || '').trim(),
            stack: stackRaw ? stackRaw.split(',').map((t) => t.trim()).filter(Boolean) : [],
            image: (row.image || '').trim(),
            live: (row.live || '').trim(),
            code: (row.code || '').trim(),
          };
        })
        .filter(Boolean);

      if (normalized.length > 0) {
        setProjects(normalized);
      }
    });

    return () => controller.abort();
  }, []);

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesFilter(project, activeFilter)),
    [projects, activeFilter]
  );

  useScrollReveal(filteredProjects);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">Selected Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Mobile apps and experiments built with Flutter, Firebase, and API integrations.
          </p>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="Filter projects by technology">
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-btn${activeFilter === filter.id ? ' active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.length === 0 ? (
            <div className="empty-state">
              No projects match this filter yet. Try selecting <strong>All</strong> to view all work.
            </div>
          ) : (
            filteredProjects.map((project) => {
              const imgUrl = safeUrl(project.image);
              const liveUrl = safeUrl(project.live);
              const codeUrl = safeUrl(project.code);

              return (
                <article key={project.title} className="project-card reveal">
                  <div className="project-media">
                    {imgUrl ? (
                      <img src={imgUrl} alt={`${project.title} screenshot`} loading="lazy" />
                    ) : (
                      <div className="project-placeholder" aria-hidden="true">
                        <Smartphone size={28} />
                      </div>
                    )}
                  </div>

                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="project-tech">
                      {project.stack.map((tech) => (
                        <span key={`${project.title}-${tech}`}>{tech}</span>
                      ))}
                    </div>

                    <div className="project-buttons">
                      {liveUrl && (
                        <a
                          href={liveUrl}
                          className="btn btn-primary btn-small"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Preview
                        </a>
                      )}
                      {codeUrl && (
                        <a
                          href={codeUrl}
                          className="btn btn-secondary btn-small"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
