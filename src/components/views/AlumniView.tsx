import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Search, 
  MapPin, 
  Linkedin, 
  Briefcase, 
  GraduationCap, 
  Quote, 
  Building2, 
  Sparkles, 
  ExternalLink,
  X,
  Award,
  CheckCircle2
} from 'lucide-react';
import { ALUMNI_DIRECTORY } from '../../data/departmentData';
import { AlumniItem } from '../../types';
import { sound } from '../../utils/sound';

export const AlumniView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAlumnus, setSelectedAlumnus] = useState<AlumniItem | null>(null);

  const categories = [
    'All',
    'Big Tech & Enterprises',
    'Fast Growing Startups',
    'Founders & Leaders',
    'Research & Academia'
  ];

  const filteredAlumni = ALUMNI_DIRECTORY.filter((alumnus) => {
    const matchesCategory = selectedCategory === 'All' || alumnus.category === selectedCategory;
    const matchesSearch =
      alumnus.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alumnus.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alumnus.currentRole.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alumnus.batch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alumnus.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="alumni-view" className="py-4 sm:py-6">
      {/* Header */}
      <div className="border-b border-[#E5E5E5] dark:border-[#1E293B] pb-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] animate-subtle-pulse" />
              <span className="text-[10px] font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold uppercase tracking-[0.2em]">
                Global Alumni Wall of Fame &bull; 1,400+ Graduates
              </span>
            </div>
            <h1 className="font-serif italic text-3xl sm:text-5xl font-bold text-[#0A2647] dark:text-[#F8FAFC] tracking-tight">
              Alumni in Global Technology Leadership
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] mt-2 max-w-3xl leading-relaxed font-sans">
              Mizoram University Computer Engineering alumni lead engineering divisions at Fortune 500 tech giants, author top-tier AI research, and build venture-funded technology startups worldwide.
            </p>
          </div>
        </div>

        {/* Filter and Search */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 text-xs font-mono">
            {categories.map((cat) => (
              <button
                key={cat}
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

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#777] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by company (Google, Amazon), name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] text-xs text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors shadow-xs font-mono"
            />
          </div>
        </div>
      </div>

      {/* Alumni Cards Grid with Pop-out Physics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAlumni.map((alumnus, idx) => (
          <motion.div
            key={alumnus.id}
            layout
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              sound.playClick();
              setSelectedAlumnus(alumnus);
            }}
            className="card-pop p-6 rounded-2xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] hover:border-[#0A2647]/50 dark:hover:border-[#38BDF8]/50 flex flex-col justify-between group shadow-xs cursor-pointer"
          >
            <div>
              {/* Top Row: Photo & Batch */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] overflow-hidden flex-shrink-0 shadow-2xs">
                  <img
                    src={alumnus.photo}
                    alt={alumnus.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div>
                  <h3 className="font-serif italic font-bold text-lg text-[#1A1A1A] dark:text-[#F8FAFC] group-hover:text-[#0A2647] dark:group-hover:text-[#38BDF8] transition-colors leading-tight">
                    {alumnus.name}
                  </h3>
                  <div className="text-xs font-mono text-[#666] dark:text-[#94A3B8] flex items-center gap-1.5 mt-1">
                    <GraduationCap className="w-3.5 h-3.5 text-[#0A2647] dark:text-[#38BDF8]" />
                    <span>{alumnus.batch} &bull; {alumnus.program}</span>
                  </div>
                </div>
              </div>

              {/* Company & Role */}
              <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] mb-4">
                <div className="text-xs font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] flex items-center justify-between">
                  <span>{alumnus.currentRole}</span>
                  <span className="font-mono text-[10px] text-[#0A2647] dark:text-[#38BDF8] font-bold px-2 py-0.5 rounded-md bg-[#0A2647]/5 dark:bg-[#38BDF8]/10 border border-[#0A2647]/20 dark:border-[#38BDF8]/30">
                    {alumnus.company}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-[#666] dark:text-[#94A3B8] flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-[#888] dark:text-[#64748B]" />
                  <span>{alumnus.location}</span>
                </div>
              </div>

              {/* Quote */}
              {alumnus.quote && (
                <div className="relative pl-3 border-l-2 border-[#0A2647] dark:border-[#38BDF8] text-xs text-[#4A5568] dark:text-[#94A3B8] italic font-serif mb-4 leading-relaxed line-clamp-2">
                  &ldquo;{alumnus.quote}&rdquo;
                </div>
              )}

              {/* Key Achievements */}
              {alumnus.achievements && (
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono text-[#666] dark:text-[#94A3B8] uppercase block font-semibold">Career Highlights:</span>
                  {alumnus.achievements.slice(0, 2).map((ach, ai) => (
                    <div key={ai} className="text-[11px] text-[#4A5568] dark:text-[#94A3B8] flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] mt-1.5 flex-shrink-0" />
                      <span className="line-clamp-1 font-sans">{ach}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom: Past Companies & LinkedIn */}
            <div className="mt-6 pt-4 border-t border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between text-xs font-mono">
              <div className="text-[#666] dark:text-[#94A3B8] truncate max-w-[180px] text-[11px]">
                {alumnus.pastCompanies ? `Ex: ${alumnus.pastCompanies.join(', ')}` : alumnus.category}
              </div>

              <div className="flex items-center gap-1 text-[#0A2647] dark:text-[#38BDF8] font-semibold group-hover:underline transition-colors text-xs font-mono">
                <Linkedin className="w-3.5 h-3.5 text-[#0A2647] dark:text-[#38BDF8]" />
                <span>View Dossier</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredAlumni.length === 0 && (
        <div className="text-center py-16 text-[#666] dark:text-[#94A3B8] font-mono text-xs">
          No alumni profiles matched your criteria.
        </div>
      )}

      {/* Alumni Detail Modal */}
      <AnimatePresence>
        {selectedAlumnus && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-[#1A1A1A] dark:text-[#F8FAFC]"
            >
              {/* Modal Header */}
              <div className="bg-[#0A2647] dark:bg-[#0B1120] text-white p-6 sm:p-8 relative border-b border-[#0A2647] dark:border-[#1E293B]">
                <button
                  onClick={() => setSelectedAlumnus(null)}
                  className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4">
                  <img
                    src={selectedAlumnus.photo}
                    alt={selectedAlumnus.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-md"
                  />
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/70 dark:text-[#38BDF8]">
                      {selectedAlumnus.batch} &bull; {selectedAlumnus.program}
                    </div>
                    <h2 className="text-2xl font-serif italic font-bold text-white leading-tight">
                      {selectedAlumnus.name}
                    </h2>
                    <div className="text-xs text-white/90 font-mono mt-1">
                      {selectedAlumnus.currentRole} &bull; <span className="font-bold text-white dark:text-[#38BDF8]">{selectedAlumnus.company}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                {/* Location & Category */}
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-3 py-1 rounded-full bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0A2647] dark:text-[#38BDF8]" />
                    {selectedAlumnus.location}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#0A2647]/5 dark:bg-[#38BDF8]/10 border border-[#0A2647]/20 dark:border-[#38BDF8]/30 text-[#0A2647] dark:text-[#38BDF8] font-semibold">
                    {selectedAlumnus.category}
                  </span>
                  {selectedAlumnus.pastCompanies && (
                    <span className="px-3 py-1 rounded-full bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#666] dark:text-[#94A3B8]">
                      Prior Experience: {selectedAlumnus.pastCompanies.join(', ')}
                    </span>
                  )}
                </div>

                {/* Quote */}
                {selectedAlumnus.quote && (
                  <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1120] border-l-4 border-[#0A2647] dark:border-[#38BDF8] text-xs sm:text-sm italic font-serif text-[#1A1A1A] dark:text-[#F8FAFC] leading-relaxed">
                    &ldquo;{selectedAlumnus.quote}&rdquo;
                  </div>
                )}

                {/* Key Accomplishments */}
                <div>
                  <h4 className="text-xs uppercase font-mono font-bold text-[#0A2647] dark:text-[#38BDF8] tracking-wider mb-3">
                    Professional Contributions &amp; Honors
                  </h4>
                  <div className="space-y-2">
                    {selectedAlumnus.achievements?.map((ach, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#333] dark:text-[#CBD5E1] font-sans">
                        <CheckCircle2 className="w-4 h-4 text-[#0A2647] dark:text-[#38BDF8] mt-0.5 flex-shrink-0" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mentorship & Student Connect */}
                <div className="p-4 rounded-xl bg-[#0A2647]/5 dark:bg-[#38BDF8]/10 border border-[#0A2647]/15 dark:border-[#38BDF8]/20 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-serif italic font-bold text-[#0A2647] dark:text-[#38BDF8]">MZU Alumni Mentorship Network</div>
                    <div className="text-[11px] text-[#555] dark:text-[#94A3B8] font-sans">Conducts tech talks, resume critiques, and mock coding interviews for final-year students.</div>
                  </div>
                  <a
                    href={selectedAlumnus.linkedinUrl || 'https://linkedin.com'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] text-xs font-bold font-mono flex items-center gap-1.5 hover:bg-[#061930] dark:hover:bg-[#7DD3FC] transition-colors shadow-xs"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
