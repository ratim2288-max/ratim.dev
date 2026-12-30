import React, { useEffect, useRef } from 'react';

// Crisp dark topographic / isobar contour line canvas matching alfari.my.id aesthetic
export function IsobarBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let cols = 0;
    let rows = 0;
    const cell = 26;
    let field = new Float32Array(0);
    let time = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / cell) + 2;
      rows = Math.ceil(height / cell) + 2;
      field = new Float32Array(cols * rows);
    }

    function noise(x, y, t) {
      return (
        Math.sin(x * 0.44 + t * 0.12) * Math.cos(y * 0.38 - t * 0.08) +
        0.58 * Math.sin(x * 0.25 - y * 0.31 + t * 0.1) +
        0.34 * Math.cos(x * 0.68 + y * 0.52 - t * 0.06) +
        0.24 * Math.sin(Math.hypot(x - 6.5, y - 4.2) * 0.52 - t * 0.05)
      );
    }

    function interp(a, b, level) {
      const d = b - a;
      if (Math.abs(d) < 1e-5) return 0.5;
      return Math.max(0, Math.min(1, (level - a) / d));
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      // Pure ultra-dark charcoal-navy base matching alfari.my.id
      ctx.fillStyle = '#04060b';
      ctx.fillRect(0, 0, width, height);

      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        width * 0.08,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.88
      );
      vignette.addColorStop(0, 'rgba(15, 20, 32, 0.16)');
      vignette.addColorStop(1, 'rgba(2, 3, 6, 0.68)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      // Broader organic topographic elevation loops matching alfari.my.id
      for (let r = 0; r < rows; r++) {
        const ny = r * 0.24;
        for (let c = 0; c < cols; c++) {
          const nx = c * 0.24;
          field[r * cols + c] = noise(nx, ny, time);
        }
      }

      const levels = [-1.2, -0.92, -0.64, -0.36, -0.08, 0.2, 0.48, 0.76, 1.04, 1.32];
      ctx.lineWidth = 0.95;

      for (let li = 0; li < levels.length; li++) {
        const level = levels[li];
        const isMajor = li % 3 === 1;
        ctx.strokeStyle = isMajor ? 'rgba(214, 224, 240, 0.115)' : 'rgba(160, 174, 198, 0.068)';
        ctx.beginPath();

        for (let r = 0; r < rows - 1; r++) {
          const y0 = r * cell;
          const y1 = y0 + cell;
          for (let c = 0; c < cols - 1; c++) {
            const x0 = c * cell;
            const x1 = x0 + cell;

            const tl = field[r * cols + c];
            const tr = field[r * cols + c + 1];
            const br = field[(r + 1) * cols + c + 1];
            const bl = field[(r + 1) * cols + c];

            let idx = 0;
            if (tl > level) idx |= 8;
            if (tr > level) idx |= 4;
            if (br > level) idx |= 2;
            if (bl > level) idx |= 1;
            if (idx === 0 || idx === 15) continue;

            const top = [x0 + interp(tl, tr, level) * cell, y0];
            const right = [x1, y0 + interp(tr, br, level) * cell];
            const bottom = [x0 + interp(bl, br, level) * cell, y1];
            const left = [x0, y0 + interp(tl, bl, level) * cell];

            const seg = (p, q) => {
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            };

            switch (idx) {
              case 1: case 14: seg(left, bottom); break;
              case 2: case 13: seg(bottom, right); break;
              case 3: case 12: seg(left, right); break;
              case 4: case 11: seg(top, right); break;
              case 5: seg(left, top); seg(bottom, right); break;
              case 6: case 9: seg(top, bottom); break;
              case 7: case 8: seg(left, top); break;
              case 10: seg(left, bottom); seg(top, right); break;
              default: break;
            }
          }
        }
        ctx.stroke();
      }
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resize();
    drawFrame();

    let last = performance.now();
    function loop(now) {
      if (now - last > 55) {
        time += (now - last) * 0.00042;
        last = now;
        drawFrame();
      }
      animId = requestAnimationFrame(loop);
    }

    if (!reducedMotion) {
      animId = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="isobar-canvas" aria-hidden="true" />;
}
