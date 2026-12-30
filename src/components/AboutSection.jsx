import React from 'react';
import { ArrowUpRight, Code2, FileText } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { AboutPortrait } from './AboutPortrait';

export function AboutSection({ copy, lang, onNavigate, playClick }) {
  return (
    <section id="About" className="about-section reveal-section">
      <div className="container">
        <h2 className="section-display-title about-heading-desktop">
          {copy.about.heading}
        </h2>

        {/* Exact alfari.my.id 3-column desktop layout */}
        <div className="about-3col">
          {/* Left column: Greeting, Name & Contact CTA */}
          <div className="about-left">
            <div>
              <span className="about-greeting">{copy.about.greeting}</span>
              <span className="about-name">{SITE_CONFIG.fullName[lang]}</span>
            </div>

            <button
              type="button"
              className="btn-primary btn-rect about-cta-desktop"
              onClick={() => {
                playClick('click');
                onNavigate('Contact');
              }}
            >
              <FileText size={16} />
              <span>{copy.about.contactBtn}</span>
            </button>
          </div>

          {/* Center: Clean cutout portrait with alfari.my.id-style cursor spider reveal inside silhouette */}
          <AboutPortrait />

          {/* Right column: Bio paragraphs & View Projects CTA */}
          <div className="about-right">
            <p className="about-bio">
              {copy.about.para1Prefix}
              <strong>{copy.about.para1Bold}</strong>
              {copy.about.para1Suffix}
            </p>
            <p className="about-bio">{copy.about.para2}</p>

            <button
              type="button"
              className="btn-outline btn-rect about-cta-desktop"
              onClick={() => {
                playClick('click');
                onNavigate('Portfolio');
              }}
            >
              <Code2 size={15} />
              <span>{copy.about.viewProjectsBtn}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
