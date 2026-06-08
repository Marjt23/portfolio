import { useState, useEffect } from 'react';
import './Navbar.css';
const NAV_LINKS = [
  { label: 'Home',       href: '#home'       },
  { label: 'Portfolio',  href: '#projects'   },
  { label: 'Experience', href: '#experience' },
  { label: 'About',      href: '#about'      },
  { label: 'Tools',      href: '#tools'      },
];


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setActive(href);
    setOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    } else {
      // Section doesn't exist yet — scroll to top for placeholder links
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav-inner">
          <a href="#home" className="logo" onClick={(e) => handleNavClick(e, '#home')}>
            <span className="logo-dot">M</span>
            Marjorie.
          </a>

          <ul className={`nav-links ${open ? 'open' : ''}`}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={active === link.href ? 'active' : ''}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="nav-cta" onClick={(e) => handleNavClick(e, '#contact')}>Contact Me</a>

          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </div>
    </header>
  );
}
