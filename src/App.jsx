import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PixelPet from './components/PixelPet';
import './App.css';
export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('jce-theme') === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('jce-theme', theme); } catch { /* Storage may be disabled. */ }
  }, [theme]);
  return <div className="portfolio">
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
    <main id="main"><Hero /><About /><Skills /><Projects /><Journey /><Contact /></main>
    <Footer />
    <PixelPet />
  </div>;
}
