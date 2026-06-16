import { useEffect, useRef } from 'react';
import { Globe, Code2, Database, MapPin, ExternalLink } from 'lucide-react';
import '../styles/Projects.css';

const PROJECTS = [
  {
    number:  '01',
    title:   'Sistem Absensi Guru Dinsa Daycare',
    desc:    'Mengembangkan sistem absensi berbasis geolocation dengan fitur e-presensi, rekap lembur guru, serta export laporan dalam format PDF & Excel.',
    tech:    ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    icon:    <Globe size={32} />,
    gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
    github:  '#',
    demo:    '#',
  },
  {
    number:  '02',
    title:   'Sistem Keuangan Karang Taruna',
    desc:    'Sistem keuangan berbasis web dengan visualisasi data real-time untuk meningkatkan transparansi dan akuntabilitas keuangan organisasi Karang Taruna.',
    tech:    ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    icon:    <Database size={32} />,
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 50%, #ec4899 100%)',
    github:  '#',
    demo:    '#',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .project-card').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-label">04. Projects</span>
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">
            Proyek nyata yang saya kembangkan selama magang dan kuliah.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article className="project-card reveal" key={project.number}>
              {/* Banner */}
              <div className="project-card-banner">
                <div
                  className="project-card-banner-gradient"
                  style={{ background: project.gradient }}
                  aria-hidden="true"
                />
                <div className="project-card-banner-icon" aria-hidden="true">
                  {project.icon}
                </div>
              </div>

              {/* Body */}
              <div className="project-card-body">
                <div className="project-card-number">{project.number}</div>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.desc}</p>

                {/* Tech Stack */}
                <div className="project-card-tech">
                  {project.tech.map(t => (
                    <span className="tech-badge" key={t}>{t}</span>
                  ))}
                </div>

                {/* Actions */}
                <div className="project-card-actions">
                  <a
                    href={project.github}
                    className="project-action-link"
                    aria-label={`View ${project.title} on GitHub`}
                    rel="noopener noreferrer"
                  >
                    <Code2 size={16} />
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    className="project-action-link"
                    aria-label={`View live demo of ${project.title}`}
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
