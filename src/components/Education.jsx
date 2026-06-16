import { useEffect, useRef } from 'react';
import { GraduationCap, Calendar, Star, MapPin, BookOpen } from 'lucide-react';
import '../styles/Education.css';

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" className="section" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-label">05. Education</span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            Pendidikan formal yang membangun fondasi teknis dan analitik saya.
          </p>
        </div>

        <div className="education-wrapper reveal">
          <div className="education-card">
            {/* Icon */}
            <div className="education-icon-wrapper" aria-hidden="true">
              <GraduationCap size={36} />
            </div>

            {/* Details */}
            <div className="education-details">
              <div className="education-degree-label">S1 — Sarjana Teknik</div>
              <h3 className="education-institution">Universitas Pamulang</h3>
              <p className="education-program">Teknik Informatika</p>

              {/* Meta badges */}
              <div className="education-meta">
                <span className="education-meta-item">
                  <Calendar size={14} />
                  2022 – Sekarang
                </span>
                <span className="education-meta-item">
                  <MapPin size={14} />
                  Tangerang Selatan, Banten
                </span>
                <span className="education-meta-item">
                  <BookOpen size={14} />
                  Semester 8 (Aktif)
                </span>
              </div>

              {/* GPA Block */}
              <div className="education-gpa-block">
                <div>
                  <div className="education-gpa-value">3.51</div>
                </div>
                <div>
                  <div className="education-gpa-label">IPK / GPA</div>
                  <div className="education-gpa-max">dari skala 4.00</div>
                </div>
                <Star
                  size={20}
                  style={{ color: 'var(--accent-primary)', marginLeft: '0.5rem' }}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
