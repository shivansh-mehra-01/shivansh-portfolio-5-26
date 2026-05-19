import { useFadeIn } from '../hooks/useFadeIn';
import { MapPin, GraduationCap, Trophy } from 'lucide-react';

export default function Hero() {
  const leftRef  = useFadeIn();
  const rightRef = useFadeIn();

  return (
    <section id="hero">
      <div className="hero-glow hero-glow-1" />
      <div className="hero-glow hero-glow-2" />
      <div className="hero-glow hero-glow-3" />

      <div className="hero-layout">
        {/* ── LEFT ───────────────────────────────── */}
        <div className="hero-left fade-in" ref={leftRef}>

          {/* Availability pill */}
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for Internships &amp; Projects
          </div>

          {/* Heading */}
          <h1 className="hero-title">
            Hi, I'm{' '}
            <span className="hero-title-accent">Shivansh</span>{' '}
            <span className="hero-title-last">Mehra</span>
          </h1>

          {/* Role tags */}
          <div className="hero-roles">
            <span className="hero-role-tag">Full Stack Developer</span>
            <span className="hero-role-divider">·</span>
            <span className="hero-role-tag">App Developer</span>
            <span className="hero-role-divider">·</span>
            <span className="hero-role-tag">CS Student</span>
          </div>

          {/* Description */}
          <p className="hero-subtitle">
            Computer Science student passionate about building{' '}
            <strong>web &amp; mobile applications</strong> using the{' '}
            <strong>MERN Stack &amp; Java</strong>. I turn ideas into
            real-world software that actually solves problems.
          </p>

          {/* CTA */}
          <div className="hero-actions">
            <a href="#projects" className="btn-primary">View Projects →</a>
            <a href="#contact"  className="btn-secondary">Let's Connect</a>
          </div>

          {/* Info chips */}
          <div className="hero-info-row">
            <span className="hero-info-chip">
              <MapPin size={13} strokeWidth={2} />
              Bhopal, India
            </span>
            <span className="hero-info-chip">
              <GraduationCap size={13} strokeWidth={2} />
              B.Tech CS · SIST
            </span>
            <span className="hero-info-chip">
              <Trophy size={13} strokeWidth={2} />
              3x Hackathon Winner
            </span>
          </div>

          {/* Stats */}
          <div className="hero-stats-row">
            <div className="hero-stat-item">
              <span className="hero-stat-num">5+</span>
              <span className="hero-stat-label">Projects Built</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat-item">
              <span className="hero-stat-num">8.05</span>
              <span className="hero-stat-label">CGPA</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat-item">
              <span className="hero-stat-num">App+Web</span>
              <span className="hero-stat-label">Development</span>
            </div>
          </div>
        </div>

        {/* ── RIGHT ──────────────────────────────── */}
        <div className="hero-right fade-in" ref={rightRef} style={{ transitionDelay: '0.18s' }}>

          {/* Photo card */}
          <div className="hero-photo-card">
            <img src="/my-image.png" alt="Shivansh Mehra" />

            {/* Floating badge bottom */}
            <div className="hero-photo-badge">
              <div>
                <div className="hero-photo-badge-name">Shivansh Mehra</div>
                <div className="hero-photo-badge-role">MERN · Java · App Dev</div>
              </div>
              <div className="hero-photo-badge-status">
                <span className="hero-status-dot" />
                Open
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
