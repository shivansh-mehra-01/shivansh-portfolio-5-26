import { useFadeIn } from '../hooks/useFadeIn';
import { ExternalLink } from 'lucide-react';

const projectsData = [
  {
    thumbClass: 'project-thumb-shield',
    icon: '🛡️',
    num: '01',
    label: 'ai · safety',
    title: 'SHEild AI',
    desc: "An intelligent women's safety platform — real-time location tracking, voice-triggered SOS alerts, smart route suggestions, and predictive threat detection.",
    stack: ['React', 'Node.js', 'AI/ML', 'Vercel'],
    link: 'https://shield-ai-website.vercel.app/',
    live: true,
  },
  {
    thumbClass: 'project-thumb-parking',
    icon: '🚗',
    num: '02',
    label: 'computer vision',
    title: 'Smart Parking System',
    desc: 'Real-time parking monitoring system using YOLO and OpenCV to detect vehicle presence via live camera feed. Dynamically updates available slots on entry/exit.',
    stack: ['Python', 'YOLO', 'OpenCV', 'CV'],
    link: '#',
    live: false,
  },
  {
    thumbClass: 'project-thumb-sagar',
    icon: '🏫',
    num: '03',
    label: 'web platform',
    title: 'Sagar Common Platform',
    desc: 'Centralized platform for Sagar Group institutions — real-time announcements via Firebase Firestore, role-based access for Admin, Faculty & Students.',
    stack: ['MERN', 'Firebase', 'MongoDB', 'React'],
    link: '#',
    live: false,
  },
  {
    thumbClass: 'project-thumb-1',
    icon: '🌍',
    num: '04',
    label: 'full-stack · travel',
    title: 'Wanderlust',
    desc: 'A complete hotel and listings platform with secure authentication, robust reviews/ratings, session storage, and fully-integrated Cloudinary image uploading.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Bootstrap'],
    link: 'https://wonderlust-5-26.onrender.com',
    live: true,
  },
];

function ProjectCard({ thumbClass, icon, num, label, title, desc, stack, link, live, delay }) {
  const ref = useFadeIn();
  return (
    <div className="project-card fade-in" ref={ref} style={{ transitionDelay: `${delay}s` }}>
      <div className={`project-thumb ${thumbClass}`}>
        <div className="project-thumb-grid" />
        <span className="project-thumb-icon">{icon}</span>
        <span className="project-num-badge">{num}</span>
        {live && <span className="project-live-badge">Live ↗</span>}
      </div>
      <div className="project-body">
        <div className="project-type-label">{label}</div>
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{desc}</p>
        <div className="project-footer">
          <div className="project-stack">
            {stack.map((s) => (
              <span key={s} className="stack-tag">{s}</span>
            ))}
          </div>
          {link !== '#' ? (
            <a href={link} target="_blank" rel="noreferrer" className="project-link">
              View <ExternalLink size={12} strokeWidth={2.5} />
            </a>
          ) : (
            <span className="project-link project-link--soon">Soon</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const headerRef = useFadeIn();

  return (
    <section id="projects">
      <div className="section-inner">
        <div className="projects-header fade-in" ref={headerRef}>
          <span className="section-label">Selected work</span>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-sub" style={{ marginTop: 12 }}>
            Projects I've built — applying AI, computer vision, and full-stack web development to real problems.
          </p>
        </div>
        <div className="projects-grid">
          {projectsData.map((project, i) => (
            <ProjectCard key={project.title} {...project} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
