import {
  ArrowRight,
  GraduationCap,
  Gamepad2,
  Lightbulb,
  Coffee,
} from 'lucide-react';

const traits = [
  [GraduationCap, 'BSIT Student'],
  [Gamepad2, 'Gamer'],
  [Lightbulb, 'Always Learning'],
  [Coffee, 'Coffee Powered'],
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="about-text">
        <h2>
          <span className="slashes">/</span> About Me
        </h2>
        <p>
          I’m John Carlo Enriquez, a BSIT student and an aspiring developer.
          I’m passionate about learning, building projects,
          exploring AI technologies, and turning ideas into functional
          applications or to reality. I enjoy solving problems, improving my skills, and
          creating solutions that can make a real impact.
        </p>
        <a className="btn-primary btn-pill" href="#journey">
          Learn More <ArrowRight size={15} />
        </a>
      </div>

      <div className="about-cards">
        {traits.map(([Icon, label]) => (
          <div className="about-card" key={label}>
            <Icon size={30} strokeWidth={1.6} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}