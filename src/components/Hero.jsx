import { ArrowRight } from 'lucide-react';
import SocialLinks from './SocialLinks';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-greeting">
          <span aria-hidden="true" /> Hi, I’m
        </p>
        <h1>
          JOHN CARLO
          <br />
          <span>ENRIQUEZ</span>
        </h1>
        <p className="hero-role">
          BSIT Student <span>|</span> Aspiring Developer
        </p>
        <p className="hero-description">
          “I build, learn, and turn ideas
          <br />
          into reality.”
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            View My Projects <ArrowRight size={16} />
          </a>
          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>
        </div>

        <SocialLinks />
      </div>

      <div className="hero-visual">
        <div className="purple-shape" aria-hidden="true" />

        <div className="editor-decoration" aria-hidden="true">
          <div>
            <i />
            <i />
            <i />
          </div>
          <pre>
            {
              'const developer = {\n  name: "John Carlo",\n  passion: "building",\n  learning: true\n};\n\ncreateSomethingGreat();'
            }
          </pre>
        </div>

        <div className="hero-photo">
          <img
            src="/profile.png"
            alt="Portrait illustration of John Carlo Enriquez"
            fetchPriority="high"
          />
        </div>

        <pre
          className="code-box"
          aria-label="Code: while alive, learn, build, improve"
        >
          {'while (alive) {\n  learn();\n  build();\n  improve();\n}'}
        </pre>

        <p className="handwriting hero-note">
          Good
          <br />
          Code
          <br />
          Better
          <br />
          Future
        </p>

        <div className="student-card">
          A
          <br />
          STUDENT
          <br />
          TODAY
          <br />
          A DEVELOPER
          <br />
          TOMORROW
          <span className="purple-lines" aria-hidden="true">
            ╱
            <br />
            ╱
            <br />
            ╱
          </span>
        </div>
      </div>
    </section>
  );
}