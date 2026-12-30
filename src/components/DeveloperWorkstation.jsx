import React, { useEffect, useState } from 'react';
import { Code2, Cpu, Rocket } from 'lucide-react';

const CODE_SNIPPETS = {
  code: [
    'const portfolio = createScene({',
    '  theme: "cobalt-dark",',
    '  languages: ["en", "bn"],',
    '  motion: "gsap + 3d",',
    '  fps: 60,',
    '});',
    'portfolio.render();',
  ],
  build: [
    '$ npm run build',
    'vite v6.2.0 building...',
    '✓ 48 modules transformed',
    '✓ lanyard-3d.js   118 kB',
    '✓ app-bundle.css   14 kB',
    '✓ built in 1.14s',
    'status: READY TO DEPLOY',
  ],
  live: [
    'GET /portfolio  200 OK',
    'Region: Edge Global',
    'Lighthouse: 99 / 100',
    'WebGL Lanyard: ACTIVE',
    'Guestbook: SYNCED',
    'Uptime: 99.98%',
    '● Production is LIVE',
  ],
};

export function DeveloperWorkstation({ copy, onModeChange }) {
  const [mode, setMode] = useState('code');
  const [charCount, setCharCount] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const lines = CODE_SNIPPETS[mode];
  const fullText = lines.join('\n');

  useEffect(() => {
    setCharCount(0);
    const interval = window.setInterval(() => {
      setCharCount((prev) => {
        if (prev >= fullText.length) {
          return fullText.length;
        }
        return prev + 2;
      });
    }, 34);
    return () => window.clearInterval(interval);
  }, [mode, fullText]);

  // Loop typing gently once finished
  useEffect(() => {
    if (charCount < fullText.length) return;
    const timeout = window.setTimeout(() => setCharCount(0), 2600);
    return () => window.clearTimeout(timeout);
  }, [charCount, fullText.length]);

  const typedLines = fullText.slice(0, charCount).split('\n');

  const accentColor =
    mode === 'build' ? '#38bdf8' : mode === 'live' ? '#10b981' : '#3b82f6';
  const secondaryColor =
    mode === 'build' ? '#818cf8' : mode === 'live' ? '#00f0ff' : '#38bdf8';

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  const handleMode = (next) => {
    setMode(next);
    onModeChange?.();
  };

  const lineColor = (line) => {
    if (line.startsWith('✓') || line.includes('LIVE') || line.includes('200 OK')) return '#34d399';
    if (line.startsWith('$') || line.includes('const ')) return '#38bdf8';
    if (line.includes('status:') || line.includes('Lighthouse')) return '#a5b4fc';
    if (line.includes('themes') || line.includes('"')) return '#fbbf24';
    return '#cbd5e1';
  };

  return (
    <div
      className="workstation-wrap"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <div
        className="workstation-glow"
        style={{
          background: `radial-gradient(circle, ${accentColor}44 0%, ${secondaryColor}1e 42%, rgba(7,8,12,0) 74%)`,
        }}
      />

      <div
        className="workstation-stage"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <svg
          className="workstation-svg"
          viewBox="0 0 520 420"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Animated developer dual-monitor coding workstation"
        >
          <defs>
            <linearGradient id="deskTop" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0e1628" />
              <stop offset="50%" stopColor="#16223d" />
              <stop offset="100%" stopColor="#0c1222" />
            </linearGradient>
            <linearGradient id="screenGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0b1326" />
              <stop offset="100%" stopColor="#050914" />
            </linearGradient>
            <linearGradient id="frameMetal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <filter id="neonBlur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Back wall ambient LED bar */}
          <rect
            x="96"
            y="84"
            width="284"
            height="6"
            rx="3"
            fill={accentColor}
            opacity="0.55"
            filter="url(#neonBlur)"
          />

          {/* Floating code badges */}
          <g className="ws-float-1">
            <rect
              x="26"
              y="56"
              width="74"
              height="30"
              rx="10"
              fill="rgba(12, 18, 34, 0.92)"
              stroke={secondaryColor}
              strokeOpacity="0.45"
            />
            <text
              x="63"
              y="75"
              textAnchor="middle"
              fill={secondaryColor}
              fontSize="11"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              {'<React />'}
            </text>
          </g>

          <g className="ws-float-2">
            <rect
              x="398"
              y="28"
              width="86"
              height="28"
              rx="10"
              fill="rgba(12, 18, 34, 0.92)"
              stroke={accentColor}
              strokeOpacity="0.5"
            />
            <circle cx="412" cy="42" r="3.5" fill="#10b981" />
            <text
              x="448"
              y="46"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="10"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              60 FPS
            </text>
          </g>

          <g className="ws-float-3">
            <rect
              x="12"
              y="186"
              width="58"
              height="28"
              rx="10"
              fill="rgba(12, 18, 34, 0.92)"
              stroke="#818cf8"
              strokeOpacity="0.45"
            />
            <text
              x="41"
              y="204"
              textAnchor="middle"
              fill="#a5b4fc"
              fontSize="11"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              {'{ 3D }'}
            </text>
          </g>

          {/* Vertical Secondary Monitor (Right) */}
          <g transform="translate(382, 82)">
            {/* Stand */}
            <rect x="40" y="182" width="12" height="58" rx="4" fill="#1e293b" />
            <ellipse cx="46" cy="240" rx="28" ry="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
            {/* Bezel */}
            <rect
              x="0"
              y="0"
              width="98"
              height="188"
              rx="12"
              fill="url(#frameMetal)"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.5"
            />
            <rect x="6" y="7" width="86" height="172" rx="8" fill="#050a16" />
            {/* Mini dashboard on side monitor */}
            <rect x="14" y="18" width="42" height="6" rx="3" fill={secondaryColor} opacity="0.85" />
            <circle cx="78" cy="21" r="3" fill="#10b981" />
            <rect x="14" y="34" width="70" height="44" rx="6" fill="#0c152b" stroke="rgba(255,255,255,0.08)" />
            {/* Animated equalizer bars */}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect
                key={i}
                className="ws-wave-bar"
                x={20 + i * 9}
                y={46}
                width="5"
                height="24"
                rx="2.5"
                fill={i % 2 === 0 ? accentColor : secondaryColor}
                style={{ animationDelay: `${i * 0.14}s` }}
              />
            ))}
            {/* Logs */}
            {[0, 1, 2, 3, 4, 5].map((r) => (
              <rect
                key={r}
                x="14"
                y={90 + r * 13}
                width={r % 2 === 0 ? 64 : 46}
                height="5"
                rx="2.5"
                fill={r === 0 ? '#34d399' : '#334155'}
                opacity={r === 0 ? 0.9 : 0.75}
              />
            ))}
            {/* Status chip */}
            <rect x="14" y="160" width="70" height="10" rx="5" fill={`${accentColor}26`} />
            <rect x="14" y="160" width="48" height="10" rx="5" fill={accentColor} opacity="0.8" />
          </g>

          {/* Main Ultra-Wide Coding Monitor */}
          <g transform="translate(68, 92)">
            {/* Stand neck & base */}
            <path d="M132 198 L162 198 L174 248 L120 248 Z" fill="#1e293b" stroke="#334155" strokeWidth="1" />
            <rect x="96" y="244" width="102" height="10" rx="5" fill="#0f172a" stroke="#334155" strokeWidth="1" />
            {/* Monitor shell */}
            <rect
              x="0"
              y="0"
              width="296"
              height="202"
              rx="14"
              fill="url(#frameMetal)"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.6"
            />
            {/* Inner screen */}
            <rect x="8" y="8" width="280" height="180" rx="9" fill="url(#screenGlow)" />
            {/* Screen editor topbar */}
            <rect x="8" y="8" width="280" height="24" rx="9" fill="#0d1528" />
            <rect x="8" y="22" width="280" height="10" fill="#0d1528" />
            <circle cx="24" cy="20" r="3.6" fill="#ef4444" />
            <circle cx="37" cy="20" r="3.6" fill="#f59e0b" />
            <circle cx="50" cy="20" r="3.6" fill="#10b981" />
            <rect x="66" y="13" width="76" height="15" rx="4" fill="#16223d" />
            <text
              x="104"
              y="23"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {mode === 'code' ? 'App.jsx' : mode === 'build' ? 'terminal' : 'edge-log'}
            </text>
            <text
              x="278"
              y="23"
              textAnchor="end"
              fill={secondaryColor}
              fontSize="7"
              fontFamily="JetBrains Mono, monospace"
            >
              {mode.toUpperCase()}
            </text>

            {/* Line numbers rail */}
            <rect x="8" y="32" width="24" height="136" fill="rgba(255,255,255,0.025)" />
            {lines.map((_, i) => (
              <text
                key={i}
                x="20"
                y={50 + i * 16.5}
                textAnchor="middle"
                fill="#475569"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
              >
                {i + 1}
              </text>
            ))}

            {/* Live typing code lines */}
            {typedLines.map((line, i) => (
              <text
                key={i}
                x="40"
                y={50 + i * 16.5}
                fill={lineColor(line)}
                fontSize="9.8"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="500"
              >
                {line}
              </text>
            ))}

            {/* Blinking cursor at end of active typed line */}
            {(() => {
              const row = Math.max(0, typedLines.length - 1);
              const lastLine = typedLines[row] || '';
              return (
                <rect
                  className="ws-cursor"
                  x={42 + lastLine.length * 5.9}
                  y={41 + row * 16.5}
                  width="5"
                  height="11"
                  rx="1"
                  fill={secondaryColor}
                />
              );
            })()}

            {/* Screen bottom status bar */}
            <rect x="8" y="168" width="280" height="20" fill={accentColor} opacity="0.18" />
            <circle cx="20" cy="178" r="3" fill={mode === 'live' ? '#10b981' : secondaryColor} />
            <text
              x="29"
              y="181"
              fill="#cbd5e1"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {copy.workstationStatus}
            </text>
            <text
              x="278"
              y="181"
              textAnchor="end"
              fill="#94a3b8"
              fontSize="7.2"
              fontFamily="JetBrains Mono, monospace"
            >
              UTF-8 • JSX
            </text>

            {/* Subtle glass screen glare */}
            <polygon points="8,8 148,8 48,188 8,188" fill="#ffffff" opacity="0.03" />

            {/* Power LED dot */}
            <circle cx="148" cy="195" r="2.2" fill={secondaryColor} filter="url(#neonBlur)" />
          </g>

          {/* Desk surface */}
          <path
            d="M28 332 L492 332 L512 374 L8 374 Z"
            fill="url(#deskTop)"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1.2"
          />
          <line x1="28" y1="332" x2="492" y2="332" stroke={accentColor} strokeWidth="1.5" opacity="0.55" />

          {/* Mechanical RGB Backlit Keyboard */}
          <g transform="translate(132, 340)">
            <rect
              x="0"
              y="0"
              width="174"
              height="26"
              rx="6"
              fill="#0b1120"
              stroke="rgba(255,255,255,0.14)"
            />
            {[0, 1, 2].map((row) =>
              Array.from({ length: 12 }).map((_, col) => (
                <rect
                  key={`${row}-${col}`}
                  className={(row + col) % 3 === 0 ? 'ws-key-a' : (row + col) % 3 === 1 ? 'ws-key-b' : 'ws-key-c'}
                  x={7 + col * 13.5}
                  y={4.5 + row * 6.5}
                  width="10"
                  height="4.2"
                  rx="1"
                  fill={(col + row) % 4 === 0 ? secondaryColor : '#334155'}
                />
              ))
            )}
          </g>

          {/* Wireless Mouse */}
          <g transform="translate(328, 343)">
            <rect x="0" y="0" width="22" height="19" rx="9" fill="#0f172a" stroke={secondaryColor} strokeWidth="1" strokeOpacity="0.6" />
            <line x1="11" y1="3" x2="11" y2="8" stroke={accentColor} strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Steaming Coffee Mug */}
          <g transform="translate(56, 306)">
            <path className="ws-steam-1" d="M12 -4 C8 -12 16 -18 12 -26" fill="none" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
            <path className="ws-steam-2" d="M21 -4 C17 -12 25 -18 21 -26" fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
            <path className="ws-steam-3" d="M29 -4 C25 -12 33 -18 29 -26" fill="none" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
            <rect x="6" y="6" width="28" height="32" rx="6" fill="#1e293b" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
            <path d="M34 13 C42 13 42 29 34 29" fill="none" stroke="#94a3b8" strokeWidth="2.6" />
            <rect x="11" y="18" width="18" height="4" rx="2" fill={secondaryColor} opacity="0.7" />
          </g>
        </svg>
      </div>

      {/* Interactive Workstation Mode Pill */}
      <div className="workstation-controls" role="group" aria-label="Workstation mode">
        <button
          type="button"
          className={`ws-mode-btn ${mode === 'code' ? 'is-active' : ''}`}
          onClick={() => handleMode('code')}
        >
          <Code2 size={12} />
          <span>{copy.workstationModes.code}</span>
        </button>
        <button
          type="button"
          className={`ws-mode-btn ${mode === 'build' ? 'is-active' : ''}`}
          onClick={() => handleMode('build')}
        >
          <Cpu size={12} />
          <span>{copy.workstationModes.build}</span>
        </button>
        <button
          type="button"
          className={`ws-mode-btn ${mode === 'live' ? 'is-active' : ''}`}
          onClick={() => handleMode('live')}
        >
          {mode === 'live' ? <span className="ws-mode-dot" /> : <Rocket size={12} />}
          <span>{copy.workstationModes.live}</span>
        </button>
      </div>
    </div>
  );
}
