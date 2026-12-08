import SocialLinks from './SocialLinks';
import { contactLinks } from '../data';

export default function Contact() {
  const hasMissingLinks = contactLinks.some((link) => !link.href);

  return (
    <section className="section contact" id="contact">
      <div className="contact-content">
        <h2>
          <span className="slashes">//</span> Get In Touch
        </h2>
        <p>
          Let’s connect! Feel free to reach out for collaborations,
          opportunities, or just to say hi.
        </p>

        <SocialLinks labeled />

        {hasMissingLinks && (
          <p className="contact-note" id="contact-note" tabIndex={-1}>
            
          </p>
        )}
      </div>

      <p className="handwriting contact-quote">
        “Better
        <br />
        Things
        <br />
        Ahead”
        <span>– JCE</span>
      </p>
    </section>
  );
}