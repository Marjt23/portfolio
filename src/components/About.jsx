import { useEffect, useRef, useState } from 'react';
import aboutImg from '../assets/marjorie_about.jpg';
import './About.css';

const STATS = [
  { target: 20, label: 'Projects Completed' },
  { target: 5,  label: 'Industries Covered'  },
  { target: 2,  label: 'Years of Experience' },
];

const TAGS = [
  { label: 'UX/UI Design',      cls: 'tag-uxui'    },
  { label: 'Mobile App Design', cls: 'tag-mobile'   },
  { label: 'Website Design',    cls: 'tag-website'  },
  { label: 'Design System',     cls: 'tag-ds'       },
  { label: 'Prototype',         cls: 'tag-proto'    },
  { label: 'Dashboard',         cls: 'tag-dash'     },
  { label: 'Wireframe Design',  cls: 'tag-wire'     },
];

export default function About() {
  const statsRef = useRef(null);
  const [counts, setCounts] = useState(STATS.map(() => 0));
  const animated = useRef(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 1800;

          STATS.forEach((stat, i) => {
            const stepTime = Math.max(Math.floor(duration / stat.target), 20);
            let current = 0;
            const timer = setInterval(() => {
              current += 1;
              setCounts((prev) => {
                const next = [...prev];
                next[i] = current;
                return next;
              });
              if (current >= stat.target) clearInterval(timer);
            }, stepTime);
          });
        }
      },
      { threshold: 0.5 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Left – Avatar + Skill Tags */}
          <div className="about-visual">
            <div className="about-avatar-ring">
              <img src={aboutImg} alt="Marjorie Casilao" className="about-avatar-img" />
            </div>
            {TAGS.map((t) => (
              <span key={t.cls} className={`skill-tag ${t.cls}`}>{t.label}</span>
            ))}
          </div>

          {/* Right – Content */}
          <div className="about-content">
            <p className="section-label">About Me</p>
            <h2 className="about-title">
              Who is <span>Marjorie Casilao?</span>
            </h2>
            <p className="about-desc">
              I'm a dedicated BSIT student (class of 2023–2027) at Davao del Norte State College
              who works as a freelance designer and developer. I combine technical problem-solving
              with creative visual thinking to build products that feel natural, clean, and impactful.
            </p>

            <div className="about-stats" ref={statsRef}>
              {STATS.map((s, i) => (
                <div key={s.label}>
                  <p className="stat-num">{counts[i]}+</p>
                  <p className="stat-label">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="about-actions">
              <span className="signature">Marjorie Casilao</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
