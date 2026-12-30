import React, { useEffect, useState } from 'react';
import { ArrowRight, Send } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { BrandSocialIcon } from './BrandIcons';
import { Lanyard3D } from './Lanyard3D';

export function Hero({ copy, introReady = true, onNavigate, playClick }) {
  const roles = copy.hero.roles;
  const [roleIdx, setRoleIdx] = useState(0);
  const [subText, setSubText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [hoveredSocial, setHoveredSocial] = useState(null);

  useEffect(() => {
    setRoleIdx(0);
    setSubText('');
    setDeleting(false);
  }, [roles]);

  useEffect(() => {
    const current = roles[roleIdx % roles.length];
    let delay = deleting ? 38 : 72;

    if (!deleting && subText === current) {
      delay = 1750;
    } else if (deleting && subText === '') {
      setDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && subText === current) {
        setDeleting(true);
      } else if (deleting) {
        setSubText(current.slice(0, subText.length - 1));
      } else {
        setSubText(current.slice(0, subText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [subText, deleting, roleIdx, roles]);

  return (
    <section id="Home" className="hero-section">
      {/* Full-hero interactive 3D lanyard layer — sits BEHIND Hero text (z-index: 1) */}
      <div className="hero-lanyard-layer">
        <Lanyard3D introReady={introReady} />
      </div>

      {/* Hero text sits cleanly ABOVE the swinging lanyard card (z-index: 3) */}
      <div className="container hero-content-wrap">
        <div className="hero-left hero-animate">
          <h1 className="hero-title">
            <span className="hero-title-line grad-vi">{copy.hero.titleTop}</span>
            <span className="hero-title-line">{copy.hero.titleBottom}</span>
          </h1>

          <div className="hero-typewriter" aria-live="polite">
            <span>{subText}</span>
            <span className="typewriter-cursor" aria-hidden="true" />
          </div>

          <p className="hero-intro">{copy.hero.intro}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                playClick('click');
                onNavigate('Portfolio');
              }}
            >
              <span>{copy.hero.primaryCta}</span>
              <ArrowRight size={17} />
            </button>

            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                playClick('click');
                onNavigate('Contact');
              }}
            >
              <span>{copy.hero.secondaryCta}</span>
              <Send size={15} />
            </button>
          </div>

          <div className="social-row">
            <span className="find-me-label">{copy.hero.findMe}</span>
            <div className="social-squares">
              {SITE_CONFIG.socials.map((soc) => {
                const isHovered = hoveredSocial?.id === soc.id;
                return (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`social-square-btn social-btn-${soc.id} ${
                      isHovered ? 'is-hovered' : ''
                    }`}
                    aria-label={soc.name}
                    onMouseEnter={() => setHoveredSocial(soc)}
                    onMouseLeave={() => setHoveredSocial(null)}
                    onFocus={() => setHoveredSocial(soc)}
                    onBlur={() => setHoveredSocial(null)}
                    onClick={() => playClick('click')}
                  >
                    <span className="social-icon-swap">
                      <BrandSocialIcon
                        id={soc.id}
                        size={isHovered ? 19 : 17}
                        colorMode={isHovered ? 'brand' : 'mono'}
                      />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
