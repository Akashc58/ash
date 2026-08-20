import React, { useState } from 'react';
import { 
  User, 
  Code2, 
  Rocket, 
  Brain, 
  ShieldCheck, 
  Copy,
  Check
} from 'lucide-react';
import { akashProfile } from '../data/portfolioData';

interface AboutSectionProps {
  onOpenResume: () => void;
  onCopyEmail: () => void;
  hasCopiedEmail: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenResume,
  onCopyEmail,
  hasCopiedEmail
}) => {
  const [activeStoryTab, setActiveStoryTab] = useState<'journey' | 'principles' | 'lifestyle'>('journey');

  const principles = [
    {
      title: 'TYPE SAFETY & RIGOR',
      description: 'Strict TypeScript interfaces, self-documenting code, and modular architecture that scales predictably without breaking.',
      icon: ShieldCheck,
      number: '01'
    },
    {
      title: 'PERFORMANCE & LATENCY',
      description: 'Optimizing render cycles, minimizing database query overhead, utilizing Redis caching, and tree-shaking bundles.',
      icon: ZapIcon,
      number: '02'
    },
    {
      title: 'INTUITIVE ARCHITECTURE',
      description: 'Clean UI designs, meaningful micro-interactions, robust error boundaries, and thoughtful API contracts.',
      icon: Code2,
      number: '03'
    },
    {
      title: 'RAPID PROBLEM SOLVING',
      description: 'With 3 intense years in modern web development, I adapt rapidly to new frameworks, libraries, and system requirements.',
      icon: Rocket,
      number: '04'
    }
  ];

  function ZapIcon(props: any) {
    return (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    );
  }

  return (
    <section id="about" className="py-24 relative bg-[#0A0A0A] border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bold Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#222222]">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#4ADE80] font-semibold mb-2 block">
              [ 01 / BIOGRAPHY ]
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#F5F5F5] tracking-tighter uppercase">
              ABOUT AKASH
            </h2>
          </div>
          <p className="text-[#888888] text-sm md:text-base max-w-md mt-4 md:mt-0 font-normal">
            20-year-old software developer blending 3 years of hands-on technical experience with relentless curiosity and disciplined execution.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Quick Profile Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-8 rounded-xl bg-[#0E0E0E] border border-[#262626] shadow-xl">
              
              {/* Profile Top Banner */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-[#F5F5F5] text-[#0A0A0A] flex items-center justify-center font-mono font-black text-xl tracking-tighter">
                  AK
                </div>
                <div>
                  <h3 className="text-2xl font-black text-[#F5F5F5] tracking-tight uppercase flex items-center gap-2">
                    {akashProfile.name}
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#162719] text-[#4ADE80] border border-[#23582D]">
                      PRO
                    </span>
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-[#888888]">{akashProfile.role}</p>
                </div>
              </div>

              {/* Bio Highlights */}
              <div className="space-y-4 text-sm text-[#CCCCCC] leading-relaxed border-t border-[#222222] pt-5">
                <p>
                  I fell in love with writing software when I was 17. For the past <strong className="text-[#F5F5F5] font-bold">3 years</strong>, I have been building full-stack applications that prioritize reliability, performance, and clean maintainability.
                </p>
                <p>
                  My core toolbox revolves around <strong className="text-[#4ADE80]">TypeScript</strong>, <strong className="text-[#4ADE80]">React 19</strong>, and <strong className="text-[#4ADE80]">Node.js</strong> backends with PostgreSQL and Redis.
                </p>
              </div>

              {/* Fact Table */}
              <div className="mt-6 pt-5 border-t border-[#222222] space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center text-[#888888]">
                  <span className="uppercase tracking-wider">CURRENT AGE:</span>
                  <span className="text-[#F5F5F5] font-bold">{akashProfile.age} YEARS OLD</span>
                </div>
                <div className="flex justify-between items-center text-[#888888]">
                  <span className="uppercase tracking-wider">EXPERIENCE:</span>
                  <span className="text-[#4ADE80] font-bold">3 YEARS (2021–PRES)</span>
                </div>
                <div className="flex justify-between items-center text-[#888888]">
                  <span className="uppercase tracking-wider">PRIMARY EMAIL:</span>
                  <span className="text-[#CCCCCC] truncate max-w-[200px]" title={akashProfile.email}>
                    {akashProfile.email}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[#888888]">
                  <span className="uppercase tracking-wider">STATUS:</span>
                  <span className="text-[#4ADE80] font-bold">AVAILABLE FOR HIRE</span>
                </div>
              </div>

              {/* Contact Button inside card */}
              <div className="mt-6 pt-5 border-t border-[#222222] flex gap-3">
                <button
                  onClick={onCopyEmail}
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-[#333333] hover:border-[#F5F5F5] bg-[#141414] hover:bg-[#222222] text-xs font-mono uppercase tracking-wider text-[#CCCCCC] transition-all"
                >
                  {hasCopiedEmail ? <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{hasCopiedEmail ? 'COPIED' : 'COPY EMAIL'}</span>
                </button>
                <button
                  onClick={onOpenResume}
                  className="px-6 py-3 rounded-full bg-[#F5F5F5] hover:bg-[#4ADE80] text-[#0A0A0A] font-black text-xs uppercase tracking-widest transition-all"
                >
                  VIEW CV
                </button>
              </div>

            </div>
          </div>

          {/* Right Column: Tabbed Deep Dive (Journey, Principles, Routine) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Tabs Control with Stark Pill Styling */}
            <div className="flex items-center gap-2 p-1 rounded-full bg-[#121212] border border-[#262626] w-fit">
              <button
                id="about-tab-journey"
                onClick={() => setActiveStoryTab('journey')}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeStoryTab === 'journey'
                    ? 'bg-[#F5F5F5] text-[#0A0A0A]'
                    : 'text-[#888888] hover:text-[#F5F5F5]'
                }`}
              >
                The 3-Year Journey
              </button>
              <button
                id="about-tab-principles"
                onClick={() => setActiveStoryTab('principles')}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeStoryTab === 'principles'
                    ? 'bg-[#F5F5F5] text-[#0A0A0A]'
                    : 'text-[#888888] hover:text-[#F5F5F5]'
                }`}
              >
                Core Principles
              </button>
              <button
                id="about-tab-lifestyle"
                onClick={() => setActiveStoryTab('lifestyle')}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeStoryTab === 'lifestyle'
                    ? 'bg-[#F5F5F5] text-[#0A0A0A]'
                    : 'text-[#888888] hover:text-[#F5F5F5]'
                }`}
              >
                Engineering Mindset
              </button>
            </div>

            {/* Tab Contents Container */}
            <div className="p-8 rounded-xl bg-[#0E0E0E] border border-[#262626]">
              
              {activeStoryTab === 'journey' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <h4 className="text-2xl font-black text-[#F5F5F5] tracking-tight uppercase flex items-center gap-3">
                    <Rocket className="w-5 h-5 text-[#4ADE80]" />
                    HOW I BECAME A SOFTWARE DEVELOPER
                  </h4>
                  <div className="space-y-4 text-[#CCCCCC] text-sm leading-relaxed">
                    <p>
                      At age 17, I wrote my first lines of JavaScript. What started as exploring how browsers render quickly transformed into an obsession with scalable architecture, concurrency, and high-throughput systems.
                    </p>
                    <p>
                      Over the past 3 years, I immersed myself in real-world application development. I didn't just learn syntax; I learned how to build production-ready applications with TypeScript, write maintainable modular code, structure relational databases, design RESTful and WebSocket APIs, and automate CI/CD deployments.
                    </p>
                    <p>
                      Now at 20, I have developed and deployed numerous applications ranging from real-time monitoring tools to high-volume transaction systems.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[#222222] grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 bg-[#141414] border border-[#262626] text-center">
                      <div className="text-[#4ADE80] font-black text-2xl font-mono">AGE 17</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#888888] mt-1">First Code Written</div>
                    </div>
                    <div className="p-4 bg-[#141414] border border-[#262626] text-center">
                      <div className="text-[#F5F5F5] font-black text-2xl font-mono">3 YRS</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#888888] mt-1">Intensive Practice</div>
                    </div>
                    <div className="p-4 bg-[#141414] border border-[#262626] text-center">
                      <div className="text-[#4ADE80] font-black text-2xl font-mono">AGE 20</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#888888] mt-1">Ready to Deploy</div>
                    </div>
                  </div>
                </div>
              )}

              {activeStoryTab === 'principles' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <h4 className="text-2xl font-black text-[#F5F5F5] tracking-tight uppercase flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#4ADE80]" />
                    HOW I BUILD SOFTWARE
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {principles.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={idx}
                          className="p-5 bg-[#141414] border border-[#262626] relative overflow-hidden group hover:border-[#4ADE80] transition-colors"
                        >
                          <span className="text-[10px] font-mono font-bold text-[#4ADE80] block mb-1">
                            {item.number} / PRINCIPLE
                          </span>
                          <div className="flex items-center gap-2 font-bold text-sm text-[#F5F5F5] mb-2 uppercase tracking-wide">
                            <Icon className="w-4 h-4 text-[#4ADE80] shrink-0" />
                            <span>{item.title}</span>
                          </div>
                          <p className="text-xs text-[#888888] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeStoryTab === 'lifestyle' && (
                <div className="space-y-5 animate-in fade-in duration-300">
                  <h4 className="text-2xl font-black text-[#F5F5F5] tracking-tight uppercase flex items-center gap-3">
                    <Brain className="w-5 h-5 text-[#4ADE80]" />
                    DEVELOPER ENVIRONMENT & PHILOSOPHY
                  </h4>
                  <p className="text-sm text-[#CCCCCC] leading-relaxed">
                    I believe clean software is born from clear specifications, deep focus, and continuous feedback loops.
                  </p>
                  <div className="space-y-3 text-xs font-mono">
                    <div className="p-3.5 bg-[#141414] border border-[#262626] flex items-center justify-between">
                      <span className="text-[#888888] uppercase tracking-wider">Editor of Choice:</span>
                      <span className="text-[#F5F5F5] font-bold">VS Code & Neovim</span>
                    </div>
                    <div className="p-3.5 bg-[#141414] border border-[#262626] flex items-center justify-between">
                      <span className="text-[#888888] uppercase tracking-wider">Primary Runtime:</span>
                      <span className="text-[#4ADE80] font-bold">Node.js, TypeScript & Vite</span>
                    </div>
                    <div className="p-3.5 bg-[#141414] border border-[#262626] flex items-center justify-between">
                      <span className="text-[#888888] uppercase tracking-wider">Version Control:</span>
                      <span className="text-[#F5F5F5] font-bold">Git with Conventional Commits</span>
                    </div>
                    <div className="p-3.5 bg-[#141414] border border-[#262626] flex items-center justify-between">
                      <span className="text-[#888888] uppercase tracking-wider">Workflow:</span>
                      <span className="text-[#4ADE80] font-bold">Documented Specs & High Velocity</span>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

