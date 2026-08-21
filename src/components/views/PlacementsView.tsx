import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  TrendingUp, 
  Users, 
  Building, 
  FileText, 
  Download, 
  Calendar, 
  CheckCircle2, 
  ArrowUpRight, 
  Search, 
  GraduationCap, 
  Sparkles,
  Phone,
  Mail,
  Layers,
  Brain,
  Shield,
  Cpu,
  Calculator,
  Award,
  Quote,
  Clock,
  ChevronRight
} from 'lucide-react';
import { 
  DEPARTMENT_INFO, 
  PLACEMENT_STATS, 
  RECRUITER_PARTNERS, 
  BATCH_TALENT_PROFILES,
  PLACEMENT_SALARY_DISTRIBUTION,
  PLACEMENT_SECTOR_BREAKDOWN,
  PLACEMENT_BOOTCAMP_MODULES,
  PLACEMENT_TESTIMONIALS,
  DRIVE_TIMELINE_STEPS
} from '../../data/departmentData';
import { sound } from '../../utils/sound';
import { AnimatedCounter } from '../AnimatedCounter';
import { downloadBrochurePDF } from '../../utils/brochureDownload';
import { RecruiterTestimonialsCarousel } from '../RecruiterTestimonialsCarousel';

interface PlacementsViewProps {
  initialSubpage?: string;
  onOpenBrochure: () => void;
  onOpenDriveModal: () => void;
}

export const PlacementsView: React.FC<PlacementsViewProps> = ({
  initialSubpage = 'overview',
  onOpenBrochure,
  onOpenDriveModal,
}) => {
  const [activeSubpage, setActiveSubpage] = useState<'overview' | 'batch' | 'recruiters' | 'process'>(
    (initialSubpage as 'overview' | 'batch' | 'recruiters' | 'process') || 'overview'
  );
  const [recruiterSearch, setRecruiterSearch] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('All');
  
  // Interactive Calculator State
  const [calcTier, setCalcTier] = useState<'super' | 'dream' | 'core' | 'intern'>('dream');

  const subpages = [
    { id: 'overview', label: '1. Statistics & Salary Tiers', icon: TrendingUp },
    { id: 'batch', label: '2. Batch Talent Matrix', icon: Users },
    { id: 'recruiters', label: '3. Recruiting Partners', icon: Building },
    { id: 'process', label: '4. Bootcamps & Drive Flow', icon: Calendar },
  ];

  const filteredRecruiters = RECRUITER_PARTNERS.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(recruiterSearch.toLowerCase()) ||
                          r.rolesHired.some(role => role.toLowerCase().includes(recruiterSearch.toLowerCase())) ||
                          r.category.toLowerCase().includes(recruiterSearch.toLowerCase());
    const matchesTier = selectedTier === 'All' || r.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  return (
    <div id="placements-view" className="py-4 sm:py-6">
      {/* View Header with High-Contrast Geometric Balance */}
      <div className="border-b border-[#E5E5E5] dark:border-[#27272A] pb-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#0A2647] dark:bg-amber-400" />
              <span className="text-[10px] font-mono text-[#0A2647] dark:text-amber-400 font-semibold uppercase tracking-[0.2em]">
                Training &amp; Placement Cell &bull; School of Engg &amp; Tech
              </span>
            </div>
            <h1 className="font-serif italic text-3xl sm:text-5xl font-bold text-[#0A2647] dark:text-[#FAFAFA] tracking-tight">
              Placements &amp; Corporate Relations
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#A1A1AA] mt-2 max-w-3xl leading-relaxed font-sans">
              Empowering global technology enterprises with rigorously trained, problem-solving engineers from Mizoram University. Consistently delivering top placement metrics with a 95.8% success rate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              id="placements-download-brochure-direct"
              onClick={downloadBrochurePDF}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#1A1A1A] dark:border-[#27272A] bg-white dark:bg-[#181818] hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-black text-[#1A1A1A] dark:text-[#FAFAFA] text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Brochure PDF</span>
            </button>

            <button
              id="placements-schedule-drive"
              onClick={() => {
                sound.playClick();
                onOpenDriveModal();
              }}
              className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#0A2647] dark:bg-amber-400 text-white dark:text-black text-xs font-bold uppercase tracking-wider hover:bg-[#061930] dark:hover:bg-amber-300 transition-all shadow-xs cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Book Recruitment Drive</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Subpage Tabs Navigation */}
        <div className="flex items-center gap-2 mt-8 overflow-x-auto pb-2">
          {subpages.map((sub) => {
            const isActive = activeSubpage === sub.id;
            const Icon = sub.icon;
            return (
              <button
                key={sub.id}
                id={`subpage-tab-${sub.id}`}
                onClick={() => {
                  sound.playClick();
                  setActiveSubpage(sub.id as 'overview' | 'batch' | 'recruiters' | 'process');
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#0A2647] dark:bg-white text-white dark:text-black shadow-xs'
                    : 'bg-white dark:bg-[#181818] text-[#555] dark:text-[#A1A1AA] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-[#F1F3F5] dark:hover:bg-[#27272A] border border-[#E5E5E5] dark:border-[#27272A]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{sub.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subpage 1: Overview, Salary Tiers & Trends */}
      {activeSubpage === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Key Metrics Banner with Animated Counters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card-pop p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] flex flex-col justify-between shadow-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#666] dark:text-[#A1A1AA] font-semibold">Highest Package</span>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#0A2647] dark:text-amber-400 my-2">
                <AnimatedCounter value={32.4} decimals={1} prefix="₹" suffix=" LPA" />
              </div>
              <span className="text-[11px] font-mono text-[#555] dark:text-[#A1A1AA]">Tier-1 Product / Cloud Tier</span>
            </div>

            <div className="card-pop p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] flex flex-col justify-between shadow-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#666] dark:text-[#A1A1AA] font-semibold">Average CTC</span>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] dark:text-[#FAFAFA] my-2">
                <AnimatedCounter value={9.1} decimals={1} prefix="₹" suffix=" LPA" />
              </div>
              <span className="text-[11px] font-mono text-[#0A2647] dark:text-amber-400 font-semibold">+14% Growth Year-on-Year</span>
            </div>

            <div className="card-pop p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] flex flex-col justify-between shadow-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#666] dark:text-[#A1A1AA] font-semibold">Placement Percentage</span>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#0A2647] dark:text-amber-400 my-2">
                <AnimatedCounter value={95.8} decimals={1} suffix="%" />
              </div>
              <span className="text-[11px] font-mono text-[#555] dark:text-[#A1A1AA]">2024-2025 Graduating Batch</span>
            </div>

            <div className="card-pop p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] flex flex-col justify-between shadow-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#666] dark:text-[#A1A1AA] font-semibold">Total Corporate Partners</span>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] dark:text-[#FAFAFA] my-2">
                <AnimatedCounter value={38} decimals={0} suffix="+" />
              </div>
              <span className="text-[11px] font-mono text-[#555] dark:text-[#A1A1AA]">Active Campus Recruiters</span>
            </div>
          </div>

          {/* Placement Trend Table */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] shadow-xs">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA]">Placement Growth Trajectory</h3>
                <p className="text-xs text-[#666] dark:text-[#A1A1AA] font-mono mt-1">Four-Year Audited Campus Recruitment Data</p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#0A2647]/5 dark:bg-amber-400/10 text-[#0A2647] dark:text-amber-400 border border-[#0A2647]/20 dark:border-amber-400/20 font-bold">
                Official T&amp;P Record
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse font-sans">
                <thead>
                  <tr className="border-b border-[#E5E5E5] dark:border-[#27272A] text-[#666] dark:text-[#A1A1AA] font-mono text-xs uppercase">
                    <th className="pb-3">Batch Year</th>
                    <th className="pb-3">Highest CTC</th>
                    <th className="pb-3">Average CTC</th>
                    <th className="pb-3">Median CTC</th>
                    <th className="pb-3">Placement %</th>
                    <th className="pb-3">Total Offers</th>
                    <th className="pb-3">Companies Visited</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5] dark:divide-[#27272A] font-mono">
                  {PLACEMENT_STATS.map((stat, idx) => (
                    <tr key={idx} className="hover:bg-[#F8F9FA] dark:hover:bg-[#27272A]/50 transition-colors">
                      <td className="py-4 font-bold text-[#1A1A1A] dark:text-[#FAFAFA] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0A2647] dark:bg-amber-400" />
                        {stat.year}
                      </td>
                      <td className="py-4 text-[#0A2647] dark:text-amber-400 font-bold">₹{stat.highestPackageLPA} LPA</td>
                      <td className="py-4 text-[#1A1A1A] dark:text-[#FAFAFA] font-semibold">₹{stat.averagePackageLPA} LPA</td>
                      <td className="py-4 text-[#555] dark:text-[#A1A1AA]">₹{stat.medianPackageLPA} LPA</td>
                      <td className="py-4 text-[#0A2647] dark:text-amber-400 font-bold">{stat.placementRatePercentage}%</td>
                      <td className="py-4 text-[#555] dark:text-[#A1A1AA]">{stat.totalOffers}</td>
                      <td className="py-4 text-[#555] dark:text-[#A1A1AA]">{stat.participatingCompanies}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Salary Breakdown & Hiring Sectors */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Salary Distribution Brackets */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA] text-lg">
                  Salary Tier Distribution
                </h4>
                <span className="text-[10px] font-mono text-[#666] dark:text-[#A1A1AA] uppercase">Class of 2025</span>
              </div>
              <div className="space-y-4 font-mono text-xs">
                {PLACEMENT_SALARY_DISTRIBUTION.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A]">
                    <div className="flex justify-between text-[#1A1A1A] dark:text-[#FAFAFA] mb-1 font-semibold">
                      <span>{item.bracket}</span>
                      <span className="text-[#0A2647] dark:text-amber-400 font-bold">{item.percentage}% ({item.count})</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#E2E8F0] dark:bg-[#27272A] overflow-hidden my-1.5">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage * 2.5}%` }}
                        transition={{ duration: 0.8, delay: idx * 0.1 }}
                        className="h-full bg-[#0A2647] dark:bg-amber-400 rounded-full" 
                      />
                    </div>
                    <div className="text-[11px] text-[#64748B] dark:text-[#A1A1AA] font-sans">
                      Top Recruiters: {item.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Sector-wise Hiring Breakdown */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA] text-lg">
                  Sector-Wise Hiring Share
                </h4>
                <span className="text-[10px] font-mono text-[#666] dark:text-[#A1A1AA] uppercase">Industry Domains</span>
              </div>
              <div className="space-y-3">
                {PLACEMENT_SECTOR_BREAKDOWN.map((sec, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A]">
                    <div className="flex items-center justify-between">
                      <span className="font-serif italic font-bold text-sm text-[#1A1A1A] dark:text-[#FAFAFA]">{sec.sector}</span>
                      <span className="font-mono text-xs font-bold text-[#0A2647] dark:text-amber-400 px-2 py-0.5 rounded-full bg-[#0A2647]/5 dark:bg-amber-400/10">
                        {sec.share}% Share
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {sec.recruiters.map((r, ri) => (
                        <span key={ri} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#181818] text-[#475569] dark:text-[#D4D4D8] border border-[#E2E8F0] dark:border-[#27272A]">
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive CTC Tier & Compensation Calculator */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0A2647] dark:bg-[#181818] text-white shadow-md border border-transparent dark:border-[#27272A]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Calculator className="w-4 h-4 text-amber-400" />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                    Interactive Recruiter Guide
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif italic font-bold text-white">
                  MZU Campus Compensation &amp; Internship Benchmarks
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => { sound.playClick(); setCalcTier('super'); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold cursor-pointer transition-colors ${
                    calcTier === 'super' ? 'bg-amber-400 text-black' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Super-Dream (&gt; ₹20L)
                </button>
                <button
                  onClick={() => { sound.playClick(); setCalcTier('dream'); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold cursor-pointer transition-colors ${
                    calcTier === 'dream' ? 'bg-amber-400 text-black' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Dream (₹12 - ₹20L)
                </button>
                <button
                  onClick={() => { sound.playClick(); setCalcTier('core'); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold cursor-pointer transition-colors ${
                    calcTier === 'core' ? 'bg-amber-400 text-black' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Core &amp; IT (₹7 - ₹12L)
                </button>
                <button
                  onClick={() => { sound.playClick(); setCalcTier('intern'); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold cursor-pointer transition-colors ${
                    calcTier === 'intern' ? 'bg-amber-400 text-black' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  6-Mo Intern Stipend
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-white/15 dark:border-white/10">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono uppercase text-amber-300 block mb-1">Standard Base Package</span>
                <div className="text-2xl font-bold font-serif italic text-white">
                  {calcTier === 'super' && '₹18,00,000 - ₹26,00,000 Base'}
                  {calcTier === 'dream' && '₹11,00,000 - ₹16,00,000 Base'}
                  {calcTier === 'core' && '₹6,50,000 - ₹9,50,000 Base'}
                  {calcTier === 'intern' && '₹40,000 - ₹95,000 / Month'}
                </div>
                <p className="text-xs text-white/70 mt-1 font-sans">Guaranteed annual fixed compensation</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono uppercase text-amber-300 block mb-1">Internship Model Allowed</span>
                <div className="text-2xl font-bold font-serif italic text-white">
                  {calcTier === 'intern' ? 'Full-Time 6-Month' : '8th Semester (Jan - Jun)'}
                </div>
                <p className="text-xs text-white/70 mt-1 font-sans">Full credit transfer recognized by MZU</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono uppercase text-amber-300 block mb-1">Placement Slot Priority</span>
                <div className="text-2xl font-bold font-serif italic text-white">
                  {calcTier === 'super' && 'Day 0 Exclusive Slot'}
                  {calcTier === 'dream' && 'Day 1 Prime Slot'}
                  {calcTier === 'core' && 'Regular Drive Slot'}
                  {calcTier === 'intern' && 'Immediate Shortlist Access'}
                </div>
                <p className="text-xs text-white/70 mt-1 font-sans">Dedicated audit hall &amp; high-speed fiber</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Subpage 2: Batch Talent Matrix */}
      {activeSubpage === 'batch' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] flex flex-wrap items-center justify-between gap-4 shadow-xs">
            <div>
              <span className="text-[10px] font-mono text-[#0A2647] dark:text-amber-400 uppercase tracking-widest font-semibold">Cohort Demographics</span>
              <h3 className="text-2xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA] mt-1">
                2025 / 2026 Graduating Engineering Cohorts
              </h3>
              <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#A1A1AA] mt-1 max-w-2xl leading-relaxed">
                Admitted through national JEE Main ranking, our engineers complete 160+ credits of foundational computer science, 8 core laboratory courses, and a mandatory 6-month industry capstone.
              </p>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                onOpenDriveModal();
              }}
              className="px-5 py-2.5 rounded-full bg-[#0A2647] dark:bg-white text-white dark:text-black font-bold text-xs uppercase tracking-wider hover:bg-[#061930] dark:hover:bg-zinc-200 transition-colors cursor-pointer shadow-xs"
            >
              Request Batch Resume Book &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BATCH_TALENT_PROFILES.map((profile, i) => {
              const getIcon = () => {
                if (profile.icon === 'Layers') return <Layers className="w-5 h-5 text-[#0A2647] dark:text-amber-400" />;
                if (profile.icon === 'Brain') return <Brain className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
                if (profile.icon === 'Shield') return <Shield className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />;
                return <Cpu className="w-5 h-5 text-[#D97706] dark:text-amber-400" />;
              };

              return (
                <div key={i} className="card-pop p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] hover:border-[#1A1A1A] dark:hover:border-amber-400/50 transition-all flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A]">
                          {getIcon()}
                        </div>
                        <h4 className="font-serif italic font-bold text-lg text-[#1A1A1A] dark:text-[#FAFAFA]">{profile.domain}</h4>
                      </div>
                      <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-[#0A2647]/5 dark:bg-amber-400/10 text-[#0A2647] dark:text-amber-400 border border-[#0A2647]/20 dark:border-amber-400/20 font-semibold">
                        {profile.count}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#A1A1AA] leading-relaxed mb-4 font-sans">
                      {profile.description}
                    </p>

                    <div>
                      <span className="text-[10px] font-mono text-[#666] dark:text-[#A1A1AA] uppercase tracking-wider block mb-2 font-semibold">Verified Core Toolchains:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {profile.skills.map((skill, si) => (
                          <span key={si} className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A] text-[#333] dark:text-[#D4D4D8]">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5E5E5] dark:border-[#27272A] flex items-center justify-between text-xs font-mono text-[#666] dark:text-[#A1A1AA]">
                    <span>Available for Jan 2026 6-Mo Internships</span>
                    <span className="text-[#0A2647] dark:text-amber-400 font-semibold">&bull; Immediate Onboarding</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Subpage 3: Recruiting Partners */}
      {activeSubpage === 'recruiters' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Search and Tier Filter Bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] flex flex-wrap items-center justify-between gap-4 shadow-xs">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-4 h-4 text-[#777] dark:text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search recruiters by name, tech domain, or role..."
                value={recruiterSearch}
                onChange={(e) => setRecruiterSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A] text-xs text-[#1A1A1A] dark:text-[#FAFAFA] placeholder:text-[#888] dark:placeholder:text-[#71717A] focus:outline-none focus:border-[#1A1A1A] dark:focus:border-amber-400 transition-colors"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-mono">
              {['All', 'Dream / Super-Dream', 'Global IT', 'Core Engineering', 'Research & PSUs'].map((tier) => (
                <button
                  key={tier}
                  onClick={() => { sound.playClick(); setSelectedTier(tier); }}
                  className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap text-xs uppercase tracking-wider font-semibold ${
                    selectedTier === tier
                      ? 'bg-[#0A2647] dark:bg-white text-white dark:text-black'
                      : 'bg-[#F8F9FA] dark:bg-[#121212] text-[#555] dark:text-[#A1A1AA] hover:text-[#1A1A1A] dark:hover:text-white border border-[#E5E5E5] dark:border-[#27272A]'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          {/* Recruiter Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRecruiters.map((recruiter, idx) => (
              <div
                key={idx}
                className="card-pop p-5 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] hover:border-[#1A1A1A] dark:hover:border-amber-400/50 transition-all flex flex-col justify-between group shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 rounded-lg bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A] overflow-hidden flex items-center justify-center p-1.5">
                      <img
                        src={recruiter.logo}
                        alt={recruiter.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F8F9FA] dark:bg-[#121212] text-[#555] dark:text-[#A1A1AA] border border-[#E5E5E5] dark:border-[#27272A] font-semibold">
                      {recruiter.tier}
                    </span>
                  </div>

                  <h4 className="font-serif italic font-bold text-base text-[#1A1A1A] dark:text-[#FAFAFA]">{recruiter.name}</h4>
                  <p className="text-xs text-[#0A2647] dark:text-amber-400 font-mono mt-0.5 font-medium">{recruiter.category}</p>

                  <div className="mt-3">
                    <span className="text-[10px] font-mono text-[#666] dark:text-[#A1A1AA] uppercase block mb-1 font-semibold">Roles Hired:</span>
                    <div className="flex flex-wrap gap-1">
                      {recruiter.rolesHired.map((role, ri) => (
                        <span key={ri} className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F8F9FA] dark:bg-[#121212] text-[#333] dark:text-[#D4D4D8] border border-[#E5E5E5] dark:border-[#27272A]">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5E5E5] dark:border-[#27272A] text-[11px] font-mono text-[#666] dark:text-[#A1A1AA] flex items-center justify-between">
                  <span>Partner Since {recruiter.hiringSince}</span>
                  <span className="text-[#0A2647] dark:text-amber-400 font-semibold group-hover:underline flex items-center gap-0.5">
                    Verified Partner &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Recruiter Testimonials Carousel */}
          <RecruiterTestimonialsCarousel
            onOpenDriveModal={onOpenDriveModal}
          />
        </motion.div>
      )}

      {/* Subpage 4: Bootcamps, Drive Workflow & Student Testimonials */}
      {activeSubpage === 'process' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* T&P Pre-Placement Training Roadmap */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] font-mono text-[#0A2647] dark:text-amber-400 uppercase tracking-widest font-bold block mb-1">
                  [ 300+ Hours Intensive Preparation ]
                </span>
                <h3 className="text-2xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA]">
                  T&amp;P Skill &amp; Mock Interview Bootcamp Roadmap
                </h3>
              </div>
              <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#0A2647]/5 dark:bg-amber-400/10 text-[#0A2647] dark:text-amber-400 text-xs font-mono font-bold">
                Mandatory for Batch 2025/26
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {PLACEMENT_BOOTCAMP_MODULES.map((mod, idx) => (
                <div key={idx} className="card-pop p-5 rounded-xl bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#666] dark:text-[#A1A1AA] mb-2">
                      <span className="font-bold text-[#0A2647] dark:text-amber-400">{mod.step}</span>
                      <span>{mod.duration}</span>
                    </div>
                    <h5 className="font-serif italic font-bold text-base text-[#1A1A1A] dark:text-[#FAFAFA] mb-2">{mod.title}</h5>
                    <p className="text-xs text-[#555] dark:text-[#A1A1AA] leading-relaxed font-sans">{mod.coverage}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E5E5E5] dark:border-[#27272A] text-[11px] font-mono text-[#0A2647] dark:text-amber-400 font-semibold">
                    &bull; {mod.milestone}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student Placement Testimonials */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] shadow-xs">
            <h3 className="text-2xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA] mb-2">
              Voices of Success &bull; Placed Engineers
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#A1A1AA] mb-6 font-sans">
              Hear firsthand from graduates who secured international product offers through our campus training initiatives.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PLACEMENT_TESTIMONIALS.map((test) => (
                <div key={test.id} className="card-pop p-6 rounded-xl bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A] flex flex-col justify-between">
                  <div>
                    <Quote className="w-6 h-6 text-[#0A2647] dark:text-amber-400 opacity-40 mb-3" />
                    <p className="text-xs sm:text-sm italic font-serif text-[#333] dark:text-[#E4E4E7] leading-relaxed mb-4">
                      &ldquo;{test.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-[#E5E5E5] dark:border-[#27272A]">
                    <img 
                      src={test.photo} 
                      alt={test.name} 
                      referrerPolicy="no-referrer" 
                      className="w-11 h-11 rounded-full object-cover border border-white dark:border-[#27272A]"
                    />
                    <div>
                      <div className="font-serif italic font-bold text-sm text-[#1A1A1A] dark:text-[#FAFAFA]">{test.name}</div>
                      <div className="text-[11px] font-mono text-[#0A2647] dark:text-amber-400 font-bold">{test.role} &bull; {test.company}</div>
                      <div className="text-[10px] font-mono text-[#666] dark:text-[#A1A1AA]">{test.package} Package</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Step Recruitment Day-by-Day Workflow */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] shadow-xs">
            <h3 className="text-2xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA] mb-2">
              Recruitment Drive Protocol for Corporate HR
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#A1A1AA] mb-8 font-sans">
              We offer turnkey coordination for both fully virtual hiring processes and on-campus visits to our Aizawl university campus.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DRIVE_TIMELINE_STEPS.map((step, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A]">
                  <div className="text-2xl font-mono font-bold text-[#0A2647] dark:text-amber-400 mb-2">{step.day}</div>
                  <h5 className="font-serif italic font-bold text-base text-[#1A1A1A] dark:text-[#FAFAFA] mb-1">{step.title}</h5>
                  <p className="text-xs text-[#555] dark:text-[#A1A1AA] leading-relaxed font-sans">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* T&P Team Direct Contact Banner */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0A2647] dark:bg-[#181818] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md border border-transparent dark:border-[#27272A]">
            <div>
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-semibold">Direct T&amp;P Assistance</span>
              <h4 className="text-xl sm:text-2xl font-serif italic font-bold text-white mt-1">
                Connect with the Training &amp; Placement Cell
              </h4>
              <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-xl leading-relaxed font-sans">
                For urgent drive scheduling, customized resume queries, or travel assistance to Aizawl, our team is available 7 days a week.
              </p>
              <div className="flex flex-wrap gap-4 mt-4 text-xs font-mono text-white/90">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-amber-400" />
                  {DEPARTMENT_INFO.tnpContacts.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  {DEPARTMENT_INFO.tnpContacts.phone}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                onOpenDriveModal();
              }}
              className="px-6 py-3 rounded-full bg-white dark:bg-amber-400 text-[#0A2647] dark:text-black font-bold text-xs uppercase tracking-wider hover:bg-zinc-100 dark:hover:bg-amber-300 transition-colors shadow-xs cursor-pointer whitespace-nowrap"
            >
              Open Drive Booking Form &rarr;
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
