import { ArrowUp } from 'lucide-react';
export default function Footer() {
  return <footer className="footer"><p>© {new Date().getFullYear()} John Carlo Enriquez. All rights reserved.</p><nav aria-label="Footer navigation"><a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav><a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUp size={20} /></a></footer>;
}
