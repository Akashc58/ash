import React from 'react';
import { 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  TrendingUp
} from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative bg-[#0A0A0A] border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bold Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#222222]">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#4ADE80] font-semibold mb-2 block">
              [ 04 / CAREER & PRACTICE ]
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#F5F5F5] tracking-tighter uppercase">
              WORK EXPERIENCE
            </h2>
          </div>
          <p className="text-[#888888] text-sm md:text-base max-w-md mt-4 md:mt-0 font-normal">
            A track record of shipping production code, optimizing performance, and building modern full-stack web applications over 3 years.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-[#262626] ml-4 md:ml-36 space-y-12 pl-6 md:pl-10">
          
          {experienceData.map((item, index) => (
            <div
              key={item.id}
              id={`experience-item-${item.id}`}
              className="relative group"
            >
              {/* Timeline Bullet (Square brutalist marker) */}
              <div className="absolute -left-[31px] md:-left-[47px] top-2 w-3.5 h-3.5 bg-[#0A0A0A] border-2 border-[#4ADE80] group-hover:bg-[#4ADE80] transition-all" />

              {/* Date Tag for Desktop positioning */}
              <div className="hidden md:block absolute -left-44 top-1 text-right w-32">
                <span className="font-mono text-xs font-black text-[#4ADE80] uppercase tracking-wider block">
                  {item.period}
                </span>
                <p className="text-[10px] text-[#888888] font-mono uppercase tracking-widest mt-0.5">{item.year}</p>
              </div>

              {/* Experience Card */}
              <div className="p-7 sm:p-8 rounded-xl bg-[#0E0E0E] border border-[#262626] group-hover:border-[#4ADE80] transition-all">
                
                {/* Mobile Date indicator */}
                <div className="md:hidden flex items-center gap-2 font-mono text-xs text-[#4ADE80] font-bold uppercase tracking-wider mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.period} ({item.year})</span>
                </div>

                {/* Role & Company */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#888888] block mb-1">
                      {`POSITION // 0${index + 1}`}
                    </span>
                    <h3 className="text-2xl font-black text-[#F5F5F5] uppercase tracking-tight group-hover:text-[#4ADE80] transition-colors">
                      {item.role}
                    </h3>
                    <p className="text-xs uppercase tracking-widest text-[#888888] font-mono mt-0.5">
                      {item.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#888888]">
                    <span className="px-2.5 py-1 rounded-full bg-[#161616] border border-[#262626] text-[10px] uppercase tracking-wider font-semibold text-[#CCCCCC]">
                      {item.type}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider">
                      <MapPin className="w-3 h-3 text-[#4ADE80]" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-[#CCCCCC] leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Key Achievements */}
                <div className="space-y-2 mb-6 p-4 bg-[#141414] border border-[#262626]">
                  <div className="text-xs font-bold text-[#4ADE80] font-mono flex items-center gap-2 uppercase tracking-wider">
                    <TrendingUp className="w-3.5 h-3.5" /> Key Engineering Accomplishments:
                  </div>
                  <ul className="space-y-2 text-xs text-[#888888]">
                    {item.keyAchievements.map((ach, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80] shrink-0 mt-0.5" />
                        <span className="text-[#CCCCCC]">{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack used */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#1C1C1C]">
                  {item.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-[#141414] text-[#888888] text-[10px] font-mono uppercase tracking-wider border border-[#262626]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

