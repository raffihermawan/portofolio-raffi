import { useEffect, useRef } from 'react';
import { Briefcase, Calendar, MapPin, Users } from 'lucide-react';
import '../styles/Experience.css';

const EXPERIENCES = [
  {
    title: 'Web Developer Intern',
    company: 'Dinsa Daycare',
    period: 'Maret 2025 – Juli 2025',
    badge: 'Internship',
    icon: <Briefcase size={22} />,
    location: 'Tangerang Selatan',
    items: [
      'Mengembangkan sistem absensi berbasis geolocation untuk guru.',
      'Membuat fitur rekapitulasi lembur guru secara otomatis.',
      'Mengimplementasikan fitur Export PDF & Excel untuk laporan.',
      'Bekerja dalam tim 3 orang dengan metodologi Agile.',
    ],
  },
  {
    title: 'Staff Operasional Parkir',
    company: 'PT Garda Nusa Jaya',
    period: 'November 2022 – April 2023',
    badge: 'Daily Worker',
    icon: <Users size={22} />,
    location: 'Jakarta Selatan',
    items: [
      'Mengelola arus kendaraan masuk dan keluar area parkir.',
      'Memberikan pelayanan pelanggan dengan ramah dan profesional.',
      'Mengawasi dan memastikan keamanan area parkir.',
      'Koordinasi tim untuk operasional harian.',
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .timeline-item').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150);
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
    <section id="experience" className="section section-alt" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-label">03. Experience</span>
          <h2 className="section-title">Work History</h2>
          <p className="section-subtitle">
            Pengalaman kerja dan magang yang membentuk kemampuan profesional saya.
          </p>
        </div>

        <div className="experience-timeline">
          {EXPERIENCES.map((exp, idx) => (
            <div className="timeline-item reveal" key={idx}>
              {/* Dot */}
              <div className="timeline-dot" aria-hidden="true">
                {exp.icon}
              </div>

              {/* Card */}
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-title">{exp.title}</h3>
                    <div className="timeline-company">
                      <MapPin size={14} />
                      {exp.company} — {exp.location}
                    </div>
                    <span className="timeline-badge">{exp.badge}</span>
                  </div>
                  <span className="timeline-period">
                    <Calendar size={12} />
                    {exp.period}
                  </span>
                </div>

                <ul className="timeline-desc">
                  {exp.items.map((item, i) => (
                    <li key={i}>
                      <span className="timeline-desc-dot" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
