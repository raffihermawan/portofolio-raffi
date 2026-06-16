import { useEffect, useRef, useState } from 'react';
import {
  Mail, Phone, Link2, MapPin, Send, CheckCircle
} from 'lucide-react';
import '../styles/Contact.css';

// Inline social icons since lucide-react v1+ has removed brand icons
const GithubIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

const CONTACT_ITEMS = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: 'raffih708@gmail.com',
    href: 'mailto:raffih708@gmail.com',
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone / WhatsApp',
    value: '+62 815-1192-9326',
    href: 'tel:+6281511929326',
  },
  {
    icon: <Link2 size={20} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/raffi-hermawan',
    href: 'https://linkedin.com/in/raffi-hermawan',
  },
  {
    icon: <MapPin size={20} />,
    label: 'Location',
    value: 'Jakarta Selatan, Indonesia',
    href: null,
  },
];

const SOCIAL_LINKS = [
  { icon: <GithubIcon size={18} />, href: 'https://github.com/raffihermawan', label: 'GitHub' },
  { icon: <LinkedinIcon size={18} />, href: 'https://www.linkedin.com/in/raffi-hermawan-9a080230b/', label: 'LinkedIn' },
  { icon: <InstagramIcon size={18} />, href: 'https://www.instagram.com/raffihermawannn/', label: 'Instagram' },
  { icon: <TwitterIcon size={18} />, href: '#', label: 'Twitter/X' },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [success, setSuccess] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY, // Masukkan Access Key Web3Forms Anda di sini
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          from_name: form.name || 'Portfolio Visitor',
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSuccess(true);
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        alert('Gagal mengirim pesan: ' + (result.message || 'Terjadi kesalahan.'));
      }
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan koneksi saat mengirim pesan.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section section-alt" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-label">06. Contact</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Ada proyek menarik? Mari berkolaborasi! Saya terbuka untuk diskusi dan peluang baru.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info reveal-left">
            <h3 className="contact-info-title">Mari Terhubung! 👋</h3>
            <p className="contact-info-subtitle">
              Saya selalu antusias untuk berdiskusi tentang proyek web development, peluang
              magang, atau sekadar berbagi ilmu. Jangan ragu untuk menghubungi saya!
            </p>

            <div className="contact-items">
              {CONTACT_ITEMS.map((item, i) => (
                item.href ? (
                  <a
                    key={i}
                    href={item.href}
                    className="contact-item"
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={`${item.label}: ${item.value}`}
                  >
                    <div className="contact-item-icon">{item.icon}</div>
                    <div>
                      <div className="contact-item-label">{item.label}</div>
                      <div className="contact-item-value">{item.value}</div>
                    </div>
                  </a>
                ) : (
                  <div key={i} className="contact-item" style={{ cursor: 'default' }}>
                    <div className="contact-item-icon">{item.icon}</div>
                    <div>
                      <div className="contact-item-label">{item.label}</div>
                      <div className="contact-item-value">{item.value}</div>
                    </div>
                  </div>
                )
              ))}
            </div>

            {/* Social */}
            <div className="contact-social">
              {SOCIAL_LINKS.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="contact-social-link"
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-card reveal-right">
            {success ? (
              <div className="form-success">
                <div className="form-success-icon">
                  <CheckCircle size={28} />
                </div>
                <h3>Pesan Terkirim!</h3>
                <p>Terima kasih telah menghubungi saya. Saya akan segera membalas pesan Anda.</p>
                <button className="btn btn-outline" onClick={() => setSuccess(false)}>
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Nama Lengkap</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-subject">Subjek</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Kolaborasi Proyek..."
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message">Pesan</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Ceritakan proyek atau peluang yang ingin Anda diskusikan..."
                    required
                  />
                </div>
                <button type="submit" className="form-submit" disabled={sending}>
                  {sending ? (
                    <>Mengirim...</>
                  ) : (
                    <><Send size={18} /> Kirim Pesan</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
