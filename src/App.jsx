import React, { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ACHIEVEMENTS,
  CERTIFICATES,
  PROJECTS,
  TECH_STACK,
  UI_COPY,
} from './data/portfolioData';
import { playSfx } from './lib/sfx';
import { IsobarBackground } from './components/IsobarBackground';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { GlassFolders } from './components/GlassFolders';
import { SpotifySection } from './components/SpotifySection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectDetail } from './components/ProjectDetail';
import { CertificateModal } from './components/CertificateModal';
import { ContactGuestbook } from './components/ContactGuestbook';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function getSlugFromHash() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#/project/')) {
    return decodeURIComponent(hash.replace('#/project/', '').trim());
  }
  return null;
}

export function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [lang, setLang] = useState(() => {
    try {
      return window.localStorage.getItem('ratim_lang') === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [activeSection, setActiveSection] = useState('Home');
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedSlug, setSelectedSlug] = useState(() => getSlugFromHash());

  const copy = UI_COPY[lang];

  const handleSfx = useCallback(
    (type = 'click') => {
      playSfx(type, sfxEnabled);
    },
    [sfxEnabled]
  );

  // Sync HTML lang attribute for typography & accessibility
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    try {
      window.localStorage.setItem('ratim_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Listen for back/forward hash navigation for Project Detail view
  useEffect(() => {
    const onHashChange = () => {
      setSelectedSlug(getSlugFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll-spy for floating navbar active pill highlight
  useEffect(() => {
    if (selectedSlug) return;
    const ids = ['Home', 'About', 'Portfolio', 'Contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [selectedSlug]);

  // GSAP subtle entrance animations after preloader completes
  useEffect(() => {
    if (showPreloader || selectedSlug) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-animate > *', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray('.reveal-section').forEach((sec) => {
        gsap.from(sec, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sec,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, [showPreloader, selectedSlug]);

  const navigateToSection = useCallback((id) => {
    setSelectedSlug(null);
    if (window.location.hash.startsWith('#/project/')) {
      window.history.pushState(null, '', `#${id}`);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(id);
  }, []);

  const openProjectDetail = useCallback((slug) => {
    window.location.hash = `#/project/${encodeURIComponent(slug)}`;
    setSelectedSlug(slug);
  }, []);

  const closeProjectDetail = useCallback(() => {
    window.history.pushState(null, '', '#Portfolio');
    setSelectedSlug(null);
    window.setTimeout(() => {
      document.getElementById('Portfolio')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, []);

  const jumpToPortfolioTab = useCallback(
    (tabId) => {
      setActiveTab(tabId);
      navigateToSection('Portfolio');
    },
    [navigateToSection]
  );

  const selectedProject = selectedSlug
    ? PROJECTS.find((p) => p.slug === selectedSlug) || PROJECTS[0]
    : null;

  if (selectedProject) {
    return (
      <div className="app-shell">
        <ProjectDetail
          project={selectedProject}
          copy={copy}
          lang={lang}
          onBack={closeProjectDetail}
          playClick={handleSfx}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      {showPreloader && (
        <Preloader
          label={copy.preloader.label}
          onDone={() => setShowPreloader(false)}
        />
      )}

      <IsobarBackground />

      <Navbar
        copy={copy}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
        sfxEnabled={sfxEnabled}
        onToggleSfx={() =>
          setSfxEnabled((prev) => {
            const next = !prev;
            if (next) playSfx('toggle', true);
            return next;
          })
        }
        activeSection={activeSection}
        onNavigate={navigateToSection}
        playClick={handleSfx}
      />

      <main className="page-content">
        <Hero
          copy={copy}
          introReady={!showPreloader}
          onNavigate={navigateToSection}
          playClick={handleSfx}
        />

        <AboutSection
          copy={copy}
          lang={lang}
          onNavigate={navigateToSection}
          playClick={handleSfx}
        />

        <GlassFolders
          copy={copy}
          lang={lang}
          projects={PROJECTS}
          certificates={CERTIFICATES}
          achievements={ACHIEVEMENTS}
          onSelectProject={openProjectDetail}
          onSelectCertificate={(item) => setSelectedCert(item)}
          onJumpToTab={jumpToPortfolioTab}
          playClick={handleSfx}
        />

        <SpotifySection copy={copy} playClick={handleSfx} />

        <PortfolioSection
          copy={copy}
          lang={lang}
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          projects={PROJECTS}
          certificates={CERTIFICATES}
          achievements={ACHIEVEMENTS}
          techStack={TECH_STACK}
          onSelectProject={openProjectDetail}
          onSelectCertificate={(item) => setSelectedCert(item)}
          playClick={handleSfx}
        />

        <ContactGuestbook copy={copy} playClick={handleSfx} />
      </main>

      <Footer copy={copy} onNavigate={navigateToSection} playClick={handleSfx} />

      <CertificateModal
        item={selectedCert}
        lang={lang}
        closeLabel={copy.portfolio.closeModal}
        onClose={() => {
          handleSfx('click');
          setSelectedCert(null);
        }}
      />
    </div>
  );
}

export default App;
