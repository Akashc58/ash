import React from 'react';
import { 
  X, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Layers, 
  Zap, 
  Copy, 
  Check 
} from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onCopySnippet: (code: string) => void;
  hasCopiedSnippet: boolean;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onCopySnippet,
  hasCopiedSnippet,
}) => {
  if (!project) return null;

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="project-modal-content"
        className="bg-[#0E0E0E] border border-[#262626] rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative text-[#F5F5F5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-project-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#181818] hover:bg-[#F5F5F5] text-[#888888] hover:text-[#0A0A0A] transition-colors border border-[#262626]"
          aria-label="Close project modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="pr-12 mb-6 border-b border-[#222222] pb-5">
          <span className="text-[10px] uppercase font-mono font-bold text-[#4ADE80] tracking-widest block mb-2">
            [ PROJECT SPECIFICATION // {project.category} ]
          </span>
          <h3 className="text-3xl font-black text-[#F5F5F5] uppercase tracking-tight">
            {project.title}
          </h3>
          <p className="text-xs text-[#888888] mt-1 font-mono">
            {project.tagline}
          </p>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 bg-[#141414] text-xs font-mono uppercase tracking-wider text-[#888888] border border-[#262626]"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Description */}
        <div className="space-y-3 mb-6 text-xs text-[#CCCCCC] leading-relaxed">
          <h4 className="text-[#F5F5F5] font-black text-xs uppercase tracking-wider flex items-center gap-2 font-mono">
            <Zap className="w-3.5 h-3.5 text-[#4ADE80]" />
            PROJECT OVERVIEW
          </h4>
          <p>{project.description}</p>
        </div>

        {/* Metrics Grid */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mb-6 grid grid-cols-3 gap-3">
            {project.metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#141414] border border-[#262626] text-center"
              >
                <div className="text-xl font-black text-[#4ADE80] font-mono">
                  {m.value}
                </div>
                <div className="text-[10px] uppercase tracking-wider font-mono text-[#888888] mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Key Features */}
        <div className="mb-6">
          <h4 className="text-[#F5F5F5] font-black text-xs uppercase tracking-wider mb-3 flex items-center gap-2 font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80]" />
            KEY ENGINEERING FEATURES
          </h4>
          <ul className="space-y-2 text-xs text-[#CCCCCC]">
            {project.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-[#4ADE80] mt-1.5 shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Architecture Details */}
        {project.architectureDetails && (
          <div className="mb-6 p-4 bg-[#141414] border border-[#262626]">
            <h4 className="text-[#4ADE80] font-bold text-xs mb-1.5 flex items-center gap-1.5 font-mono uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5 text-[#4ADE80]" />
              ARCHITECTURE HIGHLIGHTS
            </h4>
            <p className="text-xs text-[#888888] leading-relaxed">
              {project.architectureDetails}
            </p>
          </div>
        )}

        {/* Code Snippet if present */}
        {project.codeSnippet && (
          <div className="mb-6">
            <div className="flex items-center justify-between px-3 py-2 bg-[#161616] border border-b-0 border-[#262626] text-xs font-mono text-[#888888]">
              <span>{project.codeSnippet.filename}</span>
              <button
                onClick={() => onCopySnippet(project.codeSnippet!.code)}
                className="flex items-center gap-1 text-[#888888] hover:text-[#F5F5F5] transition-colors uppercase text-[10px]"
              >
                {hasCopiedSnippet ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                    <span className="text-[#4ADE80]">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-[#0A0A0A] border border-[#262626] font-mono text-xs text-[#CCCCCC] overflow-x-auto leading-relaxed">
              <code>{project.codeSnippet.code}</code>
            </pre>
          </div>
        )}

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-5 border-t border-[#222222]">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#181818] hover:bg-[#282828] text-[#888888] text-xs font-mono uppercase tracking-wider transition-colors border border-[#262626]"
          >
            CLOSE
          </button>
          <a
            href={project.githubUrl || '#'}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#F5F5F5] hover:bg-[#4ADE80] text-[#0A0A0A] text-xs font-black uppercase tracking-wider transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GITHUB REPO</span>
          </a>
        </div>
      </div>
    </div>
  );
};

