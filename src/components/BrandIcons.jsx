import React from 'react';

export function BrandSocialIcon({ id, size = 18, colorMode = 'mono' }) {
  if (id === 'github') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }

  if (id === 'instagram') {
    if (colorMode === 'brand') {
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f58529" />
              <stop offset="35%" stopColor="#dd2a7b" />
              <stop offset="70%" stopColor="#8134af" />
              <stop offset="100%" stopColor="#515bd4" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#igGrad)" />
          <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="1.9" />
          <circle cx="17.2" cy="6.8" r="1.2" fill="#fff" />
        </svg>
      );
    }
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  // TikTok
  if (colorMode === 'brand') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M15.8 3c.3 2.1 1.6 3.7 3.7 4v2.6a6.4 6.4 0 0 1-3.6-1.1v5.8a5.4 5.4 0 1 1-4.8-5.3v2.7a2.8 2.8 0 1 0 2.1 2.7V3h2.6z"
          fill="#25f4ee"
          transform="translate(-0.7 -0.4)"
        />
        <path
          d="M15.8 3c.3 2.1 1.6 3.7 3.7 4v2.6a6.4 6.4 0 0 1-3.6-1.1v5.8a5.4 5.4 0 1 1-4.8-5.3v2.7a2.8 2.8 0 1 0 2.1 2.7V3h2.6z"
          fill="#fe2c55"
          transform="translate(0.7 0.4)"
        />
        <path
          d="M15.8 3c.3 2.1 1.6 3.7 3.7 4v2.6a6.4 6.4 0 0 1-3.6-1.1v5.8a5.4 5.4 0 1 1-4.8-5.3v2.7a2.8 2.8 0 1 0 2.1 2.7V3h2.6z"
          fill="#ffffff"
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.2 3c.3 2.1 1.6 3.7 3.8 4v2.6a6.5 6.5 0 0 1-3.7-1.1v5.8a5.4 5.4 0 1 1-4.9-5.3v2.7a2.7 2.7 0 1 0 2.1 2.6V3h2.7z" />
    </svg>
  );
}

export function TechLogo({ name, size = 40 }) {
  const key = String(name).toLowerCase().replace(/[^a-z0-9]/g, '');

  switch (key) {
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="3.6" fill="#61dafb" />
          <ellipse cx="24" cy="24" rx="18" ry="7" stroke="#61dafb" strokeWidth="2.4" />
          <ellipse cx="24" cy="24" rx="18" ry="7" stroke="#61dafb" strokeWidth="2.4" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="18" ry="7" stroke="#61dafb" strokeWidth="2.4" transform="rotate(120 24 24)" />
        </svg>
      );
    case 'javascript':
    case 'js':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="6" fill="#f7df1e" />
          <text x="27" y="36" textAnchor="middle" fill="#111" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="20">JS</text>
        </svg>
      );
    case 'typescript':
    case 'ts':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="6" fill="#3178c6" />
          <text x="27" y="36" textAnchor="middle" fill="#ffffff" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="20">TS</text>
        </svg>
      );
    case 'java':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M22 7c2.2 2.4-2.8 4.4 0 7.6 1.2 1.3.4 2.8-.6 4" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M27.5 9c1.8 2-2.2 3.8 0 6.4" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M13 23h20v6c0 5.5-4.5 10-10 10s-10-4.5-10-10v-6z" fill="#0ea5e9" opacity="0.2" stroke="#38bdf8" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M33 25h2.5a4 4 0 0 1 0 8H32.5" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M10 41c4.5 2 21.5 2 26 0" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'html5':
    case 'html':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M8 6h32l-3 32-13 4-13-4L8 6z" fill="#e34f26" />
          <path d="M24 9v30l10.2-3.2L36.7 9H24z" fill="#ef652a" />
          <text x="24" y="31" textAnchor="middle" fill="#fff" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="19">5</text>
        </svg>
      );
    case 'css3':
    case 'css':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M8 6h32l-3 32-13 4-13-4L8 6z" fill="#264de4" />
          <path d="M24 9v30l10.2-3.2L36.7 9H24z" fill="#2965f1" />
          <text x="24" y="31" textAnchor="middle" fill="#fff" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="19">3</text>
        </svg>
      );
    case 'threejs':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="#f8fafc" strokeWidth="2.4" strokeLinejoin="round" aria-hidden="true">
          <polygon points="8,8 40,18 18,40" />
          <polygon points="8,8 24,13 13,24" stroke="#38bdf8" />
          <polygon points="24,13 40,18 29,29" />
          <polygon points="13,24 29,29 18,40" />
          <polygon points="13,24 24,13 29,29" stroke="#818cf8" />
        </svg>
      );
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 6c-9 0-8 4-8 4v6h8.5v2H12s-6-.7-6 8.5 5 8.5 5 8.5h3.5v-4.5S14 25 19.5 25H28s4.5 0 4.5-4.5V11S33 6 24 6z" fill="#3776ab" />
          <path d="M24 42c9 0 8-4 8-4v-6h-8.5v-2H36s6 .7 6-8.5-5-8.5-5-8.5h-3.5v4.5S34 23 28.5 23H20s-4.5 0-4.5 4.5V37s-.5 5 8.5 5z" fill="#ffd43b" />
          <circle cx="19.5" cy="11.5" r="1.6" fill="#fff" />
          <circle cx="28.5" cy="36.5" r="1.6" fill="#fff" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 5c-1.8 4.4-11 10.6-11 20.6 0 7.6 5.2 13.6 9.8 15.8L24 44l1.2-2.6C29.8 39.2 35 33.2 35 25.6 35 15.6 25.8 9.4 24 5z" fill="#47a248" />
          <path d="M24 5c1.8 4.4 11 10.6 11 20.6 0 7.6-5.2 13.6-9.8 15.8L24 44V5z" fill="#59b95a" />
          <path d="M23.2 19h1.6v20.6h-1.6z" fill="#d9f99d" opacity="0.92" />
        </svg>
      );
    case 'nodejs':
    case 'node':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <polygon points="24,5 40.5,14.5 40.5,33.5 24,43 7.5,33.5 7.5,14.5" fill="#182b18" stroke="#68a063" strokeWidth="2.8" strokeLinejoin="round" />
          <text x="24" y="29" textAnchor="middle" fill="#8cc84b" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="15" letterSpacing="-0.5">JS</text>
        </svg>
      );
    case 'php':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <ellipse cx="24" cy="24" rx="20" ry="12" fill="#777bb4" />
          <text x="24" y="29" textAnchor="middle" fill="#fff" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontStyle="italic" fontSize="14">php</text>
        </svg>
      );
    case 'mysql':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <rect x="4" y="10" width="40" height="28" rx="7" fill="rgba(0,117,143,0.22)" stroke="#00a8c6" strokeWidth="1.8" />
          <text x="24" y="29" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="12">
            <tspan fill="#38bdf8">My</tspan>
            <tspan fill="#f59e0b">SQL</tspan>
          </text>
        </svg>
      );
    case 'supabase':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M26.5 6L11 26h13l-2.5 16L37 22H24l2.5-16z" fill="#3ecf8e" />
          <path d="M26.5 6L24 22h13L26.5 6z" fill="#24b47e" />
        </svg>
      );
    case 'firebase':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M12 36L16 10l8 14 8-10 4 22-12 7-12-7z" fill="#ffa000" />
          <path d="M12 36l12-12 12 12-12 7-12-7z" fill="#ffca28" />
          <path d="M16 10l8 14-12 12L16 10z" fill="#f57c00" />
        </svg>
      );
    case 'vscode':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          {/* Lower-left to upper-right back ribbon */}
          <path
            d="M33.2 5.5L5.6 29.4a1.6 1.6 0 0 0-.1 2.3l2.2 2.1a1.6 1.6 0 0 0 2.2.1l23.3-17.8V5.5z"
            fill="#0065a9"
          />
          {/* Upper-left to lower-right front ribbon */}
          <path
            d="M33.2 42.5L5.6 18.6a1.6 1.6 0 0 1-.1-2.3l2.2-2.1a1.6 1.6 0 0 1 2.2-.1l23.3 17.8v10.6z"
            fill="#007acc"
          />
          {/* Crisp right vertical spine connecting both folds seamlessly */}
          <path
            d="M33.2 5.5a2.3 2.3 0 0 1 2-.1l6.1 2.9a2.4 2.4 0 0 1 1.4 2.2v27a2.4 2.4 0 0 1-1.4 2.2l-6.1 2.9a2.3 2.3 0 0 1-2-.1V5.5z"
            fill="#1f9cf0"
          />
        </svg>
      );
    case 'claudecode':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <g stroke="#d97757" strokeWidth="3.6" strokeLinecap="round">
            <line x1="24" y1="6" x2="24" y2="17" />
            <line x1="24" y1="31" x2="24" y2="42" />
            <line x1="8.4" y1="15" x2="17.9" y2="20.5" />
            <line x1="30.1" y1="27.5" x2="39.6" y2="33" />
            <line x1="39.6" y1="15" x2="30.1" y2="20.5" />
            <line x1="17.9" y1="27.5" x2="8.4" y2="33" />
            <line x1="15" y1="8.4" x2="20.5" y2="17.9" />
            <line x1="27.5" y1="30.1" x2="33" y2="39.6" />
            <line x1="33" y1="8.4" x2="27.5" y2="17.9" />
            <line x1="20.5" y1="30.1" x2="15" y2="39.6" />
          </g>
          <circle cx="24" cy="24" r="5.5" fill="#d97757" />
        </svg>
      );
    case 'androidstudio':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="9" fill="#0f2920" stroke="#3ddc84" strokeWidth="1.8" />
          <path d="M24 12l9 24h-4.5l-4.5-13-4.5 13H15l9-24z" fill="#3ddc84" />
        </svg>
      );
    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <rect x="10" y="10" width="28" height="28" rx="5" fill="#f05032" transform="rotate(45 24 24)" />
          <line x1="19" y1="16" x2="29" y2="26" stroke="#fff" strokeWidth="2.6" />
          <circle cx="19" cy="16" r="3" fill="#fff" />
          <circle cx="29" cy="26" r="3" fill="#fff" />
          <circle cx="24" cy="31" r="3" fill="#fff" />
          <line x1="24" y1="21" x2="24" y2="31" stroke="#fff" strokeWidth="2.6" />
        </svg>
      );
    case 'github':
      return <BrandSocialIcon id="github" size={size * 0.9} />;
    case 'flutter':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M27.6 5L9 23.6l5.7 5.7L39 5H27.6z" fill="#54c5f8" />
          <path d="M27.6 22.1L17.6 32.1l5.7 5.8 5.7-5.8L39 22.1H27.6z" fill="#54c5f8" />
          <path d="M23.3 37.9L27.6 42.2H39l-10-10-5.7 5.7z" fill="#01579b" />
          <path d="M17.6 32.1l5.7-5.7 5.7 5.7-5.7 5.8-5.7-5.8z" fill="#29b6f6" />
        </svg>
      );
    case 'dart':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M12.2 12.2L26 6l14 14v14l-6 6H20L6 26l6.2-13.8z" fill="#0175c2" />
          <path d="M12.2 12.2L26 6l14 14H20L12.2 12.2z" fill="#29b6f6" />
          <path d="M6 26l14 14V20L6 26z" fill="#02569b" />
          <path d="M20 20h20v14l-6 6H20V20z" fill="#13b9fd" opacity="0.22" />
          <path d="M12.2 12.2L20 20v20l14 0 6-6V20L26 6 12.2 12.2z" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        </svg>
      );
    case 'vite':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M40 10L24 40 8 10l16 4 16-4z" fill="#646cff" />
          <path d="M29 8L19 23h7l-3 14 14-20h-7l5-9h-6z" fill="#ffca28" />
        </svg>
      );
    case 'vercel':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <polygon points="24,8 42,39 6,39" fill="#ffffff" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text x="24" y="29" textAnchor="middle" fill="#e2e8f0" fontFamily="JetBrains Mono, monospace" fontSize="14" fontWeight="700">
            {name.slice(0, 2).toUpperCase()}
          </text>
        </svg>
      );
  }
}

export function TimelineEmblem({ type, accent = '#2c67ed' }) {
  if (type === 'university') {
    return (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M18 4L30 9.5v8.8C30 25.4 24.8 30.8 18 33c-6.8-2.2-12-7.6-12-14.7V9.5L18 4z" fill={`${accent}28`} stroke={accent} strokeWidth="2" />
        <path d="M18 11l8 3.6-8 3.6-8-3.6L18 11z" fill="#60a5fa" />
        <path d="M13 17.5v4.5c2 1.6 8 1.6 10 0v-4.5" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'school') {
    return (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="13" fill={`${accent}22`} stroke={accent} strokeWidth="2" />
        <path d="M18 10l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8L18 10z" fill="#34d399" />
      </svg>
    );
  }
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="13" fill={`${accent}20`} stroke={accent} strokeWidth="2" strokeDasharray="3 2" />
      <rect x="11" y="14" width="14" height="10" rx="2.5" stroke="#e2e8f0" strokeWidth="1.9" fill={`${accent}30`} />
      <path d="M14.5 14v-2a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" stroke="#38bdf8" strokeWidth="1.9" />
    </svg>
  );
}
