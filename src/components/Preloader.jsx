import React, { useEffect, useState } from 'react';

export function Preloader({ label, onDone }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let value = 0;
    const timer = window.setInterval(() => {
      value += Math.floor(Math.random() * 11) + 7;
      if (value >= 100) {
        value = 100;
        setProgress(100);
        window.clearInterval(timer);
        window.setTimeout(() => {
          setLeaving(true);
          window.setTimeout(() => onDone?.(), 760);
        }, 180);
      } else {
        setProgress(value);
      }
    }, 38);

    return () => window.clearInterval(timer);
  }, [onDone]);

  return (
    <div className={`welcome-screen-root ${leaving ? 'is-leaving' : ''}`} aria-live="polite">
      <div className="welcome-percent-wrap">
        <span className="welcome-percent-num">{progress}</span>
        <span className="welcome-percent-sign">%</span>
      </div>
      <div className="welcome-progress-track">
        <div className="welcome-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="welcome-caption">{label}</div>
    </div>
  );
}
