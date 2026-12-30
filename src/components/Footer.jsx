import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { BrandSocialIcon } from './BrandIcons';

export function Footer({ copy, onNavigate, playClick }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-brand">
              <span className="footer-brand-prefix">{'>_'}</span>
              <span>{SITE_CONFIG.brandFooter}</span>
            </div>
            <p className="footer-tagline">{copy.footer.tagline}</p>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-title">{copy.footer.navTitle}</h4>
            <div className="footer-links">
              <a
                href="#Home"
                onClick={(e) => {
                  e.preventDefault();
                  playClick('click');
                  onNavigate('Home');
                }}
              >
                {copy.footer.links.home}
              </a>
              <a
                href="#About"
                onClick={(e) => {
                  e.preventDefault();
                  playClick('click');
                  onNavigate('About');
                }}
              >
                {copy.footer.links.about}
              </a>
              <a
                href="#Portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  playClick('click');
                  onNavigate('Portfolio');
                }}
              >
                {copy.footer.links.portfolio}
              </a>
              <a
                href="#Contact"
                onClick={(e) => {
                  e.preventDefault();
                  playClick('click');
                  onNavigate('Contact');
                }}
              >
                {copy.footer.links.contact}
              </a>
            </div>
          </div>

          <div className="footer-connect-col">
            <h4 className="footer-col-title">{copy.footer.connectTitle}</h4>
            <div className="social-squares">
              {SITE_CONFIG.socials.map((soc) => {
                const isHovered = hoveredId === soc.id;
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
                    onMouseEnter={() => setHoveredId(soc.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(soc.id)}
                    onBlur={() => setHoveredId(null)}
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

        <div className="footer-bottom">
          <span>{SITE_CONFIG.copyright}</span>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={() => {
              playClick('click');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span>{copy.footer.backToTop}</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
