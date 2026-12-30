import React, { useEffect, useRef, useState } from 'react';

export function AboutPortrait() {
  const wrapRef = useRef(null);
  const rafRef = useRef(null);
  const targetRef = useRef({ x: 50, y: 46 });
  const currentRef = useRef({ x: 50, y: 46 });
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);

  const applyVars = (x, y) => {
    const el = wrapRef.current;
    if (!el) return;
    el.style.setProperty('--rx', `${x.toFixed(2)}%`);
    el.style.setProperty('--ry', `${y.toFixed(2)}%`);
    // Subtle opposite parallax shift (max ~10px X, ~8px Y)
    const px = ((50 - x) / 50) * 10;
    const py = ((50 - y) / 50) * 8;
    el.style.setProperty('--px', `${px.toFixed(2)}px`);
    el.style.setProperty('--py', `${py.toFixed(2)}px`);
  };

  const startLoop = () => {
    if (rafRef.current) return;
    const tick = () => {
      const cur = currentRef.current;
      const tgt = targetRef.current;
      const dx = tgt.x - cur.x;
      const dy = tgt.y - cur.y;
      cur.x += dx * 0.16;
      cur.y += dy * 0.16;
      applyVars(cur.x, cur.y);

      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        cur.x = tgt.x;
        cur.y = tgt.y;
        applyVars(cur.x, cur.y);
        rafRef.current = null;
      }
    };
    rafRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    applyVars(50, 46);
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  const updateTargetFromEvent = (e, snap = false) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    targetRef.current = { x, y };
    if (snap) {
      currentRef.current = { x, y };
      applyVars(x, y);
    } else {
      startLoop();
    }
  };

  const isRevealing = hovered || tapped;

  return (
    <div
      ref={wrapRef}
      className={`about-alfari-portrait ${isRevealing ? 'is-revealing' : ''}`}
      onPointerEnter={(e) => {
        if (e.pointerType === 'touch') return;
        updateTargetFromEvent(e, true);
        setHovered(true);
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        updateTargetFromEvent(e, false);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'touch') return;
        setHovered(false);
        targetRef.current = { x: 50, y: 46 };
        startLoop();
      }}
      onClick={(e) => {
        updateTargetFromEvent(e, false);
        setTapped((prev) => !prev);
      }}
      role="img"
      aria-label="Shariful Islam Ratim portrait with interactive spider reveal"
    >
      {/* Ambient crimson/cyan aura behind the silhouette on hover */}
      <span className="about-alfari-aura" aria-hidden="true" />

      {/* Base layer: user's clean cutout portrait fading smoothly at the bottom */}
      <img
        src="/images/ratim-about.png"
        alt="Shariful Islam Ratim"
        className="about-alfari-base"
        draggable="false"
      />

      {/* Reveal layer: clean text-free spider artwork clipped strictly inside the user's silhouette */}
      <div className="about-alfari-silhouette" aria-hidden="true">
        <div className="about-alfari-lens">
          <img
            src="/images/about-cyber-reveal.jpg?v=2"
            alt=""
            className="about-alfari-spider"
            draggable="false"
          />
        </div>
      </div>

      {/* Cursor-following subtle rim glow inside the silhouette on reveal */}
      <div className="about-alfari-glint" aria-hidden="true" />

      {/* Signature pulsing neon cyan dot accent matching alfari.my.id chest dot */}
      <span className="about-alfari-dot" aria-hidden="true" />
    </div>
  );
}
