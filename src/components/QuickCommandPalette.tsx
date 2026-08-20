import React, { useState, useEffect } from 'react';
import { 
  Search, 
  X, 
  Terminal, 
  FileText, 
  Mail, 
  Code2, 
  User, 
  Briefcase, 
  FolderGit2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { akashProfile, projects, skillCategories } from '../data/portfolioData';

interface QuickCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onCopyEmail: () => void;
  onSelectProject: (p: any) => void;
}

export const QuickCommandPalette: React.FC<QuickCommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume,
  onOpenTerminal,
  onCopyEmail,
  onSelectProject
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Trigger open via parent or event
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'copy-email',
      title: `Copy Email (${akashProfile.email})`,
      category: 'Action',
      icon: Mail,
      action: () => {
        onCopyEmail();
        onClose();
      }
    },
    {
      id: 'open-resume',
      title: 'Open Interactive Resume & CV',
      category: 'Action',
      icon: FileText,
      action: () => {
        onOpenResume();
        onClose();
      }
    },
    {
      id: 'open-cli',
      title: 'Launch Interactive Developer CLI',
      category: 'Action',
      icon: Terminal,
      action: () => {
        onOpenTerminal();
        onClose();
        const el = document.getElementById('terminal');
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'nav-about',
      title: 'Navigate to About Akash',
      category: 'Navigation',
      icon: User,
      action: () => {
        onClose();
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'nav-skills',
      title: 'Navigate to Technical Skills & Stack',
      category: 'Navigation',
      icon: Code2,
      action: () => {
        onClose();
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'nav-projects',
      title: 'Navigate to Featured Projects Showcase',
      category: 'Navigation',
      icon: FolderGit2,
      action: () => {
        onClose();
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'nav-experience',
      title: 'Navigate to 3-Year Experience Timeline',
      category: 'Navigation',
      icon: Briefcase,
      action: () => {
        onClose();
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'nav-contact',
      title: 'Navigate to Contact Form',
      category: 'Navigation',
      icon: Mail,
      action: () => {
        onClose();
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    ...projects.map(p => ({
      id: `proj-${p.id}`,
      title: `Project: ${p.title}`,
      category: 'Projects',
      icon: FolderGit2,
      action: () => {
        onSelectProject(p);
        onClose();
      }
    }))
  ];

  const filtered = actions.filter(a =>
    a.title.toLowerCase().includes(query.toLowerCase()) ||
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      id="command-palette-backdrop"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        id="command-palette-modal"
        className="bg-[#0E0E0E] border border-[#262626] rounded-xl max-w-xl w-full shadow-2xl overflow-hidden text-[#F5F5F5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center px-5 py-4 border-b border-[#262626] bg-[#141414]">
          <Search className="w-4 h-4 text-[#4ADE80] mr-3" />
          <input
            type="text"
            id="command-palette-input"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="TYPE A COMMAND OR SEARCH (RESUME, STACK, PROJECTS)..."
            className="w-full bg-transparent text-xs text-[#F5F5F5] focus:outline-none placeholder-[#555555] font-mono uppercase tracking-wider"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-[#888888] hover:text-[#F5F5F5]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-3 space-y-1">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={item.action}
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[#181818] text-left transition-colors group border border-transparent hover:border-[#262626]"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#141414] text-[#4ADE80] border border-[#262626] group-hover:border-[#4ADE80] transition-colors">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F5F5F5] uppercase tracking-tight group-hover:text-[#4ADE80]">
                      {item.title}
                    </div>
                    <div className="text-[10px] text-[#888888] font-mono uppercase tracking-wider">
                      {item.category}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#555555] group-hover:text-[#4ADE80] transition-colors" />
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div className="py-8 text-center text-xs text-[#888888] font-mono uppercase tracking-wider">
              No matching actions or projects found for "{query}"
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 bg-[#141414] border-t border-[#262626] flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#888888]">
          <span>NAVIGATION SHORTCUTS</span>
          <span className="text-[#4ADE80]">ESC TO CLOSE</span>
        </div>
      </div>
    </div>
  );
};
