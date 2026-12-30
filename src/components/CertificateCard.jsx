import React from 'react';

export function CertificateArtwork({ item, lang = 'en' }) {
  const title = typeof item.title === 'string' ? item.title : item.title[lang] || item.title.en;
  const subtitle =
    typeof item.subtitle === 'string' ? item.subtitle : item.subtitle[lang] || item.subtitle.en;
  const issuer =
    typeof item.issuer === 'string' ? item.issuer : item.issuer[lang] || item.issuer.en;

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
