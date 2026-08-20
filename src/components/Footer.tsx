import React, { useState, useEffect } from 'react';
import { 
  ArrowUp, 
  Clock
} from 'lucide-react';
import { akashProfile } from '../data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onCopyEmail: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenResume,
  onOpenTerminal,
  onCopyEmail
}) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#1C1C1C] bg-[#0A0A0A] pt-20 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Giant Typographic Accent */}
        <div className="mb-16 border-b border-[#222222] pb-12">
          <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#4ADE80] font-semibold mb-3 block">
            [ NEXT STEPS ]
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-black text-[#F5F5F5] tracking-tighter uppercase leading-none">
              LET'S BUILD.
            </h2>
            <a
              href={`mailto:${akashProfile.email}`}
              className="text-lg sm:text-2xl font-mono font-bold text-[#4ADE80] hover:text-[#F5F5F5] transition-colors underline underline-offset-8 decoration-2"
            >
              {akashProfile.email}
            </a>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#222222]">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#F5F5F5] text-[#0A0A0A] flex items-center justify-center font-mono font-black text-sm">
                AK
              </div>
              <span className="text-xl font-black text-[#F5F5F5] uppercase tracking-tight">
                {akashProfile.name}
              </span>
            </div>

            <p className="text-xs text-[#888888] max-w-sm leading-relaxed font-normal">
              Software Developer • 20 Years Old • 3 Years Experience. Building scalable, performant web applications with TypeScript, React, and Node.js.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-[#888888] pt-1">
              <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
              <span className="uppercase tracking-wider">Available for Full-Stack Roles</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono font-bold text-[#4ADE80] uppercase tracking-widest">
              NAVIGATION
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono uppercase tracking-wider text-[#888888]">
              <a href="#about" className="hover:text-[#F5F5F5] transition-colors">01 // About</a>
              <a href="#skills" className="hover:text-[#F5F5F5] transition-colors">02 // Stack</a>
              <a href="#projects" className="hover:text-[#F5F5F5] transition-colors">03 // Work</a>
              <a href="#experience" className="hover:text-[#F5F5F5] transition-colors">04 // 3-Yr Exp</a>
              <button onClick={onOpenResume} className="text-left hover:text-[#F5F5F5] transition-colors">
                Resume PDF
              </button>
              <button onClick={onOpenTerminal} className="text-left hover:text-[#F5F5F5] transition-colors">
                CLI Terminal
              </button>
            </div>
          </div>

          {/* Contact Direct */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold text-[#4ADE80] uppercase tracking-widest">
              TIME & STATUS
            </h4>
            <div className="text-xs font-mono text-[#CCCCCC] space-y-2">
              <p className="text-[#888888]">Timezone: UTC / Global Remote</p>
              <div className="flex items-center gap-2 text-[#888888]">
                <Clock className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>UTC Time: {time || 'Loading...'}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono uppercase tracking-wider text-[#888888]">
          <div className="flex items-center gap-1.5 text-center sm:text-left">
            <span>© {new Date().getFullYear()} AKASH. ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onCopyEmail}
              className="text-[#888888] hover:text-[#4ADE80] transition-colors"
            >
              akash.c585868@gmail.com
            </button>
            <button
              onClick={scrollToTop}
              id="back-to-top-btn"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141414] hover:bg-[#F5F5F5] text-[#888888] hover:text-[#0A0A0A] border border-[#262626] transition-all font-mono font-bold text-[10px] uppercase tracking-widest"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

