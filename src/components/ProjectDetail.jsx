import React, { useEffect } from 'react';
import { ArrowLeft, ChevronRight, Code2, ExternalLink, Github } from 'lucide-react';
import { ProjectMockup } from './ProjectMockup';
import { TechLogo } from './BrandIcons';

export function ProjectDetail({ project, copy, lang, onBack, playClick }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [project?.slug]);

  if (!project) return null;

  return (
    <main className="detail-page">
      <div className="container">
        <div className="detail-topbar">
          <button
            type="button"
            className="detail-back-btn"
            onClick={() => {
              playClick('click');
              onBack();
            }}
          >
            <ArrowLeft size={16} />
            <span>{copy.portfolio.backBtn}</span>
          </button>

          <div className="detail-breadcrumb">
            <span>{copy.portfolio.breadcrumbRoot}</span>
            <ChevronRight size={15} />
            <strong>{project.title[lang]}</strong>
          </div>
        </div>

        <div className="detail-grid">
          <div>
            <h1 className="detail-title">{project.title[lang]}</h1>
            <p className="detail-desc">{project.fullDescription[lang]}</p>

            <h2 className="detail-tech-heading">
              <Code2 size={18} color="#60a5fa" />
              <span>{copy.portfolio.techUsedTitle}</span>
            </h2>

            <div className="detail-tech-list">
              {project.technologies.map((tech, idx) => (
                <span
                  key={tech}
                  className="detail-tech-chip"
                  style={{ animationDelay: `${idx * 55}ms` }}
                >
                  <span className="detail-tech-icon">
                    <TechLogo name={tech} size={18} />
                  </span>
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            <div className="detail-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary btn-rect"
                  onClick={() => playClick('click')}
                >
                  <ExternalLink size={15} />
                  <span>{copy.portfolio.liveDemoBtn}</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline btn-rect"
                  onClick={() => playClick('click')}
                >
                  <Github size={15} />
                  <span>{copy.portfolio.sourceCodeBtn}</span>
                </a>
              )}
            </div>
          </div>

          <div className="detail-preview-frame">
            <ProjectMockup type={project.mockupType} />
          </div>
        </div>
      </div>
    </main>
  );
}
