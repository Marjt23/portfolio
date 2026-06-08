import heroImg from '../assets/marjorie_hero.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-grid">
          {/* Left Content */}
          <div className="hero-content">
            <div className="badge-hello">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
              Hello There!
            </div>

            <h1 className="hero-title">
              I'm <span className="highlight">Marjorie Casilao,</span><br />
              Product Designer<br />
              Based in Philippines.
            </h1>

            <p className="hero-description">
              I'm an aspiring Product Designer & Developer — BSIT student at Davao del Norte
              State College and freelancer since 2025, building clean interfaces and digital
              experiences.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                View My Portfolio
                <span className="play-icon">
                  <svg width="9" height="11" viewBox="0 0 9 11" fill="white">
                    <path d="M0 0 L9 5.5 L0 11 Z" />
                  </svg>
                </span>
              </a>
              <a href="#contact" className="btn-outline">Hire Me</a>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hero-visual">
            <div className="hero-avatar-wrapper">
              <div className="hero-blob" />
              <img
                src={heroImg}
                alt="Marjorie Casilao"
                className="hero-avatar-img"
              />
            </div>

            {/* Floating Badges */}
            <div className="floating-badge badge-uiux">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M21 12H3" />
              </svg>
              UI/UX Designer
            </div>

            <div className="floating-badge badge-product">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Product Designer
            </div>

            {/* Rotating Badge */}
            <div className="rotating-badge">
              <svg viewBox="0 0 100 100">
                <path
                  id="circlePath"
                  d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text
                  fill="var(--color-primary)"
                  fontSize="7"
                  fontWeight="800"
                  fontFamily="'Outfit', sans-serif"
                  letterSpacing="1"
                >
                  <textPath href="#circlePath">HIRE ME • DESIGNER • DEVELOPER • </textPath>
                </text>
              </svg>
              <div className="rotating-badge-center">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="3">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
