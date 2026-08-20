import React, { useState, useEffect } from 'react';
import { 
  Code2, 
  Terminal, 
  FileText, 
  Mail, 
  Menu, 
  X, 
  Sparkles,
  Copy,
  Check,
  Search
} from 'lucide-react';
import { akashProfile } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onOpenCommandPalette: () => void;
  onCopyEmail: () => void;
  hasCopiedEmail: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  onOpenTerminal,
  onOpenCommandPalette,
  onCopyEmail,
  hasCopiedEmail
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['about', 'skills', 'projects', 'experience', 'terminal', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Terminal', href: '#terminal', id: 'terminal' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#262626] py-3.5 shadow-2xl shadow-black'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand with Bold Monospace Header & Status */}
        <a
          href="#"
          id="nav-brand-link"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-9 h-9 bg-[#F5F5F5] text-[#0A0A0A] font-black text-sm flex items-center justify-center tracking-tighter group-hover:bg-[#4ADE80] transition-colors">
            AK
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-sm tracking-widest uppercase text-[#F5F5F5] group-hover:text-[#4ADE80] transition-colors">
                AKASH / PORTFOLIO
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-[#142918] text-[#4ADE80] border border-[#22542B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
                3 YOE • AVAILABLE
              </span>
            </div>
          </div>
        </a>

        {/* Desktop Nav Items with Bold Strikethrough Interaction */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.name}
                href={item.href}
                id={`nav-link-${item.id}`}
                className={`transition-all duration-150 hover-strikethrough ${
                  isActive
                    ? 'text-[#4ADE80] underline underline-offset-4 decoration-2'
                    : 'text-[#888888] hover:text-[#F5F5F5]'
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Quick Command Trigger */}
          <button
            id="cmd-palette-btn"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141414] hover:bg-[#222222] border border-[#333333] text-xs text-[#AAAAAA] hover:text-[#F5F5F5] transition-all font-mono"
            title="Press Cmd+K or Ctrl+K"
          >
            <Search className="w-3.5 h-3.5 text-[#888888]" />
            <span className="uppercase text-[11px] tracking-wider">Search</span>
            <kbd className="text-[9px] px-1.5 py-0.5 bg-[#262626] rounded border border-[#404040] text-[#CCCCCC] ml-0.5">⌘K</kbd>
          </button>

          {/* Terminal button */}
          <button
            id="nav-terminal-btn"
            onClick={onOpenTerminal}
            aria-label="Open interactive terminal"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141414] hover:bg-[#222222] border border-[#333333] text-xs text-[#AAAAAA] hover:text-[#4ADE80] transition-all font-mono"
          >
            <Terminal className="w-3.5 h-3.5 text-[#4ADE80]" />
            <span className="uppercase text-[11px] tracking-wider">CLI</span>
          </button>

          {/* Quick Email Copy */}
          <button
            id="nav-copy-email-btn"
            onClick={onCopyEmail}
            aria-label="Copy Akash email"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141414] hover:bg-[#222222] border border-[#333333] text-xs font-mono text-[#CCCCCC] hover:text-[#F5F5F5] transition-all"
            title="Copy akash.c585868@gmail.com"
          >
            {hasCopiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span className="text-[#4ADE80] text-xs font-bold uppercase tracking-wider">COPIED</span>
              </>
            ) : (
              <>
                <Mail className="w-3.5 h-3.5 text-[#888888]" />
                <span className="hidden md:inline text-xs tracking-tight">akash.c585868@gmail.com</span>
                <span className="md:hidden uppercase text-[11px] tracking-wider">Email</span>
              </>
            )}
          </button>

          {/* Resume CTA with Bold Pill Styling */}
          <button
            id="nav-resume-btn"
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F5F5F5] hover:bg-[#4ADE80] text-[#0A0A0A] font-black text-xs uppercase tracking-wider transition-all shadow-md hover:scale-105"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#AAAAAA] hover:text-white hover:bg-[#1A1A1A]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden px-4 pt-4 pb-6 bg-[#0E0E0E] border-b border-[#262626] backdrop-blur-xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-1 mb-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-bold uppercase tracking-widest text-[#CCCCCC] hover:text-[#4ADE80] transition-colors hover:line-through"
              >
                {item.name}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#262626] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-full bg-[#161616] border border-[#333333] text-xs font-mono uppercase tracking-wider text-[#4ADE80]"
            >
              <Terminal className="w-4 h-4" />
              Open Interactive Terminal
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-full bg-[#F5F5F5] text-[#0A0A0A] font-black text-xs uppercase tracking-widest"
            >
              <FileText className="w-4 h-4" />
              View & Print Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
