import { useFadeIn } from '../hooks/useFadeIn';

const cards = [
  {
    icon: '🎓',
    title: 'B.Tech Computer Science',
    text: 'Studying at Sagar Institute of Science Technology and Research, Bhopal (2023–2027). CGPA: 8.05.',
  },
  {
    icon: '🏆',
    title: '3x Consecutive Hackathon Winner',
    text: 'Secured top positions in 3 consecutive hackathons, including the College EIM Hackathon theme victory.',
  },
  {
    icon: '🔭',
    title: 'Always Learning',
    text: 'Practicing DSA in Java, building MERN stack projects, and exploring new technologies every day.',
  },
];

export default function About() {
  const leftRef  = useFadeIn();
  const rightRef = useFadeIn();

  return (
    <section id="about">
      <div className="section-inner about-grid">
        {/* Left — text */}
        <div className="about-left fade-in" ref={leftRef}>
          <div className="about-header">
            <span className="section-label">About me</span>
            <h2 className="section-heading">Building real-world<br />apps, one line at a time</h2>
          </div>

          <div className="about-body">
            <p>
              Hey! I'm a <strong>Computer Science student</strong> at Sagar
              Institute of Science Technology and Research, Bhopal with a
              strong interest in <strong>Java and the MERN Stack</strong>.
            </p>
            <p>
              I enjoy building real-world applications and solving practical
              problems. From full-stack web apps to computer-vision systems,
              I love turning ideas into working software that makes a
              difference.
            </p>
            <p>
              I'm continuously learning — currently deepening my skills in{' '}
              <strong>Data Structures & Algorithms</strong> with Java and
              building production-grade MERN applications.
            </p>

            <div className="about-chips">
              {[
                'Java', 'JavaScript', 'React', 'Node.js',
                'Express', 'MongoDB', 'MySQL', 'Git',
              ].map((c) => (
                <span className="about-chip" key={c}>{c}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right — info cards */}
        <div className="about-right fade-in" ref={rightRef} style={{ transitionDelay: '0.12s' }}>
          {cards.map((c) => (
            <div className="about-card" key={c.title}>
              <span className="about-card-icon">{c.icon}</span>
              <div className="about-card-title">{c.title}</div>
              <div className="about-card-text">{c.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
