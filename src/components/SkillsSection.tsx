import React, { useState, useMemo } from 'react';
import { 
  Code2, 
  Search, 
  CheckCircle2, 
  Server, 
  Database, 
  Cloud, 
  Layout
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryIcons: Record<string, any> = {
    'Frontend & UI': Layout,
    'Backend & APIs': Server,
    'Databases & Storage': Database,
    'DevOps, Cloud & Tools': Cloud,
  };

  const allSkills = useMemo(() => {
    return skillCategories.flatMap(cat => 
      cat.skills.map(skill => ({ ...skill, category: cat.name }))
    );
  }, []);

  const filteredSkills = useMemo(() => {
    return allSkills.filter(skill => {
      const matchesCat = selectedCategory === 'All' || skill.category === selectedCategory;
      const matchesSearch = searchQuery === '' || 
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.highlight.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [allSkills, selectedCategory, searchQuery]);

  return (
    <section id="skills" className="py-24 relative bg-[#0A0A0A] border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bold Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#222222]">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#4ADE80] font-semibold mb-2 block">
              [ 02 / STACK & TOOLING ]
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#F5F5F5] tracking-tighter uppercase">
              TECHNICAL STACK
            </h2>
          </div>
          <p className="text-[#888888] text-sm md:text-base max-w-md mt-4 md:mt-0 font-normal">
            3 years of continuous development across frontend engineering, scalable backend APIs, database modeling, and DevOps workflows.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs with Stark Pill Styling */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#121212] border border-[#262626] w-full md:w-auto overflow-x-auto">
            {['All', ...skillCategories.map(c => c.name)].map((cat) => (
              <button
                key={cat}
                id={`skill-cat-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#F5F5F5] text-[#0A0A0A]'
                    : 'text-[#888888] hover:text-[#F5F5F5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="skill-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. React, Docker)..."
              className="w-full pl-9 pr-4 py-2.5 bg-[#121212] border border-[#262626] rounded-full text-xs text-[#F5F5F5] placeholder-[#666666] focus:outline-none focus:border-[#4ADE80] transition-colors font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#888888] hover:text-[#F5F5F5]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, idx) => {
            const Icon = categoryIcons[skill.category] || Code2;
            return (
              <div
                key={skill.name + idx}
                id={`skill-card-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                className="p-6 rounded-xl bg-[#0E0E0E] border border-[#262626] hover:border-[#4ADE80] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-[#161616] text-[#4ADE80] group-hover:bg-[#4ADE80] group-hover:text-[#0A0A0A] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-black text-[#F5F5F5] text-base tracking-tight uppercase group-hover:text-[#4ADE80] transition-colors">
                        {skill.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-xs">
                      <span className="px-2 py-0.5 rounded-full bg-[#161616] border border-[#262626] text-[#888888] text-[10px] uppercase tracking-wider font-semibold">
                        {skill.years} {skill.years === 1 ? 'yr' : 'yrs'} exp
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#888888] leading-relaxed mt-1 mb-5">
                    {skill.highlight}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="pt-3 border-t border-[#1C1C1C]">
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#888888] mb-1.5 uppercase tracking-wider">
                    <span>Proficiency</span>
                    <span className="text-[#4ADE80] font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1 bg-[#1A1A1A] rounded-none overflow-hidden">
                    <div
                      className="h-full bg-[#4ADE80] transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 text-[#888888] font-mono text-xs uppercase tracking-wider">
            No technical skills found matching "{searchQuery}". Try searching for React, TypeScript, Node, or PostgreSQL.
          </div>
        )}

        {/* Skill Matrix Summary Pill Strip */}
        <div className="mt-12 p-6 rounded-xl bg-[#0E0E0E] border border-[#262626] flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-[#F5F5F5] font-black text-sm uppercase tracking-wider">CONTINUOUS LEARNING & EVOLUTION</h4>
            <p className="text-xs text-[#888888] mt-1">
              3 years of building software has honed Akash's ability to pick up new libraries, patterns, and tools in days.
            </p>
          </div>
          <div className="flex items-center gap-4 font-mono text-xs text-[#4ADE80]">
            <span className="flex items-center gap-1.5 uppercase tracking-wider font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80]" />
              TYPESCRIPT STRICT
            </span>
            <span className="flex items-center gap-1.5 uppercase tracking-wider font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80]" />
              CI/CD DEPLOYED
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

