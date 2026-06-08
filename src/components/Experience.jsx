import './Experience.css';

const EXPERIENCE = [
  {
    date: '2025 – Present',
    badge: 'UI/UX & Brand Design',
    title: 'Freelance Designer',
    desc: 'Providing freelance design services, building modern web interfaces, restaurant and food app UIs, and user-centered digital solutions for local and online clients.',
  },
  {
    date: '2023 – 2027',
    badge: 'Davao del Norte State College',
    title: 'BSIT Student',
    desc: 'Studying Information Technology, specializing in systems design, web development, database systems, and human-computer interaction.',
  },
];

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container experience-inner">
        <p className="section-label">Background</p>
        <h2 className="experience-title">
          My <span>Experience</span> &amp; Education
        </h2>

        <div className="experience-grid">
          {EXPERIENCE.map((item) => (
            <div className="exp-card" key={item.title}>
              <div className="exp-top">
                <span className="exp-date">{item.date}</span>
                <span className="exp-badge">{item.badge}</span>
              </div>
              <h3 className="exp-title">{item.title}</h3>
              <div className="exp-divider" />
              <p className="exp-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
