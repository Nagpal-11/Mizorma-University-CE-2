import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowUpRight, 
  FileText, 
  Sparkles, 
  Building2, 
  Terminal, 
  Award, 
  CheckCircle2, 
  ChevronDown, 
  Compass, 
  BookOpen, 
  Quote, 
  GraduationCap, 
  ShieldCheck, 
  Cpu, 
  TrendingUp,
  Download
} from 'lucide-react';
import { DEPARTMENT_INFO, PLACEMENT_STATS, STUDENT_PROJECTS, ALUMNI_DIRECTORY } from '../data/departmentData';
import { PageSection } from '../types';
import { sound } from '../utils/sound';
import { AnimatedCounter } from './AnimatedCounter';
import { downloadBrochurePDF } from '../utils/brochureDownload';

interface HeroSectionProps {
  onNavigate: (section: PageSection, subpage?: string) => void;
  onOpenBrochure: () => void;
  onOpenDriveModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenBrochure,
  onOpenDriveModal,
}) => {
  const featuredAlum = ALUMNI_DIRECTORY[0];
  const featuredProject = STUDENT_PROJECTS[0];

  const pillarStats = [
    {
      title: 'Placements & CTC',
      statValue: 95.8,
      statPrefix: '',
      statSuffix: '%',
      decimals: 1,
      sub: '₹32.4 LPA Highest CTC',
      description: 'Graduates placed across Google, Microsoft, Amazon, Oracle, Tech Mahindra, and high-growth AI startups.',
      target: 'placements' as PageSection,
      icon: TrendingUp
    },
    {
      title: 'Research & Labs',
      statValue: 42,
      statPrefix: '',
      statSuffix: '+',
      decimals: 0,
      sub: 'Publications & 4 Centers',
      description: 'NVIDIA A100 GPU computing grid, LoRaWAN IoT testbeds, and isolated Cyber Forensics proving grounds.',
      target: 'academics' as PageSection,
      icon: Cpu
    },
    {
      title: 'Funded R&D Grants',
      statValue: 4.8,
      statPrefix: '₹',
      statSuffix: ' Cr+',
      decimals: 1,
      sub: 'MeitY & DST Sanctioned',
      description: 'National research programs in Speech AI for North-East dialects and high-altitude wireless sensor mesh.',
      target: 'achievements' as PageSection,
      icon: Award
    },
    {
      title: 'Global Alumni Network',
      statValue: 1400,
      statPrefix: '',
      statSuffix: '+',
      decimals: 0,
      sub: 'Engineers Worldwide',
      description: 'Distinguished engineers, founders, and postdocs spanning Silicon Valley, Seattle, Bengaluru, and Tokyo.',
      target: 'alumni' as PageSection,
      icon: GraduationCap
    }
  ];

  return (
    <section id="hero-section" className="pt-2 sm:pt-4 pb-12 overflow-hidden">
      {/* Top Breadcrumb & Status */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E5E5E5] dark:border-[#27272A]"
      >
        <div className="flex items-center gap-2 text-xs font-mono text-[#666] dark:text-[#A1A1AA]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0A2647] dark:bg-amber-400 animate-subtle-pulse" />
          <span className="uppercase tracking-widest font-semibold text-[#1A1A1A] dark:text-[#FAFAFA]">Mizoram University</span>
          <span className="text-[#CCC] dark:text-[#52525B]">&bull;</span>
          <span className="text-[#0A2647] dark:text-amber-400 font-bold">Central University &bull; NAAC &apos;A&apos; Grade</span>
        </div>

        <div className="text-xs font-mono text-[#666] dark:text-[#A1A1AA] hidden md:flex items-center gap-2">
          <span>School of Engineering &amp; Technology (SET)</span>
          <span>/</span>
          <span>Aizawl, Mizoram</span>
        </div>
      </motion.div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Department Mission & Key Statistics (7 Cols) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-between space-y-6"
        >
          {/* Mission Box with Card Pop-out Physics */}
          <div className="card-pop bg-white dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A] p-6 sm:p-8 rounded-2xl shadow-xs relative overflow-hidden">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-[#0A2647] dark:bg-amber-400 rounded-full" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#666] dark:text-[#A1A1AA] font-mono">
                Department of Computer Engineering &bull; 2025/2026
              </span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl font-serif text-[#1A1A1A] dark:text-[#FAFAFA] leading-snug tracking-tight font-bold">
              Engineering world-class computational systems through{' '}
              <span className="italic font-normal text-[#0A2647] dark:text-amber-400">rigorous research</span> and{' '}
              <span className="italic font-normal text-[#0A2647] dark:text-amber-400">high-impact innovation</span>.
            </h1>

            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#A1A1AA] mt-4 leading-relaxed font-sans max-w-xl">
              Specialized in High-Performance Distributed Systems, Multilingual AI &amp; NLP for Low-Resource Dialects, Edge IoT Mesh Networks, and Cloud Infrastructure Engineering.
            </p>

            {/* Quick Action CTAs */}
            <div className="mt-6 pt-6 border-t border-[#E5E5E5] dark:border-[#27272A] flex flex-wrap items-center gap-3">
              <button
                id="hero-schedule-drive-btn"
                onClick={() => {
                  sound.playClick();
                  onOpenDriveModal();
                }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A2647] dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-wider hover:bg-[#061930] dark:hover:bg-amber-400 transition-all shadow-xs cursor-pointer group"
              >
                <span>Hire MZU Engineers</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                id="hero-download-brochure-btn"
                onClick={() => {
                  sound.playClick();
                  onOpenBrochure();
                }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#1A1A1A] dark:border-[#333333] bg-white dark:bg-[#181818] text-[#1A1A1A] dark:text-[#FAFAFA] text-xs font-semibold uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-black transition-all cursor-pointer shadow-2xs"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Placement Brochure</span>
              </button>

              <button
                id="hero-explore-projects-btn"
                onClick={() => {
                  sound.playClick();
                  onNavigate('projects');
                }}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#E5E5E5] dark:border-[#27272A] bg-[#F8F9FA] dark:bg-[#0A0A0A] hover:bg-[#F1F3F5] dark:hover:bg-[#181818] text-[#333] dark:text-[#E4E4E7] text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-[#666] dark:text-[#A1A1AA]" />
                <span>Projects (9+)</span>
              </button>
            </div>
          </div>

          {/* Key Statistics Bar with Animated Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white dark:bg-[#121212] p-5 rounded-2xl border border-[#E5E5E5] dark:border-[#27272A] shadow-xs">
            <div className="p-2">
              <div className="text-3xl sm:text-4xl font-bold text-[#0A2647] dark:text-amber-400 tracking-tight font-serif italic">
                <AnimatedCounter value={95.8} decimals={1} suffix="%" />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[#666] dark:text-[#A1A1AA] font-semibold mt-1 font-mono">Avg. Placement</div>
            </div>
            <div className="p-2 border-l border-[#E5E5E5] dark:border-[#27272A]">
              <div className="text-3xl sm:text-4xl font-bold text-[#0A2647] dark:text-amber-400 tracking-tight font-serif italic">
                <AnimatedCounter value={32.4} decimals={1} prefix="₹" suffix="L" />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[#666] dark:text-[#A1A1AA] font-semibold mt-1 font-mono">Highest CTC</div>
            </div>
            <div className="p-2 border-l border-[#E5E5E5] dark:border-[#27272A]">
              <div className="text-3xl sm:text-4xl font-bold text-[#0A2647] dark:text-amber-400 tracking-tight font-serif italic">
                <AnimatedCounter value={42} decimals={0} suffix="+" />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[#666] dark:text-[#A1A1AA] font-semibold mt-1 font-mono">Research Papers</div>
            </div>
            <div className="p-2 border-l border-[#E5E5E5] dark:border-[#27272A]">
              <div className="text-3xl sm:text-4xl font-bold text-[#0A2647] dark:text-amber-400 tracking-tight font-serif italic">
                <AnimatedCounter value={1400} decimals={0} suffix="+" />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[#666] dark:text-[#A1A1AA] font-semibold mt-1 font-mono">Global Alumni</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Pop-out Alumni Highlight & Featured Capstone (5 Cols) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="lg:col-span-5 flex flex-col justify-between space-y-6"
        >
          {/* Signature Pop-out Alumni Card */}
          <div className="card-pop bg-[#0A2647] dark:bg-[#181818] text-white p-6 sm:p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between shadow-md min-h-[230px] border border-transparent dark:border-[#333333]">
            <div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-widest opacity-80 mb-4 font-mono">
                <span className="text-sky-300 dark:text-amber-300 font-semibold">Featured Alumni Spotlight</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 dark:bg-white/10 text-white font-bold">{featuredAlum.batch}</span>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <img
                  src={featuredAlum.photo}
                  alt={featuredAlum.name}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover border-2 border-white/30 dark:border-white/20 shadow-xs flex-shrink-0"
                />
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif italic text-white font-bold">{featuredAlum.name}</h3>
                  <p className="text-xs text-white/80 dark:text-[#A1A1AA] font-mono mt-0.5">{featuredAlum.currentRole} &bull; <strong className="text-sky-300 dark:text-amber-300">{featuredAlum.company}</strong></p>
                </div>
              </div>

              <p className="text-xs sm:text-sm italic font-serif text-white/90 dark:text-[#E4E4E7] leading-relaxed">
                &ldquo;{featuredAlum.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/15 dark:border-[#27272A] flex items-center justify-between text-xs">
              <button
                onClick={() => {
                  sound.playClick();
                  onNavigate('alumni');
                }}
                className="text-white hover:text-sky-300 dark:hover:text-amber-300 flex items-center gap-1 font-semibold text-[11px] uppercase tracking-wider cursor-pointer transition-colors"
              >
                <span>Explore 12+ Alumni Profiles</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-[10px] font-mono text-white/60 dark:text-[#71717A]">{featuredAlum.location}</span>
            </div>

            {/* Geometric Subtle Background Circle Accent */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 dark:bg-amber-400/5 rounded-full pointer-events-none" />
          </div>

          {/* Featured Capstone Project Pop-out Card */}
          <div className="card-pop bg-white dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A] p-5 rounded-2xl shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase tracking-widest text-[#0A2647] dark:text-amber-400 font-bold font-mono">
                [ Capstone Innovation Highlight ]
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#0A2647]/5 dark:bg-amber-400/10 text-[#0A2647] dark:text-amber-400 font-semibold border border-[#0A2647]/15 dark:border-amber-400/20">
                {featuredProject.category}
              </span>
            </div>

            <h4 
              onClick={() => onNavigate('projects')}
              className="font-serif italic font-bold text-base sm:text-lg text-[#1A1A1A] dark:text-[#FAFAFA] hover:text-[#0A2647] dark:hover:text-amber-400 transition-colors cursor-pointer leading-snug"
            >
              {featuredProject.title}
            </h4>

            <p className="text-xs text-[#4A5568] dark:text-[#A1A1AA] mt-1.5 line-clamp-2 leading-relaxed">
              {featuredProject.abstract}
            </p>

            <div className="mt-3 pt-3 border-t border-[#E5E5E5] dark:border-[#27272A] flex items-center justify-between text-xs">
              <span className="text-[10px] font-mono text-[#666] dark:text-[#A1A1AA]">
                Stack: {featuredProject.techStack.slice(0, 3).join(', ')}
              </span>
              <button
                onClick={() => onNavigate('projects')}
                className="text-[#0A2647] dark:text-amber-400 font-semibold text-[11px] uppercase tracking-wider flex items-center gap-1 hover:underline cursor-pointer font-mono"
              >
                <span>View Specs</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Vital Pillars Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 pt-8 border-t border-[#E5E5E5] dark:border-[#27272A]"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-mono text-[#666] dark:text-[#A1A1AA] uppercase tracking-widest">
            ( Department Vital Pillars &bull; verified 2024-2025 )
          </span>
          <span className="text-[11px] font-mono text-[#0A2647] dark:text-amber-400 font-semibold">T&amp;P Certified Data</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillarStats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                onClick={() => {
                  sound.playClick();
                  onNavigate(item.target);
                }}
                className="card-pop p-5 rounded-2xl bg-white dark:bg-[#121212] hover:bg-[#F8F9FA] dark:hover:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] hover:border-[#0A2647]/50 dark:hover:border-amber-400/40 transition-all cursor-pointer flex flex-col justify-between shadow-xs group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#666] dark:text-[#A1A1AA] font-mono mb-2">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <Icon className="w-3.5 h-3.5 text-[#0A2647] dark:text-amber-400" />
                      {item.title}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-[#0A2647] dark:text-amber-400" />
                  </div>
                  <div className="text-3xl font-serif italic font-bold text-[#0A2647] dark:text-amber-400 tracking-tight">
                    <AnimatedCounter 
                      value={item.statValue} 
                      decimals={item.decimals} 
                      prefix={item.statPrefix} 
                      suffix={item.statSuffix} 
                    />
                  </div>
                  <div className="text-xs text-[#1A1A1A] dark:text-[#FAFAFA] font-semibold font-mono mt-0.5">
                    {item.sub}
                  </div>
                </div>
                <p className="text-xs text-[#555] dark:text-[#A1A1AA] mt-3 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};
