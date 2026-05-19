import { useFadeIn } from '../hooks/useFadeIn';

export default function Contact() {
  const headerRef = useFadeIn();
  const cardRef   = useFadeIn();

  return (
    <section id="contact">
      <div className="contact-glow" />
      <div className="section-inner contact-inner">

        <div className="contact-header fade-in" ref={headerRef}>
          <span className="section-label">Get in touch</span>
          <h2 className="section-heading">Let's build something<br />great together</h2>
          <p className="contact-sub" style={{ marginTop: 16 }}>
            I'm open to internships, collaborations, and interesting projects.
            Drop a message and I'll get back within 24 hours.
          </p>
        </div>

        <div className="contact-card fade-in" ref={cardRef} style={{ transitionDelay: '0.12s' }}>
          <div className="contact-email-label">// reach me at</div>
          <a href="mailto:mehrashiv8889@gmail.com" className="contact-email-link">
            mehrashiv8889@gmail.com
          </a>
          <div className="contact-divider" />
          <div className="contact-actions">
            <a href="mailto:mehrashiv8889@gmail.com" className="btn-primary">
              Send Message →
            </a>
            <a
              href="https://github.com/shivansh-mehra-01"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shivanshmehra01/"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              LinkedIn
            </a>
          </div>

          {/* Phone */}
          <p style={{ marginTop: 28, fontSize: 13, color: 'var(--text3)', fontFamily: "'Fira Code', monospace" }}>
            // also reachable at &nbsp;
            <a href="tel:+919303164688" style={{ color: 'var(--text2)', textDecoration: 'none' }}>
              +91-9303164688
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
