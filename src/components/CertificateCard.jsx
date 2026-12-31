import React from 'react';

export function CertificateArtwork({ item, lang = 'en' }) {
  const title = typeof item.title === 'string' ? item.title : item.title[lang] || item.title.en;
  const subtitle =
    typeof item.subtitle === 'string' ? item.subtitle : item.subtitle[lang] || item.subtitle.en;
  const issuer =
    typeof item.issuer === 'string' ? item.issuer : item.issuer[lang] || item.issuer.en;

  if (item.imageUrl) {
    return (
      <img
        src={item.imageUrl}
        alt={`${title} — ${issuer}`}
        className="cert-artwork-img"
        draggable="false"
      />
    );
  }

  if (item.variant === 'milestone') {
    return (
      <svg viewBox="0 0 640 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={title}>
        <defs>
          <linearGradient id={`msBg-${item.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#071022" />
            <stop offset="55%" stopColor="#0d1e3d" />
            <stop offset="100%" stopColor="#081226" />
          </linearGradient>
          <radialGradient id={`msGlow-${item.id}`} cx="50%" cy="32%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="440" fill={`url(#msBg-${item.id})`} />
        <rect width="640" height="440" fill={`url(#msGlow-${item.id})`} />
        <rect x="24" y="24" width="592" height="392" rx="18" fill="none" stroke="rgba(56,189,248,0.34)" strokeWidth="2" />
        <circle cx="320" cy="116" r="38" fill="rgba(44,103,237,0.22)" stroke="#38bdf8" strokeWidth="2.5" />
        <path d="M320 94l6.8 13.8 15.2 2.2-11 10.7 2.6 15.1-13.6-7.2-13.6 7.2 2.6-15.1-11-10.7 15.2-2.2L320 94z" fill="#38bdf8" />
        <text x="320" y="190" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontWeight="700" letterSpacing="4" fontFamily="JetBrains Mono, monospace">
          {String(issuer).toUpperCase()}
        </text>
        <text x="320" y="246" textAnchor="middle" fill="#ffffff" fontSize="29" fontWeight="800" fontFamily="Space Grotesk, Hind Siliguri, sans-serif">
          {title}
        </text>
        <text x="320" y="290" textAnchor="middle" fill="#cbd5e1" fontSize="15" fontFamily="Inter, Hind Siliguri, sans-serif">
          {subtitle}
        </text>
        <rect x="220" y="330" width="200" height="38" rx="19" fill="rgba(44,103,237,0.26)" stroke="rgba(56,189,248,0.45)" strokeWidth="1.5" />
        <text x="320" y="354" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          {item.date} • {item.code}
        </text>
      </svg>
    );
  }

  if (item.variant === 'coming-soon') {
    return (
      <svg viewBox="0 0 640 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={title}>
        <defs>
          <linearGradient id={`csBg-${item.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#080d18" />
            <stop offset="100%" stopColor="#10182b" />
          </linearGradient>
        </defs>
        <rect width="640" height="440" fill={`url(#csBg-${item.id})`} />
        <rect x="28" y="28" width="584" height="384" rx="18" fill="none" stroke="rgba(148,163,184,0.34)" strokeWidth="2.5" strokeDasharray="10 8" />
        <circle cx="320" cy="138" r="36" fill="rgba(148,163,184,0.08)" stroke="rgba(56,189,248,0.5)" strokeWidth="2" />
        <circle cx="320" cy="138" r="10" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
        <line x1="320" y1="112" x2="320" y2="122" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="320" y1="154" x2="320" y2="164" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="294" y1="138" x2="304" y2="138" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="336" y1="138" x2="346" y2="138" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        <text x="320" y="228" textAnchor="middle" fill="#ffffff" fontSize="38" fontWeight="800" fontFamily="Space Grotesk, Hind Siliguri, sans-serif">
          {title}
        </text>
        <text x="320" y="272" textAnchor="middle" fill="#94a3b8" fontSize="16" fontFamily="Inter, Hind Siliguri, sans-serif">
          {subtitle}
        </text>
        <rect x="234" y="314" width="172" height="36" rx="18" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.35)" strokeWidth="1.5" />
        <text x="320" y="337" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" letterSpacing="2" fontFamily="JetBrains Mono, monospace">
          IN PROGRESS • {item.date}
        </text>
      </svg>
    );
  }

  if (item.variant === 'gold' || item.variant === 'award-gold') {
    const isAward = item.variant === 'award-gold';
    return (
      <svg viewBox="0 0 640 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={title}>
        <defs>
          <linearGradient id={`goldBg-${item.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isAward ? '#382a10' : '#f8f4e8'} />
            <stop offset="50%" stopColor={isAward ? '#7a591e' : '#eee2c4'} />
            <stop offset="100%" stopColor={isAward ? '#2b200a' : '#dfcfa8'} />
          </linearGradient>
        </defs>
        <rect width="640" height="440" fill={`url(#goldBg-${item.id})`} />
        <rect x="22" y="22" width="596" height="396" rx="14" fill="none" stroke={isAward ? '#fbbf24' : '#9c7830'} strokeWidth="3" />
        <rect x="34" y="34" width="572" height="372" rx="10" fill="none" stroke={isAward ? '#fde68a' : '#c69e4a'} strokeWidth="1" opacity="0.7" />
        <circle cx="320" cy="96" r="28" fill={isAward ? '#f59e0b' : '#b7892f'} opacity="0.22" stroke={isAward ? '#fbbf24' : '#9c7830'} strokeWidth="2" />
        <text x="320" y="103" textAnchor="middle" fill={isAward ? '#fde68a' : '#7c5c1f'} fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {isAward ? '★' : '✓'}
        </text>
        <text x="320" y="156" textAnchor="middle" fill={isAward ? '#fde68a' : '#85621e'} fontSize="13" fontWeight="700" letterSpacing="4" fontFamily="JetBrains Mono, monospace">
          {isAward ? 'CERTIFICATE OF ACHIEVEMENT' : 'CERTIFICATE OF COMPLETION'}
        </text>
        <text x="320" y="210" textAnchor="middle" fill={isAward ? '#ffffff' : '#1e293b'} fontSize="26" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {title.slice(0, 34)}
        </text>
        {title.length > 34 && (
          <text x="320" y="242" textAnchor="middle" fill={isAward ? '#fef3c7' : '#334155'} fontSize="20" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            {title.slice(34)}
          </text>
        )}
        <text x="320" y="286" textAnchor="middle" fill={isAward ? '#f3e8c6' : '#475569'} fontSize="14" fontFamily="Inter, sans-serif">
          {subtitle}
        </text>
        <line x1="120" y1="336" x2="260" y2="336" stroke={isAward ? '#fbbf24' : '#9c7830'} strokeWidth="1.5" opacity="0.7" />
        <line x1="380" y1="336" x2="520" y2="336" stroke={isAward ? '#fbbf24' : '#9c7830'} strokeWidth="1.5" opacity="0.7" />
        <text x="190" y="358" textAnchor="middle" fill={isAward ? '#fde68a' : '#64748b'} fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
          {issuer}
        </text>
        <text x="450" y="358" textAnchor="middle" fill={isAward ? '#fde68a' : '#64748b'} fontSize="12" fontFamily="JetBrains Mono, monospace">
          {item.date} • {item.code}
        </text>
      </svg>
    );
  }

  const isDark = item.variant === 'udemy-dark';
  return (
    <svg viewBox="0 0 640 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={title}>
      <defs>
        <linearGradient id={`ucBg-${item.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isDark ? '#0f172a' : '#f8fafc'} />
          <stop offset="100%" stopColor={isDark ? '#1e1b4b' : '#e0e7ff'} />
        </linearGradient>
      </defs>
      <rect width="640" height="440" fill={`url(#ucBg-${item.id})`} />
      <rect x="0" y="0" width="16" height="440" fill={isDark ? '#818cf8' : '#2c67ed'} />
      <circle cx="570" cy="70" r="110" fill={isDark ? '#38bdf8' : '#2c67ed'} opacity="0.1" />
      <text x="58" y="88" fill={isDark ? '#a5b4fc' : '#2c67ed'} fontSize="28" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
        {issuer}
      </text>
      <text x="58" y="130" fill={isDark ? '#94a3b8' : '#64748b'} fontSize="12" letterSpacing="3" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        VERIFIED COURSE CERTIFICATE
      </text>
      <text x="58" y="198" fill={isDark ? '#ffffff' : '#0f172a'} fontSize="30" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
        {title.slice(0, 28)}
      </text>
      {title.length > 28 && (
        <text x="58" y="238" fill={isDark ? '#e2e8f0' : '#1e293b'} fontSize="26" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          {title.slice(28)}
        </text>
      )}
      <text x="58" y="286" fill={isDark ? '#cbd5e1' : '#475569'} fontSize="15" fontFamily="Inter, sans-serif">
        {subtitle}
      </text>
      <rect x="58" y="338" width="180" height="40" rx="10" fill={isDark ? 'rgba(56,189,248,0.16)' : '#2c67ed'} />
      <text x="148" y="363" textAnchor="middle" fill={isDark ? '#7dd3fc' : '#ffffff'} fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        ID: {item.code}
      </text>
      <text x="580" y="364" textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        {item.date}
      </text>
    </svg>
  );
}
