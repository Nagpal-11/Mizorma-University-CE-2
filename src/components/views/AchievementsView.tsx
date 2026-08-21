import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Award, 
  FileCheck, 
  Lightbulb, 
  Calendar, 
  Building2, 
  ArrowUpRight, 
  CheckCircle, 
  Sparkles, 
  FileText,
  X,
  CheckCircle2,
  Bookmark
} from 'lucide-react';
import { ACHIEVEMENTS_LIST, DEPARTMENT_INFO } from '../../data/departmentData';
import { AchievementItem } from '../../types';
import { sound } from '../../utils/sound';

export const AchievementsView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);

  const categories = [
    'All',
    'Hackathons & Contests',
    'Research & Publications',
    'Patents & IP',
    'Department Milestones'
  ];

  const filteredAchievements = ACHIEVEMENTS_LIST.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div id="achievements-view" className="py-4 sm:py-6">
      {/* Header */}
      <div className="border-b border-[#E5E5E5] dark:border-[#1E293B] pb-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] animate-subtle-pulse" />
              <span className="text-[10px] font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold uppercase tracking-[0.2em]">
                Excellence &bull; Hackathons &bull; Patents &bull; Grants
              </span>
            </div>
            <h1 className="font-serif italic text-3xl sm:text-5xl font-bold text-[#0A2647] dark:text-[#F8FAFC] tracking-tight">
              Departmental Milestones &amp; Triumphs
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] mt-2 max-w-3xl leading-relaxed font-sans">
              From winning National 1st Prizes at Smart India Hackathons to securing multi-crore research grants from the Ministry of Electronics &amp; IT (MeitY), our students and faculty continually set high benchmarks.
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2 text-xs font-mono">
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
      </div>

      {/* Hero Achievement Highlight (SIH & MeitY) */}
      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="card-pop p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs"
      >
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-mono font-bold text-[10px] flex items-center gap-1.5 uppercase tracking-wider shadow-xs">
              <Trophy className="w-3.5 h-3.5 text-amber-300 dark:text-amber-900" />
              NATIONAL CHAMPIONS
            </span>
            <span className="text-xs font-mono text-[#666] dark:text-[#94A3B8] font-semibold">Smart India Hackathon (SIH 2024)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC]">
            1st Prize Winner — Ministry of Power National Challenge
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] leading-relaxed font-sans">
            Team &quot;ByteMizo&quot; from the Department of Computer Engineering created a decentralized IoT smart grid balancing protocol, winning the national ₹1,00,000 championship against 1,200+ competing engineering institutions.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-center min-w-[220px] shadow-2xs">
          <div className="text-3xl sm:text-4xl font-serif italic font-bold text-[#0A2647] dark:text-[#38BDF8]">₹1,00,000</div>
          <div className="text-xs font-mono text-[#1A1A1A] dark:text-[#F8FAFC] font-semibold mt-1">Cash Prize &amp; Trophy</div>
          <div className="text-[10px] font-mono text-[#666] dark:text-[#94A3B8] mt-1">AICTE &bull; Ministry of Education</div>
        </div>
      </motion.div>

      {/* Achievements Cards Grid with Pop-out Physics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAchievements.map((item, idx) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              sound.playClick();
              setSelectedAchievement(item);
            }}
            className="card-pop p-6 rounded-2xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] hover:border-[#0A2647]/50 dark:hover:border-[#38BDF8]/50 flex flex-col justify-between shadow-xs group cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-[#0A2647]/5 dark:bg-[#38BDF8]/10 text-[#0A2647] dark:text-[#38BDF8] font-mono text-[10px] font-semibold border border-[#0A2647]/20 dark:border-[#38BDF8]/30 uppercase">
                  {item.category}
                </span>
                <span className="text-xs font-mono text-[#666] dark:text-[#94A3B8] flex items-center gap-1 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-[#888] dark:text-[#64748B]" />
                  {item.year}
                </span>
              </div>

              <h3 className="font-serif italic font-bold text-lg text-[#1A1A1A] dark:text-[#F8FAFC] group-hover:text-[#0A2647] dark:group-hover:text-[#38BDF8] transition-colors mb-2 leading-snug">
                {item.title}
              </h3>

              <div className="text-xs font-mono text-[#666] dark:text-[#94A3B8] mb-3 flex items-center gap-1.5 font-medium">
                <Award className="w-3.5 h-3.5 text-[#0A2647] dark:text-[#38BDF8]" />
                <span className="line-clamp-1">{item.awardedBy}</span>
              </div>

              <p className="text-xs text-[#4A5568] dark:text-[#94A3B8] leading-relaxed font-sans line-clamp-3">
                {item.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between text-xs font-mono">
              <span className="text-[#666] dark:text-[#94A3B8] truncate max-w-[170px]">{item.teamOrAuthor || 'MZU CSE Department'}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0A2647]/5 dark:bg-[#38BDF8]/10 text-[#0A2647] dark:text-[#38BDF8] font-bold border border-[#0A2647]/20 dark:border-[#38BDF8]/30 text-[10px]">
                {item.badgeText}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Achievement Detail Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-[#1A1A1A] dark:text-[#F8FAFC]"
            >
              {/* Modal Header */}
              <div className="bg-[#0A2647] dark:bg-[#0B1120] text-white p-6 relative border-b border-[#0A2647] dark:border-[#1E293B]">
                <button
                  onClick={() => setSelectedAchievement(null)}
                  className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 mb-2 font-mono text-[10px] uppercase tracking-wider text-white/70 dark:text-[#38BDF8]">
                  <span>{selectedAchievement.category}</span>
                  <span>&bull;</span>
                  <span>{selectedAchievement.year}</span>
                </div>

                <h3 className="font-serif italic font-bold text-2xl text-white leading-tight">
                  {selectedAchievement.title}
                </h3>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-5 overflow-y-auto">
                <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-[#888] dark:text-[#94A3B8] block">Conferred By</span>
                    <span className="text-xs font-semibold text-[#1A1A1A] dark:text-[#F8FAFC] font-mono">{selectedAchievement.awardedBy}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-mono text-xs font-bold shadow-2xs">
                    {selectedAchievement.badgeText}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase font-bold text-[#0A2647] dark:text-[#38BDF8] tracking-wider mb-2">
                    Citation &amp; Overview
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] leading-relaxed font-sans">
                    {selectedAchievement.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between text-xs font-mono text-[#666] dark:text-[#94A3B8]">
                  <div>Lead: <strong className="text-[#1A1A1A] dark:text-[#F8FAFC]">{selectedAchievement.teamOrAuthor}</strong></div>
                  <div>Impact: <strong className="text-[#0A2647] dark:text-[#38BDF8]">{selectedAchievement.highlightStat || 'National Benchmark'}</strong></div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
