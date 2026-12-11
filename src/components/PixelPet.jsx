import { useEffect, useRef, useState } from 'react';
import './PixelPet.css';

const SPRITE = [
  '.........OO.....',
  '........OPO.....',
  '.....OOOPPOO....',
  '...OOHHPPPPPOO..',
  '..OHHPPPPPPPPSO.',
  '..OHPPPPPPPPPSO.',
  '.OPPPPPPPPPPPSO.',
  '.OPPPPPPPPPPPSO.',
  'OOPPPPPPPPPPPSOO',
  'OPPPPPPPPPPPPSPO',
  '.OPPPPPPPPPPPSO.',
  '.OPPPPPPPPPPSSO.',
  '.OPPOPPPOPPPOSO.',
  '..OO.OOO.OOO.O..',
];

const COLORS = { O: '#3b2458', P: '#c9a2fa', H: '#eadbff', S: '#9d66e8' };
const ROOM = 200; // how far Jelly can walk, in pixels

export default function PixelPet() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const jumpUntil = useRef(0);
  const [excited, setExcited] = useState(false);
  const [message, setMessage] = useState('Hello! <3');

  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    let last = 0;
    let x = 0;
    let dir = 1; // 1 = moving left, -1 = moving right

    const rect = (color, px, py, w, h) => {
      ctx.fillStyle = color;
      ctx.fillRect(px, py, w, h);
    };

    const draw = (time) => {
      const delta = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      const jumpLeft = jumpUntil.current - performance.now();

      if (!still.matches && jumpLeft <= 0) {
        const max = Math.max(0, Math.min(ROOM, window.innerWidth - 180));
        x += dir * 40 * delta;
        if (x >= max) {
          x = max;
          dir = -1;
        } else if (x <= 0) {
          x = 0;
          dir = 1;
        }
      }
      containerRef.current.style.translate = `${-x}px 0`;

      let y = still.matches ? 7 : 7 + Math.round(Math.sin(time / 350) * 4);
      if (jumpLeft > 0) y -= Math.round(Math.sin((jumpLeft / 550) * Math.PI) * 6);

      ctx.clearRect(0, 0, 128, 112);
      ctx.save();
      if (dir === -1) {
        // mirror Jelly when moving right
        ctx.translate(128, 0);
        ctx.scale(-1, 1);
      }

      // Body
      SPRITE.forEach((row, r) => {
        [...row].forEach((p, c) => {
          if (p !== '.') rect(COLORS[p], 8 + c * 7, y + r * 7, 7, 7);
        });
      });

      // Face (drawn looking left)
      const look = -7;
      const blink = time % 4000 < 150;
      [40, 75].forEach((ex) => {
        rect(COLORS.O, ex + look, y + (blink ? 49 : 42), 10, blink ? 4 : 14);
        if (!blink) rect('#fff', ex + look + 2, y + 44, 4, 4);
      });
      rect(COLORS.O, 57 + look, y + 60, 11, jumpLeft > 0 ? 10 : 4);
      rect('#f29ad8', 29 + look, y + 59, 10, 5);
      rect('#f29ad8', 86 + look, y + 59, 10, 5);

      // Sparkles
      if (Math.sin(time / 300) > 0) {
        rect(COLORS.H, 6, 18, 3, 11);
        rect(COLORS.H, 2, 22, 11, 3);
      } else {
        rect(COLORS.H, 119, 34, 3, 11);
        rect(COLORS.H, 115, 38, 11, 3);
      }

      ctx.restore();
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  function interact() {
    if (performance.now() < jumpUntil.current) return;
    jumpUntil.current = performance.now() + 550;
    setExcited(true);
    setMessage('Boo! ✨');
    setTimeout(() => {
      setExcited(false);
      setMessage('That was fun!');
    }, 650);
  }

  return (
    <div className="pixel-pet-container" ref={containerRef}>
      <div className="pet-message">{message}</div>
      <button
        className="pixel-pet-button"
        onClick={interact}
        aria-label="Play with your purple pixel ghost"
        title="Click to play!"
      >
        <canvas ref={canvasRef} width="128" height="112" className="pixel-pet-canvas" />
      </button>
      <div className="pet-name">Ally</div>
      <div className="pet-status">{excited ? '✦ Excited' : '♥ Happy'}</div>
    </div>
  );
}