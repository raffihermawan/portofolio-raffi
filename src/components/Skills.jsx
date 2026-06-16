import { useEffect, useRef, useState } from 'react';
import { Code2, Cpu, Users, Clock, MessageSquare, Zap, Brain, Lightbulb } from 'lucide-react';
import '../styles/Skills.css';

const HARD_SKILLS = [
  { name: 'HTML',              emoji: '🌐', pct: 90 },
  { name: 'CSS',               emoji: '🎨', pct: 85 },
  { name: 'JavaScript',        emoji: '⚡', pct: 80 },
  { name: 'React.js',          emoji: '⚛️',  pct: 75 },
  { name: 'PHP',               emoji: '🐘', pct: 78 },
  { name: 'Laravel',           emoji: '🔴', pct: 75 },
  { name: 'MySQL',             emoji: '🗄️',  pct: 80 },
  { name: 'Microsoft Office',  emoji: '📄', pct: 88 },
  { name: 'Google Workspace',  emoji: '📊', pct: 85 },
];

const SOFT_SKILLS = [
  { icon: <Users size={16} />,        label: 'Teamwork' },
  { icon: <MessageSquare size={16} />, label: 'Communication' },
  { icon: <Clock size={16} />,        label: 'Time Management' },
  { icon: <Zap size={16} />,          label: 'Fast Adaptation' },
  { icon: <Brain size={16} />,        label: 'Problem Solving' },
  { icon: <Lightbulb size={16} />,    label: 'Critical Thinking' },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
            });
            setAnimated(true);
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-label">02. Skills</span>
          <h2 className="section-title">My Expertise</h2>
          <p className="section-subtitle">
            Teknologi dan kemampuan yang saya kuasai untuk membangun solusi web modern.
          </p>
        </div>

        <div className="skills-container">
          {/* Hard Skills */}
          <div className="skills-group reveal-left">
            <div className="skills-group-title">
              <div className="skills-group-title-icon"><Cpu size={18} /></div>
              Hard Skills
            </div>
            <div className="skills-hard-list">
              {HARD_SKILLS.map((skill) => (
                <div className="skill-item" key={skill.name}>
                  <div className="skill-item-header">
                    <span className="skill-item-name">
                      <span className="skill-item-emoji">{skill.emoji}</span>
                      {skill.name}
                    </span>
                    <span className="skill-item-pct">{skill.pct}%</span>
                  </div>
                  <div className="skill-bar-track" role="progressbar" aria-valuenow={skill.pct} aria-valuemin={0} aria-valuemax={100} aria-label={skill.name}>
                    <div
                      className={`skill-bar-fill${animated ? ' animated' : ''}`}
                      style={{ '--skill-pct': `${skill.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="skills-group reveal-right">
            <div className="skills-group-title">
              <div className="skills-group-title-icon"><Code2 size={18} /></div>
              Soft Skills
            </div>
            <div className="skills-soft-list">
              {SOFT_SKILLS.map((skill) => (
                <div className="soft-skill-tag" key={skill.label}>
                  <span className="soft-skill-tag-icon">{skill.icon}</span>
                  {skill.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
