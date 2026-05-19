import { useFadeIn } from '../hooks/useFadeIn';

const skillsData = [
  {
    icon: '☕',
    title: 'Languages',
    tags: [
      { label: 'Java',       type: '' },
      { label: 'JavaScript', type: '' },
    ],
  },
  {
    icon: '🌐',
    title: 'Web Development',
    tags: [
      { label: 'React',      type: 'purple' },
      { label: 'Node.js',    type: 'purple' },
      { label: 'Express',    type: 'purple' },
      { label: 'MongoDB',    type: 'purple' },
      { label: 'MERN Stack', type: 'purple' },
    ],
  },
  {
    icon: '🗄️',
    title: 'Database',
    tags: [
      { label: 'MongoDB', type: 'pink' },
      { label: 'MySQL',   type: 'pink' },
    ],
  },
  {
    icon: '🛠️',
    title: 'Tools & Concepts',
    tags: [
      { label: 'Git',                type: '' },
      { label: 'GitHub',             type: '' },
      { label: 'VS Code',            type: '' },
      { label: 'Data Structures',    type: '' },
      { label: 'OOP',                type: '' },
      { label: 'DBMS',               type: '' },
      { label: 'Operating Systems',  type: '' },
    ],
  },
];

function SkillCard({ icon, title, tags, delay }) {
  const ref = useFadeIn();
  return (
    <div className="skill-card fade-in" ref={ref} style={{ transitionDelay: `${delay}s` }}>
      <span className="skill-icon">{icon}</span>
      <div className="skill-title">{title}</div>
      <div className="skill-tags">
        {tags.map((t) => (
          <span key={t.label} className={`tag ${t.type}`}>{t.label}</span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const headerRef = useFadeIn();

  return (
    <section id="skills">
      <div className="section-inner">
        <div className="skills-header fade-in" ref={headerRef}>
          <span className="section-label">What I work with</span>
          <h2 className="section-heading">Skills & Technologies</h2>
          <p className="section-sub" style={{ marginTop: 12 }}>
            My current toolkit — from core languages to full-stack web development.
          </p>
        </div>
        <div className="skills-grid">
          {skillsData.map((skill, i) => (
            <SkillCard key={skill.title} {...skill} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
