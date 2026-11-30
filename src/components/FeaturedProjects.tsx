import React from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data/projects';
import { ShowcaseProjectsRow } from './ShowcaseProjectsRow';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject }) => {
  return (
    <section
      id="projects"
      className="relative w-full bg-[#f4f7f8] text-[#0b1528] border-b border-slate-200/90 px-6 sm:px-12 lg:px-16 py-16 sm:py-24 overflow-hidden"
    >
      {/* Topographic Contour Wave Lines in Background Corners */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-70"
      >
        <path d="M -40 180 C 80 150, 160 80, 210 -30" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M -40 270 C 120 220, 230 110, 295 -30" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1180 -30 C 1220 120, 1330 220, 1480 260" stroke="#dce5e7" strokeWidth="1.2" />
        <path d="M 1480 620 C 1350 670, 1260 780, 1220 930" stroke="#dce5e7" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto">
        <ShowcaseProjectsRow
          projects={PROJECTS}
          onSelectProject={onSelectProject}
          onViewAllProjects={() => {
            const firstProject =
              PROJECTS.find((p) => p.id === 'craft-beer-festival-2026') || PROJECTS[0];
            onSelectProject(firstProject);
          }}
        />
      </div>
    </section>
  );
};


