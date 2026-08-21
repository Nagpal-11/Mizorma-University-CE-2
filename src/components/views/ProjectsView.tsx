import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Search, 
  ExternalLink, 
  Github, 
  Award, 
  Sparkles, 
  Users, 
  CheckCircle, 
  X, 
  Layers, 
  Terminal, 
  ChevronRight, 
  Cpu, 
  Globe 
} from 'lucide-react';
import { STUDENT_PROJECTS } from '../../data/departmentData';
import { ProjectItem } from '../../types';
import { sound } from '../../utils/sound';

export const ProjectsView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);

  const categories = [
    'All',
    'Regional Impact',
    'AI & ML',
    'Systems & Cloud',
    'IoT & Robotics',
    'Web3 & Security',
  ];

  const filteredProjects = STUDENT_PROJECTS.filter((proj) => {
    const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      proj.team.some((m) => m.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="projects-view" className="py-4 sm:py-6">
      {/* Header */}
      <div className="border-b border-[#E5E5E5] dark:border-[#1E293B] pb-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#0A2647] dark:bg-[#38BDF8]" />
              <span className="text-[10px] font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold uppercase tracking-[0.2em]">
                Student Engineering &amp; Capstone Portfolio
              </span>
            </div>
            <h1 className="font-serif italic text-3xl sm:text-5xl font-bold text-[#0A2647] dark:text-[#F8FAFC] tracking-tight">
              Innovations &amp; Engineering Projects
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] mt-2 max-w-3xl leading-relaxed font-sans">
              Showcasing production-ready systems, AI models, high-performance distributed engines, and Northeast regional technologies built by MZU Computer Engineering undergraduates and researchers.
            </p>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 text-xs font-mono">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`project-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => {
                  sound.playClick();
                  setSelectedCategory(cat);
                }}
                className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap text-xs uppercase tracking-wider font-semibold ${
                  selectedCategory === cat
                    ? 'bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] shadow-xs'
                    : 'bg-white dark:bg-[#131E32] text-[#555] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-[#F1F3F5] dark:hover:bg-[#1E293B] border border-[#E5E5E5] dark:border-[#1E293B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#777] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by title, stack (Rust, PyTorch)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] text-xs text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors shadow-xs"
            />
          </div>
        </div>
      </div>

      {/* Projects Grid with Pop-out Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              sound.playClick();
              setActiveProjectModal(project);
            }}
            className="card-pop group rounded-2xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] hover:border-[#0A2647]/60 dark:hover:border-[#38BDF8]/60 flex flex-col justify-between overflow-hidden shadow-xs cursor-pointer"
          >
            {/* Project Image & Badge */}
            <div className="relative h-48 w-full overflow-hidden bg-[#F1F3F5] dark:bg-[#0B1120] border-b border-[#E5E5E5] dark:border-[#1E293B]">
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-white/95 dark:bg-[#0B1120]/90 backdrop-blur-md border border-[#E5E5E5] dark:border-[#334155] text-[10px] font-mono font-semibold text-[#0A2647] dark:text-[#38BDF8] shadow-xs">
                  {project.category}
                </span>
                {project.award && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] text-[10px] font-mono font-bold flex items-center gap-1 shadow-xs">
                    <Award className="w-3 h-3 text-amber-300 dark:text-amber-900" />
                    Award Winner
                  </span>
                )}
              </div>

              <div className="absolute bottom-3 right-3 text-xs font-mono text-[#1A1A1A] dark:text-[#F8FAFC] bg-white/95 dark:bg-[#0B1120]/90 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-[#E5E5E5] dark:border-[#334155] font-semibold shadow-2xs">
                {project.year}
              </div>
            </div>

            {/* Project Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-serif italic font-bold text-lg text-[#1A1A1A] dark:text-[#F8FAFC] group-hover:text-[#0A2647] dark:group-hover:text-[#38BDF8] transition-colors line-clamp-2 leading-snug">
                  {project.title}
                </h3>

                <p className="text-xs text-[#555] dark:text-[#94A3B8] mt-2 line-clamp-3 leading-relaxed font-sans">
                  {project.abstract}
                </p>

                {/* Metrics Pill Grid */}
                {project.metrics && (
                  <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[#E5E5E5] dark:border-[#1E293B]">
                    {project.metrics.map((m, mi) => (
                      <div key={mi} className="text-center p-1.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155]">
                        <div className="text-[9px] font-mono text-[#666] dark:text-[#94A3B8] uppercase">{m.label}</div>
                        <div className="text-xs font-serif font-bold text-[#0A2647] dark:text-[#38BDF8] mt-0.5">{m.value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5">
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.slice(0, 4).map((tech, ti) => (
                    <span
                      key={ti}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#333] dark:text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-[#F8F9FA] dark:bg-[#0B1120] text-[#666] dark:text-[#94A3B8] border border-[#E5E5E5] dark:border-[#334155]">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between">
                  <div className="text-[11px] font-mono text-[#666] dark:text-[#94A3B8] flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#888] dark:text-[#64748B]" />
                    <span>{project.team.length} Contributors</span>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-bold text-[#0A2647] dark:text-[#38BDF8] group-hover:underline transition-colors font-mono">
                    <span>Inspect Specs</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 text-[#666] dark:text-[#94A3B8] font-mono text-xs">
          No projects matched &quot;{searchQuery}&quot; in {selectedCategory}. Try another keyword or reset filters.
        </div>
      )}

      {/* Interactive Project Architecture Modal */}
      <AnimatePresence>
        {activeProjectModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] w-full max-w-3xl rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[88vh] text-[#1A1A1A] dark:text-[#F8FAFC]"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between bg-[#F8F9FA] dark:bg-[#0B1120]">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0A2647]/5 dark:bg-[#38BDF8]/10 text-[#0A2647] dark:text-[#38BDF8] font-mono text-xs font-bold border border-[#0A2647]/20 dark:border-[#38BDF8]/30">
                    {activeProjectModal.category}
                  </span>
                  <span className="text-xs font-mono text-[#666] dark:text-[#94A3B8] font-semibold">{activeProjectModal.year}</span>
                </div>
                <button
                  onClick={() => {
                    sound.playClick();
                    setActiveProjectModal(null);
                  }}
                  className="p-1.5 rounded-full border border-[#E5E5E5] dark:border-[#334155] text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-white dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-[#333] dark:text-[#CBD5E1]">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC]">
                    {activeProjectModal.title}
                  </h2>
                  {activeProjectModal.award && (
                    <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[#B45309] dark:text-amber-300 text-xs font-mono font-semibold">
                      <Award className="w-4 h-4" />
                      <span>{activeProjectModal.award}</span>
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#1E293B]">
                  <h4 className="font-serif italic font-bold text-sm text-[#0A2647] dark:text-[#38BDF8] mb-1">
                    Abstract &amp; System Overview
                  </h4>
                  <p className="leading-relaxed text-[#4A5568] dark:text-[#94A3B8] font-sans text-xs sm:text-sm">
                    {activeProjectModal.description}
                  </p>
                </div>

                {/* Team & Supervisor */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#1E293B]">
                    <span className="text-[10px] font-mono text-[#666] dark:text-[#94A3B8] uppercase tracking-wider block mb-1 font-semibold">Student Engineering Team:</span>
                    <ul className="space-y-1 text-xs text-[#1A1A1A] dark:text-[#F8FAFC] font-medium">
                      {activeProjectModal.team.map((member, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0A2647] dark:bg-[#38BDF8]" />
                          <span>{member}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {activeProjectModal.supervisor && (
                    <div className="p-4 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#1E293B]">
                      <span className="text-[10px] font-mono text-[#666] dark:text-[#94A3B8] uppercase tracking-wider block mb-1 font-semibold">Faculty Supervisor:</span>
                      <div className="text-xs font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC]">{activeProjectModal.supervisor}</div>
                      <p className="text-[11px] text-[#666] dark:text-[#94A3B8] mt-0.5">Dept. of Computer Engineering, MZU</p>
                    </div>
                  )}
                </div>

                {/* Tech Stack Matrix */}
                <div>
                  <span className="text-[10px] font-mono text-[#666] dark:text-[#94A3B8] uppercase tracking-wider block mb-2 font-semibold">
                    Production Tech Stack &amp; Tooling:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeProjectModal.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-md bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-xs font-mono text-[#333] dark:text-[#CBD5E1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="pt-4 border-t border-[#E5E5E5] dark:border-[#1E293B] flex flex-wrap gap-3">
                  {activeProjectModal.githubUrl && (
                    <a
                      href={activeProjectModal.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#1A1A1A] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#0B1120] text-[#1A1A1A] dark:text-[#F8FAFC] text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Explore Repository</span>
                    </a>
                  )}
                  {activeProjectModal.liveDemoUrl && (
                    <a
                      href={activeProjectModal.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] text-xs font-bold uppercase tracking-wider hover:bg-[#061930] dark:hover:bg-[#7DD3FC] transition-colors shadow-xs"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Launch Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

