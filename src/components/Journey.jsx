import { CalendarDays, CodeXml, ChartNoAxesCombined, Rocket } from 'lucide-react';
import { FaPython } from 'react-icons/fa';
const steps = [[CalendarDays, 'Started exploring development', '2025'], [FaPython, 'Learning Python'], [CodeXml, 'Building projects'], [ChartNoAxesCombined, 'Continuously improving'], [Rocket, 'A better developer']];
export default function Journey() {
  return <section className="section journey" id="journey"><h2><span className="slashes">//</span> My Journey</h2><p className="section-subtitle">A timeline of my learning and growth.</p><div className="journey-content"><ol className="timeline">{steps.map(([Icon, label, year]) => <li key={label}><span className="timeline-icon"><Icon size={25} /></span><div>{year && <strong>{year}</strong>}<span>{label}</span></div></li>)}</ol><p className="handwriting journey-note">Small<br />Progress<br />Still<br />Progress<span>– JCE</span></p></div></section>;
}
