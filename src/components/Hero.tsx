import React, { useState } from 'react';
import { 
  ArrowRight, 
  Terminal as TerminalIcon, 
  Copy, 
  Check, 
  Mail, 
  Code2, 
  FileText,
  Layers,
  Cpu,
  Sparkles
} from 'lucide-react';
import { akashProfile } from '../data/portfolioData';

interface HeroProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
  hasCopiedEmail: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenTerminal,
  onOpenResume,
  onCopyEmail,
  hasCopiedEmail,
}) => {
  const [activeTab, setActiveTab] = useState<'config' | 'stack' | 'status'>('config');

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#0A0A0A]"
    >
      {/* Giant Background Typographic Watermark */}
      <div className="absolute top-10 right-4 sm:right-12 text-[160px] sm:text-[260px] md:text-[360px] font-black text-[#121212] leading-none select-none pointer-events-none -z-0">
        03
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Status & Experience Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-6 border-b border-[#222222]">
          <div className="flex items-center gap-3">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4ADE80]"></span>
            </span>
            <span className="text-[#4ADE80] font-mono text-xs uppercase tracking-widest font-semibold">
              STATUS: AVAILABLE FOR HIRE
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#777777]">
              DEV / 2024–2026
            </span>
            <div className="h-4 w-[1px] bg-[#333333]"></div>
            <span className="text-xl sm:text-2xl font-black italic tracking-tighter text-[#F5F5F5]">
              3 Years Exp.
            </span>
          </div>
        </div>

        {/* Massive Typographic Headline */}
        <div className="mb-8">
          <h1 className="text-[72px] sm:text-[120px] md:text-[160px] lg:text-[200px] leading-[0.82] font-black tracking-tighter uppercase text-[#F5F5F5] select-none">
            {akashProfile.name}
          </h1>
        </div>

        {/* Role, Divider, and Biography Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-end gap-6 sm:gap-8">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95] text-[#F5F5F5]">
              SOFTWARE <br />
              <span className="text-[#888888]">DEVELOPER</span>
            </h2>
            <div className="hidden sm:block h-20 w-[1px] bg-[#333333]"></div>
            <div className="flex flex-col gap-1.5 max-w-xs">
              <p className="text-[11px] uppercase tracking-[0.3em] font-mono text-[#4ADE80] font-semibold">
                [ BIOGRAPHY ]
              </p>
              <p className="text-sm leading-snug text-[#AAAAAA]">
                <strong className="text-[#F5F5F5]">{akashProfile.age}-year-old</strong> engineer building digital interfaces and robust backends with a focus on precision, type safety, and performance.
              </p>
            </div>
          </div>

          {/* Quick Actions & Contact Strip */}
          <div className="lg:col-span-6 flex flex-col sm:items-end gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                id="hero-view-work-btn"
                className="px-6 py-3 bg-[#F5F5F5] hover:bg-[#4ADE80] text-[#0A0A0A] font-black text-xs uppercase tracking-widest rounded-full transition-all flex items-center gap-2 hover:scale-105"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                id="hero-resume-btn"
                onClick={onOpenResume}
                className="px-6 py-3 border border-[#333333] hover:border-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#0A0A0A] text-[#F5F5F5] font-semibold text-xs uppercase tracking-widest rounded-full transition-all flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>Resume</span>
              </button>

              <button
                id="hero-terminal-btn"
                onClick={onOpenTerminal}
                className="px-5 py-3 border border-[#333333] hover:border-[#4ADE80] text-[#AAAAAA] hover:text-[#4ADE80] font-mono text-xs uppercase tracking-wider rounded-full transition-all flex items-center gap-2 bg-[#121212]"
              >
                <TerminalIcon className="w-4 h-4 text-[#4ADE80]" />
                <span>CLI</span>
              </button>
            </div>

            {/* Direct Email Display */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#666666] font-mono">
                DIRECT:
              </span>
              <a
                href={`mailto:${akashProfile.email}`}
                className="text-sm sm:text-base font-bold font-mono tracking-tight text-[#F5F5F5] hover:text-[#4ADE80] transition-colors"
              >
                {akashProfile.email}
              </a>
              <button
                id="hero-copy-email-btn"
                onClick={onCopyEmail}
                className="p-1.5 rounded-full border border-[#333333] hover:border-[#F5F5F5] text-[#AAAAAA] hover:text-[#F5F5F5] transition-all bg-[#141414]"
                title="Copy email"
                aria-label="Copy email"
              >
                {hasCopiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

        </div>

        {/* Tech Stack Pills Banner */}
        <div className="flex flex-wrap items-center gap-2 py-4 border-y border-[#1E1E1E] mb-12">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#777777] mr-3">
            CORE STACK:
          </span>
          {['TypeScript', 'React 19', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'Redis'].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono tracking-tight bg-[#141414] text-[#CCCCCC] border border-[#262626] rounded-full hover:border-[#4ADE80] hover:text-[#4ADE80] transition-all"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Interactive Code & Profile Inspector Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Code Inspector Window */}
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-[#262626] bg-[#0E0E0E] overflow-hidden shadow-2xl">
              
              {/* Window Header */}
              <div className="px-4 py-3 bg-[#141414] border-b border-[#262626] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#333333]" />
                    <div className="w-3 h-3 rounded-full bg-[#333333]" />
                    <div className="w-3 h-3 rounded-full bg-[#333333]" />
                  </div>
                  <span className="text-xs font-mono font-medium text-[#888888] tracking-wider uppercase">
                    src/akash.developer.ts
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-[#0A0A0A] p-1 rounded-md border border-[#262626] text-xs font-mono">
                  <button
                    onClick={() => setActiveTab('config')}
                    className={`px-3 py-1 rounded transition-colors uppercase text-[10px] tracking-wider ${activeTab === 'config' ? 'bg-[#F5F5F5] text-[#0A0A0A] font-bold' : 'text-[#888888] hover:text-[#F5F5F5]'}`}
                  >
                    Profile
                  </button>
                  <button
                    onClick={() => setActiveTab('stack')}
                    className={`px-3 py-1 rounded transition-colors uppercase text-[10px] tracking-wider ${activeTab === 'stack' ? 'bg-[#F5F5F5] text-[#0A0A0A] font-bold' : 'text-[#888888] hover:text-[#F5F5F5]'}`}
                  >
                    Stack
                  </button>
                  <button
                    onClick={() => setActiveTab('status')}
                    className={`px-3 py-1 rounded transition-colors uppercase text-[10px] tracking-wider ${activeTab === 'status' ? 'bg-[#F5F5F5] text-[#0A0A0A] font-bold' : 'text-[#888888] hover:text-[#F5F5F5]'}`}
                  >
                    Metrics
                  </button>
                </div>
              </div>

              {/* Window Body */}
              <div className="p-6 font-mono text-xs leading-relaxed overflow-x-auto min-h-[280px]">
                {activeTab === 'config' && (
                  <div className="space-y-1 text-[#CCCCCC]">
                    <p><span className="text-[#FF7B72]">export const</span> <span className="text-[#79C0FF]">akash</span>: <span className="text-[#FFA657]">SoftwareDeveloper</span> = &#123;</p>
                    <p className="pl-6"><span className="text-[#888888]">name:</span> <span className="text-[#4ADE80]">"{akashProfile.name}"</span>,</p>
                    <p className="pl-6"><span className="text-[#888888]">age:</span> <span className="text-[#F5F5F5] font-bold">{akashProfile.age}</span>, <span className="text-[#666666]">// started coding at age 17</span></p>
                    <p className="pl-6"><span className="text-[#888888]">experienceYears:</span> <span className="text-[#4ADE80] font-bold">{akashProfile.yearsOfExperience}</span>,</p>
                    <p className="pl-6"><span className="text-[#888888]">role:</span> <span className="text-[#F5F5F5]">"Full-Stack & Backend Systems"</span>,</p>
                    <p className="pl-6"><span className="text-[#888888]">email:</span> <span className="text-[#4ADE80]">"{akashProfile.email}"</span>,</p>
                    <p className="pl-6"><span className="text-[#888888]">status:</span> <span className="text-[#4ADE80] font-bold">"AVAILABLE_FOR_ROLES"</span>,</p>
                    <p className="pl-6"><span className="text-[#888888]">coreFocus:</span> [</p>
                    <p className="pl-12"><span className="text-[#F5F5F5]">"Production Web Applications"</span>,</p>
                    <p className="pl-12"><span className="text-[#F5F5F5]">"Scalable REST & GraphQL APIs"</span>,</p>
                    <p className="pl-12"><span className="text-[#F5F5F5]">"High-Performance Database Architectures"</span></p>
                    <p className="pl-6">]</p>
                    <p>&#125;;</p>
                  </div>
                )}

                {activeTab === 'stack' && (
                  <div className="space-y-3">
                    <div className="p-3 bg-[#121212] border border-[#222222]">
                      <div className="text-[#F5F5F5] font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-[#4ADE80]" /> 01 / Frontend & User Interface
                      </div>
                      <p className="text-[#888888] text-[11px]">React 19, TypeScript, Next.js App Router, Tailwind CSS, Modern State Stores</p>
                    </div>

                    <div className="p-3 bg-[#121212] border border-[#222222]">
                      <div className="text-[#F5F5F5] font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-[#4ADE80]" /> 02 / Backend & Microservices
                      </div>
                      <p className="text-[#888888] text-[11px]">Node.js, Express, REST APIs, WebSockets, Authentication, Python, Fastify</p>
                    </div>

                    <div className="p-3 bg-[#121212] border border-[#222222]">
                      <div className="text-[#F5F5F5] font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#4ADE80]" /> 03 / Storage, Cloud & DevOps
                      </div>
                      <p className="text-[#888888] text-[11px]">PostgreSQL, MongoDB, Redis Caching, Docker, Git, CI/CD Actions, Linux</p>
                    </div>
                  </div>
                )}

                {activeTab === 'status' && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 bg-[#121212] border border-[#222222]">
                      <div className="text-3xl font-black text-[#F5F5F5]">3+</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#888888] mt-1">Years Experience</div>
                    </div>
                    <div className="p-4 bg-[#121212] border border-[#222222]">
                      <div className="text-3xl font-black text-[#4ADE80]">20</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#888888] mt-1">Years of Age</div>
                    </div>
                    <div className="p-4 bg-[#121212] border border-[#222222]">
                      <div className="text-3xl font-black text-[#F5F5F5]">28+</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#888888] mt-1">Projects Built</div>
                    </div>
                    <div className="p-4 bg-[#121212] border border-[#222222]">
                      <div className="text-3xl font-black text-[#4ADE80]">100%</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#888888] mt-1">Commitment to Quality</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Window Footer */}
              <div className="px-4 py-2.5 bg-[#141414] border-t border-[#262626] flex items-center justify-between text-xs font-mono text-[#888888]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
                  <span className="uppercase text-[10px] tracking-wider text-[#CCCCCC]">Ready to build production systems</span>
                </div>
                <button
                  onClick={onOpenResume}
                  className="text-[#F5F5F5] hover:text-[#4ADE80] font-bold uppercase text-[10px] tracking-widest transition-colors"
                >
                  View Full CV →
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: High Impact Bold Metrics Bento */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="p-6 bg-[#0E0E0E] border border-[#262626] rounded-xl flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#666666]">
                  HIGHLIGHT 01
                </span>
                <div className="text-5xl font-black tracking-tighter text-[#F5F5F5] mt-2 mb-1">
                  3 YEARS
                </div>
                <p className="text-xs text-[#888888] uppercase tracking-wider">
                  Hands-on Software Development & System Design
                </p>
              </div>
              <div className="pt-4 border-t border-[#222222] mt-4 flex items-center justify-between text-xs font-mono">
                <span className="text-[#666666]">STARTED AT AGE 17</span>
                <span className="text-[#4ADE80] font-bold">2021–PRES.</span>
              </div>
            </div>

            <div className="p-6 bg-[#0E0E0E] border border-[#262626] rounded-xl flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#666666]">
                  HIGHLIGHT 02
                </span>
                <div className="text-5xl font-black tracking-tighter text-[#4ADE80] mt-2 mb-1">
                  20 Y/O
                </div>
                <p className="text-xs text-[#888888] uppercase tracking-wider">
                  Agile, Highly Dedicated Full-Stack Engineer
                </p>
              </div>
              <div className="pt-4 border-t border-[#222222] mt-4 flex items-center justify-between text-xs font-mono">
                <span className="text-[#666666]">LOCATION</span>
                <span className="text-[#F5F5F5]">GLOBAL / REMOTE</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

