import React, { useEffect, useState } from 'react';
import { Globe, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'Home', key: 'home' },
  { id: 'About', key: 'about' },
  { id: 'Portfolio', key: 'portfolio' },
  { id: 'Contact', key: 'contact' },
];

export function Navbar({
  copy,
  lang,
  onToggleLang,
  sfxEnabled,
  onToggleSfx,
  activeSection,
  onNavigate,
  playClick,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    playClick('click');
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="floating-header">
        <nav
          className={`glass-pill-nav ${scrolled ? 'is-scrolled' : ''}`}
          aria-label="Primary navigation"
        >
          <span className="nav-mobile-brand">{SITE_CONFIG.brandShort}</span>

          <div className="nav-links-desktop">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`nav-link-item ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {copy.nav[item.key]}
              </a>
            ))}
          </div>

          <span className="nav-divider nav-desktop-only" aria-hidden="true" />

          <button
            type="button"
            className="nav-lang-btn nav-desktop-only"
            onClick={() => {
              playClick('toggle');
              onToggleLang();
            }}
            title={copy.nav.langTitle}
            aria-label={copy.nav.langTitle}
          >
            <Globe size={13} />
            <span>{copy.nav.langLabel}</span>
          </button>

          <button
            type="button"
            className="nav-icon-btn nav-desktop-only"
            onClick={() => {
              onToggleSfx();
            }}
            aria-pressed={!sfxEnabled}
            aria-label={sfxEnabled ? copy.nav.soundMute : copy.nav.soundUnmute}
            title={sfxEnabled ? copy.nav.soundMute : copy.nav.soundUnmute}
          >
            {sfxEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <div className="nav-mobile-controls">
            <button
              type="button"
              className="nav-lang-btn"
              onClick={() => {
                playClick('toggle');
                onToggleLang();
              }}
              aria-label={copy.nav.langTitle}
            >
              <Globe size={12} />
              <span>{copy.nav.langLabel}</span>
            </button>
            <button
              type="button"
              className="nav-icon-btn"
              onClick={onToggleSfx}
              aria-pressed={!sfxEnabled}
              aria-label={sfxEnabled ? copy.nav.soundMute : copy.nav.soundUnmute}
            >
              {sfxEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => {
                playClick('click');
                setMenuOpen((prev) => !prev);
              }}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <>
          <div
            className="mobile-menu-backdrop"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <div className="mobile-menu-dropdown" role="dialog" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className={`mobile-menu-link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              <span>{copy.nav[item.key]}</span>
              {activeSection === item.id && <span className="mobile-menu-dot" />}
            </a>
          ))}
          <div className="mobile-menu-divider" />
          <a
            href="#Contact"
            onClick={(e) => handleLinkClick(e, 'Contact')}
            className="btn-primary btn-full"
          >
            {copy.nav.cta}
          </a>
          <div
            style={{
              textAlign: 'center',
              fontSize: '0.72rem',
              color: '#64748b',
              marginTop: 6,
            }}
          >
            {lang === 'bn' ? 'বাংলা / English' : 'English / বাংলা'}
          </div>
          </div>
        </>
      )}
    </>
  );
}
