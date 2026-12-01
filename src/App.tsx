import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { FeaturedProjects } from './components/FeaturedProjects';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { IntroLoader } from './components/IntroLoader';
import { KhmerVoicePopup } from './components/KhmerVoicePopup';
import { LanguageProvider } from './context/LanguageContext';
import { Project } from './types';
import { PROJECTS } from './data/projects';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [introOpening, setIntroOpening] = useState<boolean>(false);
  const [introVideoReady, setIntroVideoReady] = useState<boolean>(false);
  const [showStickyNav, setShowStickyNav] = useState<boolean>(false);

  // Monitor scroll position to update active navbar tab & reveal sticky nav past hero
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      
      // Reveal sticky navigation when scrolled past initial hero viewing area (~380px)
      setShowStickyNav(scrollPosition > 380);

      const sections = ['hero', 'about', 'skills', 'projects', 'journey', 'education', 'contact'];
      const offset = scrollPosition + 220;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (offset >= top && offset < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle URL hash on load or change (for direct links to projects or sections)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('project-')) {
        const projId = hash.replace('project-', '');
        const found = PROJECTS.find((p) => p.id === projId);
        if (found) setSelectedProject(found);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Keyboard shortcut: ESC to close project detail modal or skip intro
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showIntro) {
          setShowIntro(false);
        } else if (selectedProject) {
          setSelectedProject(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, showIntro]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const yOffset = sectionId === 'hero' || sectionId === 'about' ? 0 : -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    window.history.replaceState(null, '', `#project-${project.id}`);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    window.history.replaceState(null, '', ' ');
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#f4f7f8] flex flex-col font-body selection:bg-[#FDE047] selection:text-black">
        {/* 0. INTRO BOOT ANIMATION (Cinematic Zoom-In / Zoom-Out into Hero) */}
        {showIntro && (
          <IntroLoader
            onComplete={() => setShowIntro(false)}
            onVideoReady={() => setIntroVideoReady(true)}
            onStartOpening={() => setIntroOpening(true)}
          />
        )}

        {/* Minimal Edge-to-Edge Blurred Top Navbar */}
        <Navbar
          activeSection={activeSection}
          onNavigate={scrollToSection}
          onOpenContact={() => scrollToSection('contact')}
        />

        {/* Main Content Sections */}
        <main className="flex-grow">
          {/* 1. HERO SECTION */}
          <Hero
            onViewWork={() => scrollToSection('projects')}
            onContact={() => scrollToSection('contact')}
            onNavigateSection={scrollToSection}
            isIntroDone={!showIntro || introVideoReady}
            isHeroRevealed={!showIntro || introOpening}
          />

          {/* 2. ABOUT SECTION */}
          <About />

          {/* 3. SKILLS / TOOLBOX (Positioned Above Featured Projects) */}
          <Skills />

          {/* 4. FEATURED WORKS / PROJECTS */}
          <FeaturedProjects onSelectProject={handleSelectProject} />

          {/* 5. EXPERIENCE / JOURNEY TIMELINE */}
          <ExperienceTimeline />

          {/* 6. EDUCATION SECTION */}
          <Education />

          {/* 7. CONTACT SECTION */}
          <Contact />
        </main>

        {/* 7. FOOTER */}
        <Footer onNavigate={scrollToSection} />

        {/* 8. PROJECT DETAIL MODAL */}
        <ProjectDetailModal
          project={selectedProject}
          onClose={handleCloseProject}
        />

        {/* 9. AUTO-PLAY KHMER STORY VOICE + FLOATING OFF POPUP */}
        <KhmerVoicePopup autoStart={!showIntro || introOpening} />
      </div>
    </LanguageProvider>
  );
}
