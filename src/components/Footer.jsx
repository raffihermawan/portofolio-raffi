import { Heart, Code2 } from 'lucide-react';
import '../styles/Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        {/* Brand */}
        <a className="footer-brand" href="#home" onClick={scrollToTop} aria-label="Back to top">
          MRH.
        </a>

        {/* Copyright */}
        <p className="footer-copy">
          © {year} <span>Muhammad Raffi Hermawan</span>. All rights reserved.
        </p>

        {/* Tech */}
        <div className="footer-tech" aria-label="Built with React.js">
          Built with <Heart size={14} style={{ color: '#ef4444', margin: '0 2px' }} aria-hidden="true" />
          using <Code2 size={14} aria-hidden="true" /> <strong>React.js</strong>
        </div>
      </div>
    </footer>
  );
}
