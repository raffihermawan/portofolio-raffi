import { Download, Mail, ArrowDown } from 'lucide-react';
import '../styles/Hero.css';

export default function Hero() {
  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      {/* Animated background */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="hero-grid" />
      </div>

      <div className="container">
        <div className="hero-content">
          {/* Greeting badge */}
          <div className="hero-greeting">
            <span className="hero-greeting-dot" aria-hidden="true" />
            <span>Available for Internship &amp; Freelance</span>
          </div>

          {/* Name */}
          <h1 className="hero-name">
            Muhammad{' '}
            <span className="hero-name-gradient">Raffi Hermawan</span>
          </h1>

          {/* Roles */}
          <div className="hero-roles" aria-label="Roles">
            <span className="hero-role-tag">
              🎓 Informatics Engineering Student
            </span>
            <span className="hero-role-separator" aria-hidden="true" />
            <span className="hero-role-tag">
              💻 Junior Web Developer
            </span>
          </div>

          {/* Description */}
          <p className="hero-description">
            Mahasiswa Teknik Informatika semester 8 yang memiliki semangat belajar tinggi,
            cepat beradaptasi, dan berpengalaman mengembangkan aplikasi berbasis web.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta">
            <a
              href="/CV-RAFFI (1).pdf"
              download="CV_Muhammad_Raffi_Hermawan.pdf"
              className="btn btn-primary"
              aria-label="Download CV"
            >
              <Download size={18} />
              Download CV
            </a>
            <a
              href="#contact"
              onClick={scrollToContact}
              className="btn btn-outline"
              aria-label="Contact Me"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero-scroll-line" />
        <ArrowDown size={14} />
      </div>
    </section>
  );
}
