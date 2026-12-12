import { useEffect, useState } from 'react';
import { FALLBACK_SKILLS, SHEET_URLS, fetchSheetData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/usePortfolioEffects';

export default function Skills() {
  const [skillCategories, setSkillCategories] = useState(FALLBACK_SKILLS);

  useScrollReveal(skillCategories);

  useEffect(() => {
    const controller = new AbortController();

    fetchSheetData(SHEET_URLS.skills, controller.signal).then((data) => {
      if (!data.length) return;

      const grouped = new Map();
      data.forEach((row) => {
        const skill = (row.skill || row['skill '] || '').trim();
        const category = (row.category || row['category '] || '').trim();
        if (!skill || !category) return;
        if (!grouped.has(category)) grouped.set(category, []);
        grouped.get(category).push(skill);
      });

      if (grouped.size > 0) {
        setSkillCategories(
          Array.from(grouped.entries()).map(([category, skills]) => ({ category, skills }))
        );
      }
    });

    return () => controller.abort();
  }, []);

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">Tech Stack</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Core languages, frameworks, and tools I use to design, build, and ship projects.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map(({ category, skills }) => (
            <article key={category} className="skill-category reveal">
              <h3>{category}</h3>
              <div className="skill-tags">
                {skills.map((skill) => (
                  <span key={`${category}-${skill}`} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
