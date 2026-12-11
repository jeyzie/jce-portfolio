import { useEffect, useRef, useState } from 'react';
import './Loader.css';

export default function Loader({ onDone }) {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState('counting');
  const photoRef = useRef(null);

  useEffect(() => {
    document.body.classList.add('is-loading');
    window.scrollTo({ top: 0, behavior: 'instant' });
    let frame;
    let start;
    const tick = (time) => {
      start ??= time;
      const value = Math.min(100, Math.round(((time - start) / 1500) * 100));
      setPercent(value);
      if (value < 100) frame = requestAnimationFrame(tick);
      else setPhase('photo');
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove('is-loading');
    };
  }, []);

  useEffect(() => {
    if (phase !== 'photo') return;
    let cancelled = false;
    const photo = photoRef.current;

    async function run() {
      const target = document.querySelector('.hero-photo img');
      if (!target) return onDone();
      await photo.decode().catch(() => {});
      if (cancelled) return;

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
        { duration: 450, fill: 'forwards' }
      ).finished;
      // Spin
      await photo.animate(
        [{ transform: `${center} rotateY(0deg)` }, { transform: `${center} rotateY(360deg)` }],
        { duration: 600, easing: 'ease-in-out', fill: 'forwards' }
      ).finished;
      if (cancelled) return;
      // Glide to the profile spot
      setPhase('leaving');
        await photo.animate(
        [{ transform: center }, { transform: 'none' }],
        { duration: 700, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
        ).finished;
      onDone();
    }

    run();
    // keep running when the phase changes to "leaving"
    photo.cancelRun = () => { cancelled = true; };
  }, [phase, onDone]);

  return (
    <div className={`loader ${phase}`}>
      <div className="loader-bg" />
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