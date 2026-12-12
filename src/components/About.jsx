import { Cloud, Code2, Smartphone } from 'lucide-react';

const ABOUT_CARDS = [
  {
    title: 'Who I Am',
    description:
      'A dedicated Flutter developer who enjoys turning everyday problems into fast, intuitive mobile applications with clean, maintainable code.',
    Icon: Code2,
  },
  {
    title: 'What I Build',
    description:
      'Cross-platform Android and web apps powered by Flutter, Firebase, and Google Sheets APIs — including interactive quiz platforms and utility tools.',
    Icon: Smartphone,
  },
  {
    title: "What I'm Learning",
    description:
      'Expanding into Cloud Architecture (2025–2027), microservices, and distributed backend infrastructure to pair mobile apps with resilient cloud systems.',
    Icon: Cloud,
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">About Me</span>
          <h2 className="section-title">Building mobile experiences with a systems mindset</h2>
          <p className="section-subtitle">
            Focused on clean UI architecture, practical API integrations, and continuous learning.
          </p>
        </div>

        <div className="about-grid">
          {ABOUT_CARDS.map(({ title, description, Icon }) => (
            <article key={title} className="bento-card reveal">
              <div className="card-icon-wrap" aria-hidden="true">
                <Icon size={24} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
