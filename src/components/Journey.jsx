import { useEffect, useState } from 'react';
import { FALLBACK_JOURNEY, SHEET_URLS, fetchSheetData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/usePortfolioEffects';

export default function Journey() {
  const [entries, setEntries] = useState(FALLBACK_JOURNEY);

  useScrollReveal(entries);

  useEffect(() => {
    const controller = new AbortController();

    fetchSheetData(SHEET_URLS.journey, controller.signal).then((data) => {
      if (!data.length) return;

      const normalized = [...data]
        .sort((a, b) => Number(a.order || 0) - Number(b.order || 0))
        .map((row) => {
          const year = (row.year || row[' year'] || '').trim();
          const text = (row.text || row['text '] || '').trim();
          if (!year) return null;
          return {
            year,
            title: (row.title || '').trim(),
            text,
          };
        })
        .filter(Boolean);

      if (normalized.length > 0) {
        setEntries(normalized);
      }
    });

    return () => controller.abort();
  }, []);

  return (
    <section id="journey" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">Timeline</span>
          <h2 className="section-title">Developer Journey</h2>
          <p className="section-subtitle">
            Key milestones from writing my first lines of code to building apps and studying cloud systems.
          </p>
        </div>

        <div className="journey-timeline">
          {entries.map((item, idx) => (
            <article key={`${item.year}-${idx}`} className="timeline-entry reveal">
              <div className="timeline-marker" aria-hidden="true" />
              <div className="timeline-card">
                <span className="timeline-year">{item.year}</span>
                {item.title && <h3>{item.title}</h3>}
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
