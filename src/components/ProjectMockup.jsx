import React from 'react';

export function ProjectMockup({ type }) {
  if (type === 'mobile-dashboard') {
    return (
      <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Security dashboard preview">
        <defs>
          <linearGradient id="pgBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#070a14" />
            <stop offset="100%" stopColor="#0d1324" />
          </linearGradient>
          <linearGradient id="pgBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2c67ed" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#pgBg)" />
        <circle cx="160" cy="60" r="120" fill="#2c67ed" opacity="0.12" />
        <circle cx="520" cy="340" r="140" fill="#ec4899" opacity="0.09" />

        {/* Phone 1 */}
        <g className="pm-phone-1" transform="translate(56, 36)">
          <rect width="162" height="328" rx="22" fill="#090d19" stroke="#2c3a5e" strokeWidth="2.5" />
          <rect x="52" y="10" width="58" height="8" rx="4" fill="#1b243c" />
          <circle cx="81" cy="66" r="24" fill="#111a31" stroke="#38bdf8" strokeWidth="2" />
          <circle className="pm-orb-core" cx="81" cy="66" r="12" fill="url(#pgBlue)" opacity="0.8" />
          <text x="81" y="110" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, sans-serif">PULSE GUARD</text>
          <rect x="44" y="118" width="74" height="14" rx="7" fill="rgba(16,185,129,0.2)" />
          <circle className="pm-online-dot" cx="55" cy="125" r="3" fill="#10b981" />
          <text x="86" y="128" textAnchor="middle" fill="#6ee7b7" fontSize="7" fontFamily="JetBrains Mono, monospace">ONLINE</text>
          <rect x="14" y="150" width="134" height="42" rx="10" fill="#11182c" stroke="rgba(255,255,255,0.08)" />
          <rect x="24" y="166" width="58" height="16" rx="5" fill="#e11d48" />
          <rect x="90" y="166" width="48" height="16" rx="5" fill="#1e293b" />
          <rect x="14" y="204" width="134" height="48" rx="10" fill="#11182c" stroke="rgba(255,255,255,0.08)" />
          <rect x="24" y="216" width="72" height="6" rx="3" fill="#334155" />
          <rect x="24" y="230" width="110" height="10" rx="4" fill="#070a14" />
          <rect x="14" y="264" width="134" height="44" rx="10" fill="#11182c" stroke="rgba(56,189,248,0.25)" />
          <rect x="24" y="276" width="90" height="6" rx="3" fill="#38bdf8" opacity="0.6" />
          <rect x="24" y="290" width="60" height="5" rx="2.5" fill="#475569" />
        </g>

        {/* Phone 2 */}
        <g className="pm-phone-2" transform="translate(239, 26)">
          <rect width="162" height="348" rx="22" fill="#090d19" stroke="#3b5286" strokeWidth="2.5" />
          <rect x="52" y="10" width="58" height="8" rx="4" fill="#1b243c" />
          <text x="81" y="46" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, sans-serif">SESSIONS</text>
          <text x="81" y="59" textAnchor="middle" fill="#64748b" fontSize="7.5" fontFamily="Inter, sans-serif">Live telemetry feed</text>
          <rect x="14" y="76" width="42" height="48" rx="8" fill="#10182c" />
          <rect x="60" y="76" width="42" height="48" rx="8" fill="#10182c" />
          <rect x="106" y="76" width="42" height="48" rx="8" fill="#10182c" />
          <text x="35" y="103" textAnchor="middle" fill="#38bdf8" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">12</text>
          <text x="81" y="103" textAnchor="middle" fill="#10b981" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">04</text>
          <text x="127" y="103" textAnchor="middle" fill="#f59e0b" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">01</text>
          <rect x="14" y="138" width="134" height="58" rx="10" fill="#10182c" stroke="rgba(56,189,248,0.28)" />
          <rect x="24" y="150" width="46" height="6" rx="3" fill="#e2e8f0" />
          <rect x="24" y="164" width="108" height="6" rx="3" fill="#334155" />
          <rect x="24" y="177" width="76" height="6" rx="3" fill="#2c67ed" />
          <rect x="14" y="208" width="134" height="114" rx="10" fill="#10182c" />
          <polyline className="pm-line-chart" pathLength="1" points="24,296 44,274 64,282 88,244 110,256 136,226" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle className="pm-online-dot" cx="88" cy="244" r="4" fill="#00f0ff" />
          <circle cx="136" cy="226" r="4" fill="#2c67ed" />
        </g>

        {/* Phone 3 */}
        <g className="pm-phone-3" transform="translate(422, 36)">
          <rect width="162" height="328" rx="22" fill="#090d19" stroke="#2c3a5e" strokeWidth="2.5" />
          <rect x="52" y="10" width="58" height="8" rx="4" fill="#1b243c" />
          <text x="20" y="48" fill="#38bdf8" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">NODE INSPECTOR</text>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(16, ${64 + i * 32})`}>
              <rect width="130" height="22" rx="6" fill="#10182c" />
              <rect x="8" y="8" width={40 + (i % 3) * 14} height="5" rx="2.5" fill="#475569" />
              <rect x="92" y="8" width="28" height="5" rx="2.5" fill={i % 2 === 0 ? '#38bdf8' : '#10b981'} opacity="0.7" />
            </g>
          ))}
          <rect x="16" y="266" width="130" height="34" rx="10" fill="url(#pgBlue)" />
          <text x="81" y="287" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="Inter, sans-serif">EXPORT REPORT</text>
        </g>
      </svg>
    );
  }

  if (type === 'ai-dashboard') {
    return (
      <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI article automation dashboard">
        <defs>
          <radialGradient id="aiOrb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#2c67ed" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#070a14" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="#070b15" />
        <rect x="34" y="28" width="572" height="344" rx="20" fill="#0b1222" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
        {/* Window bar */}
        <circle cx="62" cy="54" r="5" fill="#ef4444" opacity="0.8" />
        <circle cx="80" cy="54" r="5" fill="#f59e0b" opacity="0.8" />
        <circle cx="98" cy="54" r="5" fill="#10b981" opacity="0.8" />
        <rect x="190" y="45" width="260" height="18" rx="9" fill="#111b32" />
        <text x="320" y="57.5" textAnchor="middle" fill="#7c89a6" fontSize="9" fontFamily="JetBrains Mono, monospace">studio.ratim.dev / automation</text>

        {/* Central AI core card */}
        <rect x="58" y="84" width="524" height="148" rx="16" fill="#070e1d" stroke="rgba(56,189,248,0.22)" />
        <circle className="pm-ai-halo" cx="320" cy="144" r="70" fill="url(#aiOrb)" />
        <circle cx="320" cy="144" r="28" fill="#0d172c" stroke="#38bdf8" strokeWidth="2" />
        <circle className="pm-orb-core" cx="320" cy="144" r="14" fill="#38bdf8" opacity="0.85" />
        <text x="320" y="198" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700" letterSpacing="2" fontFamily="Space Grotesk, sans-serif">AI ARTICLE ENGINE</text>
        <text x="320" y="216" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Generating SEO Draft • 94% Readability</text>

        {/* Bottom 2 feature panels */}
        <rect x="58" y="248" width="252" height="100" rx="14" fill="#0f182e" stroke="rgba(255,255,255,0.08)" />
        <rect x="78" y="268" width="110" height="8" rx="4" fill="#38bdf8" opacity="0.8" />
        <rect x="78" y="286" width="205" height="6" rx="3" fill="#334155" />
        <rect x="78" y="300" width="180" height="6" rx="3" fill="#334155" />
        <rect x="78" y="318" width="130" height="12" rx="6" fill="rgba(16,185,129,0.2)" />
        <text x="143" y="327" textAnchor="middle" fill="#6ee7b7" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">AUTO-PUBLISHED: 48</text>

        <rect x="330" y="248" width="252" height="100" rx="14" fill="#0f182e" stroke="rgba(255,255,255,0.08)" />
        <rect x="350" y="268" width="130" height="8" rx="4" fill="#818cf8" opacity="0.85" />
        {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
          const h = [22, 34, 28, 46, 38, 52, 44][idx];
          return (
            <rect
              key={idx}
              className="pm-bar"
              style={{ animationDelay: `${idx * 0.09}s` }}
              x={354 + idx * 30}
              y={334 - h}
              width="18"
              height={h}
              rx="5"
              fill={idx === 5 ? '#38bdf8' : '#2c67ed'}
              opacity={0.45 + idx * 0.08}
            />
          );
        })}
      </svg>
    );
  }

  // student-portal
  return (
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Student data portal preview">
      <rect width="640" height="400" fill="#f1f5f9" />
      <rect x="0" y="0" width="640" height="270" fill="#1e3a5f" />
      <circle cx="540" cy="40" r="140" fill="#38bdf8" opacity="0.12" />
      <text x="48" y="64" fill="#bae6fd" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">CLASS PORTAL • CST-2026</text>
      <text x="48" y="106" fill="#ffffff" fontSize="28" fontWeight="800" fontFamily="Space Grotesk, sans-serif">Student Directory</text>
      <text x="48" y="132" fill="#cbd5e1" fontSize="12" fontFamily="Inter, sans-serif">Attendance, exam grades, schedules & instant reports.</text>
      <rect x="48" y="156" width="136" height="36" rx="18" fill="#2c67ed" />
      <text x="116" y="179" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">Open Dashboard</text>

      {/* Right white floating card */}
      <g className="pm-student-card">
      <rect x="330" y="64" width="268" height="218" rx="18" fill="#ffffff" stroke="#cbd5e1" />
      <rect x="352" y="88" width="90" height="10" rx="5" fill="#1e3a5f" />
      <rect x="352" y="112" width="160" height="7" rx="3.5" fill="#cbd5e1" />
      <rect x="352" y="136" width="66" height="58" rx="10" fill="#eff6ff" />
      <text x="385" y="168" textAnchor="middle" fill="#2563eb" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">128</text>
      <text x="385" y="184" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="Inter, sans-serif">Students</text>
      <rect x="430" y="136" width="66" height="58" rx="10" fill="#ecfdf5" />
      <text x="463" y="168" textAnchor="middle" fill="#059669" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">96%</text>
      <text x="463" y="184" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="Inter, sans-serif">Present</text>
      <rect x="508" y="136" width="68" height="58" rx="10" fill="#f5f3ff" />
      <text x="542" y="168" textAnchor="middle" fill="#7c3aed" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">14</text>
      <text x="542" y="184" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="Inter, sans-serif">Subjects</text>
      <rect x="352" y="212" width="224" height="46" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      <polyline className="pm-line-chart" pathLength="1" points="366,246 398,236 432,240 468,224 504,230 546,218" fill="none" stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Bottom table strip */}
      <g className="pm-student-row">
      <rect x="48" y="302" width="544" height="72" rx="14" fill="#ffffff" stroke="#e2e8f0" />
      <rect x="70" y="324" width="120" height="8" rx="4" fill="#1e293b" />
      <rect x="220" y="324" width="84" height="8" rx="4" fill="#94a3b8" />
      <rect x="470" y="319" width="90" height="18" rx="9" fill="#dcfce7" />
      <rect x="70" y="348" width="150" height="8" rx="4" fill="#334155" />
      <rect x="220" y="348" width="70" height="8" rx="4" fill="#94a3b8" />
      <rect x="470" y="343" width="90" height="18" rx="9" fill="#dbeafe" />
      </g>
    </svg>
  );
}
