import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Code2, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const NAV_LINKS = [
  { label: 'About',    href: '#about'    },
  { label: 'Skills',   href: '#skills'   },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact'  },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState('');

  /* Shrink navbar on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Track active section */
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveLink(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  /* Close mobile menu on resize */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        {/* ── Logo ────────────────────────── */}
        <a href="#hero" className="navbar-logo" aria-label="Home">
          <span className="navbar-logo-icon">
            <Code2 size={18} strokeWidth={2.5} />
          </span>
          <span className="navbar-logo-text">
            Shiv<span className="navbar-logo-dot">.dev</span>
          </span>
        </a>

        {/* ── Desktop links ───────────────── */}
        <ul className="navbar-links" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className={`navbar-link${activeLink === href.slice(1) ? ' navbar-link--active' : ''}`}
              >
                {label}
                <span className="navbar-link-indicator" />
              </a>
            </li>
          ))}
        </ul>

        {/* ── Right cluster ───────────────── */}
        <div className="navbar-right">
          {/* Theme toggle */}
          <button
            className="navbar-theme-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <span className="navbar-theme-btn-inner">
              {theme === 'dark'
                ? <Sun size={16} strokeWidth={2} />
                : <Moon size={16} strokeWidth={2} />
              }
            </span>
          </button>

          {/* Let's Connect CTA */}
          <a href="#contact" className="navbar-cta">
            Let's Connect
            <ArrowUpRight size={14} strokeWidth={2.5} />
          </a>

          {/* Mobile hamburger */}
          <button
            className="navbar-hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile drawer ──────────────────── */}
      <div className={`navbar-drawer${menuOpen ? ' navbar-drawer--open' : ''}`} aria-hidden={!menuOpen}>
        <ul role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="navbar-drawer-link"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="navbar-cta navbar-cta--full" onClick={() => setMenuOpen(false)}>
          Let's Connect
          <ArrowUpRight size={15} strokeWidth={2.5} />
        </a>
      </div>

      {/* Backdrop overlay */}
      {menuOpen && (
        <div className="navbar-overlay" onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}
