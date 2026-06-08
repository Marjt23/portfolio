import portfolio1 from '../assets/portfolio_1.png';
import portfolio3 from '../assets/portfolio_3.jpeg';
import './Portfolio.css';

const PROJECTS = [
  {
    id: 1,
    image: portfolio1,
    tags: ['UI/UX Design', 'Web Design'],
    title: 'Food & Restaurant App UI',
    desc: 'A clean, modern landing page design for a food delivery and restaurant service — featuring an organic layout, warm color palette, and food-focused visual hierarchy.',
    featured: false,
  },
  {
    id: 2,
    image: portfolio3,
    tags: ['UI/UX Design', 'E-Commerce'],
    title: 'Premium Tea Shop — Chayam',
    desc: 'A premium e-commerce web UI for a specialty tea brand, featuring elegant product displays, circular navigation, and a warm earthy color palette.',
    featured: false,
  },
];

export default function Portfolio() {
  return (
    <section className="portfolio" id="projects">
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-label">Portfolio</p>
            <h2 className="section-title">My Recent Works</h2>
          </div>
          <a href="#contact" className="btn-pill">
            View All Projects
            <span className="icon-circle">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        </div>

        <div className="portfolio-grid">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className={`project-card${project.featured ? ' featured' : ''}`}
            >
              <div className="project-img-wrap">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <a href="#" className="project-view-btn">
                    View Project
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="project-body">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
