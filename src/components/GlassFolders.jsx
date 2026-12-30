import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FolderOpen, MoreHorizontal } from 'lucide-react';
import { ProjectMockup } from './ProjectMockup';
import { CertificateArtwork } from './CertificateCard';

export function GlassFolders({
  copy,
  lang,
  projects,
  certificates,
  achievements,
  onSelectProject,
  onSelectCertificate,
  onJumpToTab,
  playClick,
}) {
  const sectionRef = useRef(null);
  const timersRef = useRef([]);
  const [openId, setOpenId] = useState(null);
  const [menuId, setMenuId] = useState(null);
  // Per-folder scroll-entrance state: true = poised above pocket ready to tuck inside
  const [dropReady, setDropReady] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return {};
    }
    return { projects: true, certificates: true, achievements: true };
  });

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDropReady({});
      return undefined;
    }

    const order = ['projects', 'certificates', 'achievements'];
    let hasPlayed = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting && !hasPlayed) {
          hasPlayed = true;
          clearTimers();
          // Brief moment so user clearly sees the cards poised above the boxes, then tuck them inside in a wave
          order.forEach((id, idx) => {
            const t = window.setTimeout(() => {
              setDropReady((prev) => ({ ...prev, [id]: false }));
            }, 260 + idx * 150);
            timersRef.current.push(t);
          });
        } else if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
          // Only re-arm when scrolled back above the section so returning replays the tuck-in smoothly
          hasPlayed = false;
          clearTimers();
          setOpenId(null);
          setMenuId(null);
          setDropReady({ projects: true, certificates: true, achievements: true });
        }
      },
      { threshold: 0.32 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, []);

  const folders = [
    {
      id: 'projects',
      count: projects.length,
      label: copy.folders.projects,
      items: projects.slice(0, 3).map((p) => ({
        key: p.slug,
        title: p.title[lang] || p.title.en,
        content: <ProjectMockup type={p.mockupType} />,
        onOpen: () => onSelectProject(p.slug),
      })),
    },
    {
      id: 'certificates',
      count: certificates.length,
      label: copy.folders.certificates,
      items: certificates.slice(0, 3).map((c) => ({
        key: c.id,
        title: c.title[lang] || c.title.en,
        content: <CertificateArtwork item={c} lang={lang} />,
        onOpen: () => onSelectCertificate(c),
      })),
    },
    {
      id: 'achievements',
      count: achievements.length,
      label: copy.folders.awards,
      items: achievements.slice(0, 3).map((a) => ({
        key: a.id,
        title: a.title[lang] || a.title.en,
        content: <CertificateArtwork item={a} lang={lang} />,
        onOpen: () => onSelectCertificate(a),
      })),
    },
  ];

  const toggleFolder = (id) => {
    playClick('folder');
    setMenuId(null);
    setDropReady((prev) => (prev[id] ? { ...prev, [id]: false } : prev));
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section ref={sectionRef} className="folders-section">
      <div className="container">
        <div className="folders-grid">
          {folders.map((folder) => {
            const isOpen = openId === folder.id;
            const isDropReady = Boolean(dropReady[folder.id]) && !isOpen;
            const isMenu = menuId === folder.id;
            return (
              <div key={folder.id} className="folder-slot">
                <div
                  className={`folder-card ${isOpen ? 'is-open' : ''} ${
                    isDropReady ? 'is-drop-ready' : ''
                  } ${
                    folder.items.length === 1 ? 'single-paper' : ''
                  }`}
                  onClick={() => toggleFolder(folder.id)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  aria-label={`${folder.count} ${folder.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleFolder(folder.id);
                    }
                  }}
                >
                  {/* Folder rear rounded tab shape */}
                  <svg
                    className="folder-back"
                    viewBox="0 0 290 215"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={`fback-${folder.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(148,163,184,0.28)" />
                        <stop offset="100%" stopColor="rgba(15,23,42,0.85)" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 32C0 14.327 14.327 0 32 0H92C102.5 0 112.4 5.2 118.4 13.8L127 26.2C131.6 32.8 139.2 36.8 147.3 36.8H258C275.673 36.8 290 51.127 290 68.8V183C290 200.673 275.673 215 258 215H32C14.327 215 0 200.673 0 183V32Z"
                      fill={`url(#fback-${folder.id})`}
                      stroke="rgba(255,255,255,0.16)"
                    />
                  </svg>

                  {/* Fanned preview cards (z-index moves above flap when open!) */}
                  <div className="folder-papers">
                    {folder.items.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        className="folder-paper"
                        title={item.title}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isOpen) {
                            playClick('tab');
                            item.onOpen();
                          } else {
                            toggleFolder(folder.id);
                          }
                        }}
                      >
                        <span className="folder-paper-inner">{item.content}</span>
                      </button>
                    ))}
                  </div>

                  {/* Frosted Glass Front Flap */}
                  <div className="folder-front">
                    <div className="folder-meta">
                      <span className="folder-count">{folder.count}</span>
                      <span className="folder-label">{folder.label}</span>
                    </div>
                    <button
                      type="button"
                      className="folder-menu-btn"
                      aria-label={`${folder.label} options`}
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick('click');
                        setMenuId((prev) => (prev === folder.id ? null : folder.id));
                      }}
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </div>

                  {isMenu && (
                    <div
                      className="folder-dropdown"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button type="button" onClick={() => toggleFolder(folder.id)}>
                        <FolderOpen size={14} />
                        <span>{isOpen ? copy.folders.closeFolder : copy.folders.openFolder}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playClick('tab');
                          setMenuId(null);
                          setOpenId(null);
                          onJumpToTab(folder.id);
                        }}
                      >
                        <ArrowUpRight size={14} />
                        <span>
                          {copy.folders.viewSection} {folder.label}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
