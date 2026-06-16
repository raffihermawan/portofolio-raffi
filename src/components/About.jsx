import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Star, BookOpen, Award } from 'lucide-react';
import '../styles/About.css';

/* ─────────────────────────────────────────────────────────
   Ganti "/profile.jpg" dengan nama file foto kamu.
   Letakkan file foto di folder: public/
   Contoh: public/profile.jpg  →  src="/profile.jpg"
   ───────────────────────────────────────────────────────── */
const PHOTO_SRC = '/FOTO PROFILE.png';

function ProfilePhoto() {
  const [error, setError] = useState(false);

  if (error) {
    // Fallback ke inisial jika foto tidak ditemukan
    return <span className="about-avatar-initials">MR</span>;
  }

  return (
    <img
      src={PHOTO_SRC}
      alt="Muhammad Raffi Hermawan"
      className="about-avatar-img"
      onError={() => setError(true)}
      draggable={false}
    />
  );
}

const STATS = [
  { icon: <BookOpen size={18} />, value: 'Semester 8', label: 'Current Semester' },
  { icon: <GraduationCap size={18} />, value: 'Tek. Informatika', label: 'Program Studi' },
  { icon: <Award size={18} />, value: 'Universitas Pamulang', label: 'Perguruan Tinggi' },
  { icon: <Star size={18} />, value: '3.51 / 4.00', label: 'IPK' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
            if (entry.isIntersecting) {
              setTimeout(() => el.classList.add('visible'), i * 100);
            }
          });
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section section-alt" ref={sectionRef}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-label">01. About Me</span>
          <h2 className="section-title">Who I Am</h2>
          <p className="section-subtitle">
            Seorang mahasiswa yang antusias tentang pengembangan web dan teknologi modern.
          </p>
        </div>

        <div className="about-grid">
          {/* Visual */}
          <div className="about-visual reveal-left">
            <div className="about-avatar-wrapper">
              <div className="about-avatar-ring-dashed" aria-hidden="true" />
              <div className="about-avatar-ring" aria-hidden="true" />
              <div className="about-avatar" aria-label="Foto profil Muhammad Raffi Hermawan">
                <ProfilePhoto />
              </div>

              {/* Floating badge — GPA */}
              <div className="about-stat-float about-stat-float-gpa" aria-hidden="true">
                <div className="about-stat-float-icon">
                  <Star size={16} />
                </div>
                <div>
                  <div className="about-stat-float-label">IPK</div>
                  <div className="about-stat-float-value">3.51 / 4.00</div>
                </div>
              </div>

              {/* Floating badge — Semester */}
              <div className="about-stat-float about-stat-float-sem" aria-hidden="true">
                <div className="about-stat-float-icon">
                  <BookOpen size={16} />
                </div>
                <div>
                  <div className="about-stat-float-label">Semester</div>
                  <div className="about-stat-float-value">8 (Aktif)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="about-text reveal-right">
            <p>
              Mahasiswa semester 8 Teknik Informatika Universitas Pamulang dengan pengalaman
              magang sebagai Web Developer Intern. Memiliki kemampuan dalam pengembangan aplikasi
              web, pengolahan data, dokumentasi, dan kerja tim. Berpengalaman mengembangkan sistem
              absensi berbasis geolocation dan rekapitulasi lembur berbasis web.
            </p>

            <div className="about-stats">
              {STATS.map((s, i) => (
                <div className="about-stat-card" key={i}>
                  <div className="about-stat-card-icon">{s.icon}</div>
                  <span className="about-stat-card-value">{s.value}</span>
                  <span className="about-stat-card-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
