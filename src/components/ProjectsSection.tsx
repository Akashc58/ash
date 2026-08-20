import React, { useState, useMemo } from 'react';
import { 
  Github, 
  ArrowUpRight, 
  Eye
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { Project } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Full-Stack', 'Backend & API', 'Frontend', 'Cloud & Systems'];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="py-24 relative bg-[#0A0A0A] border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bold Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#222222]">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#4ADE80] font-semibold mb-2 block">
              [ 03 / PORTFOLIO & ARCHITECTURE ]
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#F5F5F5] tracking-tighter uppercase">
              FEATURED WORK
            </h2>
          </div>
          <p className="text-[#888888] text-sm md:text-base max-w-md mt-4 md:mt-0 font-normal">
            A selection of production-grade web systems, distributed architectures, and developer tools engineered over 3 years of building software.
          </p>
        </div>

        {/* Filter Categories with Stark Pill Styling */}
        <div className="flex items-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`proj-filter-${cat.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-[#F5F5F5] text-[#0A0A0A]'
                  : 'bg-[#121212] text-[#888888] hover:text-[#F5F5F5] border border-[#262626]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="rounded-xl bg-[#0E0E0E] border border-[#262626] hover:border-[#4ADE80] transition-all flex flex-col justify-between overflow-hidden group"
            >
              {/* Card Header & Content */}
              <div className="p-7">
                
                {/* Category & Counter */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[10px] font-mono font-bold text-[#4ADE80] uppercase tracking-widest">
                    {`0${index + 1} // ${project.category}`}
                  </span>
                  {project.featured && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#162719] text-[#4ADE80] border border-[#23582D] uppercase tracking-wider">
                      Featured
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-black text-[#F5F5F5] uppercase tracking-tight group-hover:text-[#4ADE80] transition-colors line-clamp-1">
                  {project.title}
                </h3>
                
                {/* Tagline */}
                <p className="text-xs text-[#888888] font-mono mt-1 mb-3">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-xs text-[#CCCCCC] leading-relaxed line-clamp-3 mb-5">
                  {project.description}
                </p>

                {/* Metrics pill strip if available */}
                {project.metrics && (
                  <div className="grid grid-cols-3 gap-2 mb-5 p-3 bg-[#141414] border border-[#262626] text-center font-mono">
                    {project.metrics.map((m, idx) => (
                      <div key={idx}>
                        <div className="text-[#4ADE80] text-xs font-black">{m.value}</div>
                        <div className="text-[9px] uppercase tracking-wider text-[#888888]">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-[#141414] border border-[#262626] text-[#888888] text-[10px] font-mono uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 bg-[#141414] border border-[#262626] text-[#666666] text-[10px] font-mono">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="px-7 py-4 bg-[#121212] border-t border-[#222222] flex items-center justify-between">
                <button
                  id={`view-details-${project.id}`}
                  onClick={() => onSelectProject(project)}
                  className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#F5F5F5] hover:text-[#4ADE80] transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>Inspect System</span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full bg-[#181818] hover:bg-[#F5F5F5] text-[#888888] hover:text-[#0A0A0A] transition-colors"
                    title="View GitHub Repository"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* GitHub CTA banner */}
        <div className="mt-16 p-8 rounded-xl bg-[#0E0E0E] border border-[#262626] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#4ADE80] block mb-1 uppercase tracking-widest">
              SOURCE CODE & LABS
            </span>
            <h4 className="text-2xl font-black text-[#F5F5F5] uppercase tracking-tight">WANT TO SEE MORE REPOSITORIES?</h4>
            <p className="text-xs text-[#888888] mt-1 font-normal">
              Explore Akash's open-source repositories, utility packages, and code architecture samples.
            </p>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F5F5] hover:bg-[#4ADE80] text-[#0A0A0A] text-xs font-black uppercase tracking-widest transition-all shrink-0"
          >
            <Github className="w-4 h-4 text-[#0A0A0A]" />
            <span>GITHUB.COM / AKASH</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#0A0A0A]" />
          </a>
        </div>

      </div>
    </section>
  );
};

