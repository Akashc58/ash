import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Mail, 
  Copy, 
  Check, 
  Download, 
  Briefcase, 
  GraduationCap, 
  Code2, 
  Award,
  ExternalLink
} from 'lucide-react';
import { akashProfile, skillCategories, experienceData, projects } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  hasCopiedEmail: boolean;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  onCopyEmail,
  hasCopiedEmail
}) => {
  const [copiedResume, setCopiedResume] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyResumeText = () => {
    const text = `
AKASH — SOFTWARE DEVELOPER
Email: ${akashProfile.email} | Age: ${akashProfile.age} | Experience: ${akashProfile.yearsOfExperience} Years

PROFESSIONAL SUMMARY
${akashProfile.bioHeadline}

TECHNICAL SKILLS
- Frontend: React, TypeScript, Next.js, Tailwind CSS, JavaScript (ES6+), HTML5, CSS3, Framer Motion
- Backend: Node.js, Express.js, REST APIs, GraphQL, Python, WebSockets
- Databases: PostgreSQL, MongoDB, Redis, Prisma ORM, Firestore
- DevOps & Tools: Git, Docker, CI/CD, Vite, Linux/Bash, Unit Testing (Jest)

WORK EXPERIENCE (3 YEARS)
${experienceData.map(e => `
* ${e.role} | ${e.company} (${e.period})
  ${e.description}
  Key Achievements:
  ${e.keyAchievements.map(a => `  - ${a}`).join('\n')}
`).join('\n')}

FEATURED PROJECTS
${projects.map(p => `
* ${p.title}
  Tech: ${p.technologies.join(', ')}
  ${p.description}
`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopiedResume(true);
    setTimeout(() => setCopiedResume(false), 2500);
  };

  return (
    <div
      id="resume-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="resume-modal-container"
        className="bg-[#0E0E0E] border border-[#262626] rounded-xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-[#F5F5F5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Control Bar */}
        <div className="px-6 py-4 bg-[#141414] border-b border-[#262626] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-black uppercase font-mono tracking-widest text-[#F5F5F5]">
              AKASH // CV SPECIFICATION
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 bg-[#1C1C1C] text-[#4ADE80] border border-[#262626] uppercase">
              3 YOE • 20 Y/O
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1C1C1C] hover:bg-[#F5F5F5] text-[10px] font-mono uppercase tracking-wider text-[#888888] hover:text-[#0A0A0A] transition-all border border-[#262626]"
              title="Print or Save as PDF"
            >
              <Printer className="w-3 h-3" />
              <span className="hidden sm:inline">PRINT / PDF</span>
            </button>

            <button
              id="resume-copy-text-btn"
              onClick={handleCopyResumeText}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1C1C1C] hover:bg-[#F5F5F5] text-[10px] font-mono uppercase tracking-wider text-[#888888] hover:text-[#0A0A0A] transition-all border border-[#262626]"
            >
              {copiedResume ? <Check className="w-3 h-3 text-[#4ADE80]" /> : <Copy className="w-3 h-3" />}
              <span className="hidden sm:inline">{copiedResume ? 'COPIED' : 'COPY TEXT'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-[#1C1C1C] hover:bg-[#F5F5F5] text-[#888888] hover:text-[#0A0A0A] transition-colors border border-[#262626] ml-1"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet Body */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-[#0A0A0A] font-sans space-y-8 print:bg-white print:text-black print:p-0">
          
          {/* Resume Header */}
          <div className="border-b border-[#222222] pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl font-black text-[#F5F5F5] tracking-tight uppercase">
                  {akashProfile.name}
                </h1>
                <p className="text-sm text-[#4ADE80] font-mono font-bold mt-1 uppercase tracking-wider">
                  {akashProfile.role}
                </p>
                <p className="text-xs text-[#888888] font-mono mt-1 uppercase">
                  AGE: {akashProfile.age} YEARS OLD • EXPERIENCE: {akashProfile.yearsOfExperience} YEARS ACTIVE
                </p>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-1 text-xs font-mono text-[#888888]">
                <a
                  href={`mailto:${akashProfile.email}`}
                  className="text-[#4ADE80] hover:underline flex items-center gap-1.5 font-bold"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {akashProfile.email}
                </a>
                <span className="text-[#888888]">{akashProfile.location}</span>
                <span className="text-[#4ADE80]">STATUS: {akashProfile.status}</span>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-bold font-mono tracking-widest text-[#4ADE80] uppercase mb-2">
              [ 01 // PROFESSIONAL SUMMARY ]
            </h2>
            <p className="text-xs text-[#CCCCCC] leading-relaxed">
              Passionate 20-year-old Software Developer with 3 years of hands-on experience designing, developing, and maintaining high-performance web applications and backend systems. Proficient in TypeScript, React, Node.js, and modern cloud technologies. Strong advocate for clean architecture, type safety, and user-centric software design.
            </p>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-bold font-mono tracking-widest text-[#4ADE80] uppercase mb-3">
              [ 02 // TECHNICAL CORE COMPETENCIES ]
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 bg-[#141414] border border-[#262626]">
                <div className="font-bold text-[#F5F5F5] uppercase text-xs mb-1 font-mono">Frontend & Architecture</div>
                <div className="text-[#888888] font-mono text-[11px]">React, TypeScript, Next.js, Tailwind CSS, JavaScript (ES6+), HTML5, CSS3, Framer Motion</div>
              </div>
              <div className="p-4 bg-[#141414] border border-[#262626]">
                <div className="font-bold text-[#F5F5F5] uppercase text-xs mb-1 font-mono">Backend & Microservices</div>
                <div className="text-[#888888] font-mono text-[11px]">Node.js, Express.js, RESTful APIs, WebSockets, GraphQL, Python</div>
              </div>
              <div className="p-4 bg-[#141414] border border-[#262626]">
                <div className="font-bold text-[#F5F5F5] uppercase text-xs mb-1 font-mono">Databases & Caching</div>
                <div className="text-[#888888] font-mono text-[11px]">PostgreSQL, MongoDB, Redis, Prisma ORM, Firestore</div>
              </div>
              <div className="p-4 bg-[#141414] border border-[#262626]">
                <div className="font-bold text-[#F5F5F5] uppercase text-xs mb-1 font-mono">DevOps & Tooling</div>
                <div className="text-[#888888] font-mono text-[11px]">Git, GitHub Actions CI/CD, Docker, Vite, Linux Shell, Testing</div>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-xs font-bold font-mono tracking-widest text-[#4ADE80] uppercase mb-4">
              [ 03 // WORK EXPERIENCE (3 YEARS) ]
            </h2>
            <div className="space-y-6">
              {experienceData.map((exp) => (
                <div key={exp.id} className="space-y-2 p-4 bg-[#111111] border border-[#262626]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <h3 className="text-sm font-black text-[#F5F5F5] uppercase">{exp.role}</h3>
                      <p className="text-xs text-[#888888] font-mono mt-0.5">{exp.company} • {exp.location}</p>
                    </div>
                    <span className="text-xs font-mono text-[#4ADE80] font-bold uppercase">{exp.period}</span>
                  </div>
                  <p className="text-xs text-[#CCCCCC]">{exp.description}</p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#888888]">
                    {exp.keyAchievements.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Projects */}
          <div>
            <h2 className="text-xs font-bold font-mono tracking-widest text-[#4ADE80] uppercase mb-3">
              [ 04 // KEY FEATURED PROJECTS ]
            </h2>
            <div className="space-y-3">
              {projects.slice(0, 3).map((p) => (
                <div key={p.id} className="p-4 bg-[#111111] border border-[#262626] text-xs">
                  <div className="flex justify-between items-center font-bold text-[#F5F5F5] mb-1 uppercase font-mono">
                    <span>{p.title}</span>
                    <span className="font-mono text-[10px] text-[#4ADE80]">{p.technologies.slice(0, 3).join(', ')}</span>
                  </div>
                  <p className="text-[#888888] leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Bottom Actions */}
        <div className="px-6 py-4 bg-[#141414] border-t border-[#262626] flex items-center justify-between">
          <div className="text-xs text-[#888888] font-mono uppercase tracking-wider">
            DIRECT: <span className="text-[#4ADE80] font-bold">{akashProfile.email}</span>
          </div>
          <a
            href={`mailto:${akashProfile.email}?subject=Hiring%20Opportunity%20for%20Akash`}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5F5F5] hover:bg-[#4ADE80] text-[#0A0A0A] font-black text-xs uppercase tracking-wider transition-all"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>SEND PROPOSAL</span>
          </a>
        </div>

      </div>
    </div>
  );
};
