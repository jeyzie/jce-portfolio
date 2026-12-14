import { useEffect, useRef, useState } from 'react';
import './Loader.css';

export default function Loader({ onDone }) {
  const [percent, setPercent] = useState(0);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState('counting'); // counting > photo > leaving > ripple
  const photoRef = useRef(null);
  const rootRef = useRef(null);

  // 0 to 100%
  useEffect(() => {
    document.body.classList.add('is-loading');
    window.scrollTo({ top: 0, behavior: 'instant' });
    let frame;
    let start;
    const tick = (time) => {
      start ??= time;
      const value = Math.min(100, Math.round(((time - start) / 1200) * 100));
      setPercent(value);
      if (value < 100) frame = requestAnimationFrame(tick);
      else setReady(true);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove('is-loading');
    };
  }, []);

  // pop, spin, glide, ripple
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    let frame;
    const photo = photoRef.current;
    const root = rootRef.current;

    async function run() {
      // Better approach
const getTarget = () => document.querySelector('.hero-photo img');

let target = getTarget();
if (!target) {
  // short retry (max ~300 ms)
  await new Promise(r => {
    const id = setInterval(() => {
      target = getTarget();
      if (target) {
        clearInterval(id);
        r();
      }
    }, 50);
    setTimeout(() => { clearInterval(id); r(); }, 300);
  });
}
if (!target) return onDone();

      // Place the flying photo exactly over the real one
      const box = target.getBoundingClientRect();
      const style = getComputedStyle(target);
      const frameStyle = getComputedStyle(target.closest('.hero-photo'));
      Object.assign(photo.style, {
        left: `${box.left}px`,
        top: `${box.top}px`,
        width: `${box.width}px`,
        height: `${box.height}px`,
        objectFit: style.objectFit,
        objectPosition: style.objectPosition,
        borderRadius: '45% 10% 0% 0%',
        overflow: 'hidden',
        maskImage: frameStyle.maskImage,
        WebkitMaskImage: frameStyle.webkitMaskImage,
        visibility: 'visible',
      });

      const dx = window.innerWidth / 2 - (box.left + box.width / 2);
      const dy = window.innerHeight / 2 - (box.top + box.height / 2);
      const size = Math.min(1, (window.innerHeight * 0.5) / box.height);
      const center = `translate(${dx}px, ${dy}px) scale(${size})`;

      // Pop
      await photo.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(0)` },
          { transform: `translate(${dx}px, ${dy}px) scale(${size * 1.15})`, offset: 0.7 },
          { transform: center },
        ],
        { duration: 400, fill: 'forwards' }
      ).finished;
      if (cancelled) return;

      // Spin
      await photo.animate(
        [{ transform: `${center} rotateY(0deg)` }, { transform: `${center} rotateY(360deg)` }],
        { duration: 500, easing: 'ease-in-out', fill: 'forwards' }
      ).finished;
      if (cancelled) return;

      // Glide to the profile spot
      setPhase('leaving');
      await photo.animate(
        [{ transform: center }, { transform: 'none' }],
        { duration: 500, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      ).finished;
      if (cancelled) return;

      // The photo has landed: show the real one and start the water drop
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      const r0 = Math.max(box.width, box.height) / 2;
      const rMax =
        Math.hypot(
          Math.max(cx, window.innerWidth - cx),
          Math.max(cy, window.innerHeight - cy)
        ) + 40;
      root.style.setProperty('--cx', `${cx}px`);
      root.style.setProperty('--cy', `${cy}px`);
      document.body.classList.remove('is-loading');
      setPhase('ripple');

      const duration = 1000;
      let begin;
      const grow = (time) => {
        begin ??= time;
        const t = Math.min(1, (time - begin) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        root.style.setProperty('--r', `${r0 + (rMax - r0) * eased}px`);
        root.style.setProperty('--o', `${1 - t}`);
        if (t < 1) frame = requestAnimationFrame(grow);
        else onDone();
      };
      frame = requestAnimationFrame(grow);
    }

    run();
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [ready, onDone]);

  return (
    <div ref={rootRef} className={`loader ${phase}`}>
      <div className="loader-bg" />
      <div className="loader-blur" />
      <div className="loader-ring" aria-hidden="true">
        <i /><i /><i />
      </div>

      {phase === 'counting' && (
        <div className="loader-progress" role="status">
          <span>{percent}%</span>
          <div><i style={{ width: `${percent}%` }} /></div>
        </div>
      )}

      <img ref={photoRef} className="loader-photo" src="/profile.png" alt="" />
      <button className="loader-skip" onClick={onDone}>Skip</button>
    </div>
  );
}