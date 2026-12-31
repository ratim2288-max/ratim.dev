import React from 'react';
import { ArrowRight, Award, Code2, Cpu, Maximize2, Trophy } from 'lucide-react';
import { ProjectMockup } from './ProjectMockup';
import { CertificateArtwork } from './CertificateCard';
import { TechLogo } from './BrandIcons';

const TECH_BRAND_RGB = {
  react: '97, 218, 251',
  javascript: '247, 223, 30',
  typescript: '49, 120, 198',
  html5: '227, 79, 38',
  css3: '38, 77, 228',
  threejs: '165, 180, 252',
  python: '55, 118, 171',
  mongodb: '71, 162, 72',
  nodejs: '104, 160, 99',
  supabase: '62, 207, 142',
  firebase: '255, 166, 17',
  vscode: '0, 122, 204',
  claudecode: '217, 119, 87',
  git: '240, 80, 50',
  github: '226, 232, 240',
  flutter: '2, 125, 253',
  dart: '1, 117, 194',
  vite: '189, 52, 254',
  vercel: '255, 255, 255',
};

export function PortfolioSection({
  copy,
  lang,
  activeTab,
  onChangeTab,
  projects,
  certificates,
  achievements,
  techStack,
  onSelectProject,
  onSelectCertificate,
  playClick,
}) {
  const tabs = [
    { id: 'projects', icon: Code2, label: copy.portfolio.tabs.projects },
    { id: 'certificates', icon: Award, label: copy.portfolio.tabs.certificates },
    { id: 'techstack', icon: Cpu, label: copy.portfolio.tabs.techstack },
  ];

  return (
    <section id="Portfolio" className="portfolio-section reveal-section">
      <div className="container">
        <h2 className="section-display-title">{copy.portfolio.heading}</h2>

        <div className="portfolio-tabs-wrap">
          <div className="portfolio-tabs" role="tablist" aria-label={copy.portfolio.heading}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`portfolio-tab-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => {
                    playClick('tab');
                    onChangeTab(tab.id);
                  }}
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === 'projects' && (
          <div className="projects-grid">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="project-card"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
                }}
              >
                <div className="project-thumb">
                  <ProjectMockup type={project.mockupType} />
                </div>
                <div className="project-body">
                  <h3 className="project-title">{project.title[lang]}</h3>
                  <p className="project-desc">{project.shortDescription[lang]}</p>
                  <button
                    type="button"
                    className="project-details-btn"
                    onClick={() => {
                      playClick('click');
                      onSelectProject(project.slug);
                    }}
                  >
                    <span>{copy.portfolio.detailsBtn}</span>
                    <ArrowRight size={15} className="project-details-arrow" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'certificates' && (
          <div className="certs-grid">
            {certificates.map((cert) => (
              <button
                key={cert.id}
                type="button"
                className="cert-card-btn"
                onClick={() => {
                  playClick('tab');
                  onSelectCertificate(cert);
                }}
                aria-label={cert.title[lang]}
              >
                <CertificateArtwork item={cert} lang={lang} />
                <span className="cert-hover-badge">
                  <Maximize2 size={16} />
                  <span>{copy.portfolio.viewFull}</span>
                </span>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="certs-grid">
            {achievements.map((award) => (
              <button
                key={award.id}
                type="button"
                className="cert-card-btn"
                onClick={() => {
                  playClick('tab');
                  onSelectCertificate(award);
                }}
                aria-label={award.title[lang]}
              >
                <CertificateArtwork item={award} lang={lang} />
                <span className="cert-hover-badge">
                  <Maximize2 size={16} />
                  <span>{copy.portfolio.viewFull}</span>
                </span>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'techstack' && (
          <div className="tech-grid">
            {techStack.map((tech, idx) => {
              const brandRgb = TECH_BRAND_RGB[tech.id] || '56, 189, 248';
              return (
                <div
                  key={tech.id}
                  data-tech={tech.id}
                  className="tech-tile"
                  style={{
                    animationDelay: `${idx * 42}ms`,
                    '--tech-rgb': brandRgb,
                  }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
                  }}
                >
                  <span className="tech-tile-halo" aria-hidden="true" />
                  <div className="tech-tile-icon">
                    <TechLogo name={tech.name} size={42} />
                  </div>
                  <span className="tech-tile-name">{tech.name}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
