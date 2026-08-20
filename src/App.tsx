import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { QuickCommandPalette } from './components/QuickCommandPalette';
import { Toast, ToastMessage } from './components/Toast';
import { akashProfile } from './data/portfolioData';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [hasCopiedEmail, setHasCopiedEmail] = useState(false);
  const [hasCopiedSnippet, setHasCopiedSnippet] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((text: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText(akashProfile.email);
    setHasCopiedEmail(true);
    addToast(`Email copied: ${akashProfile.email}`, 'success');
    setTimeout(() => setHasCopiedEmail(false), 2500);
  }, [addToast]);

  const handleCopySnippet = useCallback((code: string) => {
    navigator.clipboard.writeText(code);
    setHasCopiedSnippet(true);
    addToast('Code snippet copied to clipboard!', 'success');
    setTimeout(() => setHasCopiedSnippet(false), 2500);
  }, [addToast]);

  const handleOpenTerminal = useCallback(() => {
    const el = document.getElementById('terminal');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      // Focus input if available
      setTimeout(() => {
        const input = document.getElementById('terminal-input') as HTMLInputElement;
        input?.focus();
      }, 500);
    }
  }, []);

  // Global Keyboard listener for Command Palette (⌘K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] font-sans selection:bg-[#4ADE80] selection:text-[#0A0A0A] relative antialiased">
      
      {/* Toast Notifications */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* Navigation Bar */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={handleOpenTerminal}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onCopyEmail={handleCopyEmail}
        hasCopiedEmail={hasCopiedEmail}
      />

      {/* Main Page Content */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenTerminal={handleOpenTerminal}
          onOpenResume={() => setIsResumeOpen(true)}
          onCopyEmail={handleCopyEmail}
          hasCopiedEmail={hasCopiedEmail}
        />

        {/* 2. About Akash Section */}
        <AboutSection
          onOpenResume={() => setIsResumeOpen(true)}
          onCopyEmail={handleCopyEmail}
          hasCopiedEmail={hasCopiedEmail}
        />

        {/* 3. Technical Skills Matrix */}
        <SkillsSection />

        {/* 4. Featured Projects Showcase */}
        <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />

        {/* 5. 3-Year Developer Experience Timeline */}
        <ExperienceSection />

        {/* 6. Interactive Developer Terminal / CLI */}
        <InteractiveTerminal
          onOpenResume={() => setIsResumeOpen(true)}
          onCopyEmail={handleCopyEmail}
        />

        {/* 7. Contact & Collaboration Section */}
        <ContactSection
          onCopyEmail={handleCopyEmail}
          hasCopiedEmail={hasCopiedEmail}
          onShowToast={addToast}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={handleOpenTerminal}
        onCopyEmail={handleCopyEmail}
      />

      {/* Modals & Drawers */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onCopySnippet={handleCopySnippet}
        hasCopiedSnippet={hasCopiedSnippet}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onCopyEmail={handleCopyEmail}
        hasCopiedEmail={hasCopiedEmail}
      />

      <QuickCommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={handleOpenTerminal}
        onCopyEmail={handleCopyEmail}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </div>
  );
}
