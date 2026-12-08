import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FaPython, FaHtml5, FaJs, FaReact, FaGithub } from 'react-icons/fa';
import { SiFlutter, SiFirebase, SiSupabase } from 'react-icons/si';

const skills = [
  [FaPython, 'Python', 'python'],
  [FaHtml5, 'HTML/CSS', 'html'],
  [FaJs, 'JavaScript', 'javascript'],
  [FaReact, 'React', 'react'],
  [SiFlutter, 'Flutter', 'flutter'],
  [SiFirebase, 'Firebase', 'firebase'],
  [SiSupabase, 'Supabase', 'supabase'],
  [FaGithub, 'Git & GitHub', 'github'],
];

export default function Skills() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="section" id="skills">
      <div className="section-header">
        <div>
          <h2>
            <span className="slashes">//</span> My Skills
          </h2>
          <p>Tools and technologies I’ve worked with and currently learning.</p>
        </div>
        <button
          className="btn-outline"
          aria-expanded={expanded}
          aria-controls="skill-details"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Hide Details' : 'View Details'} <ArrowRight size={14} />
        </button>
      </div>

      <div className="skills-grid">
        {skills.map(([Icon, name, color]) => (
          <div className="skill-card" key={name}>
            <Icon className={`skill-icon ${color}`} />
            <span>{name}</span>
          </div>
        ))}
      </div>

      {expanded && (
        <div className="skill-details" id="skill-details">
          <p>
            <strong>Building & learning:</strong> Python and JavaScript
            programming, responsive interfaces with HTML, CSS and React, mobile
            development with Flutter, and backend tools with Firebase and
            Supabase.
          </p>
          <p>
            <strong>My workflow:</strong> Git and GitHub for version control,
            practice through personal projects, and learning something new with
            every build.
          </p>
        </div>
      )}
    </section>
  );
}