import { FaGithub, FaLinkedin, FaEnvelope, FaDiscord } from 'react-icons/fa';
import { contactLinks } from '../data';

const icons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Email: FaEnvelope,
  Discord: FaDiscord,
};

export default function SocialLinks({ labeled = false }) {
  return (
    <div className={labeled ? 'contact-links' : 'social-links'}>
      {contactLinks.map(({ name, href }) => {
        const Icon = icons[name];
        const label = name === 'Email' ? 'Email Me' : name;

        if (href) {
          const isExternal = href.startsWith('http');

          return (
            <a
              key={name}
              href={href}
              aria-label={name}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
            >
              <Icon />
              {labeled && label}
            </a>
          );
        }

        return (
          <a
            key={name}
            href="#contact"
            aria-label={`${name} — contact details coming soon`}
            title={`${name} details coming soon`}
            onClick={
              labeled
                ? (event) => {
                    event.preventDefault();
                    document.getElementById('contact-note')?.focus();
                  }
                : undefined
            }
          >
            <Icon />
            {labeled && label}
          </a>
        );
      })}
    </div>
  );
}