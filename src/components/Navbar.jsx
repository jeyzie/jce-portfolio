import { useEffect, useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
const links = ['Home', 'About', 'Projects', 'Journey', 'Contact'];
export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-15% 0px -55% 0px' });
    links.forEach(link => {
      const section = document.getElementById(link.toLowerCase());
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return <header className="navbar">
    <a href="#home" className="logo" aria-label="JCE home">JC<span>E</span></a>
    <nav id="navigation" aria-label="Main navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
      {links.map(link => <a key={link} href={`#${link.toLowerCase()}`} aria-current={active === link.toLowerCase() ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{link}</a>)}
    </nav>
    <div className="nav-actions">
      <button className="theme-button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
        <Sun size={17} className="sun-icon" /><Moon size={17} className="moon-icon" />
        <span className={`theme-knob ${theme}`} aria-hidden="true">{theme === 'dark' ? <Moon size={17} /> : <Sun size={17} />}</span>
      </button>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X /> : <Menu />}</button>
    </div>
  </header>;
}
